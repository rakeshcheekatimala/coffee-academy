import type { FeaturedBrew } from '@/lib/types';
import Link from 'next/link';
import { Illustration } from '@/components/brew/Illustration';
export default function Weekly({
  currentBrew,
  previousBrews,
}: {
  currentBrew: FeaturedBrew;
  previousBrews: FeaturedBrew[];
}) {
  const { coffee, recipe, tastingNotes, brewingTips, pairings } = currentBrew;
  return (
    <main className="brew-shell">
      <div className="morning weekly">
        <div>
          <span className="brew-tag">Brew of the week</span>
          <h1>{coffee.name}</h1>
          <p>
            {coffee.roast} roast · {coffee.origin}
          </p>
          <p>{coffee.flavorProfile.join(' · ')}</p>
          <div className="morning-actions">
            <Link className="primary-brew" href={'/recipes/' + recipe.id}>
              Brew {recipe.title} →
            </Link>
          </div>
        </div>
        <div className="weekly-print">
          <Illustration id={recipe.id} landscape />
        </div>
      </div>
      <ul className="term-grid">
        {[
          ['Taste for', ...tastingNotes],
          ['At the counter', ...brewingTips],
          ['Pair it with', ...pairings.map((p) => p.name)],
        ].map(([title, ...list]) => (
          <li key={title}>
            <article>
              <h2>{title}</h2>
              <ul className="list-disc pl-5 my-4 space-y-2">
                {list.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          </li>
        ))}
      </ul>
      <nav className="next-notes" aria-label="Other pairings">
        <h2>More pairings</h2>
        {previousBrews.map((b) => (
          <Link key={b.id} prefetch={false} href={'/recipes/' + b.recipe.id}>
            {b.coffee.name} · {b.recipe.title} →
          </Link>
        ))}
      </nav>
    </main>
  );
}
