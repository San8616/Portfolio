import { useEffect, useState } from 'react';
import { usePrefersReducedMotion } from './usePrefersReducedMotion';

export function useTypingEffect(words, { typeSpeed = 68, deleteSpeed = 38, pauseMs = 1750 } = {}) {
  const prefersReduced = usePrefersReducedMotion();
  const safeWords = words?.length ? words : [''];
  const [wordIndex, setWordIndex] = useState(0);
  const [displayText, setDisplayText] = useState(safeWords[0]);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (prefersReduced || safeWords.length <= 1) {
      setDisplayText(safeWords[0]);
      return undefined;
    }

    const currentWord = safeWords[wordIndex % safeWords.length];
    let timeoutId;

    if (!isDeleting && displayText === currentWord) {
      timeoutId = setTimeout(() => setIsDeleting(true), pauseMs);
    } else if (isDeleting && displayText === '') {
      setIsDeleting(false);
      setWordIndex((prev) => (prev + 1) % safeWords.length);
    } else {
      const nextLength = displayText.length + (isDeleting ? -1 : 1);
      timeoutId = setTimeout(
        () => setDisplayText(currentWord.slice(0, nextLength)),
        isDeleting ? deleteSpeed : typeSpeed
      );
    }

    return () => clearTimeout(timeoutId);
  }, [displayText, isDeleting, wordIndex, safeWords, typeSpeed, deleteSpeed, pauseMs, prefersReduced]);

  return {
    text: prefersReduced ? safeWords[0] : displayText,
    prefersReduced,
  };
}

