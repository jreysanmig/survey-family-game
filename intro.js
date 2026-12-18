/* The opening title card on the TV, drawn on one canvas so the light is
   consistent: the same four spotlights that you see as beams in the haze are
   what light the wall of pixels behind them. A pixel is only bright where a
   beam lands on it, and the sparkles appear mostly where the light is.

   The timeline matches Sound.gameIntro():
     0.0 s   the room is dark, the four lamps switch on one by one
     0.6 s   the beams search the stage while the band builds
     3.58 s  the hit (ANIM.GAMEHIT, the brass hit in sfx/intro.mp3): the beams lock onto the title, a flash, a ring of light
             rolls across the wall, the name lands and the pixels burst out
     after   the card holds until the host starts Round 1: the name breathes,
             the beams drift slowly around it and a few sparkles keep catching
             the light (the music plays once)
     leave() the beams dim, the sparkles go out and the name lifts away, in
             ANIM.GAMEOUT, and Round 1's card takes over                     */

const GameIntro = (() => {
  const HIT = (typeof ANIM !== 'undefined' && ANIM.GAMEHIT ? ANIM.GAMEHIT : 1600) / 1000;
  const OUT = (typeof ANIM !== 'undefined' && ANIM.GAMEOUT ? ANIM.GAMEOUT : 700) / 1000;
  const CALM = HIT + 3.5;          // by now the burst is over and the card settles into its hold

  // the theme's colours, as numbers
  const CREAM = [255, 246, 230], SUN = [255, 201, 60], SKY = [56, 168, 255], ROSE = [255, 87, 180];
  const BASES = [[46, 28, 99], [66, 42, 140], [84, 56, 176], [52, 70, 168], [38, 30, 92]];

  let still = 0;                   // the time of the frame a still backdrop holds, or 0 while animating
  let run = 0, cv = null, g = null, W = 0, H = 0, dpr = 1, t0 = 0, leaveAt = Infinity, fadeBase = 0, ambient = false;
  let cell = 20, cols = 0, rows = 0, tiles = [], sparks = [], bits = [], glitter = [];

  const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
  const ease = p => p < .5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;   // in-out cubic
  const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };

  function size(){
    dpr = Math.min(2, window.devicePixelRatio || 1);
    W = innerWidth; H = innerHeight;
    cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    cols = Math.max(40, Math.round(W / 20));
    cell = W / cols;
    rows = Math.ceil(H / cell) + 1;
    tiles = [];
    for(let y = 0; y < rows; y++) for(let x = 0; x < cols; x++){
      const base = BASES[Math.floor(Math.random() * BASES.length)];
      tiles.push({
        x, y, base,
        tone: .45 + Math.random() * .55,             // each tile reflects a little differently
        mirror: Math.random() < .09,                 // a few catch the light hard
        phase: Math.random() * 6.283, speed: .6 + Math.random() * 1.4
      });
    }
  }

  /* The four lamps hang above the top edge. Each has a colour, a moment it
     switches on, and its own sweep while it searches. */
  const LAMPS = [
    { fx: .06, col: SKY,   on: .10, w: .9,  ph: 0.0, aim: -.31 },
    { fx: .34, col: CREAM, on: .25, w: 1.25, ph: 2.1, aim: -.12 },
    { fx: .66, col: SUN,   on: .40, w: 1.1, ph: 4.0, aim: .12 },
    { fx: .94, col: ROSE,  on: .55, w: .8,  ph: 5.3, aim: .31 }
  ];

  const LOCK_SPREAD = .2;          // how far apart the four pools sit once they meet
  // where each beam lands on the wall at time t
  function target(l, t){
    const cx = W / 2, cy = H * .5;
    const search = { x: cx + Math.sin(t * l.w * 2.1 + l.ph) * W * .42, y: H * (.62 + .22 * Math.sin(t * l.w * 1.3 + l.ph)) };
    /* once locked all four beams meet in the middle and their pools overlap
       into one big spotlit area round the name, swaying only a little */
    const lock = { x: cx + l.aim * W * LOCK_SPREAD + Math.sin((t - HIT) * .34 * l.w + l.ph) * W * .012,
                   y: cy - H * .02 + Math.cos((t - HIT) * .27 * l.w + l.ph) * H * .015 };
    const k = ease(smooth(HIT - .45, HIT, t));
    return { x: search.x + (lock.x - search.x) * k, y: search.y + (lock.y - search.y) * k };
  }
  function power(l, t){
    // a quick flicker as the lamp strikes, then steady; it dims as the card leaves
    const s = t - l.on;
    if(s < 0) return 0;
    const strike = s < .12 ? (Math.sin(s * 160) > 0 ? .9 : .3) : 1;
    return strike * gone(t);
  }

  const gone = t => t <= leaveAt ? 1 : 1 - smooth(leaveAt, leaveAt + OUT * .85, t);

  /* Trace a cone from the lamp at (sx, sy) to an oval centred on (tx, ty)
     with radii rx, ry. The two sides meet the oval where they are tangent to
     it, and the path follows the oval's far side between them. */
  function cone(sx, sy, tx, ty, rx, ry){
    const u = (sx - tx) / rx, v = (sy - ty) / ry, d = Math.hypot(u, v);
    g.beginPath();
    if(d <= 1){ g.ellipse(tx, ty, rx, ry, 0, 0, 6.2832); return; }   // the lamp inside its own pool
    const mid = Math.atan2(v, u), half = Math.acos(1 / d);
    const a1 = mid - half, a2 = mid + half;
    g.moveTo(sx, sy);
    g.lineTo(tx + rx * Math.cos(a2), ty + ry * Math.sin(a2));
    g.ellipse(tx, ty, rx, ry, 0, a2, a1 + 6.2832, false);
    g.closePath();
  }

  function draw(now){
    const t = (now - t0) / 1000;
    const out = gone(t);
    g.globalCompositeOperation = 'source-over';
    g.fillStyle = '#120a26';
    g.fillRect(0, 0, W, H);

    const fadeIn = smooth(fadeBase, fadeBase + .5, t) * (.45 + .55 * out);
    const flash = t > HIT ? Math.exp(-(t - HIT) * 7) : 0;
    const ringR = t > HIT ? (t - HIT) * Math.hypot(W, H) * .75 : -1;
    const ringFade = t > HIT ? 1 - smooth(HIT, HIT + 1.3, t) : 0;
    const beams = LAMPS.map(l => {
      const p = power(l, t), tg = target(l, t);
      const sx = l.fx * W, sy = -H * .08;
      const met = smooth(HIT - .45, HIT + .3, t);
      const r = H * (.13 + .16 * met);              // the spot widens as it settles
      // four pools on top of each other would burn white: each gives a little less
      return { l, p, sx, sy, tx: tg.x, ty: tg.y, r, dim: 1 - .5 * met };
    });
    const cx = W / 2, cy = H * .5;
    const amb = .52 + flash * .9;

    // fewer sparkles once the burst is over and the card is holding
    const calm = 1 - .65 * smooth(HIT + 1.5, CALM, t);
    const cap = t < HIT ? 18 : Math.round(40 - 28 * smooth(HIT + 1.5, CALM, t));

    // the wall: every tile lit by the spots that fall on it
    const gap = Math.max(1.2, cell * .1), rad = Math.min(3, cell * .14);
    for(const tl of tiles){
      const px = tl.x * cell + cell / 2, py = tl.y * cell + cell / 2;
      let lr = 0, lg = 0, lb = 0;
      for(const b of beams){
        if(!b.p) continue;
        const dx = px - b.tx, dy = py - b.ty;
        const d2 = (dx * dx) / (b.r * b.r * 1.5) + (dy * dy) / (b.r * b.r);
        let k = Math.exp(-d2 * 1.4) * 1.7;          // the spot itself
        // and a faint wash along the beam, where it grazes the wall
        const vx = b.tx - b.sx, vy = b.ty - b.sy, vl = Math.hypot(vx, vy);
        const along = ((px - b.sx) * vx + (py - b.sy) * vy) / (vl * vl);
        if(along > 0 && along < 1){
          const off = Math.abs((px - b.sx) * vy - (py - b.sy) * vx) / vl;
          const half = b.r * .55 * along + 6;
          k += Math.exp(-(off * off) / (half * half)) * .2 * along;
        }
        k *= b.p * b.dim;
        lr += b.l.col[0] * k; lg += b.l.col[1] * k; lb += b.l.col[2] * k;
      }
      // the ring that rolls out from the title at the hit
      if(ringR > 0){
        const d = Math.hypot(px - cx, py - cy);
        const band = Math.exp(-Math.pow((d - ringR) / (cell * 2.4), 2)) * ringFade;
        lr += 255 * band * .9; lg += 220 * band * .9; lb += 150 * band * .9;
      }
      const shimmer = .82 + .18 * Math.sin(t * tl.speed + tl.phase);
      const refl = tl.tone * shimmer * (tl.mirror ? 1.9 : 1) / 255;
      const a = amb * shimmer * tl.tone;
      let r = tl.base[0] * a + tl.base[0] * lr * refl * .9 + lr * refl * .6;
      let gg = tl.base[1] * a + tl.base[1] * lg * refl * .9 + lg * refl * .6;
      let bb = tl.base[2] * a + tl.base[2] * lb * refl * .9 + lb * refl * .6;
      r = clamp(r * fadeIn, 0, 255); gg = clamp(gg * fadeIn, 0, 255); bb = clamp(bb * fadeIn, 0, 255);
      g.fillStyle = 'rgb(' + (r | 0) + ',' + (gg | 0) + ',' + (bb | 0) + ')';
      const x0 = tl.x * cell + gap / 2, y0 = tl.y * cell + gap / 2, s = cell - gap;
      if(g.roundRect){ g.beginPath(); g.roundRect(x0, y0, s, s, rad); g.fill(); }
      else g.fillRect(x0, y0, s, s);
      // tiles under the light sometimes catch it and sparkle
      const lit = (lr + lg + lb) / 765;
      if(t > .5 && out > .5 && Math.random() < (.00003 + lit * .0035) * (tl.mirror ? 4 : 1) * calm && sparks.length < cap)
        sparks.push({ x: px, y: py, t0: t, life: .7 + Math.random() * .7, s: cell * (1 + Math.random() * 1.3) });
    }

    // the haze the beams cut through
    g.globalCompositeOperation = 'lighter';
    for(const b of beams){
      if(!b.p) continue;
      const vx = b.tx - b.sx, vy = b.ty - b.sy, vl = Math.hypot(vx, vy);
      const c = b.l.col.join(',');
      /* The beam is a cone from the lamp to an oval pool on the wall: the
         sides run from the lamp to the two points where they touch the oval,
         and the far side follows the oval round, so the base is curved and
         never a flat cut. */
      [1, .84, .68, .52, .38, .25, .14].forEach(wide => {
        const rx = b.r * 1.15 * wide, ry = rx * .72;
        const grad = g.createLinearGradient(b.sx, b.sy, b.tx, b.ty);
        grad.addColorStop(0, 'rgba(' + c + ',' + (.075 * b.p) + ')');
        grad.addColorStop(.7, 'rgba(' + c + ',' + (.034 * b.p) + ')');
        grad.addColorStop(1, 'rgba(' + c + ',' + (.02 * b.p) + ')');
        g.fillStyle = grad;
        cone(b.sx, b.sy, b.tx, b.ty, rx, ry);
        g.fill();
      });
      // the pool where it lands: a soft oval of light on the wall
      const pr = b.r * 1.25;
      g.save(); g.translate(b.tx, b.ty); g.scale(1, .72);
      const pool = g.createRadialGradient(0, 0, 0, 0, 0, pr);
      pool.addColorStop(0, 'rgba(' + c + ',' + (.16 * b.p * b.dim) + ')');
      pool.addColorStop(.55, 'rgba(' + c + ',' + (.08 * b.p * b.dim) + ')');
      pool.addColorStop(1, 'rgba(' + c + ',0)');
      g.fillStyle = pool;
      g.beginPath(); g.arc(0, 0, pr, 0, 6.2832); g.fill();
      g.restore();
      // the lamp itself, a hot point at the top
      const lamp = g.createRadialGradient(b.sx, 0, 0, b.sx, 0, H * .12);
      lamp.addColorStop(0, 'rgba(255,255,255,' + (.75 * b.p) + ')');
      lamp.addColorStop(.25, 'rgba(' + b.l.col.join(',') + ',' + (.35 * b.p) + ')');
      lamp.addColorStop(1, 'rgba(0,0,0,0)');
      g.fillStyle = lamp; g.fillRect(b.sx - H * .12, 0, H * .24, H * .12);
    }

    // the flash at the hit
    if(flash > .01){
      const f = g.createRadialGradient(cx, cy, 0, cx, cy, Math.max(W, H) * .6);
      f.addColorStop(0, 'rgba(255,246,230,' + (.8 * flash) + ')');
      f.addColorStop(.35, 'rgba(255,201,60,' + (.28 * flash) + ')');
      f.addColorStop(1, 'rgba(0,0,0,0)');
      g.fillStyle = f; g.fillRect(0, 0, W, H);
    }

    // the burst of pixels the name throws off, and the glitter that follows
    if(t >= HIT && !bits.started){
      bits.started = true;
      for(let i = 0; i < 90; i++){
        const a = Math.random() * 6.283, v = (.25 + Math.random() * .85) * Math.max(W, H) * .55;
        bits.push({ x: cx + Math.cos(a) * W * .12, y: cy + Math.sin(a) * H * .06,
                    vx: Math.cos(a) * v, vy: Math.sin(a) * v * .7,
                    s: cell * (.22 + Math.random() * .38), c: [SUN, CREAM, SUN, SKY, ROSE][i % 5],
                    rot: Math.random() * 6, vr: (Math.random() - .5) * 10 });
      }
      for(let i = 0; i < 70; i++)
        glitter.push({ x: Math.random() * W, y: -Math.random() * H * .9, v: H * (.08 + Math.random() * .12),
                       s: cell * (.12 + Math.random() * .2), ph: Math.random() * 6.283, sw: Math.random() * 2 + 1 });
      for(let i = 0; i < 26; i++){
        const a = Math.random() * 6.283, d = Math.random();
        sparks.push({ x: cx + Math.cos(a) * W * .3 * d, y: cy + Math.sin(a) * H * .2 * d,
                      t0: t + Math.random() * .3, life: .6 + Math.random() * .8, s: cell * (2 + Math.random() * 2) });
      }
    }
    const dt = 1 / 60, life = 1 - smooth(HIT, HIT + 1.8, t);
    for(const p of bits){
      p.vx *= .965; p.vy = p.vy * .965 + H * .004;  p.x += p.vx * dt; p.y += p.vy * dt; p.rot += p.vr * dt;
      if(life <= 0) continue;
      g.save(); g.translate(p.x, p.y); g.rotate(p.rot);
      g.fillStyle = 'rgba(' + p.c.join(',') + ',' + life + ')';
      g.fillRect(-p.s / 2, -p.s / 2, p.s, p.s); g.restore();
    }
    const gl = out;
    for(const p of glitter){
      p.y += p.v * dt;
      if(p.y < -10 || p.y > H + 10) continue;
      const shine = Math.pow(Math.abs(Math.sin(t * p.sw * 3 + p.ph)), 3);    // it turns and flashes as it falls
      g.save(); g.translate(p.x + Math.sin(t * p.sw + p.ph) * 12, p.y); g.scale(Math.max(.15, Math.abs(Math.cos(t * p.sw * 3 + p.ph))), 1);
      g.fillStyle = 'rgba(255,' + (201 + 45 * shine | 0) + ',' + (60 + 170 * shine | 0) + ',' + ((.35 + .65 * shine) * gl) + ')';
      g.fillRect(-p.s / 2, -p.s / 2, p.s, p.s); g.restore();
    }

    // sparkles: a soft glow and a four-point glint
    for(let i = sparks.length - 1; i >= 0; i--){
      const s = sparks[i], p = (t - s.t0) / s.life;
      if(p >= 1){ sparks.splice(i, 1); continue; }
      if(p < 0) continue;
      const k = Math.pow(Math.sin(Math.PI * p), 2) * gl;
      const len = s.s * (.6 + .4 * k);
      const glow = g.createRadialGradient(s.x, s.y, 0, s.x, s.y, len * .55);
      glow.addColorStop(0, 'rgba(255,255,255,' + (.9 * k) + ')');
      glow.addColorStop(.3, 'rgba(255,236,190,' + (.35 * k) + ')');
      glow.addColorStop(1, 'rgba(0,0,0,0)');
      g.fillStyle = glow; g.fillRect(s.x - len, s.y - len, len * 2, len * 2);
      g.fillStyle = 'rgba(255,250,235,' + (.85 * k) + ')';
      g.beginPath();
      const w = Math.max(.8, len * .045);
      g.moveTo(s.x - len, s.y); g.lineTo(s.x, s.y - w); g.lineTo(s.x + len, s.y); g.lineTo(s.x, s.y + w);
      g.moveTo(s.x, s.y - len); g.lineTo(s.x + w, s.y); g.lineTo(s.x, s.y + len); g.lineTo(s.x - w, s.y);
      g.fill();
    }

    // the edges fall away into the dark, so the eye goes to the middle
    g.globalCompositeOperation = 'source-over';
    const v = g.createRadialGradient(cx, cy, Math.min(W, H) * .35, cx, cy, Math.hypot(W, H) * .62);
    v.addColorStop(0, 'rgba(18,10,38,0)');
    v.addColorStop(1, 'rgba(18,10,38,.78)');
    g.fillStyle = v; g.fillRect(0, 0, W, H);
  }

  /* It runs until it is hidden, replaced or has finished leaving. Given a
     canvas of its own and ambient = true it is only the backdrop: the settled
     wall and the beams, with no title burst, for the round cards, the Fast
     Money card and the winner screen. Those hold one still frame: the lights
     steady, nothing redrawn every frame, so the TV has all its power for the
     confetti and the cards. Only the opening title card moves. */
  function play(canvasId, isAmbient){
    cv = document.getElementById(canvasId || 'gintroC');
    g = cv.getContext('2d');
    const r = ++run;
    sparks = []; bits = []; glitter = [];
    leaveAt = Infinity;
    ambient = !!isAmbient;
    if(ambient) bits.started = true;                 // no burst, no falling glitter
    fadeBase = ambient ? CALM : 0;
    size();
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    t0 = performance.now() - (reduced || ambient ? CALM * 1000 : 0);
    still = 0;
    if(reduced || ambient){
      still = t0 + CALM * 1000 + 600;
      draw(still);
      cv.classList.remove('still'); void cv.offsetWidth; cv.classList.add('still');   // a soft fade in instead
      if(!reduced) glints(cv);
      return;
    }
    const step = now => {
      if(r !== run || cv.parentElement.hidden) return;
      draw(now);
      if((now - t0) / 1000 < leaveAt + OUT + .1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }
  /* The still screens keep a few sparkles, fewer than the title card's: a
     handful of glints in their own layer over the canvas, each twinkling with
     CSS and hopping to a new spot in the light every time, so the wall itself
     is never redrawn. */
  const GLINTS = 6;
  function glints(canvas){
    let layer = canvas.nextElementSibling;
    if(!layer || !layer.classList.contains('glints')){
      layer = document.createElement('div');
      layer.className = 'bgc glints';
      layer.setAttribute('aria-hidden', 'true');
      canvas.after(layer);
      for(let i = 0; i < GLINTS; i++){
        const e = document.createElement('i');
        e.addEventListener('animationiteration', () => place(e));
        layer.appendChild(e);
      }
    }
    [...layer.children].forEach((e, i) => {
      place(e);
      e.style.animationDuration = (1.6 + Math.random() * 1.2) + 's';
      e.style.animationDelay = (i * .55 + Math.random() * .5) + 's';
    });
  }
  // somewhere in the big pool of light in the middle, mostly near its heart
  function place(e){
    const a = Math.random() * 6.2832, d = Math.sqrt(Math.random());
    const x = innerWidth / 2 + Math.cos(a) * d * innerWidth * .27;
    const y = innerHeight * .48 + Math.sin(a) * d * innerHeight * .3;
    const size = 24 + Math.random() * 26;
    e.style.left = (x - size / 2) + 'px'; e.style.top = (y - size / 2) + 'px';
    e.style.width = e.style.height = size + 'px';
  }

  function leave(){
    if(!g) return;
    leaveAt = Math.min(leaveAt, (performance.now() - t0) / 1000);
    if(matchMedia('(prefers-reduced-motion: reduce)').matches) draw(t0 + (leaveAt + OUT) * 1000);
  }
  function stop(){ run++; }
  addEventListener('resize', () => {
    if(!cv || cv.parentElement.hidden) return;
    size();
    if(still) draw(still);
  });

  return { play, leave, stop, HIT };
})();
