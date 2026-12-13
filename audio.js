/* All sound is synthesised with Web Audio — no files, nothing to license.
   A looping quiz-bee bed, a ding-ding-ding for right answers, a buzzer for wrong.
   Browsers block audio until someone interacts, so start() must run from a tap. */

const Sound = (() => {
  let ctx = null, master = null, musicGain = null, timer = null, step = 0, nextTime = 0;
  let on = true, started = false;

  /* Recorded effects, when they exist. Drop an mp3 at one of these paths and it
     is used instead of the synthesised version; miss one and the synth covers it.
     The right-answer sound stays synthesised by choice. */
  const CLIPS = { wrong: 'sfx/wrong.mp3' };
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

    // recorded clip if installed, otherwise a chiptune "lost a life" slide
    wrong(){
      if(!ctx || !on) return;
      if(playClip('wrong', 1.8)) return;
      duck(1.5);
      const t = ctx.currentTime;
      const notes = [392.00, 349.23, 293.66, 196.00];   // G F D G, falling
      notes.forEach((f, i) => {
        const at = t + i * 0.11;
        const o = ctx.createOscillator();
        const g = ctx.createGain();
        o.type = 'square';
        o.frequency.setValueAtTime(f, at);
        // slide down into the last note, the way an NES death jingle does
        if(i === notes.length - 1) o.frequency.exponentialRampToValueAtTime(f * 0.6, at + 0.45);
        g.gain.setValueAtTime(0, at);
        g.gain.linearRampToValueAtTime(0.22, at + 0.01);
        g.gain.setValueAtTime(0.22, at + (i === notes.length - 1 ? 0.3 : 0.08));
        g.gain.exponentialRampToValueAtTime(0.0001, at + (i === notes.length - 1 ? 0.55 : 0.1));
        o.connect(g); g.connect(master);
        o.start(at); o.stop(at + 0.7);
      });
    },

    // soft chime when the board is cleared or the round ends
    roundEnd(){
      if(!ctx || !on) return;
      duck(1.6);
      const t = ctx.currentTime;
      [523.25, 659.25, 783.99, 1046.5].forEach((f,i) =>
        blip(f, t + i * 0.09, 0.8, 'sine', 0.34));
    }
  };
})();
