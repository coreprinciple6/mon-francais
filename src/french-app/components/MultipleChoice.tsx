'use client';

import { useState } from 'react';
import { MultipleChoiceQuestion } from '@/data/types';

interface Props {
  exerciseId: string;
  title: string;
  subtitle: string;
  questions: MultipleChoiceQuestion[];
  onComplete: (exerciseId: string, score: number, maxScore: number) => void;
}

export default function MultipleChoice({ exerciseId, title, subtitle, questions, onComplete }: Props) {
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});
  const [allSubmitted, setAllSubmitted] = useState(false);

  const handleSelect = (qId: string, value: string) => {
    if (checked[qId]) return;
    setAnswers(prev => ({ ...prev, [qId]: value }));
  };

  const handleCheckOne = (qId: string) => {
    setChecked(prev => ({ ...prev, [qId]: true }));
  };

  const handleRevealOne = (qId: string) => {
    setRevealed(prev => ({ ...prev, [qId]: true }));
    setChecked(prev => ({ ...prev, [qId]: true }));
  };

  const handleCheckAll = () => {
    const allChecked: Record<string, boolean> = {};
    questions.forEach(q => { allChecked[q.id] = true; });
    setChecked(allChecked);
    setAllSubmitted(true);
    const score = questions.filter(q => answers[q.id] === q.correctAnswer).length;
    onComplete(exerciseId, score, questions.length);
  };

  const handleRevealAll = () => {
    const allRevealed: Record<string, boolean> = {};
    const allChecked: Record<string, boolean> = {};
    questions.forEach(q => { allRevealed[q.id] = true; allChecked[q.id] = true; });
    setRevealed(allRevealed);
    setChecked(allChecked);
    setAllSubmitted(true);
    const score = questions.filter(q => answers[q.id] === q.correctAnswer).length;
    onComplete(exerciseId, score, questions.length);
  };

  const handleReset = () => {
    setAnswers({});
    setChecked({});
    setRevealed({});
    setAllSubmitted(false);
  };

  const answeredCount = Object.keys(answers).filter(k => answers[k]).length;
  const score = questions.filter(q => checked[q.id] && answers[q.id] === q.correctAnswer).length;

  return (
    <div className="rounded-2xl p-4 sm:p-6 bg-white border border-peach-100 shadow-sm">
      <h3 className="text-lg font-bold text-ink mb-1">{title}</h3>
      <p className="text-sm text-ink-light mb-5">{subtitle}</p>

      <div className="space-y-4">
        {questions.map((q, i) => {
          const isChecked = checked[q.id];
          const isCorrect = isChecked && answers[q.id] === q.correctAnswer;
          const isWrong = isChecked && answers[q.id] && answers[q.id] !== q.correctAnswer;
          const isRevealed = revealed[q.id];

          return (
            <div key={q.id} className={`p-4 rounded-xl border transition-colors ${isCorrect ? 'bg-green-50 border-correct/20' : isWrong ? 'bg-red-50 border-incorrect/20' : 'bg-iris-50/30 border-iris-100'}`}>
              <p className="text-ink mb-3">
                <span className="text-ink-light mr-2">{i + 1}.</span>
                {q.prompt}
              </p>
              <div className="flex flex-wrap gap-3 mb-2">
                {q.options.map((opt, oi) => (
                  <label key={oi} className={`flex items-center gap-2 cursor-pointer px-3 py-1.5 rounded-lg border transition-colors ${
                    answers[q.id] === opt
                      ? isChecked
                        ? opt === q.correctAnswer ? 'bg-green-100 border-correct' : 'bg-red-100 border-incorrect'
                        : 'bg-iris-100 border-iris-300'
                      : 'bg-white border-iris-100 hover:border-iris-200'
                  }`}>
                    <input
                      type="radio"
                      name={`${exerciseId}-${q.id}`}
                      value={opt}
                      checked={answers[q.id] === opt}
                      onChange={() => handleSelect(q.id, opt)}
                      disabled={isChecked}
                      className="accent-iris-600"
                    />
                    <span className="text-ink text-sm">{opt}</span>
                  </label>
                ))}
              </div>

              {isWrong && (
                <p className="text-sm text-correct font-semibold mt-2">Correct answer: {q.correctAnswer}</p>
              )}
              {isCorrect && (
                <p className="text-sm text-correct font-semibold mt-2">Correct</p>
              )}
              {isRevealed && !answers[q.id] && (
                <p className="text-sm text-iris-600 font-semibold mt-2">Answer: {q.correctAnswer}</p>
              )}

              {!isChecked && (
                <div className="flex gap-2 mt-3">
                  <button
                    onClick={() => handleCheckOne(q.id)}
                    disabled={!answers[q.id]}
                    className="text-xs px-3 py-1 rounded-lg bg-iris-500 text-white hover:bg-iris-600 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                  >
                    Check
                  </button>
                  <button
                    onClick={() => handleRevealOne(q.id)}
                    className="text-xs px-3 py-1 rounded-lg border border-peach-300 text-peach-500 hover:bg-peach-50 transition-colors"
                  >
                    Reveal
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="mt-6 flex items-center gap-3 flex-wrap">
        {!allSubmitted ? (
          <>
            <button
              onClick={handleCheckAll}
              className="px-5 py-2 bg-iris-600 text-white rounded-xl font-medium hover:bg-iris-700 transition-colors"
            >
              Check All ({answeredCount}/{questions.length})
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
