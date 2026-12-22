import { notFound } from 'next/navigation';
import Link from 'next/link';
import { levels } from '@/lib/content/levels';
import { LevelContent } from '@/components/level/LevelContent';
import { MarkChapter } from '@/components/level/Progress';
import { GrindSizeVisual } from '@/components/shared/GrindSizeVisual';
import { Plate } from '@/components/field/Plate';

type Props = { params: Promise<{ levelId: string }> };
export function generateStaticParams() {
  return levels.map((l) => ({ levelId: String(l.id) }));
}
async function chapter({ params }: Props) {
  const { levelId } = await params;
  return levels.find((l) => String(l.id) === levelId) ?? notFound();
}
export async function generateMetadata(props: Props) {
  const level = await chapter(props);
  return { title: level.title + ' | Coffee Academy', description: level.description };
}
export default async function LevelPage(props: Props) {
  const level = await chapter(props);
  const { id } = level;
  return (
    <main className="brew-shell lesson">
      <Link className="brew-back" href="/levels">
        ← All chapters
      </Link>
      <div className="lesson-cover">
        <div>
          <span className="brew-tag">
            Chapter 0{id} of 0{levels.length}
          </span>
          <h1>{level.title}</h1>
          <p>{level.description}</p>
          <details>
            <summary>
              {level.question}
              <span>Reveal the answer</span>
            </summary>
            <p>{level.answer}</p>
          </details>
        </div>
        <Plate subject={level.subject} />
      </div>
      <div className="lesson-body">
        <LevelContent sections={level.content.sections} />
        {id === 6 && <GrindSizeVisual />}
        <aside>
          <span className="brew-tag">Try it yourself</span>
          <h2>At your counter</h2>
          <p>{level.exercise}</p>
          <Link prefetch={false} href={level.practice[1]}>
            {level.practice[0]} →
          </Link>
        </aside>
        <MarkChapter id={id} total={levels.length} title={level.title} key={id} />
        <nav className="brew-line" aria-label="Chapter navigation">
          {id > 1 ? (
            <Link href={'/levels/' + (id - 1)}>← Previous chapter</Link>
          ) : (
            <Link href="/levels">All chapters</Link>
          )}
          {id < levels.length ? (
            <Link className="primary-brew" href={'/levels/' + (id + 1)}>
              Next chapter →
            </Link>
          ) : (
            <Link className="primary-brew" href="/recipes">
              Pick a brew →
            </Link>
          )}
        </nav>
      </div>
    </main>
  );
}
