import Link from 'next/link';
import { Plate, type Subject } from '@/components/field/Plate';

interface HeroProps {
  title: string;
  description: string;
  ctaText?: string;
  ctaLink?: string;
  subject?: Subject;
  label?: string;
}

export function Hero({
  title,
  description,
  ctaText,
  ctaLink,
  subject = 'cup',
  label = 'Coffee field guide',
}: HeroProps) {
  return (
    <header className="field-hero page-shell">
      <div>
        <span className="brew-tag">{label}</span>
        <h1>{title}</h1>
        <p>{description}</p>
        {ctaText && ctaLink && (
          <Link href={ctaLink} className="primary-brew">
            {ctaText} <span aria-hidden="true">↗</span>
          </Link>
        )}
      </div>
      <Plate subject={subject} />
    </header>
  );
}
