'use client';

import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { chapters } from '@/data/chapters';
import VocabularyTable from '@/components/VocabularyTable';
import GrammarRule from '@/components/GrammarRule';
import ExamplePair from '@/components/ExamplePair';
import FillInBlank from '@/components/FillInBlank';
import MultipleChoice from '@/components/MultipleChoice';
import TranslationExercise from '@/components/TranslationExercise';
import SummarySection from '@/components/SummarySection';
import { useProgress } from '@/hooks/useProgress';
import { useEffect, useState } from 'react';

export default function ClassPage() {
  const params = useParams();
  const router = useRouter();
  const chapterId = params.chapterId as string;
  const classId = params.classId as string;
  const { markLessonRead, saveExerciseResult, saveSummary } = useProgress();
  const [lessonMarked, setLessonMarked] = useState(false);

  const chapter = chapters.find(ch => ch.id === chapterId);
  const classData = chapter?.classes.find(c => c.id === classId);
  const classIndex = chapter?.classes.findIndex(c => c.id === classId) ?? -1;

  const prevClass = chapter && classIndex > 0 ? chapter.classes[classIndex - 1] : null;
  const nextClass = chapter && classIndex < (chapter.classes.length - 1) ? chapter.classes[classIndex + 1] : null;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [classId]);

  if (!chapter || !classData) {
    return (
      <div className="max-w-3xl mx-auto px-6 py-20 text-center">
        <h1 className="text-3xl font-bold text-ink mb-4">Page not found</h1>
        <Link href="/" className="text-iris-600 hover:text-iris-700">Back to Dashboard</Link>
      </div>
    );
  }

  const handleMarkLesson = () => {
    markLessonRead(chapterId, classId);
    setLessonMarked(true);
  };

  const handleExerciseComplete = (exerciseId: string, score: number, maxScore: number) => {
    saveExerciseResult(chapterId, classId, exerciseId, score, maxScore);
  };

  const handleSummary = () => {
    saveSummary(chapterId, classId);
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-6 sm:py-10">
      {/* Back button */}
      <button
        onClick={() => router.back()}
        className="mb-6 flex items-center gap-2 text-sm text-ink-light hover:text-iris-600 transition-colors"
      >
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M10 12L6 8L10 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
        Back
      </button>

      {/* Breadcrumb */}
      <nav className="text-sm text-ink-light mb-6 sm:mb-8 flex items-center gap-1.5 sm:gap-2 flex-wrap">
        <Link href="/" className="hover:text-iris-600">Dashboard</Link>
        <span className="text-peach-300">/</span>
        <span className="truncate max-w-[150px] sm:max-w-none">Ch. {chapter.chapterNumber}: {chapter.title}</span>
        <span className="text-peach-300">/</span>
        <span className="text-ink font-medium">Class {classData.classNumber}</span>
      </nav>

      {/* Header */}
      <div className="mb-8 sm:mb-10">
        <p className="text-xs sm:text-sm text-iris-500 font-semibold mb-1 uppercase tracking-wider">
          Chapter {chapter.chapterNumber} / Class {classData.classNumber}
        </p>
        <h1 className="text-2xl sm:text-3xl font-bold text-ink mb-2">{classData.title}</h1>
        <p className="text-base sm:text-lg text-ink-light">{classData.subtitle}</p>
      </div>

      {/* Lesson Content */}
      <section className="mb-12">
        <h2 className="text-xl font-bold text-ink mb-6 pb-2 border-b border-peach-100">Lesson</h2>
        <div className="space-y-8">
          {classData.lessonBlocks.map(block => (
            <div key={block.id}>
              <h3 className="text-lg font-semibold text-ink mb-3">{block.title}</h3>

              {block.content && (
                <p className="text-ink leading-relaxed mb-4" dangerouslySetInnerHTML={{
                  __html: block.content.replace(/\*\*(.*?)\*\*/g, '<strong class="text-iris-600 font-semibold">$1</strong>').replace(/\*(.*?)\*/g, '<em>$1</em>')
                }} />
              )}

              {block.type === 'vocabulary' && block.vocabularyItems && (
                <VocabularyTable items={block.vocabularyItems} />
              )}

              {block.type === 'grammar-rule' && block.rules && (
                <GrammarRule rules={block.rules} />
              )}

              {(block.type === 'examples' || block.type === 'explanation') && block.examples && (
                <ExamplePair examples={block.examples} />
              )}
            </div>
          ))}
        </div>

        <div className="mt-8">
          <button
            onClick={handleMarkLesson}
            disabled={lessonMarked}
            className={`px-6 py-2 rounded-xl font-medium transition-colors ${
              lessonMarked
                ? 'bg-correct text-white cursor-default'
                : 'bg-iris-600 text-white hover:bg-iris-700'
            }`}
          >
            {lessonMarked ? 'Lesson Complete' : 'Mark Lesson as Read'}
          </button>
        </div>
      </section>

      {/* Exercises */}
      {classData.exercises.length > 0 && (
        <section className="mb-12">
          <h2 className="text-xl font-bold text-ink mb-6 pb-2 border-b border-peach-100">Exercises</h2>
          <div className="space-y-8">
            {classData.exercises.map(ex => {
              if (ex.type === 'fill-in-blank' && ex.fillInBlankQuestions) {
                return (
                  <FillInBlank
                    key={ex.id}
                    exerciseId={ex.id}
                    title={ex.title}
                    subtitle={ex.subtitle}
                    questions={ex.fillInBlankQuestions}
                    onComplete={handleExerciseComplete}
                  />
                );
              }
              if (ex.type === 'multiple-choice' && ex.multipleChoiceQuestions) {
                return (
                  <MultipleChoice
                    key={ex.id}
                    exerciseId={ex.id}
                    title={ex.title}
                    subtitle={ex.subtitle}
                    questions={ex.multipleChoiceQuestions}
                    onComplete={handleExerciseComplete}
                  />
                );
              }
              if (ex.type === 'translation' && ex.translationQuestions) {
                return (
                  <TranslationExercise
                    key={ex.id}
                    exerciseId={ex.id}
                    title={ex.title}
                    subtitle={ex.subtitle}
                    questions={ex.translationQuestions}
                    onComplete={handleExerciseComplete}
                  />
                );
              }
              return null;
            })}
          </div>
        </section>
      )}

      {/* Summary */}
      <section className="mb-12">
        <h2 className="text-xl font-bold text-ink mb-6 pb-2 border-b border-peach-100">My Summary</h2>
        <SummarySection chapterId={chapterId} classId={classId} onSave={handleSummary} />
      </section>

      {/* Generate More Practice */}
      <section className="mb-12">
        <div className="rounded-2xl p-5 sm:p-6 bg-gradient-to-br from-peach-50 to-iris-50 border border-peach-100 text-center">
          <h3 className="text-lg font-bold text-ink mb-2">Want more practice?</h3>
          <p className="text-sm text-ink-light mb-4">Generate additional exercises on the topics covered in this class.</p>
          <Link
            href={`/chapter/${chapterId}/${classId}/practice`}
            className="inline-block px-6 py-2.5 bg-gradient-to-r from-iris-600 to-peach-500 text-white rounded-xl font-medium hover:opacity-90 transition-opacity"
          >
            Generate Practice Exercises
          </Link>
        </div>
      </section>

      {/* Navigation */}
      <nav className="flex justify-between items-center pt-6 border-t border-peach-100 gap-4">
        {prevClass ? (
          <Link
            href={`/chapter/${chapterId}/${prevClass.id}`}
            className="flex items-center gap-1.5 sm:gap-2 text-iris-600 hover:text-iris-700 font-medium text-sm sm:text-base min-w-0"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="flex-shrink-0"><path d="M10 12L6 8L10 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
            <span className="truncate">Class {prevClass.classNumber}<span className="hidden sm:inline">: {prevClass.title}</span></span>
          </Link>
        ) : (
          <Link href="/" className="flex items-center gap-2 text-iris-600 hover:text-iris-700 font-medium text-sm sm:text-base">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="flex-shrink-0"><path d="M10 12L6 8L10 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
            Dashboard
          </Link>
        )}
        {nextClass ? (
          <Link
            href={`/chapter/${chapterId}/${nextClass.id}`}
            className="flex items-center gap-1.5 sm:gap-2 text-peach-500 hover:text-peach-400 font-medium text-sm sm:text-base min-w-0 text-right"
          >
            <span className="truncate">Class {nextClass.classNumber}<span className="hidden sm:inline">: {nextClass.title}</span></span>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="flex-shrink-0"><path d="M6 4L10 8L6 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </Link>
        ) : (
          <Link href="/" className="flex items-center gap-2 text-peach-500 hover:text-peach-400 font-medium text-sm sm:text-base">
            Dashboard
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="flex-shrink-0"><path d="M6 4L10 8L6 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </Link>
        )}
      </nav>
    </div>
  );
}
