'use client';
import { useState, type ReactNode } from 'react';
import { Search } from 'lucide-react';

type Entry = { name: string; category: string; keywords: string; body: ReactNode };
function normalize(value: string) {
  return value.toLowerCase().replace(/[-‐–]/g, ' ').trim().replace(/\s+/g, ' ');
}
export function IndexSearch({
  entries,
  glossary = false,
}: {
  entries: Entry[];
  glossary?: boolean;
}) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('');
  const noun = glossary ? 'term' : 'article';
  const label = glossary ? 'glossary' : 'articles';
  const categories = Array.from(new Set(entries.map((e) => e.category))).sort();
  const q = normalize(query);
  const results = entries.filter(
    (e) =>
      (!category || e.category === category) && normalize(e.name + ' ' + e.keywords).includes(q),
  );
  if (q)
    results.sort(
      (a, b) => Number(normalize(b.name).startsWith(q)) - Number(normalize(a.name).startsWith(q)),
    );
  return (
    <div className="brew-shell index-page">
      <div role="search" className="lookup">
        <label>
          <Search aria-hidden="true" size={21} />
          <input
            type="search"
            aria-label={'Search ' + label}
            placeholder={glossary ? 'Search terms, e.g. bloom' : 'Search articles by topic'}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </label>
        <select
          aria-label={glossary ? 'Glossary category' : 'Article category'}
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="">All categories</option>
          {categories.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
      </div>
      <div className="brew-line search-count">
        <span role="status">
          Found {results.length} {noun}
          {results.length === 1 ? '' : 's'}
        </span>
        {(query || category) && (
          <button
            onClick={() => {
              setQuery('');
              setCategory('');
            }}
          >
            Clear filters
          </button>
        )}
      </div>
      {results.length ? (
        <ul className={glossary ? 'term-grid' : 'print-grid'}>
          {results.map((e) => (
            <li key={e.name}>{e.body}</li>
          ))}
        </ul>
      ) : (
        <p>No matches. Try a shorter word or choose another category.</p>
      )}
    </div>
  );
}
