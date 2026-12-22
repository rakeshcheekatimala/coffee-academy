import Link from 'next/link';
import type { Article } from '@/lib/types';
import { Hero } from '@/components/shared/Hero';

function parseContent(content: string): React.ReactNode {
  const lines = content.split('\n');
  const elements: React.ReactNode[] = [];
  let currentList: string[] = [];
  let listType: 'ul' | 'ol' | null = null;
  let inTable = false;
  let tableRows: string[][] = [];
  let tableHeaders: string[] = [];

  const flushList = () => {
    if (currentList.length > 0) {
      const ListTag = listType === 'ol' ? 'ol' : 'ul';
      elements.push(
        <ListTag
          key={elements.length}
          className={
            listType === 'ol'
              ? 'list-decimal list-inside space-y-2 my-4'
              : 'list-disc list-inside space-y-2 my-4'
          }
        >
          {currentList.map((item, i) => (
            <li key={i} className="text-coffee-medium/80">
              {parseInlineMarkdown(item)}
            </li>
          ))}
        </ListTag>,
      );
      currentList = [];
      listType = null;
    }
  };

  const flushTable = () => {
    if (tableRows.length > 0) {
      elements.push(
        <div key={elements.length} className="overflow-x-auto my-6">
          <table className="w-full border-collapse">
            <thead>
              <tr className="border-b-2 border-amber-200">
                {tableHeaders.map((header, i) => (
                  <th key={i} className="text-left p-3 font-semibold text-coffee-dark bg-amber-50">
                    {header.trim()}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {tableRows.map((row, i) => (
                <tr key={i} className="border-b border-amber-100 hover:bg-amber-50/50">
                  {row.map((cell, j) => (
                    <td key={j} className="p-3 text-coffee-medium/80">
                      {parseInlineMarkdown(cell.trim())}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>,
      );
      tableRows = [];
      tableHeaders = [];
      inTable = false;
    }
  };

  const parseInlineMarkdown = (text: string): React.ReactNode => {
    return text.split(/(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`)/g).map((part, i) => {
      if (i % 2 === 0) return part;
      if (part.startsWith('**')) return <strong key={i}>{part.slice(2, -2)}</strong>;
      if (part.startsWith('*')) return <em key={i}>{part.slice(1, -1)}</em>;
      return (
        <code className="bg-amber-100 text-amber-800" key={i}>
          {part.slice(1, -1)}
        </code>
      );
    });
  };

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const trimmedLine = line.trim();

    // Skip empty lines
    if (!trimmedLine) {
      flushList();
      continue;
    }

    // Table detection
    if (trimmedLine.startsWith('|') && trimmedLine.endsWith('|')) {
      if (!inTable) {
        inTable = true;
        tableHeaders = trimmedLine
          .slice(1, -1)
          .split('|')
          .map((h) => h.trim());
      } else if (trimmedLine.includes('---')) {
        // Skip separator row
        continue;
      } else {
        tableRows.push(
          trimmedLine
            .slice(1, -1)
            .split('|')
            .map((c) => c.trim()),
        );
      }
      continue;
    } else if (inTable) {
      flushTable();
    }

    // Headers
    if (trimmedLine.startsWith('# ')) {
      flushList();
      // The page already renders the article title.
      continue;
    }
    if (trimmedLine.startsWith('## ')) {
      flushList();
      elements.push(
        <h2
          key={elements.length}
          className="text-2xl font-bold text-coffee-dark mt-8 mb-3"
          style={{ fontFamily: 'Georgia, serif' }}
        >
          {trimmedLine.slice(3)}
        </h2>,
      );
      continue;
    }
    if (trimmedLine.startsWith('### ')) {
      flushList();
      elements.push(
        <h3 key={elements.length} className="text-xl font-semibold text-coffee-dark mt-6 mb-2">
          {trimmedLine.slice(4)}
        </h3>,
      );
      continue;
    }

    // Unordered list
    if (trimmedLine.startsWith('- ') || trimmedLine.startsWith('* ')) {
      if (listType !== 'ul') {
        flushList();
        listType = 'ul';
      }
      currentList.push(trimmedLine.slice(2));
      continue;
    }

    // Ordered list
    if (/^\d+\.\s/.test(trimmedLine)) {
      if (listType !== 'ol') {
        flushList();
        listType = 'ol';
      }
      currentList.push(trimmedLine.replace(/^\d+\.\s/, ''));
      continue;
    }

    // Regular paragraph
    flushList();
    elements.push(
      <p key={elements.length} className="text-coffee-medium/80 leading-relaxed my-4">
        {parseInlineMarkdown(trimmedLine)}
      </p>,
    );
  }

  flushList();
  flushTable();

  return elements;
}

export function ArticleContent({
  article,
  relatedArticles = [],
}: {
  article: Article;
  relatedArticles?: Article[];
}) {
  return (
    <>
      <Hero
        title={article.title}
        label={`Field notes · ${article.readTime} min`}
        description={article.excerpt}
        subject={
          article.category === 'roasting'
            ? 'beans'
            : article.category === 'science'
              ? 'grinder'
              : 'book'
        }
      />
      <article className="article-shell">
        <Link className="brew-back" href="/articles">
          ← All field notes
        </Link>
        <div className="prose-coffee">{parseContent(article.content)}</div>
        <nav className="next-notes" aria-label="Further reading">
          <h2>Keep exploring</h2>
          {relatedArticles.map((a) => (
            <Link key={a.slug} prefetch={false} href={'/articles/' + a.slug}>
              {a.title} →
            </Link>
          ))}
          <Link prefetch={false} href="/recipes">
            Make a cup →
          </Link>
        </nav>
      </article>
    </>
  );
}
