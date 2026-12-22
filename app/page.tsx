import { Shelf } from '@/components/brew/Shelf';
import { Plate } from '@/components/field/Plate';
import { Illustration } from '@/components/brew/Illustration';
import { getRecipe } from '@/lib/content/recipes';
import Link from 'next/link';
import { Sprout, ArrowUpRight } from 'lucide-react';

const stops = [
  [
    'cherry',
    'Why is a coffee bean a seed?',
    'Open a cherry and follow it through drying and roasting.',
    '/levels/1',
    'Read chapter one',
  ],
  [
    'grinder',
    'Why does my cup taste sour?',
    'Move the grind dial and see how the same pour can taste different.',
    '/lab',
    'Try the lab',
  ],
  [
    'cup',
    'Which flavors do I like?',
    'Five small choices to find a coffee to try next.',
    '/quiz',
    'Take the taste quiz',
  ],
] as const;

export default function HomePage() {
  return (
    <main className="brew-shell front">
      <section className="morning">
        <div>
          <span className="brew-tag">
            <Sprout size={20} /> An interactive field guide
          </span>
          <h1>
            Coffee, from
            <br />
            <em>seed to sip.</em>
          </h1>
          <p>
            Follow a pour in the forest, from the first bloom to the last drop. Or start with the
            little red fruit that makes it all possible.
          </p>
          <div className="morning-actions">
            <Link prefetch={false} className="primary-brew" href="/recipes/glass-pour-over">
              Brew with me <ArrowUpRight size={18} />
            </Link>
            <Link prefetch={false} href="/levels/1">
              Start learning →
            </Link>
          </div>
        </div>
        <Link prefetch={false} className="morning-picture" href="/recipes/glass-pour-over">
          <Illustration id="glass-pour-over" stage="Second pour" landscape />
          <span>
            Glass pour-over · 5 min <ArrowUpRight size={16} />
          </span>
        </Link>
      </section>

      <div className="brew-line front-shelf">
        <h2>Pick a brew</h2>
        <Link prefetch={false} href="/recipes">
          All recipes →
        </Link>
      </div>
      <Shelf items={['espresso', 'french-press', 'iced-phin'].map((id) => getRecipe(id)!)} />

      <section id="curriculum" className="field-stops">
        <div>
          <span className="brew-tag">From the field guide</span>
          <h2>Curious about your cup?</h2>
          <Link href="/levels">All chapters →</Link>
        </div>
        <div>
          {stops.map(([subject, title, copy, href, action]) => (
            <Link prefetch={false} href={href} key={href}>
              <Plate subject={subject} />
              <div>
                <h3>{title}</h3>
                <p>{copy}</p>
                <span>{action} →</span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
