'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Expand, Minimize, RotateCcw } from 'lucide-react';
import type { RecipeStep } from '@/lib/types';
import { trackRecipeView } from '@/lib/utils/analytics';
import { Illustration } from './Illustration';
import { Ambience } from './Ambience';

function Clock() {
  const [start, setStart] = useState<number | null>(null);
  const [elapsed, setElapsed] = useState(0);
  useEffect(() => {
    if (start === null) return;
    const update = () => setElapsed(Date.now() - start);
    const interval = window.setInterval(update, 250);
    document.addEventListener('visibilitychange', update);
    return () => {
      window.clearInterval(interval);
      document.removeEventListener('visibilitychange', update);
    };
  }, [start]);
  const seconds = Math.floor(elapsed / 1000);
  return (
    <div className="brew-clock">
      <span role="timer" aria-label="Elapsed time">
        {Math.floor(seconds / 60)}:{String(seconds % 60).padStart(2, '0')}
      </span>
      <button
        onClick={() => {
          if (start !== null) {
            setElapsed(Date.now() - start);
            setStart(null);
          } else setStart(Date.now() - elapsed);
        }}
      >
        {start !== null ? 'Pause' : elapsed ? 'Resume' : 'Start timer'}
      </button>
      <button
        aria-label="Reset timer"
        onClick={() => {
          setElapsed(0);
          setStart(null);
        }}
      >
        <RotateCcw size={17} />
      </button>
    </div>
  );
}

type Props = { id: string; title: string; category: string; steps: RecipeStep[]; labels: string[] };

export function Guide({ id, title, category, steps, labels }: Props) {
  const [index, setIndex] = useState(0);
  const [focus, setFocus] = useState(false);
  const [paused, setPaused] = useState(false);
  const container = useRef<HTMLElement>(null);
  const expand = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    trackRecipeView(id, title, category);
  }, [id, title, category]);
  useEffect(() => {
    if (!focus) return;
    const el = container.current!;
    const outside: HTMLElement[] = [];
    for (let node: HTMLElement | null = el; node && node !== document.body; node = node.parentElement) {
      for (const child of node.parentElement!.children) {
        if (child !== node && child instanceof HTMLElement && !child.inert) {
          child.inert = true;
          outside.push(child);
        }
      }
    }
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const button = expand.current;
    button?.focus();
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setFocus(false);
      if (e.key !== 'Tab') return;
      // The mixer can open and the step controls can change while focused.
      const stops = Array.from(
        el.querySelectorAll<HTMLElement>('button:enabled, summary, input:enabled'),
      ).filter(
        (control) =>
          control.offsetWidth > 0 &&
          control.offsetHeight > 0 &&
          !control.closest('details:not([open]) fieldset'),
      );
      const first = stops[0];
      const last = stops.at(-1);
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last?.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first?.focus();
      }
    };
    document.addEventListener('keydown', handleKey);
    return () => {
      for (const element of outside) element.inert = false;
      document.body.style.overflow = overflow;
      document.removeEventListener('keydown', handleKey);
      button?.focus();
    };
  }, [focus]);

  const step = steps[index];
  const label = labels[index];
  return (
    <>
      <section
        id="brew"
        ref={container}
        className={'brew-player' + (focus ? ' immersive' : '') + (paused ? ' paused' : '')}
        role={focus ? 'dialog' : 'region'}
        aria-modal={focus || undefined}
        aria-label={title + ' brew guide'}
      >
        <div className="brew-stage">
          <Illustration id={id} stage={label} landscape />
          <button
            className="expand"
            ref={expand}
            onClick={() => setFocus(!focus)}
            aria-label={focus ? 'Exit full screen' : 'Full screen'}
          >
            {focus ? <Minimize size={19} /> : <Expand size={19} />}
          </button>
          <button className="motion-toggle" onClick={() => setPaused(!paused)}>
            {paused ? 'Resume motion' : 'Pause motion'}
          </button>
        </div>
        <div className="brew-panel">
          <div className="brew-line">
            <span className="brew-tag">
              Step {index + 1} of {steps.length}
            </span>
            <Clock />
          </div>
          <div className="ticks" aria-hidden="true">
            {steps.map((s, i) => (
              <span key={s.step} className={i <= index ? 'lit' : ''} />
            ))}
          </div>
          <div className="instruction" aria-live="polite" aria-atomic="true">
            <h2>{label}</h2>
            <p>{step.instruction}</p>
            {step.duration && <strong>{step.duration}</strong>}
          </div>
          <div className="brew-line">
            <button className="quiet" disabled={index === 0} onClick={() => setIndex(index - 1)}>
              <ArrowLeft size={17} /> Previous
            </button>
            <button className="primary-brew" onClick={() => setIndex((index + 1) % steps.length)}>
              {index === steps.length - 1 ? 'Start again' : 'Next step'} <ArrowRight size={17} />
            </button>
          </div>
          <Ambience />
        </div>
      </section>
      <section className="brew-list">
        <h2>All steps</h2>
        <ol>
          {steps.map((item, i) => (
            <li key={item.step}>
              <a
                href="#brew"
                aria-current={i === index ? 'step' : undefined}
                onClick={() => setIndex(i)}
              >
                <span>{String(i + 1).padStart(2, '0')}</span>
                <div>
                  <h3>{labels[i]}</h3>
                  <p>{item.instruction}</p>
                </div>
                <ArrowRight size={18} />
              </a>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}
