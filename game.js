/* Shared game data and answer matching.
   Loaded by both the TV board and the game master's phone.
   Only the phone uses QUESTIONS — the TV is told what to show. */

const SUPABASE_URL = 'https://yzlvhbeqylcthrxyeakl.supabase.co';
const SUPABASE_KEY = 'sb_publishable_GSZvIQy0S7SVlBxuW49gxg_EHOwKyr8';

/* One second on every game clock, in real milliseconds. The clocks show the
   usual numbers but each second lasts 1.3 real ones, so players have a little
   longer. */
const CLOCK_SECOND = 1300;

/* How long each TV animation holds the stage. The TV plays them one after
   another and the phone locks its buttons for the same time, so both read from
   here. */
const ANIM = {
  REVEAL: 700,      // a tile flipping open
  STAGGER: 380,     // gap between tiles when the rest are shown
  FLASH: 3000,      // the big strike X's
  STEAL: 3000,      // CHANCE TO STEAL
  WON: 3200,        // ROUND WON card
  XFER: 1200,       // the pot counting into the team's score
  INTRO: 3500,      // the round card
  GAMEINTRO: 4400,  // the opening title card, until the name has landed (then it holds)
  GAMEHIT: 3580,    // when the name lands on it, in the picture and the music (the brass hit in sfx/intro.mp3)
  GAMEOUT: 700,     // the title card clearing for Round 1's card
  WINNER: 8900      // the winner screen: the title music once (sfx/intro.mp3), then the loop
};
function animMs(type, msg){
  switch(type){
    case 'reveal': case 'show': return ANIM.REVEAL;
    case 'showall': return Math.max(0, (msg.answers || []).length - 1) * ANIM.STAGGER + ANIM.REVEAL;
    case 'strike': return ANIM.FLASH;
    case 'steal': return ANIM.STEAL;
    case 'award': return ANIM.WON + ANIM.XFER;
    case 'roundintro': return ANIM.INTRO + (msg.fromTitle ? ANIM.GAMEOUT : 0);
    case 'gameintro': return ANIM.GAMEINTRO;
  }
  return 0;
}

const STRIKE_LIMIT = 3;          // the default; a saved game can set its own

const CATEGORIES = [
  { id: 'all',      label: 'All' },
  { id: 'everyday', label: 'Everyday' },
  { id: 'food',     label: 'Food' },
  { id: 'family',   label: 'Family' },
  { id: 'culture',  label: 'Culture' },
  { id: 'outdoors', label: 'Out & about' },
  { id: 'work',     label: 'Work' },
  { id: 'money',    label: 'Money' },
  { id: 'cheeky',   label: 'Cheeky' }
];

/* ---- good for Fast Money ----
   Fast Money gives a player a few seconds a question, so it wants boards most
   people answer in a word: a number, a time, a word that finishes the phrase.
   Points alone cannot tell those from "what do you do when..." boards, so the
   pack marks them by hand with fm: true, and fmGood reads that mark.
   tools/validate-bank.js warns when a marked board's top answer is under
   FM_TOP. fmStrength ranks the rest for a pack with too few marked. */
const FM_TOP = 30;
function fmGood(q){
  return !!(q && q.fm && !q.adult && !q.custom && q.answers && q.answers.length);
}
// the top answer, then the top three, for ordering boards by Fast Money promise
function fmStrength(q){
  const p = ((q && q.answers) || []).map(x => Number(x.p) || 0).sort((a, b) => b - a);
  return (p[0] || 0) * 100 + (p[0] || 0) + (p[1] || 0) + (p[2] || 0);
}

/* ---- the question banks ----
   A bank is a separate file so the TV, which never reads a question, does not
   download one, and so a host only pulls the pack they are playing. The array
   is filled in place rather than reassigned: every page already holds a
   reference to it. */
/* count is how many questions the file holds, shown in the language picker
   without downloading every pack to find out. tools/validate-bank.js fails
   if one drifts from its file, so add to it when a pack grows. */
/* where says which phones get a pack without picking it: langs are the
   language a phone is set to (its first part, so 'fil' covers 'fil-PH'),
   regions are the country on any of its language settings ('en-PH'), and
   zones its clock. A pack with no where is only ever picked by hand. */
