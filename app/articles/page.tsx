import Link from 'next/link';
import { IndexSearch } from '@/components/field/IndexSearch';
import { Hero } from '@/components/shared/Hero';
import { Plate } from '@/components/field/Plate';
import { articles } from '@/lib/content/articles';

export const metadata = {
  title: 'Field notes on coffee | Coffee Academy',
  description:
    'Find short reads about coffee growing, roasting, equipment, brewing, flavor and café traditions.',
};
const topics = {
  basics: 'cherry',
  roasting: 'beans',
  brewing: 'cone',
  science: 'grinder',
  culture: 'book',
  equipment: 'grinder',
} as const;
export default function ArticlesPage() {
  return (
    <main>
      <Hero
        title="Field notes"
        label="The reading shelf"
        subject="cherry"
        description="Follow a question a little further, from the place your coffee grew to the way it tastes."
      />
      <IndexSearch
        entries={articles.map((a) => {
          const category = a.category[0].toUpperCase() + a.category.slice(1);
          return {
            name: a.title,
            category,
            keywords: [a.excerpt, ...a.tags].join(' '),
            body: (
              <Link href={'/articles/' + a.slug} prefetch={false}>
                <Plate
                  subject={a.slug === 'understanding-coffee-acidity' ? 'cup' : topics[a.category]}
                />
                <span className="brew-tag">
                  {category} · {a.readTime} min
                </span>
                <h2>{a.title}</h2>
                <p>{a.excerpt}</p>
                <span>Read the note →</span>
              </Link>
            ),
          };
        })}
      />
    </main>
  );
}
