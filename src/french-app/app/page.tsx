'use client';

import { chapters } from '@/data/chapters';
import ChapterCard from '@/components/ChapterCard';
import { useProgress } from '@/hooks/useProgress';

export default function Dashboard() {
  const { hydrated, getChapterPercent } = useProgress();

  const totalChapters = chapters.length;
  const activeChapters = chapters.filter(ch => ch.classes.length > 0).length;

  return (
    <div className="max-w-5xl mx-auto px-6 py-10">
      {/* Hero */}
      <div className="mb-10 p-8 rounded-3xl bg-gradient-to-br from-iris-500 via-iris-600 to-peach-400 text-white">
        <h1 className="text-3xl font-bold mb-2">Bonjour!</h1>
        <p className="text-iris-100 text-lg mb-6">
          Your French learning journey -- from absolute beginner to DELF ready.
        </p>
        <div className="flex gap-6">
          <div className="bg-white/15 backdrop-blur rounded-xl px-5 py-3">
            <p className="text-2xl font-bold">{activeChapters}</p>
            <p className="text-sm text-iris-100">Active chapters</p>
          </div>
          <div className="bg-white/15 backdrop-blur rounded-xl px-5 py-3">
            <p className="text-2xl font-bold">{totalChapters}</p>
            <p className="text-sm text-iris-100">Total chapters</p>
          </div>
          <div className="bg-white/15 backdrop-blur rounded-xl px-5 py-3">
            <p className="text-2xl font-bold">A1</p>
            <p className="text-sm text-iris-100">Current level</p>
          </div>
        </div>
      </div>

      {/* Vocabulary Card */}
      <a href="/vocabulary" className="block mb-10">
        <div className="rounded-2xl p-6 bg-white border border-peach-100 hover:border-iris-300 hover:shadow-lg hover:shadow-iris-100/50 transition-all">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-peach-400 to-iris-500 flex items-center justify-center">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
                  <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
                </svg>
              </div>
              <div>
                <h3 className="text-base font-semibold text-ink">Vocabulary Builder</h3>
                <p className="text-sm text-ink-light">800 essential French words across 2 levels, grouped by topic</p>
              </div>
            </div>
            <svg width="20" height="20" viewBox="0 0 16 16" fill="none" className="text-iris-400">
              <path d="M6 4L10 8L6 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
        </div>
      </a>

      {/* Chapter Grid */}
      <div className="mb-6">
        <h2 className="text-xl font-bold text-ink mb-1">Chapters</h2>
        <p className="text-sm text-ink-light mb-5">Click on a chapter to start learning.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {chapters.map(ch => {
          const exerciseIds = ch.classes.map(c => c.exercises.map(e => e.id));
          const percent = hydrated ? getChapterPercent(ch.id, ch.classes.length, exerciseIds) : 0;

          return (
            <ChapterCard
              key={ch.id}
              chapterNumber={ch.chapterNumber}
              title={ch.title}
              delfLevel={ch.delfLevel}
              priority={ch.priority}
              classCount={ch.classes.length}
              firstClassId={ch.classes[0]?.id ?? null}
              chapterId={ch.id}
              percent={percent}
            />
          );
        })}
      </div>
    </div>
  );
}