const BANKS = [
  { id: 'fil', label: 'Filipino', file: 'bank-fil.js', count: 154,
    where: { langs: ['fil', 'tl'], regions: ['PH'], zones: ['Asia/Manila'] } },
  { id: 'en',  label: 'English',  file: 'bank-en.js',  count: 192 }
];
const DEFAULT_BANK = 'en';   // for a phone no pack claims
const QUESTIONS = [];
let loadedBank = null;

function registerBank(id, rows){
  QUESTIONS.length = 0;
  rows.forEach(r => QUESTIONS.push(r));
  loadedBank = id;
}

function bankOf(id){ return BANKS.find(b => b.id === id) || BANKS[0]; }

/* A phone that has never picked opens on the pack for where it is. Most
   phones keep the language they shipped with, so where the phone is counts
   first: its clock, which follows the phone around, then the country in its
   settings. Its language comes after, for a phone set to Filipino abroad,
   and DEFAULT_BANK after that. */
function regionBank(){
  let tags = [], zone = '';
  try { tags = (navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language])
          .filter(Boolean).map(t => t.split(/[-_]/)); } catch (err) {}
  try { zone = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (err) {}
  const has = b => b.where || {};
  const byZone = BANKS.find(b => (has(b).zones || []).includes(zone));
  if(byZone) return byZone.id;
  const byCountry = BANKS.find(b =>
    tags.some(t => t.slice(1).some(p => (has(b).regions || []).includes(p.toUpperCase()))));
  if(byCountry) return byCountry.id;
  const byLang = BANKS.find(b => tags.some(t => (has(b).langs || []).includes(t[0].toLowerCase())));
  return byLang ? byLang.id : DEFAULT_BANK;
}

/* The pack the host last picked, so the game opens there next time. Only a
   pick by hand is kept: playing or editing a game in another language does
   not change it. The phone keeps a copy with the time it was picked, and a
   signed-in host's account keeps it too (host.js), so the newest pick wins
   on any phone they sign in on. */
const BANK_SEEN = 'sfg-bank', BANK_SEEN_AT = 'sfg-bank-at';
function seenBank(){
  let id = null, at = 0;
  try { id = localStorage.getItem(BANK_SEEN); at = +localStorage.getItem(BANK_SEEN_AT) || 0; } catch (err) {}
  return BANKS.some(b => b.id === id) ? { id, at } : null;
}
function currentBank(){
  const seen = seenBank();
  return seen ? seen.id : regionBank();
}
// keep is for a pick that came down from the account, which is not sent back
function rememberBank(id, at, keep){
  at = at || Date.now();
  try {
    localStorage.setItem(BANK_SEEN, bankOf(id).id);
    localStorage.setItem(BANK_SEEN_AT, String(at));
  } catch (err) {}
  if(!keep && typeof Host !== 'undefined' && Host.saveLang) Host.saveLang(bankOf(id).id, at);
}

/* Resolves once QUESTIONS holds that pack. Calling it for the pack already
   loaded does nothing, so it is safe to call on every screen that needs one.

   The boards live in the database (public.boards), which the owner edits
   from /admin, so a phone loads them from there each time. It keeps the last
   copy it got, for when the database is slow or out of reach, and the pack
   file shipped with the site (bank-*.js, rewritten from the database by a
   scheduled job) is the last resort for a phone that has never had one. */
const PACK_KEY = 'sfg-pack-';
const PACK_COLS = 'id, q, c, adult, fm, answers, updated_at';
let packSeen = '';          // count and newest change of the pack in QUESTIONS

function packSig(rows){
  return rows.length + '|' + rows.reduce((m, r) => r.updated_at > m ? r.updated_at : m, '');
}

// a database row in the shape the game reads
function boardOf(r){
  const b = { id: r.id, q: r.q, c: r.c || 'everyday',
    answers: (r.answers || []).map(a => ({ t: String(a.t), p: Number(a.p) || 0, a: Array.isArray(a.a) ? a.a.map(String) : [] })) };
  if(r.adult) b.adult = true;
  if(r.fm) b.fm = true;
  return b;
}

