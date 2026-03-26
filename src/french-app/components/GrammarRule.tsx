'use client';

import { GrammarRule as GrammarRuleType } from '@/data/types';
import AudioButton from './AudioButton';

export default function GrammarRule({ rules }: { rules: GrammarRuleType[] }) {
  return (
    <div className="bg-iris-50 rounded-2xl p-5 border border-iris-100">
      <table className="w-full">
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
    </div>
  );
}
