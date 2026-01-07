import { useEffect, useRef } from 'react';

/**
 * Custom hook for reduced motion support
 * Returns true if user prefers reduced motion
 */
export const useReducedMotion = () => {
    const prefersReducedMotion = useRef(false);

    useEffect(() => {
        const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
        prefersReducedMotion.current = mediaQuery.matches;

        const handleChange = (e) => {
            prefersReducedMotion.current = e.matches;
        };

        mediaQuery.addEventListener('change', handleChange);
        return () => mediaQuery.removeEventListener('change', handleChange);
    }, []);

    return prefersReducedMotion.current;
};
