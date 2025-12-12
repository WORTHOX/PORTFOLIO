import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useLenis } from './LenisContext';

export default function ScrollToTop() {
    const { pathname } = useLocation();
    const lenis = useLenis();

    useEffect(() => {
        // Native Browser Reset
        if ('scrollRestoration' in window.history) {
            window.history.scrollRestoration = 'manual';
        }
        window.scrollTo(0, 0);

        // Lenis Reset
        if (lenis) {
            // Immediate: true bypasses smoothing for instant jump
            lenis.scrollTo(0, { immediate: true, force: true });
        }
    }, [pathname, lenis]);

    return null;
}
