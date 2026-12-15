/* Optional host account.
 *
 * Signing in is never required. The browser's own copy stays the working copy,
 * so the game master's phone opens and plays with no network and no login. An
 * account adds one thing: the packs and the wording the board has learned stop
 * living on one device.
 *
 * Needs game.js first, for sbClient(), and the Supabase library before that. */

const Host = (() => {
  const PACKS   = 'sfg-packs-v1';
  const ALIASES = 'sfg-aliases-v1';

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
  function readAliases(){
    try { return JSON.parse(localStorage.getItem(ALIASES) || '{}') || {}; }
    catch (err) { return {}; }
  }
  function writeAliases(map){
    try { localStorage.setItem(ALIASES, JSON.stringify(map)); return true; }
    catch (err) { return false; }
  }

  const stamp = p => p.updated || p.created || 0;

  /* ---- merging ---- */
  /* Packs are matched on the id the maker gave them and the newer side wins.
     Aliases are only ever added to, so both sides are simply combined. */
  function mergePacks(local, remote){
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
    if(!c || !user) return { packs: [], aliases: {} };
    const [p, a] = await Promise.all([
      c.from('packs').select('id,name,boards,created_at,updated_at').eq('owner', user.id),
      c.from('host_aliases').select('aliases').eq('owner', user.id).maybeSingle()
    ]);
    const packs = (p.data || []).map(r => ({
      id: r.id, name: r.name, boards: r.boards || [],
      created: Date.parse(r.created_at) || 0,
      updated: Date.parse(r.updated_at) || 0
    }));
    return { packs, aliases: (a.data && a.data.aliases) || {} };
  }

  async function pushPacks(packs){
    const c = db();
    if(!c || !user || !packs.length) return;
    await c.from('packs').upsert(packs.map(p => ({
      id: p.id, owner: user.id, name: p.name || 'Untitled pack',
      boards: p.boards || [], updated_at: new Date(stamp(p) || Date.now()).toISOString()
    })), { onConflict: 'owner,id' });
  }

  async function pushAliases(map){
    const c = db();
    if(!c || !user) return;
    await c.from('host_aliases')
      .upsert({ owner: user.id, aliases: map, updated_at: new Date().toISOString() },
              { onConflict: 'owner' });
  }

  /* Bring both sides together, then write the result to both. Called on sign-in
     and whenever a page wants to be sure it is current. */
  async function sync(){
    if(!user) return { ok: false };
    let remote;
    try { remote = await pullRemote(); }
    catch (err) { return { ok: false, err }; }

    const localData = readPacks();
    const packs = mergePacks(localData.packs, remote.packs);
    const aliases = mergeAliases(readAliases(), remote.aliases);

    writePacks({ packs });
    writeAliases(aliases);

    try {
      await pushPacks(packs);
      await pushAliases(aliases);
    } catch (err) { return { ok: false, err, packs: packs.length }; }
    return { ok: true, packs: packs.length };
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

  async function saveAliases(){
    if(!user) return;
    try { await pushAliases(readAliases()); } catch (err) {}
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

    async signInGoogle(){
      const c = db();
      if(!c) return { error: 'offline' };
      return c.auth.signInWithOAuth({
        provider: 'google',
        options: { redirectTo: location.origin + location.pathname }
      });
    },

    async signInEmail(email){
      const c = db();
      if(!c) return { error: 'offline' };
      return c.auth.signInWithOtp({
        email,
        options: { emailRedirectTo: location.origin + location.pathname }
      });
    },

    async signOut(){
      const c = db();
      if(c) await c.auth.signOut();
      user = null; tell();
    },

    sync, savePack, removePack, saveAliases,
    readPacks, writePacks, readAliases, writeAliases
  };
})();
