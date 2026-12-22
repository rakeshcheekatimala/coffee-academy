'use client';

import { useState, useSyncExternalStore } from 'react';
import Link from 'next/link';
import { MapPin } from 'lucide-react';

export const regions = {
  world: ['Worldwide', 'Glass pour-over', 'glass-pour-over', 'Double espresso', 'espresso'],
  SG: ['Singapore', 'Kopi at home', 'kopi', 'Iced latte', 'iced-latte'],
  MY: ['Malaysia', 'Kopi at home', 'kopi', 'Iced latte', 'iced-latte'],
  VN: ['Vietnam', 'Vietnamese iced coffee', 'iced-phin', 'Kopi at home', 'kopi'],
  IT: ['Italy', 'Double espresso', 'espresso', 'Cappuccino', 'cappuccino'],
  US: ['United States', 'Classic drip', 'beginner-drip', 'Cold brew', 'cold-brew'],
  AU: ['Australia', 'Latte', 'basic-latte', 'Double espresso', 'espresso'],
  JP: ['Japan', 'Cone pour-over', 'v60-pour-over', 'Iced latte', 'iced-latte'],
  FR: ['France', 'French press', 'french-press', 'Double espresso', 'espresso'],
} as const;

type Region = keyof typeof regions;
const zones: Record<string, Region> = {
  'Asia/Singapore': 'SG',
  'Asia/Kuala_Lumpur': 'MY',
  'Asia/Saigon': 'VN',
  'Asia/Ho_Chi_Minh': 'VN',
  'Europe/Rome': 'IT',
  'Europe/Paris': 'FR',
  'Asia/Tokyo': 'JP',
  'America/Los_Angeles': 'US',
  'America/New_York': 'US',
  'America/Chicago': 'US',
  'America/Denver': 'US',
};
function known(value: string | null | undefined): value is Region {
  return !!value && Object.hasOwn(regions, value);
}
export function suggest(zone: string, language: string): Region {
  if (zones[zone]) return zones[zone];
  if (zone.startsWith('Australia/')) return 'AU';
  try {
    const region = new Intl.Locale(language).region;
    return known(region) ? region : 'world';
  } catch {
    return 'world';
  }
}
const key = 'academy-region';
function snapshot() {
  try {
    const saved = localStorage.getItem(key);
    if (known(saved)) return saved;
  } catch {
    /* Local storage is optional. */
  }
  return suggest(Intl.DateTimeFormat().resolvedOptions().timeZone, navigator.language);
}
function subscribe(callback: () => void) {
  window.addEventListener('storage', callback);
  window.addEventListener('country-change', callback);
  return () => {
    window.removeEventListener('storage', callback);
    window.removeEventListener('country-change', callback);
  };
}

export function RegionPicks() {
  const [manual, setManual] = useState<Region>();
  const detected = useSyncExternalStore(subscribe, snapshot, () => 'world' as const);
  const region = manual ?? detected;
  const [, first, a, second, b] = regions[region];
  return (
    <section className="local-brew" aria-label="Regional suggestions">
      <div>
        <MapPin size={18} />
        <label>
          Ideas for{' '}
          <select
            aria-label="Choose country"
            value={region}
            onChange={(event) => {
              if (known(event.target.value)) setManual(event.target.value);
              try {
                localStorage.setItem(key, event.target.value);
              } catch {
                /* Storage can be disabled. */
              }
              window.dispatchEvent(new Event('country-change'));
            }}
          >
            {Object.entries(regions).map(([code, [name]]) => (
              <option key={code} value={code}>
                {name}
              </option>
            ))}
          </select>
        </label>
      </div>
      <div>
        <Link prefetch={false} href={'/recipes/' + a}>
          {first} ↗
        </Link>
        <Link prefetch={false} href={'/recipes/' + b}>
          {second} ↗
        </Link>
      </div>
      <small>Suggested from your time zone or language. Choose Worldwide to opt out.</small>
    </section>
  );
}
