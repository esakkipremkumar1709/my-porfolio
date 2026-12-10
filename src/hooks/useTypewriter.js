import { useState, useEffect } from 'react';

/**
 * Custom hook for typewriter text effect
 * @param {string[]} words - Array of words/phrases to cycle through
 * @param {number} typingSpeed - Delay between characters when typing (ms)
 * @param {number} deletingSpeed - Delay between characters when deleting (ms)
 * @param {number} pauseDuration - Delay before starting to delete (ms)
 */
export function useTypewriter(
  words = ['Frontend Developer', 'Web Designer', 'UI/UX Designer'],
  typingSpeed = 100,
  deletingSpeed = 50,
  pauseDuration = 1800
) {
  const [wordIndex, setWordIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentWord = words[wordIndex % words.length];

    let timer;
    if (isDeleting) {
      // Deleting text
      timer = setTimeout(() => {
        setCurrentText((prev) => currentWord.substring(0, prev.length - 1));
      }, deletingSpeed);
    } else {
      // Typing text
      timer = setTimeout(() => {
        setCurrentText((prev) => currentWord.substring(0, prev.length + 1));
      }, typingSpeed);
    }

    // Handle transition between typing & deleting
    if (!isDeleting && currentText === currentWord) {
      timer = setTimeout(() => {
        setIsDeleting(true);
      }, pauseDuration);
    } else if (isDeleting && currentText === '') {
      setIsDeleting(false);
      setWordIndex((prev) => (prev + 1) % words.length);
    }

    return () => clearTimeout(timer);
  }, [currentText, isDeleting, wordIndex, words, typingSpeed, deletingSpeed, pauseDuration]);

  return currentText;
}
