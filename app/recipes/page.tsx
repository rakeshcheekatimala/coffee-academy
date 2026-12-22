import Link from 'next/link';
import { recipes } from '@/lib/content/recipes';
import { Shelf } from '@/components/brew/Shelf';
import { RegionPicks } from '@/components/brew/Region';

type Params = { searchParams: Promise<Record<string, string | string[] | undefined>> };
const filters = ['All', 'Hot', 'Cold', 'Beginner'];
const size = 6;

export async function generateMetadata({ searchParams }: Params) {
  const params = await searchParams;
  return {
    title: 'Coffee recipes and guided brewing | Coffee Academy',
    description:
      'Explore step-by-step brewing guides with a timer, an illustrated forest and optional soundscapes.',
    robots: params.q || params.filter ? { index: false, follow: true } : undefined,
  };
}
export default async function RecipesPage({ searchParams }: Params) {
  const params = await searchParams;
  const q = typeof params.q === 'string' ? params.q.trim().slice(0, 80) : '';
  const filter = filters.find((name) => params.filter === name) || 'All';
  const matches = recipes.filter(
    (r) =>
      (filter === 'All' ||
        r.category === filter.toLowerCase() ||
        (filter === 'Beginner' && r.difficulty === 'easy')) &&
      (r.title + ' ' + r.description + ' ' + r.tools.join(' '))
        .toLowerCase()
        .includes(q.toLowerCase()),
  );
  const pages = Math.ceil(matches.length / size);
  const page = Math.max(1, Math.min(pages, Math.floor(Number(params.page)) || 1));
  const url = (n: number, name = filter) => ({
    pathname: '/recipes',
    query: {
      q: q || undefined,
      filter: name === 'All' ? undefined : name,
      page: n === 1 ? undefined : n,
    },
  });
  return (
    <main className="brew-shell">
      <div className="brew-heading">
        <div>
          <span className="brew-tag">The recipe book</span>
          <h1>Pick your brew</h1>
        </div>
        <p>
          Choose a method, set out your tools and follow one step at a time. Add rain, waves or soft
          piano as you brew.
        </p>
      </div>

      <div className="brew-line catalogue">
        <nav aria-label="Filter recipes">
          {filters.map((name) => (
            <Link
              key={name}
              href={url(1, name)}
              aria-current={filter === name ? 'page' : undefined}
            >
              {name}
            </Link>
          ))}
        </nav>
        <form action="/recipes" role="search">
          <input
            type="search"
            name="q"
            aria-label="Search recipes"
            placeholder="Recipe or equipment"
            maxLength={80}
            key={q}
            defaultValue={q}
          />
          <input type="hidden" name="filter" value={filter} />
          <button className="primary-brew">Search</button>
        </form>
      </div>
      {matches.length ? (
        <Shelf items={matches.slice((page - 1) * size, page * size)} />
      ) : (
        <p>
          No recipes found. <Link href="/recipes">Clear filters</Link>
        </p>
      )}
      {pages > 1 && (
        <nav className="brew-line pages" aria-label="Recipe pages">
          {page > 1 && (
            <Link prefetch={false} href={url(page - 1)}>
              ← Previous page
            </Link>
          )}
          <span>
            Page {page} of {pages}
          </span>
          {page < pages && (
            <Link prefetch={false} href={url(page + 1)}>
              Next page →
            </Link>
          )}
        </nav>
      )}
      <details className="places">
        <summary>Explore recipes by country</summary>
        <RegionPicks />
      </details>
    </main>
  );
}