function loadBankFile(bank){
  return new Promise((ok, fail) => {
    const s = document.createElement('script');
    s.src = bank.file;
    s.onload = () => ok(bank.id);
    s.onerror = () => fail(new Error('could not load ' + bank.file));
    document.head.appendChild(s);
  });
}

function fetchPack(id, wait){
  const c = sbClient();
  if(!c) return Promise.resolve(null);
  const ask = c.from('boards').select(PACK_COLS).eq('pack', id).order('pos')
    .then(({ data, error }) => (error || !Array.isArray(data) || !data.length) ? null : data, () => null);
  return Promise.race([ask, new Promise(ok => setTimeout(() => ok(null), wait || 4000))]);
}

function loadBank(id){
  const bank = bankOf(id);
  if(loadedBank === bank.id) return Promise.resolve(bank.id);
  return fetchPack(bank.id).then(rows => {
    if(rows){
      try { localStorage.setItem(PACK_KEY + bank.id, JSON.stringify(rows)); } catch (err) {}
    } else {
      try { rows = JSON.parse(localStorage.getItem(PACK_KEY + bank.id) || 'null'); } catch (err) { rows = null; }
    }
    if(Array.isArray(rows) && rows.length){
      registerBank(bank.id, rows.map(boardOf));
      packSeen = packSig(rows);
      return bank.id;
    }
    packSeen = '';
    return loadBankFile(bank);
  });
}

/* Resolves true when the pack in the database has changed since this phone
   loaded it, so the caller can load it again. Asks for one row and a count,
   not the whole pack. */
function packChanged(){
  const id = loadedBank, c = sbClient();
  if(!id || !c) return Promise.resolve(false);
  return c.from('boards').select('updated_at', { count: 'exact' }).eq('pack', id)
    .order('updated_at', { ascending: false }).limit(1)
    .then(({ data, count, error }) => {
      if(error || !data || !data.length || loadedBank !== id) return false;
      return (count + '|' + data[0].updated_at) !== packSeen;
    }, () => false);
}


/* ---- answer matching ---- */

function norm(s){
  return (s||'')
    .toLowerCase()
    .normalize('NFD').replace(/[̀-ͯ]/g,'')
    .replace(/[^a-z0-9ñ\s]/g,' ')
    .replace(/\s+/g,' ')
    .trim();
}

// strip the common Tagalog verb affixes so nagsisindi / magsindi / sindi agree
function root(w){
  let x = w;
  x = x.replace(/^(nagpapa|magpapa|nagsisi|nagka|nagpa|magpa|nakaka|naka|nag|mag|nang|pag|um|in|ni)/,'');
  x = x.replace(/(han|hin|ng|an|in)$/,'');
  // English plurals, so "trees" reaches "tree" and "gadgets" reaches "gadget".
  // Both the guess and the answer go through this, so Tagalog words ending in
  // s are stemmed the same way on each side and still agree.
  if(x.length >= 4 && /s$/.test(x) && !/ss$/.test(x)) x = x.replace(/e?s$/,'');
  return x.length >= 3 ? x : w;
}

function lev(a,b){
  const m=a.length,n=b.length;
  if(Math.abs(m-n)>2) return 3;
  const d=Array.from({length:m+1},(_,i)=>[i,...Array(n).fill(0)]);
  for(let j=0;j<=n;j++) d[0][j]=j;
  for(let i=1;i<=m;i++)for(let j=1;j<=n;j++)
    d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+(a[i-1]===b[j-1]?0:1));
  return d[m][n];
}

/* Words that carry no meaning on their own. Without this list, "Pagod ako" and
   "May sakit ako" look like the same answer because they share "ako". */
const STOP = new Set([
  'ako','ikaw','siya','kami','kayo','sila','tayo','akin','iyo','kanya','amin','atin','kanila',
  'ang','ng','nang','sa','mo','ko','niya','namin','natin','nila','mga','may','meron','mayroon',
  'ba','pa','na','din','rin','lang','naman','yung','ang','ito','iyan','yan','iyon','yun',
  'kung','kapag','para','ano','sino','saan','kailan','bakit','paano','hindi','wala','walang',
  'isa','isang','nga','daw','raw','pero','tapos','talaga','kasi','tuwing','habang','pagka',
  'mas','rin','lahat','iba','ibang',
  // every answer on a board of San places has it, so alone it says nothing
  'san'
]);

