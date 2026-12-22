import Link from 'next/link';
import { IndexSearch } from '@/components/field/IndexSearch';
import { Hero } from '@/components/shared/Hero';
import { glossary } from '@/lib/content/glossary';

export const metadata = {
  title: 'Coffee glossary | Coffee Academy',
  description:
    'Look up brewing terms, see an example and try the idea with a related lesson or recipe.',
};
const routes: Record<string, [string, string]> = {
  Tasting: ['Taste in three sips', '/levels/5'],
  Equipment: ['Explore your tools', '/levels/2'],
  Brewing: ['Try the lab', '/lab'],
  Espresso: ['Make espresso', '/recipes/espresso'],
  Roasting: ['Compare roasts', '/articles/why-roast-levels-matter'],
  'Brewing Methods': ['Explore recipes', '/recipes'],
  'Grind Size': ['Compare grinds', '/levels/6'],
  'French Press': ['Brew a press', '/recipes/french-press'],
  'Cold Brew': ['Make cold brew', '/recipes/cold-brew'],
  'Pour-Over': ['Try a pour-over', '/recipes/v60-pour-over'],
  Bloom: ['Watch the bloom', '/recipes/glass-pour-over'],
  'Latte Art': ['Make a latte', '/recipes/basic-latte'],
  Steaming: ['Make a cappuccino', '/recipes/cappuccino'],
};
export default function GlossaryPage() {
  return (
    <main>
      <Hero
        subject="book"
        title="Coffee glossary"
        label="At the counter"
        description="Look up a word from your bag, menu or recipe. Open an example to see what it means in the cup."
      />
      <IndexSearch
        glossary
        entries={[...glossary]
          .sort((a, b) => a.term.localeCompare(b.term, 'en'))
          .map(({ term, category, definition, example }) => {
            const [action, href] = routes[term] ??
              routes[category] ?? ['From cherry to bean', '/levels/1'];
            return {
              name: term,
              category,
              keywords: definition + ' ' + (example ?? ''),
              body: (
                <article>
                  <span className="brew-tag">{category}</span>
                  <h2>{term}</h2>
                  <p>{definition}</p>
                  <details>
                    <summary>In practice</summary>
                    <p>{example}</p>
                    <Link prefetch={false} href={href}>
                      {action} →
                    </Link>
                  </details>
                </article>
              ),
            };
          })}
      />
    </main>
  );
}
