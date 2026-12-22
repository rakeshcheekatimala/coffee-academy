import type { MetadataRoute } from 'next';
import { articles } from '@/lib/content/articles';
import { levels } from '@/lib/content/levels';
import { recipes } from '@/lib/content/recipes';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.SITE_URL;
  if (!base) return [];
  return [
    '/',
    '/recipes',
    '/articles',
    '/levels',
    '/lab',
    '/glossary',
    '/quiz',
    '/wizard',
    '/recommendations',
    '/explore',
    '/brew-of-the-week',
    ...recipes.map((r) => '/recipes/' + r.id),
    ...levels.map((l) => '/levels/' + l.id),
    ...articles.map((a) => '/articles/' + a.slug),
  ].map((path) => ({ url: new URL(path, base).href }));
}
