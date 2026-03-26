'use client';

import { VocabularyItem } from '@/data/types';
import AudioButton from './AudioButton';

export default function VocabularyTable({ items }: { items: VocabularyItem[] }) {
  const mid = Math.ceil(items.length / 2);
  const left = items.slice(0, mid);
  const right = items.slice(mid);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 bg-peach-50 rounded-2xl p-4 sm:p-5 border border-peach-100">
      {[left, right].map((col, ci) => (
        <div key={ci}>
          {col.map((item, i) => (
            <div key={i} className="py-2 border-b border-peach-100 last:border-0">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <AudioButton text={item.french} />
                  <span className="font-medium text-ink">{item.french}</span>
                </div>
                <span className="text-ink-light italic text-right flex-shrink-0">{item.english}</span>
              </div>
              {item.pronunciation && (
                <p className="text-xs text-iris-400 ml-8 mt-0.5">{item.pronunciation}</p>
              )}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}
