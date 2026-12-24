/* Rewrites the pack files from the database:
     node tools/sync-packs.js
   public.boards is the source the host phones load and /admin edits.
   bank-*.js are its copy in the repo: the fallback a phone loads when it can't
   reach the database, and a record of every board under version control. Each
   file keeps its opening comment; the boards below it are written fresh, in
   the database's order. The scheduled workflow runs this, checks the packs and
   commits what changed. */
const fs = require('fs');
const dir = __dirname + '/../';
const game = fs.readFileSync(dir + 'game.js', 'utf8');
const URL_ = game.match(/SUPABASE_URL\s*=\s*'([^']+)'/)[1];
const KEY = game.match(/SUPABASE_KEY\s*=\s*'([^']+)'/)[1];
const packs = new Function(game + '\nreturn BANKS;')();
const lit = v => JSON.stringify(v);

function block(b){
  const head = ['q: ' + lit(b.q), 'c: ' + lit(b.c || 'everyday')];
  if (b.adult) head.push('adult: true');
  if (b.fm) head.push('fm: true');
  const rows = b.answers.map(a =>
    '      {t:' + lit(String(a.t)) + ', p:' + (Number(a.p) || 0) + ', a:' + lit((a.a || []).map(String)) + '}');
  return '  {\n    ' + head.join(', ') + ',\n    answers: [\n' + rows.join(',\n') + '\n    ]\n  }';
}

(async () => {
  let changed = 0;
  for (const pack of packs) {
    const res = await fetch(URL_ + '/rest/v1/boards?select=q,c,adult,fm,answers&pack=eq.' + pack.id + '&order=pos',
      { headers: { apikey: KEY } });
    if (!res.ok) throw new Error(pack.id + ': HTTP ' + res.status);
    const rows = await res.json();
    // an empty or short answer from the database must never wipe a pack
    if (!Array.isArray(rows) || rows.length < 10) throw new Error(pack.id + ': only ' + (rows && rows.length) + ' boards came back');

    const path = dir + pack.file;
    const old = fs.readFileSync(path, 'utf8');
    const top = old.slice(0, old.indexOf('registerBank('));
    const src = top + 'registerBank(' + lit(pack.id).replace(/"/g, "'") + ', [\n' + rows.map(block).join(',\n') + '\n]);\n';
    if (src !== old) { fs.writeFileSync(path, src); changed++; console.log('wrote', pack.file, rows.length, 'boards'); }
    else console.log(pack.file, 'already matches');
  }
  console.log(changed ? changed + ' file(s) written' : 'nothing to write');
})().catch(err => { console.error(err.message); process.exit(1); });
