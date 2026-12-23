import { useEffect, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

interface UseTypingEffectOptions {
  phrases: string[];
  typingSpeed?: number;
  deletingSpeed?: number;
  pauseMs?: number;
}

export function useTypingEffect({
  phrases,
  typingSpeed = 58,
  deletingSpeed = 34,
  pauseMs = 1700,
}: UseTypingEffectOptions): { displayText: string; isDeleting: boolean } {
  const prefersReducedMotion = useReducedMotion();
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion || phrases.length === 0) return;

    const currentPhrase = phrases[phraseIndex % phrases.length];

    if (!isDeleting && charIndex === currentPhrase.length) {
      const pauseTimer = window.setTimeout(() => setIsDeleting(true), pauseMs);
      return () => window.clearTimeout(pauseTimer);
    }

    if (isDeleting && charIndex === 0) {
      const nextTimer = window.setTimeout(() => {
        setIsDeleting(false);
        setPhraseIndex((prev) => (prev + 1) % phrases.length);
      }, 220);
      return () => window.clearTimeout(nextTimer);
    }

    const stepDelay = isDeleting ? deletingSpeed : typingSpeed;
    const timer = window.setTimeout(() => {
      setCharIndex((prev) => prev + (isDeleting ? -1 : 1));
    }, stepDelay);

    return () => window.clearTimeout(timer);
  }, [
    charIndex,
    deletingSpeed,
    isDeleting,
    pauseMs,
    phraseIndex,
    phrases,
    prefersReducedMotion,
    typingSpeed,
  ]);

  if (prefersReducedMotion) {
    return { displayText: phrases[0] ?? '', isDeleting: false };
  }

  const currentPhrase = phrases[phraseIndex % phrases.length] ?? '';
  return {
    displayText: currentPhrase.slice(0, charIndex),
    isDeleting,
  };
}
