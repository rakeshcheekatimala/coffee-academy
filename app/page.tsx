import { Shelf } from '@/components/brew/Shelf';
import { RegionPicks } from '@/components/brew/Region';
import { Illustration } from '@/components/brew/Illustration';
import { getRecipe } from '@/lib/content/recipes';
import Link from 'next/link';
import { Sprout, ArrowUpRight, BookOpen, FlaskConical, Gauge, Layers3 } from 'lucide-react';

const curriculum = [
  {
    number: '01',
    title: 'Origin',
    description: 'Understand variety, altitude, processing, and why place changes the cup.',
    href: '/levels/1',
  },
  {
    number: '02',
    title: 'Roast',
    description: 'Read roast development without reducing coffee to light, medium, or dark.',
    href: '/articles/why-roast-levels-matter',
  },
  {
    number: '03',
    title: 'Extraction',
    description: 'Control grind, ratio, water, and time with a repeatable brewing method.',
    href: '/lab',
  },
  {
    number: '04',
    title: 'Taste',
    description: 'Build a useful sensory vocabulary and make better decisions in the cup.',
    href: '/levels/5',
  },
];

const library = [
  {
    title: 'How extraction works',
    meta: 'Technique · 6 min',
    href: '/articles/the-science-of-extraction',
  },
  {
    title: 'A single-cup cone pour-over',
    meta: 'Recipe · 4 min',
    href: '/recipes/v60-pour-over',
  },
  {
    title: 'How grind size changes the cup',
    meta: 'Science · 8 min',
    href: '/lab',
  },
];

export default function HomePage() {
  return (
    <main className="home-page">
      <div className="brew-shell front">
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
              Discover what shapes the flavor of your coffee. Then make a cup, one gentle step at a time.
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
        <RegionPicks />
        <div className="brew-line">
          <h2>Pick a brew</h2>
          <Link prefetch={false} href="/recipes">
            All recipes →
          </Link>
        </div>
        <Shelf items={['espresso', 'french-press', 'iced-phin'].map((id) => getRecipe(id)!)} />
      </div>

      <section id="curriculum" className="curriculum-section page-shell">
        <div className="section-heading">
          <p className="eyebrow">
            <span /> The curriculum
          </p>
          <h2>
            Follow the bean
            <br />
            from farm to cup.
          </h2>
          <p>
            Four connected disciplines. Clear explanations, useful experiments, and enough theory to know
            why your brew changed.
          </p>
        </div>

        <div className="curriculum-list">
          {curriculum.map((item) => (
            <Link prefetch={false} className="curriculum-item" href={item.href} key={item.number}>
              <span className="curriculum-number">{item.number}</span>
              <div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
              <ArrowUpRight aria-hidden="true" />
            </Link>
          ))}
        </div>
      </section>

      <section className="feature-section page-shell" aria-labelledby="feature-title">
        <Link prefetch={false} className="feature-story" href="/lab">
          <div className="feature-story-topline">
            <span>Interactive study</span>
            <span>02 / Extraction</span>
          </div>
          <div className="feature-story-icon" aria-hidden="true">
            <Gauge />
          </div>
          <div>
            <p className="feature-kicker">The Brew Lab</p>
            <h2 id="feature-title">Extraction without guesswork.</h2>
            <p>
              Change grind size, temperature, ratio, and time. See what each variable does before you
              waste another good bag.
            </p>
            <span className="feature-action">
              Enter the lab <ArrowUpRight />
            </span>
          </div>
        </Link>

        <div className="library-panel">
          <div className="library-heading">
            <div>
              <p className="eyebrow">
                <span /> Field notes
              </p>
              <h2>Read with your coffee.</h2>
            </div>
            <BookOpen aria-hidden="true" />
          </div>
          <div className="library-list">
            {library.map((item, index) => (
              <Link prefetch={false} href={item.href} key={item.title}>
                <span>0{index + 1}</span>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.meta}</p>
                </div>
                <ArrowUpRight aria-hidden="true" />
              </Link>
            ))}
          </div>
          <Link prefetch={false} className="library-all" href="/articles">
            View the full library <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>

      <section className="principles-section page-shell">
        <div className="principles-mark" aria-hidden="true">
          <FlaskConical />
          <Layers3 />
        </div>
        <div>
          <p className="eyebrow">
            <span /> Our approach
          </p>
          <blockquote>Taste the cup. Change one thing. Taste again.</blockquote>
          <p className="principles-copy">
            Coffee Academy turns complicated ideas into practical judgment. No jargon for its own sake.
            No magic recipes. Just the tools to taste, adjust, and brew with intent.
          </p>
          <Link prefetch={false} className="text-link" href="/wizard">
            Find your starting point <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </section>

      <section className="closing-section page-shell">
        <p className="eyebrow">
          <span /> Begin here
        </p>
        <h2>
          Your next cup
          <br />
          can be better.
        </h2>
        <Link prefetch={false} className="button-primary" href="/levels/1">
          Start learning <ArrowUpRight aria-hidden="true" />
        </Link>
      </section>
    </main>
  );
}
