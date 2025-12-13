import { useEffect, useRef } from 'react';
import { useLenis } from '../components/LenisContext';

/**
 * Hook to auto-reset scroll to the top if the user stops scrolling
 * in the middle of a transition (e.g. 5% < scroll < 95%) for 3 seconds.
 * 
 * Logic:
 * - Uses a debounced timer (3000ms).
 * - If user moves (scrollProgress changes), timer resets.
 * - If timer fires, we trigger a smooth scroll back to 0.
 */
export default function useAutoScrollReset(scrollProgress) {
    const lenis = useLenis();
    // Track if we invoked the reset to prevent conflicting logic
    const isResettingRef = useRef(false);

    useEffect(() => {
        // If we are nearly at the top, clear the resetting flag
        if (scrollProgress < 0.01) {
            isResettingRef.current = false;
        }

        // If we are currently auto-resetting, don't set new timers
        if (isResettingRef.current) return;

        let timeoutId;

        // Define the "danger zone" where we want to reset if stranded
        // Increased buffer slightly (5% to 95%)
        const isTransitioning = scrollProgress > 0.05 && scrollProgress < 0.95;

        if (isTransitioning) {
            timeoutId = setTimeout(() => {
                // Determine we are resetting
                isResettingRef.current = true;

                if (lenis) {
                    // Smooth, slow reset
                    lenis.scrollTo(0, {
                        duration: 1.5,
                        easing: (t) => 1 - Math.pow(1 - t, 4) // Ease out quart
                    });
                } else {
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                }
            }, 3000);
        }

        // Cleanup: detecting movement clears the timeout
        return () => {
            if (timeoutId) clearTimeout(timeoutId);
        };
    }, [scrollProgress, lenis]);
}
