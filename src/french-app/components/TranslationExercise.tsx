'use client';

import { useState } from 'react';
import { TranslationQuestion } from '@/data/types';

interface Props {
  exerciseId: string;
  title: string;
  subtitle: string;
  questions: TranslationQuestion[];
  onComplete: (exerciseId: string, score: number, maxScore: number) => void;
}

export default function TranslationExercise({ exerciseId, title, subtitle, questions, onComplete }: Props) {
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});
  const [selfGrade, setSelfGrade] = useState<Record<string, boolean>>({});
  const [finished, setFinished] = useState(false);

  const handleReveal = (qId: string) => {
    setRevealed(prev => ({ ...prev, [qId]: true }));
  };

  const handleRevealAll = () => {
    const allRevealed: Record<string, boolean> = {};
    questions.forEach(q => { allRevealed[q.id] = true; });
    setRevealed(allRevealed);
  };

  const handleGrade = (qId: string, correct: boolean) => {
    setSelfGrade(prev => ({ ...prev, [qId]: correct }));
  };

  const handleFinish = () => {
    setFinished(true);
    const score = Object.values(selfGrade).filter(Boolean).length;
    onComplete(exerciseId, score, questions.length);
  };

  const handleReset = () => {
    setAnswers({});
    setRevealed({});
    setSelfGrade({});
    setFinished(false);
  };

  const allGraded = Object.keys(selfGrade).length === questions.length;
  const score = Object.values(selfGrade).filter(Boolean).length;

  return (
    <div className="rounded-2xl p-4 sm:p-6 bg-white border border-peach-100 shadow-sm">
      <h3 className="text-lg font-bold text-ink mb-1">{title}</h3>
      <p className="text-sm text-ink-light mb-5">{subtitle}</p>

      <div className="space-y-5">
        {questions.map((q, i) => (
          <div key={q.id} className={`p-4 rounded-xl border transition-colors ${selfGrade[q.id] === true ? 'bg-green-50 border-correct/20' : selfGrade[q.id] === false ? 'bg-red-50 border-incorrect/20' : 'bg-iris-50/30 border-iris-100'}`}>
            <p className="text-ink mb-3">
              <span className="text-ink-light mr-2">{i + 1}.</span>
              {q.prompt}
            </p>
            <textarea
              value={answers[q.id] ?? ''}
              onChange={e => setAnswers(prev => ({ ...prev, [q.id]: e.target.value }))}
              disabled={revealed[q.id]}
              placeholder="Type your French translation here..."
              className="w-full border border-iris-100 rounded-xl p-3 text-ink bg-white focus:outline-none focus:ring-2 focus:ring-iris-200 focus:border-iris-400 resize-none disabled:bg-iris-50/30"
              rows={2}
            />
            {!revealed[q.id] ? (
              <button
                onClick={() => handleReveal(q.id)}
                className="mt-2 text-sm text-peach-500 hover:text-peach-400 font-medium"
              >
                Reveal Answer
              </button>
            ) : (
              <div className="mt-3">
                <p className="text-xs font-semibold text-ink-light mb-1 uppercase tracking-wider">Model answer</p>
                <p className="text-ink font-medium bg-white border border-iris-100 rounded-xl p-3">{q.modelAnswer}</p>
                {selfGrade[q.id] === undefined && (
                  <div className="mt-3 flex gap-3">
                    <button
                      onClick={() => handleGrade(q.id, true)}
                      className="px-4 py-1.5 text-sm bg-correct text-white rounded-lg hover:opacity-90 font-medium"
                    >
                      I got it right
                    </button>
                    <button
                      onClick={() => handleGrade(q.id, false)}
                      className="px-4 py-1.5 text-sm bg-incorrect text-white rounded-lg hover:opacity-90 font-medium"
                    >
                      I need to review
                    </button>
                  </div>
                )}
                {selfGrade[q.id] === true && (
                  <p className="text-sm text-correct font-semibold mt-2">Correct</p>
                )}
                {selfGrade[q.id] === false && (
                  <p className="text-sm text-incorrect font-semibold mt-2">Needs review</p>
                )}
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="mt-6 flex items-center gap-3 flex-wrap">
        {!finished ? (
          <>
            <button
              onClick={handleFinish}
              disabled={!allGraded}
              className="px-5 py-2 bg-iris-600 text-white rounded-xl font-medium hover:bg-iris-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
              Finish Exercise
            </button>
            <button
              onClick={handleRevealAll}
              className="px-5 py-2 border border-peach-300 text-peach-500 rounded-xl font-medium hover:bg-peach-50 transition-colors"
            >
              Reveal All Answers
            </button>
          </>
        ) : (
          <>
            <span className={`text-lg font-bold ${score >= questions.length * 0.8 ? 'text-correct' : score >= questions.length * 0.5 ? 'text-peach-500' : 'text-incorrect'}`}>
              {score} / {questions.length}
            </span>
            <button
              onClick={handleReset}
              className="px-5 py-2 border border-iris-200 rounded-xl text-iris-600 hover:bg-iris-50 transition-colors"
            >
              Try Again
            </button>
          </>
        )}
      </div>
    </div>
  );
}
