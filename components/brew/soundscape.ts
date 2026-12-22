// All sounds are synthesized locally. The transport uses audio time, independent of the brew timer.
export type Layer = 'rain' | 'forest' | 'ocean' | 'drip' | 'lofi';
export type Mix = Record<Layer, number>;

export function createSoundscape() {
  const ctx = new AudioContext();
  const master = ctx.createGain();
  master.gain.value = 0;
  master.connect(ctx.destination);
  const bus = () => {
    const gain = ctx.createGain();
    gain.gain.value = 0;
    gain.connect(master);
    return gain;
  };
  const layers = { rain: bus(), forest: bus(), ocean: bus(), drip: bus(), lofi: bus() };
  function mix(values: Mix) {
    for (const key of Object.keys(layers) as Layer[]) {
      layers[key].gain.setTargetAtTime(values[key] / 100, ctx.currentTime, 0.08);
    }
  }

  // Independent noise beds with slow gain modulation.
  function wind(key: Layer, cutoff: number, depth: number, period: number, volume: number) {
    const noise = ctx.createBuffer(1, ctx.sampleRate * 3, ctx.sampleRate);
    const samples = noise.getChannelData(0);
    for (let i = 0; i < samples.length; i++) samples[i] = Math.random() * 2 - 1;
    const source = ctx.createBufferSource();
    source.buffer = noise;
    source.loop = true;
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = cutoff;
    const swell = ctx.createGain();
    swell.gain.value = volume;
    const lfo = ctx.createOscillator();
    lfo.frequency.value = 1 / period;
    const range = ctx.createGain();
    range.gain.value = volume * depth;
    lfo.connect(range).connect(swell.gain);
    source.connect(filter).connect(swell).connect(layers[key]);
    source.start();
    lfo.start();
  }
  wind('rain', 6200, 0.12, 5.5, 0.13);
  wind('forest', 850, 0.34, 7.2, 0.22);
  wind('ocean', 1350, 0.88, 9, 0.28);
  wind('ocean', 380, 0.68, 8.4, 0.23);

  function tone(
    layer: Layer,
    t: number,
    hz: number,
    end: number,
    length: number,
    volume: number,
    attack = 0.012,
  ) {
    const osc = ctx.createOscillator();
    const envelope = ctx.createGain();
    osc.frequency.setValueAtTime(hz, t);
    osc.frequency.exponentialRampToValueAtTime(end, t + length);
    envelope.gain.setValueAtTime(0, t);
    envelope.gain.linearRampToValueAtTime(volume, t + attack);
    envelope.gain.exponentialRampToValueAtTime(0.0001, t + length);
    osc.connect(envelope).connect(layers[layer]);
    osc.start(t);
    osc.stop(t + length);
  }
  const chords = [
    [146.83, 220, 277.18, 369.99],
    [138.59, 207.65, 246.94, 329.63],
    [123.47, 185, 220, 293.66],
    [110, 164.81, 207.65, 246.94],
  ];
  let beat = 0;
  let next = ctx.currentTime + 0.05;
  function schedule() {
    next = Math.max(ctx.currentTime, next);
    while (next < ctx.currentTime + 0.45) {
      const chord = chords[Math.floor(beat / 8) % chords.length];
      if (beat % 8 === 0) {
        chord.forEach((pitch, i) => {
          const t = next + i * 0.045;
          tone('lofi', t, pitch, pitch * 0.997, 4.1, 0.078, 0.08);
          tone('lofi', t, pitch * 2, pitch * 1.998, 1.5, 0.016);
        });
        tone('lofi', next, chord[0] / 2, chord[0] / 2, 3.6, 0.12, 0.08);
      }
      if (beat % 4 === 0) tone('lofi', next, 112, 42, 0.38, 0.12);
      if (beat % 8 === 5) tone('lofi', next + 0.04, chord[2] * 2, chord[2] * 2, 1.3, 0.055);
      if (Math.random() < 0.38) {
        const pitch = 370 + Math.random() * 200;
        tone('drip', next + Math.random() * 0.22, pitch, pitch * 2.7, 0.128, 0.14, 0.004);
      }
      if (beat % 29 === 6) {
        tone('forest', next, 1600, 2350, 0.3, 0.027, 0.07);
        tone('forest', next + 0.31, 2150, 1740, 0.23, 0.023, 0.045);
      }
      beat++;
      next += 60 / 144;
    }
  }
  let interval: number | undefined;
  let closed = false;
  return {
    mix,
    async play() {
      // Without an output device Firefox can leave resume() pending indefinitely.
      let timeout: number | undefined;
      try {
        await Promise.race([
          ctx.resume(),
          new Promise<never>((_, reject) => {
            timeout = window.setTimeout(() => reject(Error('Audio startup timed out')), 8000);
          }),
        ]);
      } finally {
        window.clearTimeout(timeout);
      }
      if (closed || ctx.state !== 'running') throw Error('Audio unavailable');
      schedule();
      interval = window.setInterval(schedule, 200);
      master.gain.setTargetAtTime(0.48, ctx.currentTime, 0.18);
    },
    close() {
      if (closed) return;
      closed = true;
      window.clearInterval(interval);
      if (ctx.state !== 'running') {
        void ctx.close();
        return;
      }
      master.gain.setTargetAtTime(0, ctx.currentTime, 0.025);
      window.setTimeout(() => void ctx.close(), 150);
    },
  };
}
