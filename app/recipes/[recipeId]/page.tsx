import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { recipes, getRecipe } from '@/lib/content/recipes';
import { stages } from '@/lib/content/stages';
import { Guide } from '@/components/brew/Guide';

type Props = { params: Promise<{ recipeId: string }> };
export const generateStaticParams = () => recipes.map(({ id }) => ({ recipeId: id }));
export async function generateMetadata({ params }: Props) {
  const recipe = getRecipe((await params).recipeId);
  if (!recipe) return {};
  return {
    title: recipe.title + ' brew guide | Coffee Academy',
    description: recipe.description,
    alternates: process.env.SITE_URL
      ? { canonical: new URL('/recipes/' + recipe.id, process.env.SITE_URL) }
      : undefined,
  };
}

export default async function RecipePage({ params }: Props) {
  const recipe = getRecipe((await params).recipeId);
  if (!recipe) notFound();
  const { id, title, description, steps, tools, tips, ingredients, category, servings } = recipe;
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Recipe',
    name: title,
    description,
    recipeYield: servings + ' serving' + (servings === 1 ? '' : 's'),
    recipeIngredient: ingredients.map((item) => [item.amount, item.unit, item.name].join(' ')),
    recipeInstructions: steps.map((s, i) => ({
      '@type': 'HowToStep',
      name: stages[id][i],
      text: s.instruction,
    })),
  };
  return (
    <main className="brew-shell">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }}
      />
      <Link prefetch={false} className="brew-back" href="/recipes">
        <ArrowLeft size={16} /> All recipes
      </Link>
      <div className="brew-heading">
        <div>
          <span className="brew-tag">
            {category} · {recipe.time} · Serves {servings}
          </span>
          <h1>{title}</h1>
        </div>
        <p>{description}</p>
      </div>
      <dl className="brew-stats">
        {[
          ['Coffee', recipe.coffeeAmount],
          [
            id === 'espresso' ? 'Yield' : 'Liquid',
            recipe.waterAmount === 'N/A' ? 'See ingredients' : recipe.waterAmount,
          ],
          ['Temperature', recipe.waterTemp],
          ['Grind', recipe.grindSize.replace('-', ' ')],
          ['Brew time', recipe.brewTime],
        ].map(([label, val]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{val}</dd>
          </div>
        ))}
      </dl>
      <details className="supplies">
        <summary>Gather your supplies</summary>
        <div>
          <ul>
            {ingredients.map((item) => (
              <li key={item.name}>
                {item.name} · {item.amount} {item.unit}
              </li>
            ))}
          </ul>
          <ul>
            {tools.map((tool) => (
              <li key={tool}>{tool}</li>
            ))}
          </ul>
        </div>
      </details>
      <Guide key={id} id={id} title={title} category={category} steps={steps} labels={stages[id]} />
      <aside className="brew-tips">
        <h2>For your next cup</h2>
        <ul>
          {tips.map((tip) => (
            <li key={tip}>{tip}</li>
          ))}
        </ul>
        <Link prefetch={false} href="/recipes">
          Find another recipe →
        </Link>
      </aside>
    </main>
  );
}
