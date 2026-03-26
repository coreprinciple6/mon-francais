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
      className={`rounded-2xl p-4 sm:p-6 transition-all ${
        isLocked
          ? 'opacity-40 cursor-not-allowed bg-white border border-peach-100'
          : 'bg-white border border-peach-100 hover:border-iris-300 hover:shadow-lg hover:shadow-iris-100/50 cursor-pointer'
      }`}
    >
      <div className="flex items-start justify-between mb-3 sm:mb-4 gap-2">
        <div className="flex items-center gap-3 sm:gap-4 min-w-0">
          <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-gradient-to-br from-iris-500 to-peach-400 flex items-center justify-center flex-shrink-0">
            <span className="text-base sm:text-lg font-bold text-white">{chapterNumber}</span>
          </div>
          <div className="min-w-0">
            <h3 className="text-sm sm:text-base font-semibold text-ink truncate">{title}</h3>
            <p className="text-xs sm:text-sm text-ink-light">
              {classCount > 0 ? `${classCount} class${classCount > 1 ? 'es' : ''}` : 'Coming soon'}
            </p>
          </div>
        </div>
        <div className="flex flex-col items-end gap-1 sm:gap-1.5 flex-shrink-0">
          <span className="text-xs font-semibold px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-full bg-iris-100 text-iris-600">{delfLevel}</span>
          <span className="text-xs text-ink-light hidden sm:block">{priority}</span>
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
