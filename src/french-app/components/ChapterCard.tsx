import Link from 'next/link';
import ProgressBar from './ProgressBar';

interface ChapterCardProps {
  chapterNumber: number;
  title: string;
  delfLevel: string;
  priority: string;
  classCount: number;
  firstClassId: string | null;
  chapterId: string;
  percent: number;
}

export default function ChapterCard({
  chapterNumber,
  title,
  delfLevel,
  priority,
  classCount,
  firstClassId,
  chapterId,
  percent,
}: ChapterCardProps) {
  const isLocked = classCount === 0;

  const card = (
    <div
      className={`rounded-2xl p-6 transition-all ${
        isLocked
          ? 'opacity-40 cursor-not-allowed bg-white border border-peach-100'
          : 'bg-white border border-peach-100 hover:border-iris-300 hover:shadow-lg hover:shadow-iris-100/50 cursor-pointer'
      }`}
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-iris-500 to-peach-400 flex items-center justify-center">
            <span className="text-lg font-bold text-white">{chapterNumber}</span>
          </div>
          <div>
            <h3 className="text-base font-semibold text-ink">{title}</h3>
            <p className="text-sm text-ink-light">
              {classCount > 0 ? `${classCount} class${classCount > 1 ? 'es' : ''}` : 'Coming soon'}
            </p>
          </div>
        </div>
        <div className="flex flex-col items-end gap-1.5">
          <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-iris-100 text-iris-600">{delfLevel}</span>
          <span className="text-xs text-ink-light">{priority}</span>
        </div>
      </div>
      {!isLocked && (
        <div>
          <div className="flex justify-between text-xs text-ink-light mb-1.5">
            <span>Progress</span>
            <span>{percent}%</span>
          </div>
          <ProgressBar percent={percent} />
        </div>
      )}
    </div>
  );

  if (isLocked) return card;

  return (
    <Link href={`/chapter/${chapterId}/${firstClassId}`}>
      {card}
    </Link>
  );
}
