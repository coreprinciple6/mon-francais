'use client';

import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { chapters } from '@/data/chapters';
import { useState } from 'react';

interface PracticeQuestion {
  id: string;
  type: 'fill-blank' | 'translate' | 'choose';
  prompt: string;
  options?: string[];
  correctAnswer: string;
  explanation: string;
}

function generatePracticeQuestions(chapterId: string, classId: string): PracticeQuestion[] {
  const chapter = chapters.find(ch => ch.id === chapterId);
  const classData = chapter?.classes.find(c => c.id === classId);
  if (!classData) return [];

  // Class 1: Articles practice
  if (classId === 'ch1-class1') {
    return [
      { id: 'p1', type: 'fill-blank', prompt: 'Je bois ___ cafe tous les matins.', options: ['du', 'de la', "de l'", 'des'], correctAnswer: 'du', explanation: 'Cafe is masculine, so we use "du" (de + le).' },
      { id: 'p2', type: 'fill-blank', prompt: 'Elle achete ___ fleurs au marche.', options: ['du', 'de la', "de l'", 'des'], correctAnswer: 'des', explanation: 'Fleurs is plural, so we use "des" (de + les).' },
      { id: 'p3', type: 'fill-blank', prompt: 'Il n\'y a pas ___ sucre dans mon the.', options: ['du', 'de', "de l'", 'des'], correctAnswer: 'de', explanation: 'In negative sentences, partitive articles become "de".' },
      { id: 'p4', type: 'fill-blank', prompt: 'Nous mangeons ___ salade verte.', options: ['du', 'de la', "de l'", 'des'], correctAnswer: 'de la', explanation: 'Salade is feminine, so we use "de la".' },
      { id: 'p5', type: 'fill-blank', prompt: '___ enfants jouent dans le parc.', options: ['Le', 'La', "L'", 'Les'], correctAnswer: 'Les', explanation: 'Enfants is plural, so we use "les".' },
      { id: 'p6', type: 'fill-blank', prompt: 'Tu veux ___ eau minerale?', options: ['du', 'de la', "de l'", 'des'], correctAnswer: "de l'", explanation: 'Eau starts with a vowel, so we use "de l\'".' },
      { id: 'p7', type: 'translate', prompt: 'Translate: "I eat some bread every morning."', options: [], correctAnswer: 'Je mange du pain tous les matins.', explanation: 'Pain is masculine, so "some bread" = "du pain".' },
      { id: 'p8', type: 'fill-blank', prompt: 'C\'est ___ chocolat belge.', options: ['du', 'de la', "de l'", 'des'], correctAnswer: 'du', explanation: 'Chocolat is masculine. With etre, we keep the partitive even in context.' },
      { id: 'p9', type: 'fill-blank', prompt: 'Il n\'a pas ___ amis ici.', options: ['du', 'de', "d'", 'des'], correctAnswer: "d'", explanation: 'In negative sentences, "des" becomes "de", and before a vowel it becomes "d\'".' },
      { id: 'p10', type: 'fill-blank', prompt: '___ hotel est magnifique.', options: ['Le', 'La', "L'", 'Les'], correctAnswer: "L'", explanation: 'Hotel starts with a silent h (vowel sound), so we use "l\'".' },
    ];
  }

  // Class 2: Accents & Capitalization practice
  if (classId === 'ch1-class2') {
    return [
      { id: 'p1', type: 'choose', prompt: 'Which word means "where"?', options: ['ou', 'ou (with accent grave)'], correctAnswer: 'ou (with accent grave)', explanation: '"ou" without accent means "or". "ou" with accent grave means "where".' },
      { id: 'p2', type: 'choose', prompt: '"Le cout" (with circumflex on u) corresponds to which English word?', options: ['count', 'cost', 'court', 'couch'], correctAnswer: 'cost', explanation: 'The circumflex replaces a lost "s" -- cost -> cout.' },
      { id: 'p3', type: 'translate', prompt: 'Translate: "Marie is Italian." (use lowercase correctly)', options: [], correctAnswer: 'Marie est italienne.', explanation: 'Nationality adjectives are lowercase in French.' },
      { id: 'p4', type: 'choose', prompt: 'Which is correct for "the hero"?', options: ["l'heros", 'le heros'], correctAnswer: 'le heros', explanation: 'Heros has an h aspire -- no contraction with the article.' },
      { id: 'p5', type: 'choose', prompt: '"L\'eponge" (sponge) -- what happened to the "s" from the Latin original?', options: ['It became a circumflex', 'It became an accent aigu on e', 'It was simply dropped', 'It became a cedilla'], correctAnswer: 'It became an accent aigu on e', explanation: 'Initial e with accent aigu often replaces an old Latin/French "s": sponge -> eponge.' },
      { id: 'p6', type: 'translate', prompt: 'Translate: "We speak Spanish at home." (watch the capitalization)', options: [], correctAnswer: 'Nous parlons espagnol a la maison.', explanation: 'Languages are not capitalized in French.' },
      { id: 'p7', type: 'choose', prompt: 'Which needs a cedilla?', options: ['nous commençons', 'nous finissons', 'nous mangeons', 'nous parlons'], correctAnswer: 'nous commençons', explanation: 'Commencer needs a cedilla before "o" to keep the soft "s" sound.' },
      { id: 'p8', type: 'choose', prompt: '"The forest" in French uses which accent?', options: ['accent aigu: la foret', 'accent grave: la foret', 'circumflex: la foret (with ^)', 'no accent: la foret'], correctAnswer: 'circumflex: la foret (with ^)', explanation: 'Forest -> foret. The circumflex replaces the missing "s".' },
      { id: 'p9', type: 'translate', prompt: 'Translate: "His birthday is on March 15." (watch capitalization)', options: [], correctAnswer: 'Son anniversaire est le 15 mars.', explanation: 'Months are not capitalized in French.' },
      { id: 'p10', type: 'choose', prompt: 'Which is an h aspire word (no contraction)?', options: ["l'hopital", 'le homard', "l'homme", "l'histoire"], correctAnswer: 'le homard', explanation: 'Homard (lobster) has h aspire -- "le homard", not "l\'homard".' },
    ];
  }

  return [];
}

