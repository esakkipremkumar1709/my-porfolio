import { useState, useEffect } from 'react';

/**
 * Custom hook to detect active scroll section based on element visibility
 * @param {string[]} sectionIds - Array of section element IDs to monitor
 * @returns {string} activeSection - The ID of the currently active section
 */
export function useActiveSection(sectionIds = ['home', 'about', 'services', 'skills', 'projects', 'contact']) {
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 200; // offset for sticky header

      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const sectionId = sectionIds[i];
        const element = document.getElementById(sectionId);
        if (element) {
          const top = element.offsetTop;
          if (scrollPosition >= top) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Initial check

    return () => window.removeEventListener('scroll', handleScroll);
  }, [sectionIds]);

  return activeSection;
}
