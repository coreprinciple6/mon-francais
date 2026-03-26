'use client';

import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { vocabLevels } from '@/data/vocabulary';
import { VocabWord, VocabTopic } from '@/data/vocabulary/types';
import AudioButton from '@/components/AudioButton';

const STORAGE_KEY = 'french-vocab-progress';

type VocabProgress = Record<string, boolean>; // wordId -> learned

function loadProgress(): VocabProgress {
  if (typeof window === 'undefined') return {};
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch { return {}; }
}

function saveProgress(progress: VocabProgress) {
  if (typeof window === 'undefined') return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
}

function WordCard({ word, learned, onToggle }: { word: VocabWord; learned: boolean; onToggle: () => void }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className={`rounded-xl border p-4 transition-colors ${learned ? 'bg-green-50 border-correct/20' : 'bg-white border-peach-100'}`}>
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-2 min-w-0 flex-1">
          <AudioButton text={word.french} />
          <div className="min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="font-semibold text-ink text-lg">{word.french}</span>
              <span className="text-ink-light">--</span>
              <span className="text-ink-light">{word.english}</span>
            </div>
            <p className="text-xs text-iris-400 mt-0.5">{word.pronunciation}</p>
          </div>
        </div>
        <div className="flex items-center gap-2 flex-shrink-0">
          <button
            onClick={() => setExpanded(!expanded)}
            className="text-xs px-2.5 py-1 rounded-lg border border-iris-100 text-iris-500 hover:bg-iris-50 transition-colors"
          >
            {expanded ? 'Hide' : 'Examples'}
          </button>
          <button
            onClick={onToggle}
            className={`text-xs px-2.5 py-1 rounded-lg font-medium transition-colors ${
              learned
                ? 'bg-correct text-white hover:bg-correct/80'
                : 'border border-peach-200 text-ink-light hover:bg-peach-50'
            }`}
          >
            {learned ? 'Learned' : 'Mark learned'}
          </button>
        </div>
      </div>

      {expanded && (
        <div className="mt-3 ml-8 space-y-2">
          {word.examples.map((ex, i) => (
            <div key={i} className="py-1.5">
              <div className="flex items-start gap-2">
                <AudioButton text={ex.french} size="sm" />
                <div>
                  <p className="text-sm text-ink font-medium">{ex.french}</p>
                  <p className="text-sm text-ink-light italic">{ex.english}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function TopicSection({ topic, progress, onToggleWord }: { topic: VocabTopic; progress: VocabProgress; onToggleWord: (wordId: string) => void }) {
  const [collapsed, setCollapsed] = useState(false);
  const learnedCount = topic.words.filter(w => progress[w.id]).length;
  const percent = Math.round((learnedCount / topic.words.length) * 100);

  return (
    <div className="mb-8">
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="w-full flex items-center justify-between pb-3 border-b border-peach-100 mb-4"
      >
        <div className="flex items-center gap-3">
          <h3 className="text-lg font-semibold text-ink">{topic.name}</h3>
          <span className="text-xs text-ink-light">{topic.description}</span>
        </div>
        <div className="flex items-center gap-3">
          <span className={`text-sm font-medium ${percent === 100 ? 'text-correct' : 'text-ink-light'}`}>
            {learnedCount}/{topic.words.length}
          </span>
          <div className="w-20 h-1.5 bg-iris-100 rounded-full overflow-hidden">
            <div
              className="h-1.5 rounded-full transition-all duration-300"
              style={{ width: `${percent}%`, background: 'linear-gradient(90deg, #A78BFA, #F97316)' }}
            />
          </div>
          <svg
            width="16" height="16" viewBox="0 0 16 16" fill="none"
            className={`text-ink-light transition-transform ${collapsed ? '' : 'rotate-180'}`}
          >
            <path d="M4 6L8 10L12 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
      </button>

      {!collapsed && (
        <div className="grid grid-cols-1 gap-3">
          {topic.words.map(word => (
            <WordCard
              key={word.id}
              word={word}
              learned={!!progress[word.id]}
              onToggle={() => onToggleWord(word.id)}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default function VocabularyPage() {
  const [activeLevel, setActiveLevel] = useState(0);
  const [progress, setProgress] = useState<VocabProgress>({});
  const [hydrated, setHydrated] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    setProgress(loadProgress());
    setHydrated(true);
  }, []);

  const toggleWord = useCallback((wordId: string) => {
    setProgress(prev => {
      const next = { ...prev, [wordId]: !prev[wordId] };
      saveProgress(next);
      return next;
    });
  }, []);

  const currentLevel = vocabLevels[activeLevel];

  // Filter topics by search
  const filteredTopics = searchQuery.trim()
    ? currentLevel.topics.map(topic => ({
        ...topic,
        words: topic.words.filter(w =>
          w.french.toLowerCase().includes(searchQuery.toLowerCase()) ||
          w.english.toLowerCase().includes(searchQuery.toLowerCase())
        ),
      })).filter(topic => topic.words.length > 0)
    : currentLevel.topics;

  // Stats
  const totalWords = currentLevel.topics.reduce((sum, t) => sum + t.words.length, 0);
  const learnedWords = hydrated
    ? currentLevel.topics.reduce((sum, t) => sum + t.words.filter(w => progress[w.id]).length, 0)
    : 0;
  const levelPercent = totalWords > 0 ? Math.round((learnedWords / totalWords) * 100) : 0;

  return (
    <div className="max-w-4xl mx-auto px-6 py-10">
      {/* Back */}
      <Link
        href="/"
        className="mb-6 flex items-center gap-2 text-sm text-ink-light hover:text-iris-600 transition-colors"
      >
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
          <path d="M10 12L6 8L10 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
        Dashboard
      </Link>

      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-ink mb-2">Vocabulary</h1>
        <p className="text-ink-light">Build your French word bank. Mark words as learned to track your progress.</p>
      </div>

      {/* Level Tabs */}
      <div className="flex gap-2 mb-6">
        {vocabLevels.map((lvl, i) => (
          <button
            key={lvl.id}
            onClick={() => { setActiveLevel(i); setSearchQuery(''); }}
            className={`px-5 py-2.5 rounded-xl font-medium text-sm transition-colors ${
              activeLevel === i
                ? 'bg-iris-600 text-white'
                : 'bg-white border border-peach-100 text-ink-light hover:border-iris-200'
            }`}
          >
            Level {lvl.level}: {lvl.title}
          </button>
        ))}
      </div>

      {/* Stats Bar */}
      <div className="mb-6 p-5 rounded-2xl bg-gradient-to-r from-iris-50 to-peach-50 border border-iris-100">
        <div className="flex items-center justify-between mb-3">
          <div>
            <h2 className="text-lg font-bold text-ink">{currentLevel.title}</h2>
            <p className="text-sm text-ink-light">{currentLevel.description}</p>
          </div>
          <div className="text-right">
            <p className="text-2xl font-bold text-iris-600">{learnedWords}<span className="text-ink-light text-base font-normal">/{totalWords}</span></p>
            <p className="text-xs text-ink-light">words learned</p>
          </div>
        </div>
        <div className="w-full h-2 bg-iris-100 rounded-full overflow-hidden">
          <div
            className="h-2 rounded-full transition-all duration-500"
            style={{ width: `${levelPercent}%`, background: 'linear-gradient(90deg, #8B5CF6, #F97316)' }}
          />
        </div>
      </div>

      {/* Search */}
      <div className="mb-6">
        <input
          type="text"
          value={searchQuery}
          onChange={e => setSearchQuery(e.target.value)}
          placeholder="Search words in French or English..."
          className="w-full border border-iris-100 rounded-xl px-4 py-2.5 text-ink bg-white focus:outline-none focus:ring-2 focus:ring-iris-200 focus:border-iris-400"
        />
      </div>

      {/* Topics */}
      {filteredTopics.length === 0 ? (
        <p className="text-center text-ink-light py-10">No words match your search.</p>
      ) : (
        filteredTopics.map(topic => (
          <TopicSection
            key={topic.id}
            topic={topic}
            progress={progress}
            onToggleWord={toggleWord}
          />
        ))
      )}
    </div>
  );
}