export default function PracticePage() {
  const params = useParams();
  const router = useRouter();
  const chapterId = params.chapterId as string;
  const classId = params.classId as string;

  const chapter = chapters.find(ch => ch.id === chapterId);
  const classData = chapter?.classes.find(c => c.id === classId);

  const [questions] = useState(() => generatePracticeQuestions(chapterId, classId));
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  const [showExplanation, setShowExplanation] = useState<Record<string, boolean>>({});

  if (!chapter || !classData) {
    return (
      <div className="max-w-3xl mx-auto px-6 py-20 text-center">
        <h1 className="text-3xl font-bold text-ink mb-4">Page not found</h1>
        <Link href="/" className="text-iris-600 hover:text-iris-700">Back to Dashboard</Link>
      </div>
    );
  }

  const handleCheck = (qId: string) => {
    setChecked(prev => ({ ...prev, [qId]: true }));
  };

  const handleReveal = (qId: string, correctAnswer: string) => {
    setAnswers(prev => ({ ...prev, [qId]: correctAnswer }));
    setChecked(prev => ({ ...prev, [qId]: true }));
    setShowExplanation(prev => ({ ...prev, [qId]: true }));
  };

  const toggleExplanation = (qId: string) => {
    setShowExplanation(prev => ({ ...prev, [qId]: !prev[qId] }));
  };

  const checkedCount = Object.keys(checked).length;
  const correctCount = questions.filter(q => checked[q.id] && answers[q.id] === q.correctAnswer).length;

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-6 sm:py-10">
      {/* Back button */}
      <button
        onClick={() => router.back()}
        className="mb-6 flex items-center gap-2 text-sm text-ink-light hover:text-iris-600 transition-colors"
      >
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M10 12L6 8L10 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
        Back to lesson
      </button>

      <div className="mb-8">
        <p className="text-sm text-iris-500 font-semibold mb-1 uppercase tracking-wider">
          Extra Practice
        </p>
        <h1 className="text-2xl sm:text-3xl font-bold text-ink mb-2">
          {classData.title} -- Practice
        </h1>
        <p className="text-ink-light">
          Additional exercises to reinforce what you learned in Class {classData.classNumber}.
        </p>
      </div>

      {/* Score bar */}
      {checkedCount > 0 && (
        <div className="mb-6 p-4 rounded-2xl bg-iris-50 border border-iris-100 flex items-center justify-between">
          <span className="text-sm text-ink-light">Score so far</span>
          <span className={`text-lg font-bold ${correctCount >= checkedCount * 0.8 ? 'text-correct' : correctCount >= checkedCount * 0.5 ? 'text-peach-500' : 'text-incorrect'}`}>
            {correctCount} / {checkedCount} correct
          </span>
        </div>
      )}

      <div className="space-y-5">
        {questions.map((q, i) => {
          const isChecked = checked[q.id];
          const isCorrect = isChecked && answers[q.id] === q.correctAnswer;
          const isWrong = isChecked && answers[q.id] !== q.correctAnswer;

          return (
            <div key={q.id} className={`p-5 rounded-2xl border transition-colors ${
              isCorrect ? 'bg-green-50 border-correct/20' : isWrong ? 'bg-red-50 border-incorrect/20' : 'bg-white border-peach-100'
            }`}>
              <p className="text-ink mb-3">
                <span className="text-ink-light mr-2 font-medium">{i + 1}.</span>
                {q.prompt}
              </p>

              {(q.type === 'fill-blank' || q.type === 'choose') && q.options && (
                <div className="flex flex-wrap gap-2 mb-3">
                  {q.options.map((opt, oi) => (
                    <label key={oi} className={`flex items-center gap-2 cursor-pointer px-3 py-1.5 rounded-lg border transition-colors ${
                      answers[q.id] === opt
                        ? isChecked
                          ? opt === q.correctAnswer ? 'bg-green-100 border-correct font-semibold' : 'bg-red-100 border-incorrect'
                          : 'bg-iris-100 border-iris-300'
                        : isChecked && opt === q.correctAnswer
                          ? 'bg-green-100 border-correct font-semibold'
                          : 'bg-white border-iris-100 hover:border-iris-200'
                    }`}>
                      <input
                        type="radio"
                        name={`practice-${q.id}`}
                        value={opt}
                        checked={answers[q.id] === opt}
                        onChange={() => !isChecked && setAnswers(prev => ({ ...prev, [q.id]: opt }))}
                        disabled={isChecked}
                        className="accent-iris-600"
                      />
                      <span className="text-sm text-ink">{opt}</span>
                    </label>
                  ))}
                </div>
              )}

              {q.type === 'translate' && (
                <textarea
                  value={answers[q.id] ?? ''}
                  onChange={e => !isChecked && setAnswers(prev => ({ ...prev, [q.id]: e.target.value }))}
                  disabled={isChecked}
                  placeholder="Type your French translation..."
                  className="w-full border border-iris-100 rounded-xl p-3 text-ink bg-white focus:outline-none focus:ring-2 focus:ring-iris-200 resize-none disabled:bg-iris-50/30 mb-3"
                  rows={2}
                />
              )}

              {!isChecked && (
                <div className="flex gap-2">
                  <button
                    onClick={() => handleCheck(q.id)}
                    disabled={!answers[q.id]}
                    className="text-sm px-4 py-1.5 rounded-lg bg-iris-500 text-white hover:bg-iris-600 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                  >
                    Check
                  </button>
                  <button
                    onClick={() => handleReveal(q.id, q.correctAnswer)}
                    className="text-sm px-4 py-1.5 rounded-lg border border-peach-300 text-peach-500 hover:bg-peach-50 transition-colors"
                  >
                    Reveal Answer
                  </button>
                </div>
              )}

              {isChecked && (
                <div className="mt-2">
                  {isCorrect && <p className="text-sm text-correct font-semibold">Correct!</p>}
                  {isWrong && (
                    <p className="text-sm text-incorrect">
                      Not quite. Correct answer: <span className="font-semibold text-correct">{q.correctAnswer}</span>
                    </p>
                  )}
                  <button
                    onClick={() => toggleExplanation(q.id)}
                    className="text-xs text-iris-500 hover:text-iris-600 mt-1 font-medium"
                  >
                    {showExplanation[q.id] ? 'Hide explanation' : 'Show explanation'}
                  </button>
                  {showExplanation[q.id] && (
                    <p className="text-sm text-ink-light mt-2 p-3 bg-iris-50 rounded-xl border border-iris-100">
                      {q.explanation}
                    </p>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Bottom nav */}
      <div className="mt-10 pt-6 border-t border-peach-100 flex justify-between items-center gap-4">
        <Link
          href={`/chapter/${chapterId}/${classId}`}
          className="flex items-center gap-2 text-iris-600 hover:text-iris-700 font-medium text-sm sm:text-base"
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="flex-shrink-0"><path d="M10 12L6 8L10 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
          Back to Lesson
        </Link>
        <Link href="/" className="flex items-center gap-2 text-peach-500 hover:text-peach-400 font-medium text-sm sm:text-base">
          Dashboard
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="flex-shrink-0"><path d="M6 4L10 8L6 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
        </Link>
      </div>
    </div>
  );
}
