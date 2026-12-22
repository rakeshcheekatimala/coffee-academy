'use client';

import { useEffect, useRef, useState } from 'react';
import { AudioLines, Pause, Play } from 'lucide-react';
import type { createSoundscape, Layer, Mix } from './soundscape';

const labels: Record<Layer, string> = {
  rain: 'Rain',
  forest: 'Forest',
  ocean: 'Ocean waves',
  drip: 'Coffee drips',
  lofi: 'Lo-fi piano',
};

export function Ambience() {
  const [mix, setMix] = useState<Mix>({ rain: 38, forest: 35, ocean: 0, drip: 25, lofi: 42 });
  const [status, setStatus] = useState<'idle' | 'loading' | 'playing' | 'error'>('idle');
  const engine = useRef<ReturnType<typeof createSoundscape> | null>(null);
  const generation = useRef(0);
  useEffect(
    () => () => {
      generation.current++;
      engine.current?.close();
    },
    [],
  );

  async function toggle() {
    const id = ++generation.current;
    if (engine.current) {
      engine.current.close();
      engine.current = null;
      setStatus('idle');
      return;
    }
    setStatus('loading');
    try {
      const { createSoundscape } = await import('./soundscape');
      if (generation.current !== id) return;
      const sound = createSoundscape();
      engine.current = sound;
      sound.mix(mix);
      await sound.play();
      if (generation.current === id) setStatus('playing');
      else sound.close();
    } catch {
      if (generation.current !== id) return;
      engine.current?.close();
      engine.current = null;
      setStatus('error');
    }
  }
  const playing = status === 'playing';
  return (
    <div className="ambience">
      <button type="button" className="listen" disabled={status === 'loading'} onClick={toggle}>
        {playing ? <Pause size={16} /> : <Play size={16} />}
        {playing ? 'Stop sounds' : status === 'loading' ? 'Loading…' : 'Play sounds'}
      </button>
      <details>
        <summary>
          <AudioLines size={18} /> Mix
        </summary>
        <fieldset disabled={status === 'loading'}>
          <legend>Forest café</legend>
          {(Object.keys(labels) as Layer[]).map((key) => (
            <label key={key}>
              <span>{labels[key]}</span>
              <input
                type="range"
                value={mix[key]}
                onChange={(event) => {
                  const values = { ...mix, [key]: event.target.valueAsNumber };
                  setMix(values);
                  engine.current?.mix(values);
                }}
              />
            </label>
          ))}
        </fieldset>
      </details>
      {status === 'error' && (
        <span role="alert">Audio unavailable. Check your audio output and try again.</span>
      )}
    </div>
  );
}
