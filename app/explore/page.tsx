import Link from 'next/link';
import { Hero } from '@/components/shared/Hero';

const drinks = [
  ['Espresso', 'A small, concentrated shot. Try a sip before adding anything.', 'espresso'],
  [
    'Americano',
    'Espresso lengthened with hot water. Ask how much water the café usually adds.',
    'espresso',
  ],
  ['Cappuccino', 'Espresso with steamed milk and a generous layer of foam.', 'cappuccino'],
  ['Latte', 'A larger pour of silky milk softens the intensity of the espresso.', 'basic-latte'],
  [
    'Flat white',
    'Usually a smaller milk drink with fine, velvety foam. Ask about the cup size.',
    'basic-latte',
  ],
  ['Cortado', 'A short drink with roughly equal parts espresso and warm milk.', 'espresso'],
  ['Macchiato', 'Traditionally an espresso with a small spoonful of milk foam.', 'espresso'],
  [
    'Cold brew',
    'Coffee steeped in cool water for hours. Ask if the café serves it diluted or as a concentrate.',
    'cold-brew',
  ],
];
export const metadata = {
  title: 'A guide to café menus | Coffee Academy',
  description: 'Compare espresso, milk drinks and cold brew before ordering at the counter.',
};
export default function ExplorePage() {
  return (
    <main>
      <Hero
        title="At the café"
        label="A pocket menu"
        subject="cup"
        description="Start with a question for the barista. What are you brewing today, and what do you like about it?"
      />
      <div className="brew-shell index-page">
        <ul className="term-grid">
          {drinks.map(([title, description, id]) => (
            <li key={title}>
              <article>
                <h2>{title}</h2>
                <p>{description}</p>
                <Link prefetch={false} href={'/recipes/' + id}>
                  Brew the base at home →
                </Link>
              </article>
            </li>
          ))}
        </ul>
        <nav className="next-notes" aria-label="Learn more">
          <Link href="/glossary">Look up a coffee term →</Link>
          <Link href="/levels/1">Decode a coffee bag →</Link>
        </nav>
      </div>
    </main>
  );
}
