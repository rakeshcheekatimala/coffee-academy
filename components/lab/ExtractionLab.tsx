'use client';
import { useState } from 'react';
import Link from 'next/link';
import { RotateCcw } from 'lucide-react';
import { Illustration } from '@/components/brew/Illustration';
import { calculateExtraction, defaultLabSettings, type LabSettings } from './extractionModel';
import './lab.css';

const controls: Array<{
  key: keyof LabSettings;
  label: string;
  min: number;
  max: number;
  step: number;
  suffix: string;
}> = [
  { key: 'grind', label: 'Grind size', min: 1, max: 10, step: 0.1, suffix: '' },
  { key: 'temperature', label: 'Water temp', min: 88, max: 99, step: 1, suffix: ' °C' },
  { key: 'ratio', label: 'Brew ratio', min: 12, max: 19, step: 0.5, suffix: '' },
  { key: 'bloom', label: 'Bloom', min: 0, max: 60, step: 5, suffix: 's' },
  { key: 'pourSpeed', label: 'Pour speed', min: 1, max: 10, step: 0.1, suffix: '' },
  { key: 'brewTime', label: 'Brew time', min: 90, max: 300, step: 5, suffix: 's' },
];

const recipes: Array<{ name: string; description: string; settings: LabSettings }> = [
  {
    name: 'Balanced',
    description: 'A balanced starting point for medium roasts.',
    settings: defaultLabSettings,
  },
  {
    name: 'Bright',
    description: 'Coarser and lighter for fruit-forward coffees.',
    settings: {
      grind: 6.9,
      temperature: 91,
      ratio: 17.5,
      bloom: 45,
      pourSpeed: 4.6,
      brewTime: 185,
    },
  },
  {
    name: 'Rich',
    description: 'Finer grounds and longer contact.',
    settings: { grind: 3.6, temperature: 96, ratio: 14, bloom: 30, pourSpeed: 6.8, brewTime: 235 },
  },
];

export function ExtractionLab() {
  const [settings, setSettings] = useState(defaultLabSettings);
  const metrics = calculateExtraction(settings);
  function slider({ key, label, min, max, step, suffix }: (typeof controls)[number]) {
    const value = settings[key];
    const display =
      key === 'ratio' ? '1 : ' + value + ' · ' + 15 * value + ' g water' : value + suffix;
    return (
      <label key={key} className="dial">
        <span>
          {label}
          <b>{display}</b>
        </span>
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          aria-label={label}
          aria-valuetext={display}
          value={value}
          data-testid={'control-' + key}
          onChange={(e) => setSettings({ ...settings, [key]: Number(e.target.value) })}
        />
        {key === 'grind' && (
          <small>
            <span>Fine</span>
            <span>Coarse</span>
          </small>
        )}
        {key === 'pourSpeed' && (
          <small>
            <span>Slow</span>
            <span>Fast</span>
          </small>
        )}
      </label>
    );
  }
  return (
    <main className="brew-shell lab">
      <div className="brew-heading">
        <div>
          <span className="brew-tag">The brew lab · 15 g pour-over</span>
          <h1>Play with extraction</h1>
        </div>
        <p>
          Slide the grind toward coarse. Watch the grounds change, then try to bring the cup back
          into balance.
        </p>
      </div>
      <div className="lab-workbench">
        <section className="lab-print" aria-label="Simulated pour-over">
          <Illustration
            id="glass-pour-over"
            stage="Second pour"
            landscape
            simulation={{
              grind: settings.grind,
              ratio: settings.ratio,
              strength: metrics.extraction,
              speed: settings.pourSpeed,
            }}
          />
          <div className="balance-scale">
            <div>
              <span>Sharp</span>
              <span>Balanced</span>
              <span>Bitter</span>
            </div>
            <div className="balance-track">
              <i style={{ left: ((metrics.extraction - 12) / 15) * 100 + '%' }} />
            </div>
          </div>
          <div className="lab-result" aria-live="polite">
            <span className="brew-tag" data-testid="extraction-value">
              {metrics.cup} · {metrics.extraction.toFixed(1)}% simulated extraction
            </span>
            <h2>{metrics.headline}</h2>
            <p>{metrics.guidance}</p>
          </div>
        </section>
        <section className="dials" aria-label="Brew settings">
          <div className="brew-line">
            <h2>Adjust your brew</h2>
            <button type="button" onClick={() => setSettings(defaultLabSettings)}>
              <RotateCcw size={16} /> Reset
            </button>
          </div>
          <div className="presets">
            {recipes.map((r) => (
              <button
                key={r.name}
                title={r.description}
                aria-pressed={controls.every((c) => settings[c.key] === r.settings[c.key])}
                onClick={() => setSettings(r.settings)}
              >
                {r.name}
              </button>
            ))}
          </div>
          {controls.slice(0, 3).map(slider)}
          <details>
            <summary>Bloom, pour speed & time</summary>
            {controls.slice(3).map(slider)}
          </details>
          <p className="lab-note">
            This is a practice model. Your beans, grinder and water will change the real result.
            Check by taste.
          </p>
          <Link prefetch={false} className="primary-brew" href="/recipes/glass-pour-over">
            Brew a glass pour-over →
          </Link>
        </section>
      </div>
      <section className="taste-meters">
        <div>
          <h2>In the cup</h2>
          <p>Relative flavors in this simulation</p>
          <Link href="/levels/3">How extraction works →</Link>
        </div>
        <div>
          {(['sweetness', 'acidity', 'body', 'clarity', 'bitterness'] as const).map((key) => (
            <label key={key}>
              {key}
              <meter min={0} max={100} value={Math.round(metrics[key])} />
            </label>
          ))}
        </div>
      </section>
    </main>
  );
}
