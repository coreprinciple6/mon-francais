'use client';

import { useState, useEffect, useCallback, useRef } from 'react';

interface AudioButtonProps {
  text: string;
  size?: 'sm' | 'md';
}

// Known high-quality native French voices by name (prioritized)
const PREFERRED_FRENCH_VOICES = [
  'Thomas',        // macOS high-quality French
  'Amelie',        // macOS Canadian French (still native)
  'Google français', // Chrome's Google French voice
  'Microsoft Paul', // Windows French
  'Microsoft Julie', // Windows French
  'Microsoft Hortense', // Windows French
];

function getBestFrenchVoice(voices: SpeechSynthesisVoice[]): SpeechSynthesisVoice | null {
  // Filter to French voices only (fr-FR, fr-CA, fr)
  const frenchVoices = voices.filter(v => v.lang.startsWith('fr'));
  if (frenchVoices.length === 0) return null;

  // 1. Try preferred voices first (these are known high-quality native speakers)
  for (const name of PREFERRED_FRENCH_VOICES) {
    const match = frenchVoices.find(v => v.name.includes(name));
    if (match) return match;
  }

  // 2. Prefer non-local (network) voices -- these are usually higher quality (Google, etc.)
  const networkVoice = frenchVoices.find(v => !v.localService && v.lang === 'fr-FR');
  if (networkVoice) return networkVoice;

  // 3. Prefer fr-FR over fr-CA or other variants
  const frFR = frenchVoices.find(v => v.lang === 'fr-FR');
  if (frFR) return frFR;

  // 4. Any French voice
  return frenchVoices[0];
}

export default function AudioButton({ text, size = 'sm' }: AudioButtonProps) {
  const [supported, setSupported] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const voiceRef = useRef<SpeechSynthesisVoice | null>(null);
  const voicesLoadedRef = useRef(false);

  useEffect(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    setSupported(true);

    // Voices load asynchronously in Chrome -- need to listen for the event
    const loadVoices = () => {
      const voices = window.speechSynthesis.getVoices();
      if (voices.length > 0) {
        voiceRef.current = getBestFrenchVoice(voices);
        voicesLoadedRef.current = true;
      }
    };

    loadVoices();
    window.speechSynthesis.addEventListener('voiceschanged', loadVoices);
    return () => {
      window.speechSynthesis.removeEventListener('voiceschanged', loadVoices);
    };
  }, []);

  const speak = useCallback(() => {
    if (!supported) return;

    window.speechSynthesis.cancel();

    // If voices haven't loaded yet, try one more time
    if (!voicesLoadedRef.current) {
      const voices = window.speechSynthesis.getVoices();
      if (voices.length > 0) {
        voiceRef.current = getBestFrenchVoice(voices);
        voicesLoadedRef.current = true;
      }
    }

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'fr-FR';
    utterance.rate = 0.85;
    utterance.pitch = 1;

    if (voiceRef.current) {
      utterance.voice = voiceRef.current;
    }

    utterance.onstart = () => setSpeaking(true);
    utterance.onend = () => setSpeaking(false);
    utterance.onerror = () => setSpeaking(false);

    window.speechSynthesis.speak(utterance);
  }, [text, supported]);

  if (!supported) return null;

  const sizeClasses = size === 'sm' ? 'w-6 h-6' : 'w-7 h-7';

  return (
    <button
      onClick={speak}
      title={`Listen: "${text}"`}
      className={`${sizeClasses} inline-flex items-center justify-center rounded-full transition-colors flex-shrink-0 ${
        speaking
          ? 'bg-iris-500 text-white'
          : 'bg-iris-100 text-iris-500 hover:bg-iris-200'
      }`}
    >
      <svg
        width={size === 'sm' ? 12 : 14}
        height={size === 'sm' ? 12 : 14}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
        {speaking ? (
          <>
            <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
            <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
          </>
        ) : (
          <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
        )}
      </svg>
    </button>
  );
}
