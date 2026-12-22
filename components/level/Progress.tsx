'use client';

import { useEffect, useState, useSyncExternalStore } from 'react';
import Link from 'next/link';
import { Check, Circle } from 'lucide-react';
import { trackLevelView } from '@/lib/utils/analytics';

const key = 'completedLevels';
const eventName = 'chapter-update';
function subscribe(update: () => void) {
  window.addEventListener('storage', update);
  window.addEventListener(eventName, update);
  return () => {
    window.removeEventListener('storage', update);
    window.removeEventListener(eventName, update);
  };
}
function read() {
  try {
    return localStorage.getItem(key) || '[]';
  } catch {
    return '[]';
  }
}
function useProgress(total: number) {
  const value = useSyncExternalStore(subscribe, read, () => '[]');
  try {
    const ids: unknown = JSON.parse(value);
    if (Array.isArray(ids))
      return Array.from({ length: total }, (_, i) => i + 1).filter((n) => ids.includes(n));
  } catch {
    /* A damaged save should never block a chapter. */
  }
  return [];
}
export function Bookmark({ total }: { total: number }) {
  const done = useProgress(total);
  const next = Array.from({ length: total }, (_, i) => i + 1).find((n) => !done.includes(n));
  return (
    <div className="bookmark">
      <span>
        {done.length} of {total} chapters complete
      </span>
      <progress max={total} value={done.length} aria-label="Chapter progress" />
      <Link prefetch={false} href={next ? '/levels/' + next : '/recipes'}>
        {!next ? 'Choose a brew' : done.length ? 'Continue reading' : 'Begin chapter one'} →
      </Link>
    </div>
  );
}
export function MarkChapter({ id, total, title }: { id: number; total: number; title: string }) {
  const done = useProgress(total);
  const [error, setError] = useState(false);
  const marked = done.includes(id);
  useEffect(() => {
    trackLevelView(id, title);
  }, [id, title]);
  function toggle() {
    try {
      localStorage.setItem(
        key,
        JSON.stringify(marked ? done.filter((n) => n !== id) : [...done, id]),
      );
      window.dispatchEvent(new Event(eventName));
      setError(false);
    } catch {
      setError(true);
    }
  }
  return (
    <div className="mark-chapter">
      <button onClick={toggle} aria-pressed={marked}>
        {marked ? <Check size={18} /> : <Circle size={18} />}
        {marked ? 'Chapter complete' : 'Mark chapter complete'}
      </button>
      <small role="status">
        {error
          ? 'Progress could not be saved. You can still read every chapter.'
          : 'Progress stays on this device.'}
      </small>
    </div>
  );
}
