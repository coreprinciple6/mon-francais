'use client';

import { useState, useEffect } from 'react';

interface Props {
  chapterId: string;
  classId: string;
  onSave: () => void;
}

const STORAGE_PREFIX = 'french-summary-';

export default function SummarySection({ chapterId, classId, onSave }: Props) {
  const key = `${STORAGE_PREFIX}${chapterId}-${classId}`;
  const [text, setText] = useState('');
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem(key);
    if (stored) {
      setText(stored);
      setSaved(true);
    }
  }, [key]);

  const handleSave = () => {
    localStorage.setItem(key, text);
    setSaved(true);
    onSave();
  };

  return (
    <div className="rounded-2xl p-4 sm:p-6 bg-white border border-peach-100 shadow-sm">
      <h3 className="text-lg font-bold text-ink mb-1">Your Summary</h3>
      <p className="text-sm text-ink-light mb-4">Write down what you learned in your own words. This helps reinforce your memory.</p>
      <textarea
        value={text}
        onChange={e => { setText(e.target.value); setSaved(false); }}
        placeholder="What did you learn today? Summarize the key concepts..."
        className="w-full border border-iris-100 rounded-xl p-4 text-ink bg-iris-50/30 focus:outline-none focus:ring-2 focus:ring-iris-200 focus:border-iris-400 resize-vertical min-h-[120px]"
        rows={5}
      />
      <div className="mt-3 flex items-center gap-3">
        <button
          onClick={handleSave}
          disabled={!text.trim()}
          className="px-6 py-2 bg-iris-600 text-white rounded-xl font-medium hover:bg-iris-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
        >
          {saved ? 'Saved' : 'Save Summary'}
        </button>
        {saved && <span className="text-sm text-correct font-medium">Summary saved</span>}
      </div>
    </div>
  );
}
