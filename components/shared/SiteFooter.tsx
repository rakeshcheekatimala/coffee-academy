import Link from 'next/link';
const groups = [
  [
    ['Chapters', '/levels'],
    ['Field notes', '/articles'],
    ['Glossary', '/glossary'],
    ['Café guide', '/explore'],
  ],
  [
    ['Recipes', '/recipes'],
    ['Extraction lab', '/lab'],
    ['Weekly brew', '/brew-of-the-week'],
  ],
  [
    ['Taste quiz', '/quiz'],
    ['Coffee finder', '/wizard'],
    ['Roast guide', '/recommendations'],
  ],
];
export function SiteFooter() {
  return (
    <footer className="global-footer">
      <div className="page-shell footer-inner">
        <div>
          <Link prefetch={false} className="footer-brand" href="/" aria-label="Coffee Academy home">
            <span className="brand-mark" aria-hidden="true" />
            Coffee Academy
          </Link>
          <p>One cup at a time.</p>
          <small>© {new Date().getFullYear()} Coffee Academy</small>
        </div>
        <nav aria-label="Footer navigation">
          {groups.map((group, i) => (
            <div key={i}>
              <strong>{['Learn', 'Brew', 'Find your cup'][i]}</strong>
              {group.map(([label, href]) => (
                <Link prefetch={false} key={href} href={href}>
                  {label}
                </Link>
              ))}
            </div>
          ))}
        </nav>
      </div>
    </footer>
  );
}
