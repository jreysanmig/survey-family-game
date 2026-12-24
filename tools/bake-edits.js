/* Copies the owner's board edits from the database into the pack files:
     node tools/bake-edits.js
   /admin saves an edit to public.board_edits, which host phones read at once.
   This makes it part of bank-*.js too, so the files stay the source of truth.
   It rewrites only the boards that differ, keeps each board's category and
   cheeky mark, and leaves comments and every other board as they are. The
   GitHub workflow runs it on a schedule and commits what changed. */
const fs = require('fs');
const dir = __dirname + '/../';
const game = fs.readFileSync(dir + 'game.js', 'utf8');
const URL_ = game.match(/SUPABASE_URL\s*=\s*'([^']+)'/)[1];
const KEY = game.match(/SUPABASE_KEY\s*=\s*'([^']+)'/)[1];
const packs = new Function(game + '\nreturn BANKS;')();

const lit = v => JSON.stringify(v);

// the board as the pack files write it
function block(file, edit){
  const head = ['q: ' + lit(edit.q.trim()), 'c: ' + lit(file.c)];
  if (file.adult) head.push('adult: true');
  if (edit.fm && !file.adult) head.push('fm: true');
  const rows = edit.answers.map(a =>
    '      {t:' + lit(String(a.t).trim()) + ', p:' + (Number(a.p) || 0) + ', a:' + lit((a.a || []).map(String)) + '}');
  return '  {\n    ' + head.join(', ') + ',\n    answers: [\n' + rows.join(',\n') + '\n    ]\n  }';
}

// the same fields game.js reads from an edit, so a file and a phone agree
function same(file, edit){
  const pick = b => lit({ q: b.q.trim(), fm: !!b.fm && !file.adult,
    answers: b.answers.map(a => ({ t: String(a.t).trim(), p: Number(a.p) || 0, a: (a.a || []).map(String) })) });
  return pick(file) === pick(edit);
}

function valid(e){
  return e && typeof e.q === 'string' && e.q.trim() && Array.isArray(e.answers) &&
    e.answers.length >= 1 && e.answers.length <= 8 &&
    e.answers.every(a => a && String(a.t || '').trim() && Number.isFinite(Number(a.p)) && (!a.a || Array.isArray(a.a))) &&
    e.answers.reduce((n, a) => n + Number(a.p), 0) === 100;
}

(async () => {
  const res = await fetch(URL_ + '/rest/v1/board_edits?select=pack,key,board', { headers: { apikey: KEY } });
  if (!res.ok) throw new Error('board_edits: HTTP ' + res.status);
  const rows = await res.json();
  let changed = 0;

  for (const pack of packs) {
    const path = dir + pack.file;
    let src = fs.readFileSync(path, 'utf8');
    let boards;
    new Function('registerBank', src)((id, a) => { boards = a; });

    for (const r of rows.filter(x => x.pack === pack.id)) {
      const file = boards.find(b => b.q === r.key);
      if (!file) continue;                     // already baked under a new question
      if (!valid(r.board)) { console.warn('skipped, not a whole board:', pack.id, r.key); continue; }
      if (same(file, r.board)) continue;

      // the board's own lines: from its "{" to the "}" that closes it
      const at = src.indexOf('q: ' + lit(r.key) + ',');
      if (at < 0 || src.indexOf('q: ' + lit(r.key) + ',', at + 1) >= 0) {
        console.warn('skipped, cannot find one line for:', pack.id, r.key); continue;
      }
      const start = src.lastIndexOf('\n  {', at) + 1;
      const end = src.indexOf('\n  }', at) + 4;
      src = src.slice(0, start) + block(file, r.board) + src.slice(end);
      changed++;
      console.log('baked', pack.id + ':', r.key, r.board.q.trim() !== r.key ? '-> ' + r.board.q.trim() : '');
    }
    fs.writeFileSync(path, src);
  }
  console.log(changed ? changed + ' board(s) written' : 'nothing to write');
})().catch(err => { console.error(err.message); process.exit(1); });
