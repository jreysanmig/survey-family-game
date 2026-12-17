/* All sound is synthesised with Web Audio — no files, nothing to license.
   A looping quiz-bee bed, a ding-ding-ding for right answers, a buzzer for wrong.
   Browsers block audio until someone interacts, so start() must run from a tap. */

const Sound = (() => {
  let ctx = null, master = null, musicGain = null, timer = null, step = 0, nextTime = 0;
  let on = true, started = false;

  /* Recorded effects, when they exist. Drop an mp3 at one of these paths and it
     is used instead of the synthesised version; miss one and the synth covers it.
     The right-answer sound stays synthesised by choice. */
  const CLIPS = { wrong: 'sfx/wrong.mp3', fanfare: 'sfx/fanfare.mp3' };
  const buffers = {};

  async function loadClips(){
    await Promise.all(Object.entries(CLIPS).map(async ([name, path]) => {
      try {
        const r = await fetch(path);
        if(!r.ok) return;                      // not added yet — synth stays
        const bytes = await r.arrayBuffer();
        buffers[name] = await ctx.decodeAudioData(bytes);
      } catch (err) { /* fall through to the synth */ }
    }));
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

  /* The buzz-in: a modern phone ringing, the electronic trill of a desk or
     office phone rather than an old bell. One unbroken ring of about one and a
     quarter seconds, low and warm. It flips between two notes sixteen times a second, which
     is what makes it trill, with a soft square wave under the sine to give
     it that small-speaker edge. Not any brand's ringtone, just the generic
     sound. Takes any context, so the same voice can be rendered offline. */
  const BUZZ_LEN = 1.3;
  const RINGS = [[0, 1.25]];                   // start, length: one ring, no gap
  function buzzVoice(c, dest, t){
    const hi = 440, lo = 349, rate = 16;        // the two notes and the trill speed
    RINGS.forEach(([start, len]) => {
      const at = t + start, end = at + len;
      const env = c.createGain();
      env.gain.setValueAtTime(0, at);
      env.gain.linearRampToValueAtTime(1, at + 0.02);
      env.gain.setValueAtTime(1, end - 0.05);
      env.gain.linearRampToValueAtTime(0, end);
      env.connect(dest);
      [['sine', 0.45], ['square', 0.11]].forEach(([type, gain]) => {
        const o = c.createOscillator(), g = c.createGain();
        o.type = type;
        // the trill: hop between the two notes on a fixed grid
        const step = 1 / rate;
        for(let k = 0, x = at; x < end; k++, x += step)
          o.frequency.setValueAtTime(k % 2 ? lo : hi, x);
        g.gain.value = gain;
        o.connect(g); g.connect(env);
        o.start(at); o.stop(end + 0.02);
      });
    });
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
  let crowdBuf = null;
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

  return {
    get enabled(){ return on; },
    get started(){ return started; },

    // must be called from a click or key press
    start(){
      if(!ensure()) return false;
      if(ctx.state === 'suspended') ctx.resume();
      started = true;
      loadClips();
      if(on) startMusic();
      return true;
    },

    toggle(){
      on = !on;
      if(!ctx) return on;
      if(on){ if(ctx.state === 'suspended') ctx.resume(); startMusic(); }
      else stopMusic();
      return on;
    },

    // somebody got in first
    buzz(){
      if(!ctx || !on) return;
      duck(BUZZ_LEN + 0.3);
      buzzVoice(ctx, master, ctx.currentTime);
    },
    buzzVoice,

    // recorded sting if one is installed, otherwise three rising bells
    correct(){
      if(!ctx || !on) return;
      if(playClip('correct', 2.2)) return;
      duck(1.1);
      const t = ctx.currentTime;
      [0, 0.14, 0.28].forEach((d,i) => {
        const f = [1046.5, 1318.5, 1568.0][i];
        blip(f, t + d, 0.42, 'sine', 0.5);
        blip(f * 2, t + d, 0.3, 'sine', 0.16);
      });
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

      // and the room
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

    /* The opening title. About six seconds, built to the picture on the TV:
       a drum roll and a rising sweep while the spotlights search, then the
       hit as the name lands, then a bright four-on-the-floor groove with brass
       stabs, a bass line, a sparkly lead and a room clapping, closing on one
       big chord. All synthesised, nothing sampled. */
    gameIntro(){
      if(!ctx || !on) return;
      duck(6.4);
      const t = ctx.currentTime;
      const BEAT = 60 / 126, HIT = 1.43;
      const bus = ctx.createGain();
      const comp = ctx.createDynamicsCompressor();
      comp.threshold.value = -16; comp.knee.value = 24;
      comp.ratio.value = 4; comp.attack.value = 0.004; comp.release.value = 0.25;
      const out = ctx.createGain();
      out.gain.value = 0.7;
      bus.connect(comp); comp.connect(out); out.connect(master);

      const noise = (at, dur, kind, freq, gain, q) => {
        const len = Math.max(1, Math.floor(ctx.sampleRate * dur));
        const buf = ctx.createBuffer(1, len, ctx.sampleRate);
        const d = buf.getChannelData(0);
        for(let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.4);
        const s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
        s.buffer = buf; f.type = kind; f.frequency.value = freq; if(q) f.Q.value = q;
        g.gain.value = gain;
        s.connect(f); f.connect(g); g.connect(bus);
        s.start(at);
      };
      const kick = (at, gain) => {
        const k = ctx.createOscillator(), g = ctx.createGain();
        k.type = 'sine';
        k.frequency.setValueAtTime(150, at);
        k.frequency.exponentialRampToValueAtTime(46, at + 0.22);
        g.gain.setValueAtTime(gain, at);
        g.gain.exponentialRampToValueAtTime(0.0001, at + 0.4);
        k.connect(g); g.connect(bus);
        k.start(at); k.stop(at + 0.45);
      };
      const stab = (freqs, at, dur, gain) => freqs.forEach(freq => {
        const g = ctx.createGain(), f = ctx.createBiquadFilter();
        f.type = 'lowpass';
        f.frequency.setValueAtTime(900, at);
        f.frequency.linearRampToValueAtTime(3600, at + 0.05);
        f.frequency.linearRampToValueAtTime(1500, at + dur);
        g.gain.setValueAtTime(0, at);
        g.gain.linearRampToValueAtTime(gain, at + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, at + dur);
        [-8, 8].forEach(c => {
          const o = ctx.createOscillator();
          o.type = 'sawtooth'; o.frequency.value = freq; o.detune.value = c;
          o.connect(f); o.start(at); o.stop(at + dur + 0.05);
        });
        f.connect(g); g.connect(bus);
      });

      // the build: a snare roll that speeds up and a sweep that climbs
      let x = 0, gap = 0.17;
      while(x < HIT - 0.02){
        noise(t + x, 0.12, 'bandpass', 1900, 0.1 + 0.34 * (x / HIT), 0.8);
        blip(190, t + x, 0.08, 'triangle', 0.08 + 0.12 * (x / HIT), bus);
        x += gap; gap = Math.max(0.045, gap * 0.9);
      }
      const rise = ctx.createBufferSource(), rf = ctx.createBiquadFilter(), rg = ctx.createGain();
      const rl = Math.floor(ctx.sampleRate * HIT), rb = ctx.createBuffer(1, rl, ctx.sampleRate);
      const rd = rb.getChannelData(0);
      for(let i = 0; i < rl; i++) rd[i] = Math.random() * 2 - 1;
      rise.buffer = rb; rf.type = 'bandpass'; rf.Q.value = 1.4;
      rf.frequency.setValueAtTime(400, t);
      rf.frequency.exponentialRampToValueAtTime(7000, t + HIT);
      rg.gain.setValueAtTime(0.02, t);
      rg.gain.linearRampToValueAtTime(0.3, t + HIT);
      rise.connect(rf); rf.connect(rg); rg.connect(bus); rise.start(t);

      // the hit
      const h = t + HIT;
      noise(h, 1.8, 'highpass', 2600, 0.36);
      kick(h, 0.55);
      stab([261.63, 329.63, 392.00, 523.25, 783.99], h, 1.1, 0.15);
      [1046.5, 1318.51, 1567.98, 2093].forEach((f, i) => blip(f, h + 0.05 + i * 0.06, 1.2, 'sine', 0.16, bus));

      // the groove: two bars of C, G, then A minor, F
      const chords = [[261.63, 329.63, 392.0], [246.94, 293.66, 392.0], [220.0, 261.63, 329.63], [220.0, 261.63, 349.23]];
      const roots = [130.81, 98.0, 110.0, 87.31];
      const lead = [
        [523.25, 659.25, 783.99, 1046.5, 783.99, 659.25, 783.99, 1318.51],
        [493.88, 587.33, 783.99, 987.77, 783.99, 587.33, 783.99, 1174.66]
      ];
      for(let b = 0; b < 8; b++){
        const at = h + b * BEAT, bar = Math.floor(b / 4);
        if(b) kick(at, 0.4);
        noise(at + BEAT / 2, 0.05, 'highpass', 7000, 0.12);               // hat on the off-beat
        if(b % 2) noise(at, 0.14, 'bandpass', 1500, 0.3, 0.7);            // clap on 2 and 4
        const root = roots[b >= 4 ? 2 + (b % 4 >= 2 ? 1 : 0) : (b % 4 >= 2 ? 1 : 0)];
        [0, 0.5].forEach(o => blip(o ? root * 2 : root, at + o * BEAT, 0.22, 'sawtooth', 0.15, bus));
        if(b % 2 === 0) stab(chords[b >= 4 ? 2 + (b % 4 >= 2 ? 1 : 0) : (b % 4 >= 2 ? 1 : 0)], at + BEAT * 0.5, 0.2, 0.07);
        const run = lead[bar];
        for(let i = 0; i < 2; i++){
          const n = run[(b % 4) * 2 % 8 + i] || run[i];
          blip(n, at + i * BEAT / 2, 0.26, 'square', 0.055, bus);
          blip(n * 2, at + i * BEAT / 2, 0.18, 'sine', 0.05, bus);
        }
      }
      // glitter sprinkled over the top
      const pent = [1046.5, 1174.66, 1318.51, 1567.98, 1760.0, 2093.0, 2349.32, 2637.02];
      for(let i = 0; i < 22; i++)
        blip(pent[(i * 5 + 3) % pent.length], h + 0.2 + i * 0.17 + (i % 3) * 0.03, 0.5, 'sine', 0.05 + (i % 4) * 0.012, bus);

      // the finish: one big chord and a cymbal
      const e = h + 8 * BEAT;
      noise(e, 1.4, 'highpass', 3000, 0.3);
      kick(e, 0.5);
      stab([261.63, 329.63, 392.0, 523.25, 659.25, 1046.5], e, 0.8, 0.15);
      [2093, 2637.02, 3135.96, 4186].forEach((f, i) => blip(f, e + i * 0.05, 0.7, 'sine', 0.09, bus));

      // and the room, clapping along
      const room = crowd();
      if(room){
        const s = ctx.createBufferSource(), hp = ctx.createBiquadFilter(),
              lp = ctx.createBiquadFilter(), g = ctx.createGain();
        s.buffer = room;
        hp.type = 'highpass'; hp.frequency.value = 400;
        lp.type = 'lowpass'; lp.frequency.value = 5500;
        g.gain.setValueAtTime(0.0001, h);
        g.gain.exponentialRampToValueAtTime(1.1, h + 0.5);
        g.gain.setValueAtTime(1.1, e);
        g.gain.linearRampToValueAtTime(0, e + 0.9);
        s.connect(hp); hp.connect(lp); lp.connect(g); g.connect(bus);
        s.start(h);
      }
    },

    // the card between rounds: a short rising sting, no crowd
    roundIntro(){
      if(!ctx || !on) return;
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

    // soft chime when a round ends without the board being cleared
    roundEnd(){
      if(!ctx || !on) return;
      duck(1.6);
      const t = ctx.currentTime;
      [523.25, 659.25, 783.99, 1046.5].forEach((f,i) =>
        blip(f, t + i * 0.09, 0.8, 'sine', 0.34));
    }
  };
})();
