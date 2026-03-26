'use client';

import { ExamplePair as ExamplePairType } from '@/data/types';
import AudioButton from './AudioButton';

export default function ExamplePair({ examples }: { examples: ExamplePairType[] }) {
  return (
    <div className="space-y-1">
      {examples.map((ex, i) => (
        <div key={i} className="py-2.5 border-b border-peach-50 last:border-0">
          <div className="flex flex-col sm:flex-row sm:gap-8">
            <div className="flex items-start gap-2 flex-1 min-w-0">
              <AudioButton text={ex.french} />
              <span className="font-medium text-ink">{ex.french}</span>
            </div>
            <span className="text-ink-light italic flex-1 sm:text-right">{ex.english}</span>
          </div>
          {ex.pronunciation && (
            <p className="text-xs text-iris-400 ml-8 mt-0.5">{ex.pronunciation}</p>
          )}
        </div>
      ))}
    </div>
  );
}
