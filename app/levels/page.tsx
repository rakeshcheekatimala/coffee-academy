import Link from 'next/link';
import { levels } from '@/lib/content/levels';
import { Hero } from '@/components/shared/Hero';
import { Plate } from '@/components/field/Plate';
import { Bookmark } from '@/components/level/Progress';

export const metadata = {
  title: 'Learn to brew in six chapters | Coffee Academy',
  description:
    'Follow the fruit, try a brew and adjust the grind with six short illustrated coffee lessons.',
};

export default function LevelsPage() {
  return (
    <main>
      <Hero
        subject="book"
        label="The illustrated course"
        title="Learn coffee, cup by cup"
        description="Six short chapters, each with a question to solve and something to try in your kitchen."
      />
      <div className="brew-shell index-page">
        <Bookmark total={levels.length} />
        <ol className="print-grid">
          {levels.map((level) => (
            <li key={level.id}>
              <Link prefetch={false} href={'/levels/' + level.id}>
                <Plate subject={level.subject} />
                <span className="brew-tag">Chapter 0{level.id}</span>
                <h2>{level.title}</h2>
                <p>{level.description}</p>
                <span>Open chapter →</span>
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </main>
  );
}
