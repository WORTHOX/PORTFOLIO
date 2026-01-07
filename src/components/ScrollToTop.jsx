import { useLayoutEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useLenis } from './LenisContext';

export default function ScrollToTop() {
    const location = useLocation();
    const lenis = useLenis();

    useLayoutEffect(() => {
        // SKIP if navigating with reverse animation intent
        if (location.state?.reverseAnimation) {
            return;
        }

        // 1. Force Manual Scroll Restoration
        if ('scrollRestoration' in window.history) {
            window.history.scrollRestoration = 'manual';
        }

        // 2. Kill Scroll Momentum: Lock Body Immediately
        // executing this in useLayoutEffect guarantees it runs before browser paint
        document.body.style.overflow = 'hidden';

        // 3. Instant Reset
        window.scrollTo(0, 0);
        if (lenis) {
            lenis.stop(); // Stop Lenis processing
            lenis.scrollTo(0, { immediate: true, force: true });
        }

        // 4. Release Lock after Momentum dies
        const timeout = setTimeout(() => {
            document.body.style.overflow = ''; // Unlock
            window.scrollTo(0, 0); // Double check

            if (lenis) {
                lenis.scrollTo(0, { immediate: true, force: true });
                lenis.start(); // Restart Lenis
            }
        }, 400);

        return () => {
            clearTimeout(timeout);
            document.body.style.overflow = '';
            if (lenis) lenis.start();
        };
    }, [location, lenis]);

    return null;
}
