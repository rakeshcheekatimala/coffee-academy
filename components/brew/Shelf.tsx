import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import type { Recipe } from '@/lib/types';
import { Illustration } from './Illustration';

export function Shelf({ items }: { items: Recipe[] }) {
  return (
    <div className="brew-shelf">
      {items.map((recipe) => (
        <Link prefetch={false} key={recipe.id} href={'/recipes/' + recipe.id}>
          <Illustration id={recipe.id} />
          <div>
            <span className="brew-tag">
              {recipe.time} · {recipe.difficulty}
            </span>
            <h3>
              {recipe.title} <ArrowUpRight size={21} />
            </h3>
            <p>{recipe.description}</p>
          </div>
        </Link>
      ))}
    </div>
  );
}
