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
     office phone rather than an old bell. One unbroken ring of about two and a
     half seconds, low and warm. It flips between two notes sixteen times a second, which
     is what makes it trill, with a soft square wave under the sine to give
     it that small-speaker edge. Not any brand's ringtone, just the generic
     sound. Takes any context, so the same voice can be rendered offline. */
  const BUZZ_LEN = 3;
  const RINGS = [[0, 2.5]];                    // start, length: one ring, no gap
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

  /* The wrong answer: "eeeeeeeeenk!", an electric analog buzzer held for two
     seconds. Built from scratch, not a copy of any show's buzzer.
     - The buzz: sawtooth and square on one note, a few cents apart, through
       a hard clipper, so it is all edges like a relay buzzer.
     - The "eee": boosts where the human ear hears an ee vowel (about 2.3 and
       3 kHz), and the low end cut away, so it sounds nasal and piercing.
     - The "electric": the volume ripples a little at 120 Hz, the hum of
       mains power under the buzz.
     - The "nk!": the last few hundredths of a second drop in pitch and the
       sound stops dead instead of fading. */
  const WRONG_LEN = 2.0;
  function wrongVoice(c, dest, t){
    const end = t + WRONG_LEN, f = 392;

    const drive = c.createWaveShaper();
    const curve = new Float32Array(1024);
    for(let i = 0; i < curve.length; i++){
      const x = i / (curve.length - 1) * 2 - 1;
      curve[i] = Math.tanh(x * 6);
    }
    drive.curve = curve;
    const low = c.createBiquadFilter();
    low.type = 'highpass'; low.frequency.value = 300;
    const ee1 = c.createBiquadFilter();
    ee1.type = 'peaking'; ee1.frequency.value = 2300; ee1.Q.value = 4; ee1.gain.value = 12;
    const ee2 = c.createBiquadFilter();
    ee2.type = 'peaking'; ee2.frequency.value = 3000; ee2.Q.value = 5; ee2.gain.value = 8;
    const top = c.createBiquadFilter();
    top.type = 'lowpass'; top.frequency.value = 6000;

    // the mains hum riding on the volume
    const hum = c.createGain();
    hum.gain.value = 0.85;
    const lfo = c.createOscillator(), depth = c.createGain();
    lfo.frequency.value = 120;
    depth.gain.value = 0.15;
    lfo.connect(depth); depth.connect(hum.gain);

    const out = c.createGain();
    out.gain.setValueAtTime(0, t);
    out.gain.linearRampToValueAtTime(0.18, t + 0.006);    // hits at once
    out.gain.setValueAtTime(0.18, end - 0.012);
    out.gain.linearRampToValueAtTime(0, end);             // and stops dead

    drive.connect(low); low.connect(ee1); ee1.connect(ee2); ee2.connect(top);
    top.connect(hum); hum.connect(out); out.connect(dest);

    [['sawtooth', 0.5, 0], ['square', 0.35, 7]].forEach(([type, gain, cents]) => {
      const o = c.createOscillator(), g = c.createGain();
      o.type = type;
      o.detune.value = cents;
      o.frequency.setValueAtTime(f, t);
      o.frequency.setValueAtTime(f, end - 0.07);
      o.frequency.exponentialRampToValueAtTime(f * 0.82, end);   // the "nk"
      g.gain.value = gain;
      o.connect(g); g.connect(drive);
      o.start(t); o.stop(end + 0.01);
    });
    lfo.start(t); lfo.stop(end + 0.01);
  }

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
