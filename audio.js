/* Most sound is synthesised with Web Audio. The opening title music is a
   recording (sfx/intro.mp3), as are the round sting (sfx/round.mp3) and the
   winner loop (sfx/win.mp3), the ROUND WON music (sfx/won.mp3), the
   CHANCE TO STEAL riff (sfx/steal.mp3) and the correct answer chime
   (sfx/correct.mp3); wrong.mp3 / fanfare.mp3 are used when present.
   A looping quiz-bee bed, a boxing-bell "ding ding" for every reveal, a buzzer for wrong.
   Browsers block audio until someone interacts, so start() must run from a tap. */

const Sound = (() => {
  let bedWanted = false, ctx = null, master = null, musicGain = null, timer = null, step = 0, nextTime = 0;
  let on = true, started = false;

  /* Recorded effects, when they exist. Drop an mp3 at one of these paths and it
     is used instead of the synthesised version; miss one and the synth covers it.
     The right-answer sound stays synthesised by choice. */
  const CLIPS = { wrong: 'sfx/wrong.mp3', correct: 'sfx/correct.mp3', fanfare: 'sfx/fanfare.mp3', intro: 'sfx/intro.mp3', round: 'sfx/round.mp3', win: 'sfx/win.mp3',
                  won: 'sfx/won.mp3', steal: 'sfx/steal.mp3', stealBed: 'sfx/steal-bed.mp3',
    // Fast Money: the beds under the questions and the judging, the drum roll near the target, the miss
    fmQuestions: 'sfx/fm-questions.mp3', fmJudging: 'sfx/fm-judging.mp3',
    fmDrumroll: 'sfx/fm-drumroll.mp3', fmSoClose: 'sfx/fm-soclose.mp3', cheer: 'sfx/cheer.mp3' };
  const buffers = {};
  let clipsDone = false;

  async function loadClips(){
    await Promise.all(Object.entries(CLIPS).map(async ([name, path]) => {
      try {
        const r = await fetch(path);
        if(!r.ok) return;                      // not added yet — synth stays
        const bytes = await r.arrayBuffer();
        buffers[name] = await ctx.decodeAudioData(bytes);
      } catch (err) { /* fall through to the synth */ }
    }));
    clipsDone = true;
    // the title card asked for its music while the file was still loading
    if(introWait && buffers.intro){ introWait = false; playIntro(); }
    else if(!buffers.intro) prepIntro();          // no recording: build the synthesised one
    if(winWanted && on){ if(!startWin()) winFallback(); }
  }

  /* The winner screen's music: sfx/win.mp3, eight bars at 100 bpm that loop
     with no gap until the screen changes. The decoder can leave a few
     milliseconds of silence at the front of an mp3, so the loop starts at
     the first sound and runs for exactly the loop's own length. */
  const WIN_LEN = 19.185;
  let winSrc = null, winGain = null, winWanted = false, winFell = false;
  function winLead(buf){
    const d = buf.getChannelData(0), max = Math.min(d.length, Math.floor(buf.sampleRate * .08));
    let lead = 0;
    while(lead < max && Math.abs(d[lead]) < .002) lead++;
    return lead / buf.sampleRate;
  }
  function startWin(){
    const buf = buffers.win;
    if(winSrc) return true;
    if(!ctx || !buf) return false;
    const from = winLead(buf);
    const src = ctx.createBufferSource(), g = ctx.createGain();
    src.buffer = buf; src.loop = true;
    src.loopStart = from;
    src.loopEnd = Math.min(buf.duration, from + WIN_LEN);
    g.gain.setValueAtTime(0, ctx.currentTime);
    g.gain.linearRampToValueAtTime(.75, ctx.currentTime + .15);
    src.connect(g); g.connect(master);
    src.start(0, from);
    winSrc = src; winGain = g;
    return true;
  }
  function stopWin(seconds){
    if(!winSrc) return;
    const t = ctx.currentTime, g = winGain.gain;
    g.cancelScheduledValues(t);
    g.setValueAtTime(g.value, t);
    g.linearRampToValueAtTime(0, t + seconds);
    winSrc.stop(t + seconds + .05);
    winSrc = null; winGain = null;
  }
  // no recording: the old one-off fanfare, once per winner screen
  function winFallback(){
    if(winFell) return;
    winFell = true;
    api.fanfare();
  }

  function playClip(name, duckFor){
    const buf = buffers[name];
    if(!buf) return false;
    duck(duckFor);
    const src = ctx.createBufferSource();
    const g = ctx.createGain();
    g.gain.value = 0.9;
    src.buffer = buf;
    src.connect(g); g.connect(master);
    src.start();
    return true;
  }

  /* The buzz-in: a space railgun. A quick charging whine (two detuned saws
     rising through an opening band-pass, a fifth of a second), then the
     shot: a square wave falling fast from 2.2 kHz with a ring-modulator
     wobble, a crack of high noise and a sub thump. About 0.9 s in all.
     Built from scratch. Takes any context, so the same voice can be rendered
     offline. */
  const BUZZ_LEN = 0.9;
  function noiseBuf(c, len){
    const b = c.createBuffer(1, Math.ceil(c.sampleRate * len), c.sampleRate), d = b.getChannelData(0);
    for(let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    return b;
  }
  function buzzVoice(c, dest, t){
    const out = c.createGain();
    out.gain.value = .5;
    out.connect(dest);
    // the charge: two detuned saws rising, through a band-pass that opens
    const ch = c.createGain();
    ch.gain.setValueAtTime(0, t);
    ch.gain.linearRampToValueAtTime(.18, t + .17);
    ch.gain.linearRampToValueAtTime(0, t + .22);
    const bp = c.createBiquadFilter();
    bp.type = 'bandpass'; bp.Q.value = 6;
    bp.frequency.setValueAtTime(600, t);
    bp.frequency.exponentialRampToValueAtTime(5000, t + .2);
    bp.connect(ch); ch.connect(out);
    [0, 7].forEach(dt => {
      const o = c.createOscillator();
      o.type = 'sawtooth';
      o.frequency.setValueAtTime(300 + dt, t);
      o.frequency.exponentialRampToValueAtTime(2400 + dt * 8, t + .2);
      o.connect(bp); o.start(t); o.stop(t + .23);
    });
    const s = t + .2;                           // the shot
    // a square falling fast, ring-modulated at 55 Hz for the wobble
    const g = c.createGain();
    g.gain.setValueAtTime(0, s);
    g.gain.linearRampToValueAtTime(.5, s + .005);
    g.gain.exponentialRampToValueAtTime(.001, s + .55);
    g.connect(out);
    const lp = c.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.setValueAtTime(9000, s);
    lp.frequency.exponentialRampToValueAtTime(500, s + .5);
    lp.connect(g);
    const o = c.createOscillator();
    o.type = 'square';
    o.frequency.setValueAtTime(2200, s);
    o.frequency.exponentialRampToValueAtTime(90, s + .45);
    const rm = c.createGain(), mod = c.createOscillator();
    rm.gain.value = 0; mod.frequency.value = 55; mod.connect(rm.gain);
    o.connect(rm); rm.connect(lp);
    o.start(s); o.stop(s + .6); mod.start(s); mod.stop(s + .6);
    // the crack: high noise, gone in a fifth of a second
    const n = c.createBufferSource(), hp = c.createBiquadFilter(), ng = c.createGain();
    n.buffer = noiseBuf(c, .3);
    hp.type = 'highpass'; hp.frequency.value = 1500;
    ng.gain.setValueAtTime(.6, s);
    ng.gain.exponentialRampToValueAtTime(.001, s + .18);
    n.connect(hp); hp.connect(ng); ng.connect(out); n.start(s);
    // the thump under it
    const k = c.createOscillator(), kg = c.createGain();
    k.frequency.setValueAtTime(140, s);
    k.frequency.exponentialRampToValueAtTime(40, s + .3);
    kg.gain.setValueAtTime(.7, s);
    kg.gain.exponentialRampToValueAtTime(.001, s + .35);
    k.connect(kg); kg.connect(out); k.start(s); k.stop(s + .4);
  }

  /* The wrong answer: an electromagnetic buzzer, the kind that runs off mains
     power. Built from scratch, not a copy of any show's buzzer.
     - The buzz: a sawtooth at a low hum (90 Hz), which carries a long ladder
       of harmonics, roughened by a clipper.
     - The colour: two resonances pick out the bright part of that ladder, a
       strong one near 2.2 kHz and a weaker one near 4.8 kHz, with the low
       end cut, so the ear hears "eeenk" rather than a hum.
     - The shape: it hits at full volume, eases off a little in the first half
       second, then stops dead after about a second. */
  const WRONG_LEN = 1.0;
  function wrongVoice(c, dest, t){
    const end = t + WRONG_LEN, f = 90;

    const drive = c.createWaveShaper();
    const curve = new Float32Array(1024);
    for(let i = 0; i < curve.length; i++){
      const x = i / (curve.length - 1) * 2 - 1;
      curve[i] = Math.tanh(x * 2.5);
    }
    drive.curve = curve;
    const low = c.createBiquadFilter();
    low.type = 'highpass'; low.frequency.value = 760; low.Q.value = 0.9;
    const r1 = c.createBiquadFilter();
    r1.type = 'peaking'; r1.frequency.value = 2250; r1.Q.value = 0.9; r1.gain.value = 13;
    const r2 = c.createBiquadFilter();
    r2.type = 'peaking'; r2.frequency.value = 4800; r2.Q.value = 1.4; r2.gain.value = 15;
    const top = c.createBiquadFilter();
    top.type = 'lowpass'; top.frequency.value = 9000;

    const out = c.createGain();
    out.gain.setValueAtTime(0, t);
    out.gain.linearRampToValueAtTime(WRONG_PEAK, t + 0.005);          // hits at once
    out.gain.linearRampToValueAtTime(WRONG_PEAK * 0.72, t + 0.45);    // eases a little
    out.gain.setValueAtTime(WRONG_PEAK * 0.72, end - 0.01);
    out.gain.linearRampToValueAtTime(0, end);                         // and stops dead

    drive.connect(low); low.connect(r1); r1.connect(r2); r2.connect(top);
    top.connect(out); out.connect(dest);

    const o = c.createOscillator(), g = c.createGain();
    o.type = 'sawtooth';
    o.frequency.value = f;
    g.gain.value = 0.9;
    o.connect(g); g.connect(drive);
    o.start(t); o.stop(end + 0.01);
  }
  const WRONG_PEAK = 0.1;

  const BPM = 104;
  const BEAT = 60 / BPM;
  const STEP = BEAT / 2;          // eighth notes
  const LOOKAHEAD = 0.1;          // schedule this far ahead, in seconds

  // D minor vamp: Dm – Bb – F – C, two bars each chord at eighth notes
  const BASS  = [146.83, 146.83, 116.54, 116.54, 174.61, 174.61, 130.81, 130.81];
  const ARP   = [
    [587.33, 698.46, 880.00, 698.46],
    [466.16, 587.33, 698.46, 587.33],
    [523.25, 698.46, 880.00, 698.46],
    [523.25, 659.25, 783.99, 659.25]
  ];

  function ensure(){
    if(ctx) return ctx;
    const AC = window.AudioContext || window.webkitAudioContext;
    if(!AC) return null;
    ctx = new AC();
    master = ctx.createGain();
    master.gain.value = 0.9;
    master.connect(ctx.destination);
    musicGain = ctx.createGain();
    musicGain.gain.value = 0.16;   // the bed sits well under the effects
    musicGain.connect(master);
    return ctx;
  }


  /* A room full of people, built once into a single buffer rather than as
     hundreds of live nodes, so an old TV browser can play it without choking.
     Claps are short noise transients scattered at random; the cheer underneath
     is a noise bed that swells and falls with them. */
  let crowdBuf = null, introOut = null;
  function crowd(){
    if(crowdBuf || !ctx) return crowdBuf;
    const sr = ctx.sampleRate, secs = 5.6, len = Math.floor(sr * secs);
    const buf = ctx.createBuffer(2, len, sr);
    const env = i => {
      const t = i / sr;
      if(t < 0.5) return Math.pow(t / 0.5, 1.5);          // the room catches on
      if(t < 3.6) return 1;                               // full roar
      return Math.max(0, 1 - (t - 3.6) / 2);              // and dies away
    };

    for(let ch = 0; ch < 2; ch++){
      const d = buf.getChannelData(ch);

      // the cheer: noise that wanders, so it reads as voices and not as hiss
      let lp = 0, hp = 0, prev = 0;
      for(let i = 0; i < len; i++){
        const n = Math.random() * 2 - 1;
        lp += (n - lp) * 0.22;                            // soften the top
        hp = 0.92 * (hp + lp - prev); prev = lp;          // lose the rumble
        const wobble = 1 + 0.18 * Math.sin(i / sr * 7.3 + ch);
        d[i] = hp * 0.42 * env(i) * wobble;
      }

      // the claps, denser and louder once the room is up
      const claps = 1700;
      for(let c = 0; c < claps; c++){
        const at = Math.floor(Math.random() * (len - 900));
        const strength = env(at) * (0.25 + Math.random() * 0.75);
        if(strength < 0.05) continue;
        const dur = 40 + Math.floor(Math.random() * 120);  // ~1-3ms crack
        const amp = strength * (0.16 + Math.random() * 0.6);
        for(let i = 0; i < dur; i++){
          const k = 1 - i / dur;
          d[at + i] += (Math.random() * 2 - 1) * amp * k * k;
        }
      }
    }
    crowdBuf = buf;
    return buf;
  }

  function blip(freq, at, dur, type, gain, dest){
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = type;
    o.frequency.setValueAtTime(freq, at);
    g.gain.setValueAtTime(0, at);
    g.gain.linearRampToValueAtTime(gain, at + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, at + dur);
    o.connect(g); g.connect(dest || master);
    o.start(at); o.stop(at + dur + 0.05);
  }

  function tick(at, gain){
    // closed-hat style noise, keeps the bed moving
    const len = Math.floor(ctx.sampleRate * 0.04);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = buf.getChannelData(0);
    for(let i=0;i<len;i++) d[i] = (Math.random()*2 - 1) * Math.pow(1 - i/len, 3);
    const src = ctx.createBufferSource();
    const hp = ctx.createBiquadFilter();
    const g = ctx.createGain();
    hp.type = 'highpass'; hp.frequency.value = 6000;
    g.gain.value = gain;
    src.buffer = buf;
    src.connect(hp); hp.connect(g); g.connect(musicGain);
    src.start(at);
  }

  function scheduleStep(i, at){
    const bar = Math.floor(i / 8) % 4;
    const pos = i % 8;
    if(pos === 0 || pos === 4) blip(BASS[bar*2 + (pos?1:0)] / 2, at, 0.34, 'triangle', 0.5, musicGain);
    blip(ARP[bar][pos % 4], at, 0.16, 'square', 0.085, musicGain);
    tick(at, pos % 2 ? 0.05 : 0.12);
  }

  function run(){
    while(nextTime < ctx.currentTime + LOOKAHEAD){
      scheduleStep(step, nextTime);
      step = (step + 1) % 32;
      nextTime += STEP;
    }
  }

  function startMusic(){
    if(timer || !ctx) return;
    step = 0;
    nextTime = ctx.currentTime + 0.08;
    run();
    timer = setInterval(run, 25);
  }

  function stopMusic(){
    clearInterval(timer);
    timer = null;
  }

  function duck(seconds){
    if(!musicGain) return;
    const t = ctx.currentTime;
    musicGain.gain.cancelScheduledValues(t);
    musicGain.gain.setValueAtTime(musicGain.gain.value, t);
    musicGain.gain.linearRampToValueAtTime(0.04, t + 0.05);
    musicGain.gain.linearRampToValueAtTime(0.16, t + seconds);
  }

  /* The title-card music has hundreds of oscillators, filters and a reverb,
     which a TV browser can't schedule live without stuttering. So it is
     rendered once, offline, into a single buffer as soon as sound is unlocked,
     and played as one source. */
  let grooveOnly = false;           // set while the ending loop is rendered: the groove and nothing else
  function buildIntro(){

      const t = ctx.currentTime;
      const HIT = (typeof ANIM !== 'undefined' && ANIM.GAMEHIT ? ANIM.GAMEHIT : 1600) / 1000;
      const BEAT = 0.5;                                     // 120 bpm: eight beats from the hit to the end chord

      const bus = ctx.createGain();
      const comp = ctx.createDynamicsCompressor();
      comp.threshold.value = -18; comp.knee.value = 22;
      comp.ratio.value = 3.5; comp.attack.value = 0.005; comp.release.value = 0.3;
      const out = ctx.createGain();
      out.gain.value = 0.75;
      bus.connect(comp); comp.connect(out); out.connect(master);
      // the hall
      const verb = ctx.createConvolver(), wet = ctx.createGain();
      const il = Math.floor(ctx.sampleRate * 2.4), ir = ctx.createBuffer(2, il, ctx.sampleRate);
      for(let ch = 0; ch < 2; ch++){
        const d = ir.getChannelData(ch);
        for(let i = 0; i < il; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / il, 3.2);
      }
      verb.buffer = ir; wet.gain.value = 0.24;
      bus.connect(verb); verb.connect(wet); wet.connect(out);

      const noise = (at, dur, kind, freq, gain, q, shape) => {
        const len = Math.max(1, Math.floor(ctx.sampleRate * dur));
        const buf = ctx.createBuffer(1, len, ctx.sampleRate);
        const d = buf.getChannelData(0);
        for(let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, shape || 2.4);
        const s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), gn = ctx.createGain();
        s.buffer = buf; f.type = kind; f.frequency.value = freq; if(q) f.Q.value = q;
        gn.gain.value = gain;
        s.connect(f); f.connect(gn); gn.connect(bus);
        s.start(at);
      };
      const drop = (at, from, to, len, gain) => {             // kicks, thumps and timpani
        const o = ctx.createOscillator(), gn = ctx.createGain();
        o.type = 'sine';
        o.frequency.setValueAtTime(from, at);
        o.frequency.exponentialRampToValueAtTime(to, at + len * .5);
        gn.gain.setValueAtTime(gain, at);
        gn.gain.exponentialRampToValueAtTime(0.0001, at + len);
        o.connect(gn); gn.connect(bus);
        o.start(at); o.stop(at + len + .05);
      };
      const kick = (at, gain) => drop(at, 150, 45, .42, gain);
      const timp = (at, gain, len) => { drop(at, 98, 82, len || 1.4, gain); drop(at, 147, 123, (len || 1.4) * .7, gain * .4); };
      const voice = (freqs, at, dur, gain, opts) => freqs.forEach(freq => {    // brass, strings and the trumpet line
        const o = opts || {};
        const gn = ctx.createGain(), f = ctx.createBiquadFilter();
        f.type = 'lowpass'; f.Q.value = o.q || 1;
        const lo = o.lo || 900, hi = o.hi || 3400;
        f.frequency.setValueAtTime(lo, at);
        f.frequency.linearRampToValueAtTime(hi, at + (o.open || .06));
        f.frequency.linearRampToValueAtTime(lo * 1.6, at + dur);
        const att = o.att || .025;
        gn.gain.setValueAtTime(0, at);
        gn.gain.linearRampToValueAtTime(gain, at + att);
        gn.gain.setValueAtTime(gain, at + Math.max(att, dur * (o.hold || .6)));
        gn.gain.exponentialRampToValueAtTime(0.0001, at + dur);
        (o.det || [-7, 7]).forEach(c => {
          const os = ctx.createOscillator();
          os.type = o.type || 'sawtooth'; os.frequency.value = freq; os.detune.value = c;
          if(o.vib){
            const lfo = ctx.createOscillator(), lg = ctx.createGain();
            lfo.frequency.value = 5.5; lg.gain.value = o.vib;
            lfo.connect(lg); lg.connect(os.detune); lfo.start(at); lfo.stop(at + dur + .05);
          }
          os.connect(f); os.start(at); os.stop(at + dur + .05);
        });
        f.connect(gn); gn.connect(bus);
      });

      if(grooveOnly){
        /* The ending loop: the title's groove on its own, played twice so the
           second pass carries the first one's reverb tail and can loop without a seam. */
        for(let b = 0; b < 16; b++){
          const at = t + b * BEAT, ci = (b >> 1) % 4, lb = b % 8;
          kick(at, .45);
          if(b % 2) { noise(at, .16, 'bandpass', 1400, .34, .7); noise(at + .012, .12, 'bandpass', 1900, .2, .9); }
          [.25, .5, .75].forEach((o, i) => noise(at + o * BEAT, .045, 'highpass', 8000, i === 1 ? .13 : .06));
          [0, .5].forEach(o => voice([o ? GROOVE_ROOTS[ci] * 2 : GROOVE_ROOTS[ci]], at + o * BEAT, .24, .13,
            { lo: 300, hi: 1300, hold: .3, det: [0], att: .008 }));
          voice(GROOVE_CHORDS[ci], at + BEAT * .5, .22, .055, { hi: 3000, hold: .3 });
          if(b % 2 === 0) voice(GROOVE_CHORDS[ci].map(f => f / 2).concat(GROOVE_CHORDS[ci]), at, BEAT * 2.05, .022,
            { lo: 700, hi: 1500, att: .25, hold: .7, open: .4, det: [-11, 0, 11], q: .6 });
          for(let i = 0; i < 2; i++){
            const f = GROOVE_LINE[lb * 2 + i];
            if(f) voice([f], at + i * BEAT / 2, BEAT * .5, .06, { lo: 1200, hi: 4200, hold: .55, det: [-4, 4], vib: 9, q: 1.6 });
          }
        }
        return;
      }

      // the lamps striking, one by one, with the picture
      [.10, .25, .40, .55].forEach((at, i) => {
        drop(t + at, 90 - i * 6, 50, .3, .32);
        noise(t + at, .05, 'bandpass', 2600, .25, 2);
      });

      // the build: timpani rumble and a snare roll that speeds up, with a sweep climbing
      const rollStart = .6, rollLen = HIT - rollStart;
      for(let x = 0; x < rollLen; x += .07) timp(t + rollStart + x, .06 + .16 * (x / rollLen), .25);
      let x = 0, gap = .14;
      while(x < rollLen - .02){
        const k = x / rollLen;
        noise(t + rollStart + x, .1, 'bandpass', 2000, .06 + .3 * k * k, .8);
        x += gap; gap = Math.max(.04, gap * .88);
      }
      const rl = Math.floor(ctx.sampleRate * HIT), rb = ctx.createBuffer(1, rl, ctx.sampleRate);
      const rd = rb.getChannelData(0);
      for(let i = 0; i < rl; i++) rd[i] = Math.random() * 2 - 1;
      const rise = ctx.createBufferSource(), rf = ctx.createBiquadFilter(), rg = ctx.createGain();
      rise.buffer = rb; rf.type = 'bandpass'; rf.Q.value = 1.2;
      rf.frequency.setValueAtTime(300, t + rollStart);
      rf.frequency.exponentialRampToValueAtTime(8000, t + HIT);
      rg.gain.setValueAtTime(0.0001, t);
      rg.gain.setValueAtTime(0.0001, t + rollStart);
      rg.gain.exponentialRampToValueAtTime(0.22, t + HIT);
      rise.connect(rf); rf.connect(rg); rg.connect(bus); rise.start(t);

      // the hit
      const h = t + HIT;
      noise(h, 2.2, 'highpass', 2500, .38, 0, 2);
      kick(h, .6); timp(h, .45, 1.6);
      voice([130.81, 261.63, 329.63, 392.0, 523.25, 659.25], h, 1.2, .1, { hi: 4200, hold: .35 });
      [1046.5, 1318.51, 1567.98, 2093, 2637.02].forEach((f, i) => blip(f, h + .04 + i * .055, 1.6, 'sine', .11, bus));

      // the groove: C, G, A minor, F, two beats each
      const chords = GROOVE_CHORDS, roots = GROOVE_ROOTS, line = GROOVE_LINE;
      for(let b = 0; b < 8; b++){
        const at = h + b * BEAT, ci = b >> 1;
        if(b) kick(at, .45);
        if(b % 2) { noise(at, .16, 'bandpass', 1400, .34, .7); noise(at + .012, .12, 'bandpass', 1900, .2, .9); }
        [.25, .5, .75].forEach((o, i) => noise(at + o * BEAT, .045, 'highpass', 8000, i === 1 ? .13 : .06));
        [0, .5].forEach(o => voice([o ? roots[ci] * 2 : roots[ci]], at + o * BEAT, .24, .13,
          { lo: 300, hi: 1300, hold: .3, det: [0], att: .008 }));
        voice(chords[ci], at + BEAT * .5, .22, .055, { hi: 3000, hold: .3 });            // brass on the off-beat
        if(b % 2 === 0) voice(chords[ci].map(f => f / 2).concat(chords[ci]), at, BEAT * 2.05, .022,
          { lo: 700, hi: 1500, att: .25, hold: .7, open: .4, det: [-11, 0, 11], q: .6 });      // strings
        for(let i = 0; i < 2; i++){
          const f = line[b * 2 + i];
          if(f) voice([f], at + i * BEAT / 2, BEAT * .5, .06, { lo: 1200, hi: 4200, hold: .55, det: [-4, 4], vib: 9, q: 1.6 });
        }
      }
      // glitter on top, mostly on the beat after the hit
      const pent = [1567.98, 1760, 2093, 2349.32, 2637.02, 3135.96];
      for(let i = 0; i < 18; i++)
        blip(pent[(i * 7 + 2) % pent.length], h + .3 + i * .21 + (i % 2) * .05, .7, 'sine', .035 + (i % 3) * .01, bus);

      // the end: one big chord with the timpani under it
      const e = h + 8 * BEAT;
      noise(e, 2.4, 'highpass', 2800, .32, 0, 2);
      kick(e, .55); timp(e, .5, 2);
      voice([65.41, 130.81, 261.63, 329.63, 392.0, 523.25, 659.25, 783.99, 1046.5], e, 1.5, .085,
        { hi: 4600, hold: .45, open: .12 });
      [2093, 2637.02, 3135.96, 4186].forEach((f, i) => blip(f, e + .05 + i * .06, 1.2, 'sine', .07, bus));

      // the room: applause from the hit, swelling to the end, with cheering
      const room = crowd();
      if(room){
        const s = ctx.createBufferSource(), hp = ctx.createBiquadFilter(),
              lp = ctx.createBiquadFilter(), gn = ctx.createGain();
        s.buffer = room;
        hp.type = 'highpass'; hp.frequency.value = 300;
        lp.type = 'lowpass'; lp.frequency.value = 6500;
        gn.gain.setValueAtTime(0.0001, h - .05);
        gn.gain.exponentialRampToValueAtTime(1.3, h + .45);
        gn.gain.linearRampToValueAtTime(1.6, e);
        gn.gain.linearRampToValueAtTime(0, e + 1.4);
        s.connect(hp); hp.connect(lp); lp.connect(gn); gn.connect(bus);
        s.start(h - .05);
      }
      // a few voices whooping in the crowd, each its own pitch and place
      [[.15, 520], [.55, 610], [1.2, 470], [2.1, 560], [3.0, 640], [4.1, 500], [4.3, 690]].forEach(([d, f0]) => {
        const at = h + d, len = .55 + (f0 % 7) * .04;
        const o = ctx.createOscillator(), bp = ctx.createBiquadFilter(), bp2 = ctx.createBiquadFilter(),
              gn = ctx.createGain(), pan = ctx.createStereoPanner ? ctx.createStereoPanner() : null;
        o.type = 'sawtooth';
        o.frequency.setValueAtTime(f0 * .8, at);
        o.frequency.exponentialRampToValueAtTime(f0 * 1.35, at + len * .35);
        o.frequency.exponentialRampToValueAtTime(f0 * .9, at + len);
        bp.type = 'bandpass'; bp.frequency.value = 900; bp.Q.value = 3;              // an "oo" vowel
        bp2.type = 'bandpass'; bp2.frequency.value = 2400; bp2.Q.value = 4;
        gn.gain.setValueAtTime(0, at);
        gn.gain.linearRampToValueAtTime(.05, at + .06);
        gn.gain.exponentialRampToValueAtTime(0.0001, at + len);
        o.connect(bp); o.connect(bp2); bp.connect(gn); bp2.connect(gn);
        if(pan){ pan.pan.value = ((f0 * 13) % 17) / 8.5 - 1; gn.connect(pan); pan.connect(bus); } else gn.connect(bus);
        o.start(at); o.stop(at + len + .05);
      });
  }

  // the groove: C, G, A minor, F, two beats each, and the trumpet line over it in eighths (0 = rest)
  const GROOVE_CHORDS = [[261.63, 329.63, 392.0], [246.94, 293.66, 392.0], [220.0, 261.63, 329.63], [220.0, 261.63, 349.23]];
  const GROOVE_ROOTS = [65.41, 98.0, 110.0, 87.31];
  const GROOVE_LINE = [523.25, 659.25, 783.99, 783.99, 587.33, 783.99, 987.77, 1174.66,
                       1046.5, 880.0, 659.25, 880.0, 698.46, 880.0, 783.99, 987.77];

  /* The ending music, looped after Fast Money and under the thank-you screen:
     the title's groove alone, rendered offline once like the title. */
  let endBuf = null, endJob = false, endWant = false;
  function prepEnding(){
    if(endBuf || endJob || !ctx) return;
    const OC = window.OfflineAudioContext || window.webkitOfflineAudioContext;
    if(!OC) return;
    const sr = ctx.sampleRate, oc = new OC(2, Math.ceil(sr * 8), sr);
    const liveCtx = ctx, liveMaster = master;
    endJob = true;
    ctx = oc; master = oc.destination; grooveOnly = true;
    try { buildIntro(); }
    catch (err) { endJob = false; return; }
    finally { ctx = liveCtx; master = liveMaster; grooveOnly = false; }
    const done = b => { endBuf = b; endJob = false; if(endWant) startLoop('ending'); };
    oc.oncomplete = e => done(e.renderedBuffer);
    try { const r = oc.startRendering(); if(r && r.then) r.then(done, ()=>{ endJob = false; }); }
    catch (err) { endJob = false; }
  }

  /* One loop at a time: the Fast Money beds, the drum roll, the ending music.
     Starting one fades out the one before. The bed under the rounds is off
     while a loop plays. */
  let loopName = null, loopSrc = null, loopGain = null;
  const LOOP_LEVEL = { fmQuestions: .7, fmJudging: .7, fmDrumroll: .8, stealBed: .7, ending: .8 };
  function fadeLoop(seconds){
    if(!loopSrc) return;
    const src = loopSrc, g = loopGain, t = ctx.currentTime;
    g.gain.cancelScheduledValues(t);
    g.gain.setValueAtTime(g.gain.value, t);
    g.gain.linearRampToValueAtTime(0, t + seconds);
    try { src.stop(t + seconds + .05); } catch (err) {}
    loopSrc = null; loopGain = null;
  }
  function startLoop(name){
    endWant = name === 'ending';
    if(!ctx || !started) { loopName = name; return; }
    if(loopName === name && loopSrc) return;
    fadeLoop(.35);
    loopName = name;
    if(!name || !on) return;
    // the ending is the winner screen's band loop; without win.mp3, the title groove rendered as a loop
    const win = name === 'ending' && buffers.win;
    const buf = win ? buffers.win : name === 'ending' ? endBuf : buffers[name];
    if(!buf){ if(name === 'ending') prepEnding(); return; }
    stopMusic();
    const src = ctx.createBufferSource(), g = ctx.createGain(), t = ctx.currentTime;
    src.buffer = buf; src.loop = true;
    let from = 0;
    if(win){ from = winLead(buf); src.loopStart = from; src.loopEnd = Math.min(buf.duration, from + WIN_LEN); }
    else if(name === 'ending'){ from = buf.duration / 2; src.loopStart = from; src.loopEnd = buf.duration; }
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(LOOP_LEVEL[name] || .7, t + .25);
    src.connect(g); g.connect(master);
    src.start(t, from);
    loopSrc = src; loopGain = g;
  }

  let introBuf = null, introJob = false, introWait = false, introAsk = 0;
  function prepIntro(){
    if(introBuf || introJob || !ctx) return;
    const OC = window.OfflineAudioContext || window.webkitOfflineAudioContext;
    if(!OC) return;
    const HIT = (typeof ANIM !== 'undefined' && ANIM.GAMEHIT ? ANIM.GAMEHIT : 1600) / 1000;
    const sr = ctx.sampleRate, oc = new OC(2, Math.ceil(sr * (HIT + 8.5)), sr);
    const liveCtx = ctx, liveMaster = master;
    introJob = true;
    ctx = oc; master = oc.destination;
    try { buildIntro(); }
    catch (err) { introJob = false; return; }
    finally { ctx = liveCtx; master = liveMaster; }
    const done = b => { introBuf = b; introJob = false; if(introWait){ introWait = false; playIntro(); } };
    oc.oncomplete = e => done(e.renderedBuffer);
    try { const r = oc.startRendering(); if(r && r.then) r.then(done, ()=>{ introJob = false; }); }
    catch (err) { introJob = false; }
  }
  function playIntro(){
    const buf = buffers.intro || introBuf;                   // the recording when there is one
    if(!ctx || !buf) return;
    const late = ctx.currentTime - introAsk;                 // loaded after the card began: join it in progress
    if(late > buf.duration - .5) return;
    const src = ctx.createBufferSource(), g = ctx.createGain();
    src.buffer = buf; g.gain.value = buffers.intro ? .9 : 1;
    src.connect(g); g.connect(master);
    introOut = g;
    src.start(0, Math.max(0, late));
    /* the studio audience (sfx/cheer.mp3) bursts in on the brass hit, under the
       music; through the same gain, so the music's fade takes it too */
    if(buffers.intro && buffers.cheer){
      const HIT = (typeof ANIM !== 'undefined' && ANIM.GAMEHIT ? ANIM.GAMEHIT : 3580) / 1000;
      const c = ctx.createBufferSource(), cg = ctx.createGain(), at = HIT - late;
      c.buffer = buffers.cheer; cg.gain.value = CHEER_UNDER;
      c.connect(cg); cg.connect(g);
      if(at >= 0) c.start(ctx.currentTime + at);
      else if(-at < c.buffer.duration) c.start(0, -at);
    }
  }
  const CHEER_UNDER = .6;          // the applause under the title music, against .9 on its own

  const api = {
    get enabled(){ return on; },
    get started(){ return started; },

    // must be called from a click or key press
    start(){
      if(!ensure()) return false;
      if(ctx.state === 'suspended') ctx.resume();
      started = true;
      // builds the synthesised intro if sfx/intro.mp3 is missing; a loop asked for while loading starts once it is in
      loadClips().then(()=>{ if(loopName && !loopSrc) { const n = loopName; loopName = null; startLoop(n); } });
      if(on && bedWanted && !loopName) startMusic();
      setTimeout(()=>{ if(clipsDone && !buffers.win) prepEnding(); }, 4000);   // Fast Money's ending, only without win.mp3
      return true;
    },

    // the background bed belongs to the board only: not the QR page, the title card or the round cards
    bed(wanted){
      bedWanted = !!wanted;
      if(!ctx || !started) return;
      if(bedWanted && on && !loopName) startMusic(); else stopMusic();
    },

    toggle(){
      on = !on;
      if(!ctx) return on;
      if(on){
        if(ctx.state === 'suspended') ctx.resume();
        if(loopName){ const n = loopName; loopName = null; startLoop(n); }
        else if(bedWanted) startMusic();
        if(winWanted) startWin();
      } else { stopMusic(); fadeLoop(.2); stopWin(.2); }
      return on;
    },

    /* the winner screen: true starts the loop (or the fanfare if there is
       no recording), false fades it out */
    win(wanted){
      winWanted = !!wanted;
      if(!winWanted){ winFell = false; if(ctx) stopWin(.8); return; }
      if(!ctx || !started || !on) return;
      if(!startWin() && clipsDone) winFallback();
    },

    /* one loop at a time ('fmQuestions', 'fmJudging', 'fmDrumroll', 'ending',
       and 'stealBed' under the steal guess), or null for none */
    loop(name){
      if(name === undefined) return loopName;
      startLoop(name || null);
      if(!name && ctx && started && on && bedWanted) startMusic();
    },

    // the studio audience (sfx/cheer.mp3) at a level, under whatever else plays; nothing without the file
    applause(level){
      if(!ctx || !on || !buffers.cheer) return;
      const src = ctx.createBufferSource(), g = ctx.createGain();
      src.buffer = buffers.cheer; g.gain.value = level || .9;
      src.connect(g); g.connect(master);
      src.start();
    },

    /* a Fast Money turn is over: the studio audience applauds and cheers,
       sfx/cheer.mp3 (4 s), or the synthesised crowd without it */
    cheer(){
      if(!ctx || !on) return;
      if(playClip('cheer', 4)) return;
      const room = crowd();
      if(!room) return;
      const src = ctx.createBufferSource(), hp = ctx.createBiquadFilter(),
            lp = ctx.createBiquadFilter(), g = ctx.createGain(), t = ctx.currentTime;
      src.buffer = room;
      hp.type = 'highpass'; hp.frequency.value = 280;
      lp.type = 'lowpass';  lp.frequency.value = 6500;
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(1.8, t + 0.4);
      g.gain.setValueAtTime(1.8, t + 2.4);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 3.6);
      src.connect(hp); hp.connect(lp); lp.connect(g); g.connect(master);
      src.start(t, 0.3); src.stop(t + 3.7);
    },

    // the target missed: the sad trombone
    soClose(){
      if(!ctx || !on) return;
      playClip('fmSoClose', 4);
    },

    // Player 2 said what Player 1 said: two short blasts of the buzzer, then try again
    doubleBuzz(){
      if(!ctx || !on) return;
      duck(1);
      const t = ctx.currentTime;
      [0, .32].forEach(d => {
        const g = ctx.createGain();
        g.gain.setValueAtTime(1, t + d);
        g.gain.setValueAtTime(1, t + d + .2);
        g.gain.linearRampToValueAtTime(0, t + d + .23);
        g.connect(master);
        wrongVoice(ctx, g, t + d);
      });
    },

    // somebody got in first
    buzz(){
      if(!ctx || !on) return;
      duck(BUZZ_LEN + 0.3);
      buzzVoice(ctx, master, ctx.currentTime);
    },
    buzzVoice,

    /* A reveal: sfx/correct.mp3, two notes on a struck metal bar going up
       (C, then the G above it 0.16 s later) that ring with a shimmer in a
       soft reverb. It is made by tools/make-chime.py. Without the file, the
       synthesised "ding ding!" below plays instead. */
    correct(){
      if(!ctx || !on) return;
      if(playClip('correct', 2.8)) return;
      duck(2);
      const t = ctx.currentTime;
      // twice as loud as before; a soft clipper keeps the peaks under full scale
      const bus = ctx.createGain(), sat = ctx.createWaveShaper(), sc = new Float32Array(1024);
      for(let i = 0; i < 1024; i++) sc[i] = Math.tanh((i / 511.5 - 1) * 1.5) / Math.tanh(1.5);
      sat.curve = sc; sat.oversample = '2x';
      bus.gain.value = 1.7; bus.connect(sat); sat.connect(master);
      const bell = (at, base, gain) => {
        // [ratio, level, decay seconds]
        [[1, 1, 1.5], [2.0, .5, 1.2], [2.76, .6, .9], [4.07, .32, .6], [5.4, .26, .45], [8.93, .12, .25]].forEach(([r, lv, dec]) => {
          const o = ctx.createOscillator(), g = ctx.createGain();
          o.type = 'sine'; o.frequency.value = base * r;
          g.gain.setValueAtTime(0, at);
          g.gain.linearRampToValueAtTime(gain * lv, at + .004);
          g.gain.exponentialRampToValueAtTime(0.0001, at + dec);
          o.connect(g); g.connect(bus);
          o.start(at); o.stop(at + dec + .05);
        });
        // the hammer on the metal
        const len = Math.floor(ctx.sampleRate * .03), buf = ctx.createBuffer(1, len, ctx.sampleRate);
        const d = buf.getChannelData(0);
        for(let k = 0; k < len; k++) d[k] = (Math.random() * 2 - 1) * Math.pow(1 - k / len, 3);
        const n = ctx.createBufferSource(), hp = ctx.createBiquadFilter(), ng = ctx.createGain();
        n.buffer = buf; hp.type = 'highpass'; hp.frequency.value = 3500; ng.gain.value = gain * .5;
        n.connect(hp); hp.connect(ng); ng.connect(bus); n.start(at);
        // the magic: a few high bells that rise as they fade
        [3, 4, 5].forEach((m, k) => {
          const o = ctx.createOscillator(), g = ctx.createGain();
          o.type = 'sine';
          o.frequency.setValueAtTime(base * m * 1.5, at + k * .035);
          o.frequency.exponentialRampToValueAtTime(base * m * 1.5 * 1.12, at + .5 + k * .035);
          g.gain.setValueAtTime(0, at + k * .035);
          g.gain.linearRampToValueAtTime(gain * .16, at + .02 + k * .035);
          g.gain.exponentialRampToValueAtTime(0.0001, at + .7 + k * .035);
          o.connect(g); g.connect(bus);
          o.start(at + k * .035); o.stop(at + .8 + k * .035);
        });
      };
      bell(t, 880, .34);
      bell(t + .26, 880, .4);
    },

    // recorded clip if installed, otherwise the synthesised low buzzer
    wrong(){
      if(!ctx || !on) return;
      if(playClip('wrong', 1.8)) return;
      duck(WRONG_LEN + 0.3);
      wrongVoice(ctx, master, ctx.currentTime);
    },
    wrongVoice,

    /* Every tile up. A cymbal crash, a brass fanfare over a held chord, and
       a room full of people clapping and cheering on top of it. */
    fanfare(){
      if(!ctx || !on) return;
      if(playClip('fanfare', 5.6)) return;
      duck(5.6);
      const t = ctx.currentTime;

      /* Everything goes through one compressor so the crowd can sit loud under
         the brass without the pair of them clipping on a TV speaker. */
      const bus = ctx.createGain();
      const comp = ctx.createDynamicsCompressor();
      comp.threshold.value = -16; comp.knee.value = 24;
      comp.ratio.value = 4; comp.attack.value = 0.004; comp.release.value = 0.25;
      const out = ctx.createGain();
      out.gain.value = 0.72;                 // headroom: the render peaks near 1 without it
      bus.connect(comp); comp.connect(out); out.connect(master);

      // the crash that starts it
      const crashLen = Math.floor(ctx.sampleRate * 1.8);
      const crash = ctx.createBuffer(1, crashLen, ctx.sampleRate);
      const cd = crash.getChannelData(0);
      for(let i = 0; i < crashLen; i++)
        cd[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / crashLen, 2.2);
      const cs = ctx.createBufferSource(), chp = ctx.createBiquadFilter(), cg = ctx.createGain();
      cs.buffer = crash;
      chp.type = 'highpass'; chp.frequency.value = 2600;
      cg.gain.setValueAtTime(0.34, t);
      cg.gain.exponentialRampToValueAtTime(0.0001, t + 1.8);
      cs.connect(chp); chp.connect(cg); cg.connect(bus);
      cs.start(t);

      // the drum under it
      const k = ctx.createOscillator(), kg = ctx.createGain();
      k.type = 'sine';
      k.frequency.setValueAtTime(140, t);
      k.frequency.exponentialRampToValueAtTime(48, t + 0.5);
      kg.gain.setValueAtTime(0.42, t);
      kg.gain.exponentialRampToValueAtTime(0.0001, t + 0.9);
      k.connect(kg); kg.connect(bus);
      k.start(t); k.stop(t + 1);

      // brass: two detuned saws through a lowpass, so it has bite without screeching
      const brass = (freq, at, dur, gain) => {
        const g = ctx.createGain(), f = ctx.createBiquadFilter();
        f.type = 'lowpass';
        f.frequency.setValueAtTime(900, at);
        f.frequency.linearRampToValueAtTime(3400, at + 0.09);
        f.frequency.linearRampToValueAtTime(1800, at + dur);
        f.Q.value = 1.1;
        g.gain.setValueAtTime(0, at);
        g.gain.linearRampToValueAtTime(gain, at + 0.035);
        g.gain.setValueAtTime(gain, at + dur * 0.72);
        g.gain.exponentialRampToValueAtTime(0.0001, at + dur);
        [-7, 7].forEach(cents => {
          const o = ctx.createOscillator();
          o.type = 'sawtooth';
          o.frequency.setValueAtTime(freq, at);
          o.detune.setValueAtTime(cents, at);
          o.connect(f);
          o.start(at); o.stop(at + dur + 0.05);
        });
        f.connect(g); g.connect(bus);
      };

      // the run up, then the chord it lands on
      [523.25, 659.25, 783.99, 1046.50].forEach((f, i) =>
        brass(f, t + i * 0.13, 0.2, 0.17));
      const land = t + 0.52;
      [261.63, 392.00, 523.25, 659.25, 783.99, 1046.50].forEach(f =>
        brass(f, land, 2.4, 0.13));
      // a bell on top so it sparkles over the crowd
      [1046.50, 1318.51, 1567.98, 2093.00].forEach((f, i) =>
        blip(f, land + 0.3 + i * 0.1, 1.4, 'sine', 0.16, bus));

      // and the room: the recorded audience when it is there
      if(buffers.cheer){
        const src = ctx.createBufferSource(), g = ctx.createGain();
        src.buffer = buffers.cheer; g.gain.value = .8;
        src.connect(g); g.connect(bus);
        src.start(t + 0.12);
        return;
      }
      const room = crowd();
      if(room){
        // a wide band rather than a narrow one, so it keeps its body
        const src = ctx.createBufferSource(), hp = ctx.createBiquadFilter(),
              lp = ctx.createBiquadFilter(), g = ctx.createGain();
        src.buffer = room;
        hp.type = 'highpass'; hp.frequency.value = 320;
        lp.type = 'lowpass';  lp.frequency.value = 6000;
        g.gain.setValueAtTime(0.0001, t + 0.12);
        g.gain.exponentialRampToValueAtTime(2.1, t + 0.7);
        g.gain.setValueAtTime(2.1, t + 4.1);
        g.gain.linearRampToValueAtTime(0, t + 5.5);
        src.connect(hp); hp.connect(lp); lp.connect(g); g.connect(bus);
        src.start(t + 0.12);
      }
    },

    /* One beat of the clock. A short wooden knock rather than a beep, since
       it lands every second for the whole countdown and a beep would wear
       the room out. It sharpens and gets louder for the last few. */
    tick(urgent){
      if(!ctx || !on) return;
      const t = ctx.currentTime;
      const len = Math.floor(ctx.sampleRate * 0.03);
      const buf = ctx.createBuffer(1, len, ctx.sampleRate);
      const d = buf.getChannelData(0);
      for(let i = 0; i < len; i++)
        d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 6);
      const src = ctx.createBufferSource();
      const bp = ctx.createBiquadFilter();
      const g = ctx.createGain();
      src.buffer = buf;
      bp.type = 'bandpass';
      bp.frequency.value = urgent ? 2400 : 1500;
      bp.Q.value = urgent ? 7 : 4;
      g.gain.value = urgent ? 0.5 : 0.26;
      src.connect(bp); bp.connect(g); g.connect(master);
      src.start(t);
      // a little body under the knock
      blip(urgent ? 920 : 620, t, 0.05, 'triangle', urgent ? 0.2 : 0.11);
    },

    /* The opening title, about nine seconds: sfx/intro.mp3, a big band and
       marching band fanfare with the studio audience cheering. A snare roll
       and brass build while the beams search, the brass hit at ANIM.GAMEHIT
       as the name lands, then the groove and one big closing chord. If the
       file is missing, the synthesised version (buildIntro) plays instead,
       cut to the same hit. */
    gameIntro(){
      if(!ctx || !on) return;
      duck(9.2);
      introAsk = ctx.currentTime;
      if(buffers.intro || introBuf) playIntro();
      else { introWait = true; if(clipsDone) prepIntro(); }
    },

    // the title card clearing for Round 1: whatever is still playing fades away
    gameIntroOut(seconds){
      if(!ctx || !introOut) return;
      const g = introOut.gain, t = ctx.currentTime;
      g.cancelScheduledValues(t);
      g.setValueAtTime(g.value, t);
      g.linearRampToValueAtTime(0, t + (seconds || .5));
      introOut = null;
    },

    /* the card between rounds: sfx/round.mp3, four seconds of the title
       music's band (three brass hits on the beat, the crowd cheering) when
       it is there, or a short synthesised rising sting */
    roundIntro(){
      if(!ctx || !on) return;
      if(playClip('round', 4.2)) return;
      duck(1.6);
      const t = ctx.currentTime;
      [392.00, 523.25, 659.25, 783.99].forEach((f, i) => {
        blip(f, t + i * 0.085, 0.5, 'triangle', 0.3);
        blip(f * 2, t + i * 0.085, 0.3, 'sine', 0.1);
      });
      const k = ctx.createOscillator(), kg = ctx.createGain();
      k.type = 'sine';
      k.frequency.setValueAtTime(130, t);
      k.frequency.exponentialRampToValueAtTime(46, t + 0.4);
      kg.gain.setValueAtTime(0.34, t);
      kg.gain.exponentialRampToValueAtTime(0.0001, t + 0.7);
      k.connect(kg); kg.connect(master);
      k.start(t); k.stop(t + 0.8);
    },

    // the clock running out: two blasts of a klaxon, hard to miss across a room
    timeUp(){
      if(!ctx || !on) return;
      duck(2);
      const t = ctx.currentTime;
      [0, 0.46].forEach(d => {
        const at = t + d;
        const o = ctx.createOscillator(), g = ctx.createGain(), f = ctx.createBiquadFilter();
        o.type = 'sawtooth';
        o.frequency.setValueAtTime(250, at);
        o.frequency.linearRampToValueAtTime(186, at + 0.36);
        f.type = 'lowpass'; f.frequency.value = 1500; f.Q.value = 0.8;
        g.gain.setValueAtTime(0, at);
        g.gain.linearRampToValueAtTime(0.3, at + 0.02);
        g.gain.setValueAtTime(0.3, at + 0.3);
        g.gain.exponentialRampToValueAtTime(0.0001, at + 0.4);
        o.connect(f); f.connect(g); g.connect(master);
        o.start(at); o.stop(at + 0.45);
      });
    },

    /* ROUND WON: sfx/won.mp3, the title music from its brass hit, with the
       groove, the cheering and the closing chord, for as long as the card
       and the points counting over. Without it, the fanfare when the board
       was cleared or the soft chime when it was not. */
    roundWon(cleared){
      if(!ctx || !on) return;
      api.applause(CHEER_UNDER);              // the studio audience under the ROUND WON music
      if(playClip('won', 4.6)) return;
      if(cleared) api.fanfare(); else api.roundEnd();
    },

    // CHANCE TO STEAL: sfx/steal.mp3, three seconds of a brass riff and the crowd, or the round sting
    steal(){
      if(!ctx || !on) return;
      if(playClip('steal', 3.2)) return;
      api.roundIntro();
    },

    // soft chime when a round ends without the board being cleared
    roundEnd(){
      if(!ctx || !on) return;
      duck(1.6);
      const t = ctx.currentTime;
      [523.25, 659.25, 783.99, 1046.5].forEach((f,i) =>
        blip(f, t + i * 0.09, 0.8, 'sine', 0.34));
    }
  };
  return api;
})();
