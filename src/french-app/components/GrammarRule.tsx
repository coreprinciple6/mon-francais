'use client';

import { GrammarRule as GrammarRuleType } from '@/data/types';
import AudioButton from './AudioButton';

export default function GrammarRule({ rules }: { rules: GrammarRuleType[] }) {
  return (
    <div className="bg-iris-50 rounded-2xl p-4 sm:p-5 border border-iris-100">
      {/* Desktop: table layout */}
      <table className="w-full hidden sm:table">
        <tbody>
          {rules.map((rule, i) => (
            <tr key={i} className="border-b border-iris-100 last:border-0">
              <td className="py-2.5 pr-4 font-bold text-iris-600 w-28 align-top">{rule.label}</td>
              <td className="py-2.5 pr-4 align-top">
                <div className="flex items-start gap-2">
                  <AudioButton text={rule.example} />
                  <div>
                    <span className="text-ink">{rule.example}</span>
                    {rule.pronunciation && (
                      <p className="text-xs text-iris-400 mt-0.5">{rule.pronunciation}</p>
                    )}
                  </div>
                </div>
              </td>
              {rule.translation && (
                <td className="py-2.5 text-ink-light italic align-top">{rule.translation}</td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
      {/* Mobile: stacked layout */}
      <div className="sm:hidden space-y-3">
        {rules.map((rule, i) => (
          <div key={i} className="border-b border-iris-100 last:border-0 pb-3 last:pb-0">
            <p className="font-bold text-iris-600 text-sm mb-1">{rule.label}</p>
            <div className="flex items-start gap-2">
              <AudioButton text={rule.example} />
              <div>
                <span className="text-ink">{rule.example}</span>
                {rule.pronunciation && (
                  <p className="text-xs text-iris-400 mt-0.5">{rule.pronunciation}</p>
                )}
              </div>
            </div>
            {rule.translation && (
              <p className="text-ink-light italic text-sm mt-1 ml-8">{rule.translation}</p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