function tokens(s){
  return norm(s).split(' ')
    .filter(w => w.length > 2)
    .map(root)
    .filter(w => w.length > 2 && !STOP.has(w));
}

/* How strongly a guess matches one answer. 0 means no match.
   Scored rather than first-wins, so a guess lands on the closest tile
   instead of whichever one happens to come first on the board. */
function matchScore(guess, ans){
  const g = norm(guess);
  if(!g) return 0;
  /* An alias ending in * is a prefix: "pac*" takes pacquiao, pacman, pakyaw's
     cousins and every half-spelling of a name nobody can spell. Opt-in per
     tile, so it never loosens matching anywhere it was not asked for. */
  const raw = [ans.t, ...(ans.a||[])];
  const keys = raw.filter(k => !/\*\s*$/.test(k)).map(norm);
  const stems = raw.filter(k => /\*\s*$/.test(k))
                   .map(k => norm(String(k).replace(/\*\s*$/, '')))
                   .filter(k => k.length >= 3);
  const inside = (hay, needle) =>
    new RegExp('(^|\\s)' + needle.replace(/[.*+?^${}()|[\]\\]/g,'\\$&') + '($|\\s)').test(hay);

  let best = 0;
  for(const k of keys){
    if(g === k) return 1000;
    // short keys count too, as whole words — "cr" in "nag cr" is the answer
    if(k.length >= 2 && inside(g, k)) best = Math.max(best, 500 + k.length);
    if(g.length >= 5 && inside(k, g)) best = Math.max(best, 400 + g.length);
  }
  // scored under a whole-word hit, so an exact match on another tile still wins
  if(stems.length){
    for(const w of g.split(' '))
      for(const st of stems)
        if(w.startsWith(st)) best = Math.max(best, 450 + w.length);
  }
  if(best) return best;

  const gt = tokens(guess);
  if(!gt.length) return 0;
  for(const k of keys){
    const kt = tokens(k);
    for(const a of gt) for(const b of kt){
      if(a === b) best = Math.max(best, 200 + a.length);
      else if(a.length >= 5 && b.length >= 5 && lev(a,b) <= 1) best = Math.max(best, 100 + a.length);
    }
  }
  return best;
}

// which answer a guess belongs to, or -1
function bestMatch(guess, answers){
  let idx = -1, top = 0;
  answers.forEach((ans, i) => {
    const s = matchScore(guess, ans);
    if(s > top){ top = s; idx = i; }
  });
  return idx;
}

// kept for anything still asking a yes/no question
function hits(guess, ans){ return matchScore(guess, ans) > 0; }

/* ---- room codes ---- */

// no O/0, I/1, S/5 — these get misread off a TV
const ALPHABET = 'ABCDEFGHJKLMNPQRTUVWXY2346789';

function newRoomCode(){
  let out = '';
  const r = new Uint32Array(4);
  crypto.getRandomValues(r);
  for(let i=0;i<4;i++) out += ALPHABET[r[i] % ALPHABET.length];
  return out;
}

/* ---- realtime ---- */

/* One client for the whole page: the realtime room and the host account share
   it, so there is a single session and a single socket. */
let _sb = null;
function sbClient(){
  if(_sb) return _sb;
  if(!window.supabase || !window.supabase.createClient) return null;
  _sb = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);
  return _sb;
}

function joinRoom(code, onMessage){
  const client = sbClient();
  if(!client){
    // realtime library blocked or offline — the page still renders, it just can't pair
    return { channel: null, subscribe: cb => cb('CHANNEL_ERROR'), send: () => {} };
  }
  const channel = client.channel('survey-' + code, {
    config: { broadcast: { self: false } }
  });
  channel.on('broadcast', { event: 'msg' }, ({ payload }) => onMessage(payload));
  return {
    channel,
    subscribe: cb => channel.subscribe(cb),
    send: (type, data) =>
      channel.send({ type: 'broadcast', event: 'msg', payload: { type, ...data } })
  };
}
