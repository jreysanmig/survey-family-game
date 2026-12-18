/* Confetti on the TV, drawn on a canvas so it can look like the game intro's
   glitter: metallic foil (gold, champagne, rose gold, with a few of the
   theme's pink and sky pieces) that turns over as it falls, darkening edge-on
   and flashing white as it faces the light, plus fine glitter and the odd
   four-point glint. One animation loop serves every layer and stops when
   nothing is left to draw.

     Confetti.shower(layer, n, how) one fall from the top, about five seconds (how: 1, or less)
     Confetti.rain(layer, how) keeps falling until stopped (how: 1, or less for a lighter fall)
     Confetti.pop(layer)      thrown out from the middle, then falls
     Confetti.stop(layer)     clears the layer at once

   The layer is any element; the canvas covers the window from inside it, so
   the layer's own z-index decides what the confetti sits over. */

const Confetti = (() => {
  const FOIL = [[255, 201, 60], [255, 201, 60], [222, 160, 40], [255, 236, 190], [255, 236, 190],
                [238, 162, 146], [255, 87, 180], [56, 168, 255], [250, 250, 255]];
  const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const systems = new Map();          // layer -> { cv, g, bits, rain, t }
  let raf = 0, last = 0, W = 0, H = 0, dpr = 1;

  function fit(sys){
    W = innerWidth; H = innerHeight; dpr = Math.min(1.5, window.devicePixelRatio || 1);
    if(sys.cv.width !== Math.round(W * dpr) || sys.cv.height !== Math.round(H * dpr)){
      sys.cv.width = Math.round(W * dpr); sys.cv.height = Math.round(H * dpr);
    }
    sys.g.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  function sysOf(layer){
    let sys = systems.get(layer);
    if(sys){ if(sys.cv.parentNode !== layer) layer.appendChild(sys.cv); return sys; }
    const cv = document.createElement('canvas');
    cv.className = 'cf';
    cv.style.cssText = 'position:fixed;inset:0;width:100vw;height:100vh;pointer-events:none;z-index:-1';
    layer.appendChild(cv);
    sys = { cv, g: cv.getContext('2d'), bits: [], rain: 0, owed: 0 };
    systems.set(layer, sys);
    fit(sys);
    return sys;
  }
  const scale = () => Math.max(.6, Math.min(W, H * 16 / 9) / 1280);

  // one piece: foil (most), a glitter fleck, or a curl of ribbon
  function piece(x, y, vx, vy){
    const k = scale(), r = Math.random();
    const kind = r < .74 ? 'foil' : r < .92 ? 'fleck' : 'ribbon';
    const s = kind === 'foil' ? (13 + Math.random() * 11) * k : kind === 'fleck' ? (4 + Math.random() * 3) * k : (6 + Math.random() * 3) * k;
    return { kind, x, y, vx, vy, s, c: FOIL[(Math.random() * FOIL.length) | 0],
      rot: Math.random() * 6.283, vr: (Math.random() - .5) * 5,
      ph: Math.random() * 6.283, vph: 4 + Math.random() * 7,                 // turning over
      sw: .6 + Math.random() * 1.4, amp: (12 + Math.random() * 26) * k,      // the sway as it falls
      fall: H * (.13 + Math.random() * .11), life: 1, glint: Math.random() < .18 };
  }

  function start(layer){
    if(reduced()) return null;
    const sys = sysOf(layer);
    layer.hidden = false;
    if(!raf){ last = performance.now(); raf = requestAnimationFrame(frame); }
    return sys;
  }

  // n: how many pieces; how: 1 for the full shower, less for a lighter one
  function shower(layer, n, how){
    const sys = start(layer); if(!sys) return;
    fit(sys);
    n = n || Math.round((W < 760 ? 70 : 150) * (how || 1));
    for(let i = 0; i < n; i++){
      const p = piece(Math.random() * W, -20 - Math.random() * H * .9, 0, 0);
      p.vy = p.fall; sys.bits.push(p);
    }
  }
  // how: 1 for the full fall, less for a lighter one
  function rain(layer, how){
    const sys = start(layer); if(!sys) return;
    fit(sys);
    how = how || 1;
    if(!sys.rain) shower(layer, Math.round((W < 760 ? 40 : 80) * how));
    sys.rain = (W < 760 ? 14 : 30) * how;            // pieces a second
  }
  function pop(layer){
    const sys = start(layer); if(!sys) return;
    fit(sys);
    const n = W < 760 ? 60 : 120, cx = W / 2, cy = H / 2, m = Math.max(W, H);
    for(let i = 0; i < n; i++){
      const a = Math.random() * 6.283, v = m * (.35 + Math.random() * .75);
      const p = piece(cx + Math.cos(a) * W * .06, cy + Math.sin(a) * H * .04, Math.cos(a) * v, Math.sin(a) * v * .75 - H * .35);
      p.delay = i < n / 2 ? 0 : .42;                   // two bursts
      sys.bits.push(p);
    }
  }
  function stop(layer){
    const sys = systems.get(layer);
    if(!sys) return;
    sys.bits.length = 0; sys.rain = 0;
    sys.g.clearRect(0, 0, W, H);
  }

  function draw(g, p, t){
    const turn = Math.cos(p.ph);                      // 1 facing, 0 edge-on, -1 the back
    const face = Math.abs(turn), shine = Math.pow(Math.max(0, turn), 6);
    const lit = .55 + .45 * face;
    const c = p.c.map(v => Math.min(255, v * lit + (255 - v * lit) * shine * .8) | 0);
    g.save();
    g.globalAlpha = p.life;
    g.translate(p.x, p.y); g.rotate(p.rot);
    if(p.kind === 'ribbon'){
      // a short curl: a sine-bent strip
      g.strokeStyle = 'rgb(' + c + ')'; g.lineWidth = p.s * .55; g.lineCap = 'round';
      g.beginPath();
      for(let k = 0; k <= 6; k++){
        const u = (k / 6 - .5) * p.s * 5;
        const v = Math.sin(k * .9 + p.ph) * p.s * .9;
        k ? g.lineTo(u, v) : g.moveTo(u, v);
      }
      g.stroke();
    } else {
      g.scale(1, Math.max(.08, face));
      g.fillStyle = 'rgb(' + c + ')';
      const w = p.s, h = p.kind === 'foil' ? p.s * .62 : p.s;
      g.fillRect(-w / 2, -h / 2, w, h);
      if(p.kind === 'foil' && face > .4){             // a soft sheen across the foil
        g.fillStyle = 'rgba(255,255,255,' + (.25 * face) + ')';
        g.fillRect(-w / 2, -h / 2, w, h * .28);
      }
    }
    g.restore();
    if(p.glint && shine > .6){                        // it catches the light: a four-point glint
      const L = p.s * (.9 + 1.1 * shine), a = (shine - .6) / .4 * p.life;
      g.save(); g.translate(p.x, p.y);
      const glow = g.createRadialGradient(0, 0, 0, 0, 0, L * .5);
      glow.addColorStop(0, 'rgba(255,255,255,' + (.8 * a) + ')'); glow.addColorStop(1, 'rgba(255,255,255,0)');
      g.fillStyle = glow; g.fillRect(-L / 2, -L / 2, L, L);
      g.fillStyle = 'rgba(255,255,255,' + a + ')';
      g.beginPath(); g.moveTo(0, -L); g.lineTo(L * .09, 0); g.lineTo(0, L); g.lineTo(-L * .09, 0); g.closePath(); g.fill();
      g.beginPath(); g.moveTo(-L, 0); g.lineTo(0, L * .09); g.lineTo(L, 0); g.lineTo(0, -L * .09); g.closePath(); g.fill();
      g.restore();
    }
  }

  function frame(now){
    const dt = Math.min(.05, (now - last) / 1000); last = now;
    const t = now / 1000;
    let alive = false;
    systems.forEach((sys, layer) => {
      fit(sys);
      const g = sys.g;
      g.clearRect(0, 0, W, H);
      if(sys.rain){
        sys.owed += sys.rain * dt;
        while(sys.owed >= 1){ sys.owed--; const p = piece(Math.random() * W, -24, 0, 0); p.vy = p.fall; sys.bits.push(p); }
      }
      for(let i = sys.bits.length - 1; i >= 0; i--){
        const p = sys.bits[i];
        if(p.delay > 0){ p.delay -= dt; continue; }
        // drag toward a gentle fall, gravity, and the sway
        p.vx *= Math.pow(.25, dt); p.vy += (p.fall - p.vy) * Math.min(1, dt * 2.2);
        p.x += (p.vx + Math.sin(t * p.sw * 2 + p.ph) * p.amp) * dt;
        p.y += p.vy * dt;
        p.rot += p.vr * dt; p.ph += p.vph * dt;
        if(p.y > H + 40 || p.x < -80 || p.x > W + 80){ sys.bits.splice(i, 1); continue; }
        if(p.y > -30) draw(g, p, t);
      }
      if(sys.bits.length || sys.rain) alive = true;
    });
    raf = alive ? requestAnimationFrame(frame) : 0;
  }

  return { shower, rain, pop, stop };
})();
