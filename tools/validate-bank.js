/* Run the game's own matcher over every board in the database:
     node tools/validate-bank.js [pack]
   The bug worth catching is an alias that belongs to two tiles, or that
   resolves to a different tile than its own. Either one makes the board
   reject a right answer in front of a room. */
const fs = require('fs');
const dir = __dirname + '/../';
const game = fs.readFileSync(dir + 'game.js', 'utf8');

/* Every pack is its own file, so load game.js once to learn which packs
   exist, then run each bank file against the same engine. One pack passing
   says nothing about the next. */
const packs = new Function(game + '\nreturn BANKS;')();
const only = process.argv[2];

const URL_ = game.match(/SUPABASE_URL\s*=\s*'([^']+)'/)[1];
const KEY = game.match(/SUPABASE_KEY\s*=\s*'([^']+)'/)[1];

// a pack straight from public.boards, run through game.js's own loader
async function load(id){
  const res = await fetch(URL_ + '/rest/v1/boards?select=id,q,c,adult,fm,answers,updated_at&pack=eq.' + id + '&order=pos',
    { headers: { apikey: KEY } });
  if (!res.ok) throw new Error(id + ': HTTP ' + res.status);
  const rows = await res.json();
  return new Function('ROWS', game + '\nregisterBank(' + JSON.stringify(id) + ', ROWS.map(boardOf));' +
    '\nreturn {QUESTIONS, norm, bestMatch, matchScore, FM_TOP};')(rows);
}

let checked = 0, answers = 0, failed = 0;

(async () => {
for (const pack of packs.filter(p => !only || p.id === only)) {

const api = await load(pack.id);
const all = api.QUESTIONS.map(b => ['board', b]);
const problems = [];
const say = (kind, board, detail) => problems.push({ kind, q: board.q, detail });

// no new question repeats one already in the bank, or another new one
const seen = new Map();
all.forEach(([set, b]) => {
  const k = api.norm(b.q);
  if (seen.has(k)) say('duplicate question', b, 'also in ' + seen.get(k));
  seen.set(k, set);
});

all.forEach(([set, b]) => {
  const total = b.answers.reduce((n, a) => n + a.p, 0);
  if (total !== 100) say('points', b, 'add to ' + total);

  // a board marked for Fast Money needs an answer most people give
  if (b.fm && Math.max(...b.answers.map(a => a.p)) < api.FM_TOP)
    say('fast money', b, 'marked fm but the top answer is under ' + api.FM_TOP);
  if (b.fm && b.adult) say('fast money', b, 'marked fm but cheeky');

  for (let i = 1; i < b.answers.length; i++)
    if (b.answers[i].p > b.answers[i - 1].p)
      say('order', b, 'not best first at "' + b.answers[i].t + '"');

  // every word a tile answers to, its own text included
  const owner = new Map();
  b.answers.forEach((a, i) => {
    [a.t, ...(a.a || [])].forEach(word => {
      const k = api.norm(word);
      if (!k) { say('empty alias', b, 'on "' + a.t + '"'); return; }
      if (owner.has(k) && owner.get(k) !== i)
        say('duplicate alias', b,
            '"' + word + '" is on both "' + b.answers[owner.get(k)].t + '" and "' + a.t + '"');
      owner.set(k, i);
    });
  });

  // and each of them has to come back to the tile it belongs to
  b.answers.forEach((a, i) => {
    [a.t, ...(a.a || [])].forEach(word => {
      const hit = api.bestMatch(word, b.answers);
      if (hit !== i)
        say('mis-resolves', b, '"' + word + '" on "' + a.t + '" lands on ' +
            (hit < 0 ? 'nothing' : '"' + b.answers[hit].t + '"'));
    });
  });

  // a tile nobody can reach in English is a tile half the room cannot win
  b.answers.forEach(a => {
    if (!(a.a || []).some(x => /^[a-z0-9 '-]+$/i.test(x) && !/[ñ]/i.test(x)))
      say('no english', b, '"' + a.t + '" has no plain-ascii alias');
  });
});

const by = {};
problems.forEach(p => { (by[p.kind] = by[p.kind] || []).push(p); });
const n = all.reduce((t, [, b]) => t + b.answers.length, 0);
checked += all.length; answers += n; failed += problems.length;
console.log('\n--- ' + pack.label + ': ' +
  all.length + ' questions, ' + n + ' answers');
Object.entries(by).forEach(([kind, list]) => {
  console.log('\n== ' + kind + ' (' + list.length + ')');
  list.slice(0, 40).forEach(p => console.log('   ' + p.q.slice(0, 44) + ' | ' + p.detail));
  if (list.length > 40) console.log('   ... and ' + (list.length - 40) + ' more');
});
if (!problems.length) console.log('    clean');

}

console.log('\n' + checked + ' questions and ' + answers + ' answers across ' +
  packs.length + ' pack' + (packs.length === 1 ? '' : 's') + ': ' +
  (failed ? failed + ' to fix' : 'all clean'));
process.exit(failed ? 1 : 0);
})().catch(err => { console.error(err.message); process.exit(1); });
