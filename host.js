/* Optional host account.
 *
 * Signing in is never required. The browser's own copy stays the working copy,
 * so the game master's phone opens and plays with no network and no login. An
 * account adds one thing: the packs and the wording the board has learned stop
 * living on one device, and so does the list of boards already played.
 *
 * Needs game.js first, for sbClient(), and the Supabase library before that. */

const Host = (() => {
  const PACKS   = 'sfg-packs-v1';
  const ALIASES = 'sfg-aliases-v1';
  const GAMES   = 'sfg-games-v1';
  const PLAYED  = 'sfg-played-v1';

  let user = null, listeners = [], wired = false;

  /* ---- the local copy ---- */
  function readPacks(){
    try {
      const r = JSON.parse(localStorage.getItem(PACKS) || '{}');
      return Array.isArray(r.packs) ? r : { packs: [] };
    } catch (err) { return { packs: [] }; }
  }
  function writePacks(data){
    try { localStorage.setItem(PACKS, JSON.stringify(data)); return true; }
    catch (err) { return false; }
  }
  function readGames(){
    try {
      const r = JSON.parse(localStorage.getItem(GAMES) || '{}');
      return Array.isArray(r.games) ? r : { games: [] };
    } catch (err) { return { games: [] }; }
  }
  function writeGames(data){
    try { localStorage.setItem(GAMES, JSON.stringify(data)); return true; }
    catch (err) { return false; }
  }
  function readAliases(){
    try { return JSON.parse(localStorage.getItem(ALIASES) || '{}') || {}; }
    catch (err) { return {}; }
  }
  function writeAliases(map){
    try { localStorage.setItem(ALIASES, JSON.stringify(map)); return true; }
    catch (err) { return false; }
  }

  // the boards played, each with when it was last played (ms)
  function readPlayed(){
    try { const r = JSON.parse(localStorage.getItem(PLAYED) || '{}'); return r && typeof r === 'object' ? r : {}; }
    catch (err) { return {}; }
  }
  function writePlayed(map){
    try { localStorage.setItem(PLAYED, JSON.stringify(map)); return true; }
    catch (err) { return false; }
  }
  // both sides kept, the later time for a board on both
  function mergePlayed(a, b){
    const out = Object.assign({}, b || {});
    Object.entries(a || {}).forEach(([k, t]) => { if(!(out[k] >= t)) out[k] = t; });
    return out;
  }

  const stamp = p => p.updated || p.created || 0;

  /* ---- merging ---- */
  /* Packs and games are matched on the id they were given and the newer side
     wins. Aliases are only ever added to, so both sides are simply combined. */
  function mergeById(local, remote){
    const out = new Map();
    remote.forEach(p => out.set(p.id, p));
    local.forEach(p => {
      const there = out.get(p.id);
      if(!there || stamp(p) >= stamp(there)) out.set(p.id, p);
    });
    return [...out.values()];
  }

  function mergeAliases(local, remote){
    const out = JSON.parse(JSON.stringify(remote || {}));
    Object.entries(local || {}).forEach(([q, tiles]) => {
      const into = out[q] || (out[q] = {});
      Object.entries(tiles || {}).forEach(([tile, list]) => {
        const have = into[tile] || (into[tile] = []);
        (list || []).forEach(a => { if(!have.includes(a)) have.push(a); });
      });
    });
    return out;
  }

  /* ---- the server side ---- */
  function db(){
    const c = typeof sbClient === 'function' ? sbClient() : null;
    return c && c.auth ? c : null;      // library blocked or half-loaded: stay local
  }

  async function pullRemote(){
    const c = db();
    if(!c || !user) return { packs: [], games: [], aliases: {}, played: {} };
    const [p, g, a, pl] = await Promise.all([
      c.from('packs').select('id,name,boards,created_at,updated_at').eq('owner', user.id),
      c.from('games').select('id,name,rounds,created_at,updated_at').eq('owner', user.id),
      c.from('host_aliases').select('aliases').eq('owner', user.id).maybeSingle(),
      c.from('host_played').select('played').eq('owner', user.id).maybeSingle()
    ]);
    const packs = (p.data || []).map(r => ({
      id: r.id, name: r.name, boards: r.boards || [],
      created: Date.parse(r.created_at) || 0,
      updated: Date.parse(r.updated_at) || 0
    }));
    const games = (g.data || []).map(r => unpackGame({
      id: r.id, name: r.name, rounds: r.rounds || [],
      created: Date.parse(r.created_at) || 0,
      updated: Date.parse(r.updated_at) || 0
    }));
    return { packs, games, aliases: (a.data && a.data.aliases) || {}, played: (pl.data && pl.data.played) || {} };
  }

  async function pushPacks(packs){
    const c = db();
    if(!c || !user || !packs.length) return;
    await c.from('packs').upsert(packs.map(p => ({
      id: p.id, owner: user.id, name: p.name || 'Untitled pack',
      boards: p.boards || [], updated_at: new Date(stamp(p) || Date.now()).toISOString()
    })), { onConflict: 'owner,id' });
  }

  /* The games table only has name and rounds, so a game's own settings (the
     team names, the strike count) ride along on the first round under _game
     and come off again on the way back. The local copy never carries it. */
  function packRounds(g){
    const rounds = (g.rounds || []).map(r => Object.assign({}, r));
    const extra = {};
    if(Array.isArray(g.teams)) extra.teams = g.teams.slice(0, 2);
    if(g.strikes) extra.strikes = g.strikes;
    if(g.title) extra.title = g.title;
    if(g.pack) extra.pack = g.pack;                 // its language, or it lands under the first one
    if(g.live) extra.live = g.live;                 // a game in progress, to resume on any device
    if(g.fastMoney) extra.fastMoney = g.fastMoney;  // the bonus round: on or off, its settings and five questions
    if(rounds.length && Object.keys(extra).length) rounds[0]._game = extra;
    return rounds;
  }
  function unpackGame(g){
    const first = g.rounds[0];
    if(first && first._game){
      if(Array.isArray(first._game.teams)) g.teams = first._game.teams;
      if(first._game.strikes) g.strikes = first._game.strikes;
      if(first._game.title) g.title = first._game.title;
      if(first._game.pack) g.pack = first._game.pack;
      if(first._game.live) g.live = first._game.live;
      if(first._game.fastMoney) g.fastMoney = first._game.fastMoney;
      g.rounds = g.rounds.map(r => { const c = Object.assign({}, r); delete c._game; return c; });
    }
    return g;
  }

  async function pushGames(games){
    const c = db();
    if(!c || !user || !games.length) return;
    await c.from('games').upsert(games.map(g => ({
      id: g.id, owner: user.id, name: g.name || 'Untitled game',
      rounds: packRounds(g), updated_at: new Date(stamp(g) || Date.now()).toISOString()
    })), { onConflict: 'owner,id' });
  }

  async function pushAliases(map){
    const c = db();
    if(!c || !user) return;
    await c.from('host_aliases')
      .upsert({ owner: user.id, aliases: map, updated_at: new Date().toISOString() },
              { onConflict: 'owner' });
  }

  async function pushPlayed(map){
    const c = db();
    if(!c || !user) return;
    await c.from('host_played')
      .upsert({ owner: user.id, played: map, updated_at: new Date().toISOString() }, { onConflict: 'owner' });
  }

  /* A board just played goes into the local list at once and onto the account
     a few seconds later, so a game of quick rounds is one request, not five. */
  let playedPush = null;
  function markPlayed(keys){
    const map = readPlayed(), now = Date.now();
    (keys || []).filter(Boolean).forEach(k => { map[k] = now; });
    writePlayed(map);
    if(!user) return;
    clearTimeout(playedPush);
    playedPush = setTimeout(() => { pushPlayed(readPlayed()).catch(() => {}); }, 4000);
  }

  /* The language picked last lives on the account's own profile, with the
     time it was picked, so it needs no table. */
  async function saveLang(id, at){
    const c = db();
    if(!c || !user) return;
    try { await c.auth.updateUser({ data: { sfg_lang: id, sfg_lang_at: at } }); }
    catch (err) { /* offline; the next sync sends it */ }
  }

  /* The language picked last is the account's language, whatever its games
     are in. An account that has never had one is a first sign-in, and gets
     the language this phone's region points to (regionBank in game.js),
     whatever the phone was showing signed out. Accounts that already had
     games were given theirs once, by tools/backfill-account-language.sql.
     After that, whichever side picked more recently wins and the other side
     is told. */
  async function syncLang(c){
    if(typeof seenBank !== 'function') return;
    let meta = {};
    try {
      const { data } = await c.auth.getUser();
      meta = (data && data.user && data.user.user_metadata) || {};
    } catch (err) { return; }
    const mine = seenBank();
    const theirs = meta.sfg_lang && BANKS.some(b => b.id === meta.sfg_lang)
      ? { id: meta.sfg_lang, at: +meta.sfg_lang_at || 0 } : null;
    if(!theirs){
      const at = Date.now();
      rememberBank(regionBank(), at, true);
      await saveLang(currentBank(), at);
    }
    else if(!mine || theirs.at > mine.at) rememberBank(theirs.id, theirs.at, true);
    else if(mine.at > theirs.at || mine.id !== theirs.id) await saveLang(mine.id, mine.at);
  }

  /* Bring both sides together, then write the result to both. Called on sign-in
     and whenever a page wants to be sure it is current. */
  async function sync(){
    if(!user) return { ok: false };
    let remote;
    try { remote = await pullRemote(); }
    catch (err) { return { ok: false, err }; }

    const packs = mergeById(readPacks().packs, remote.packs);
    const games = mergeById(readGames().games, remote.games);
    const aliases = mergeAliases(readAliases(), remote.aliases);
    const played = mergePlayed(readPlayed(), remote.played);

    writePacks({ packs });
    writeGames({ games });
    writeAliases(aliases);
    writePlayed(played);

    try {
      await pushPacks(packs);
      await pushGames(games);
      await pushAliases(aliases);
      await pushPlayed(played);
      await syncLang(db());
    } catch (err) { return { ok: false, err, packs: packs.length, games: games.length }; }
    return { ok: true, packs: packs.length, games: games.length };
  }

  // one pack changed locally; keep the server in step without a full merge
  async function savePack(pack){
    if(!user) return;
    try { await pushPacks([pack]); } catch (err) { /* offline; the next sync catches it */ }
  }

  async function removePack(id){
    const c = db();
    if(!c || !user) return;
    try { await c.from('packs').delete().eq('owner', user.id).eq('id', id); }
    catch (err) { /* offline; it is gone locally either way */ }
  }

  async function saveGame(game){
    if(!user) return;
    try { await pushGames([game]); } catch (err) { /* the next sync catches it */ }
  }

  /* A game in progress is written onto its saved game, so it can be picked up
     from the games list on this phone or any other, even days later. The local
     copy is written at once; the server copy follows a few seconds after the
     last move so a fast game is not one request per tap. */
  let livePush = null;
  function setLive(id, live){
    const data = readGames();
    const g = data.games.find(x => x.id === id);
    if(!g) return;
    if(live) g.live = live; else delete g.live;
    g.updated = Date.now();
    writeGames(data);
    clearTimeout(livePush);
    if(!user) return;
    if(!live){ saveGame(g); return; }
    livePush = setTimeout(()=> saveGame(g), 6000);
  }

  async function removeGame(id){
    const c = db();
    if(!c || !user) return;
    try { await c.from('games').delete().eq('owner', user.id).eq('id', id); }
    catch (err) { /* offline; it is gone locally either way */ }
  }

  async function saveAliases(){
    if(!user) return;
    try { await pushAliases(readAliases()); } catch (err) {}
  }

  /* ---- which ways in are actually switched on ---- */
  /* Asking the browser to start an OAuth flow that is not configured does not
     fail quietly: it walks the host to a page of raw JSON. So the buttons for
     anything but email stay hidden until the server says that provider is on,
     and they come back by themselves once it is. */
  let ways = null;

  async function providers(){
    if(ways) return ways;
    try {
      const r = await fetch(SUPABASE_URL + '/auth/v1/settings', {
        headers: { apikey: SUPABASE_KEY }
      });
      if(!r.ok) return (ways = {});
      const s = await r.json();
      return (ways = (s && s.external) || {});
    } catch (err) { return (ways = {}); }   // offline or blocked: email only
  }

  /* ---- auth ---- */
  function tell(){ listeners.forEach(fn => { try { fn(user); } catch (err) {} }); }

  function watch(){
    const c = db();
    if(!c || wired) return;
    wired = true;
    c.auth.getSession().then(({ data }) => {
      user = (data && data.session && data.session.user) || null;
      tell();
      if(user) sync();
    });
    c.auth.onAuthStateChange((_e, session) => {
      const was = user && user.id;
      user = (session && session.user) || null;
      tell();
      if(user && user.id !== was) sync();
    });
  }

  return {
    // cb runs now with whatever is known, and again whenever it changes
    onChange(cb){ listeners.push(cb); watch(); cb(user); },
    user(){ return user; },
    signedIn(){ return !!user; },
    providers,

    /* One anonymous tally per game started: what kind, how many rounds, and
       whether the host was signed in. No names, ids or room codes. The table
       takes rows but never gives them back; only the project owner reads it. */
    countPlay(kind, rounds){
      const c = db();
      if(!c) return;
      c.from('plays').insert({ kind, rounds: rounds || 0, signed_in: !!user })
        .then(()=>{}, ()=>{});
    },

    /* Where the sign-in link comes back to. The auth server fills the hash
       with the session, so anything this page needs to remember has to ride
       in the query string instead — the room code, so a host who signs in
       mid-party comes back to the same TV. */
    backTo(room){
      const base = location.origin + location.pathname;
      return room ? base + '?room=' + encodeURIComponent(room) : base;
    },

    async signInGoogle(room){
      const c = db();
      if(!c) return { error: 'offline' };
      return c.auth.signInWithOAuth({
        provider: 'google',
        options: { redirectTo: this.backTo(room) }
      });
    },

    async signInEmail(email, room){
      const c = db();
      if(!c) return { error: 'offline' };
      return c.auth.signInWithOtp({
        email,
        options: { emailRedirectTo: this.backTo(room) }
      });
    },

    async signOut(){
      const c = db();
      if(c) await c.auth.signOut();
      user = null; tell();
    },

    sync, saveLang, savePack, removePack, saveGame, removeGame, saveAliases, setLive, markPlayed,
    readPacks, writePacks, readGames, writeGames, readAliases, writeAliases, readPlayed
  };
})();
