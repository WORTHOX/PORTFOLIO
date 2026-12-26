import { useLayoutEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useLenis } from './LenisContext';

export default function ScrollToTop() {
    const location = useLocation();
    const lenis = useLenis();
    useLayoutEffect(() => {
        if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
        if (location.state?.reverseAnimation) return;
        window.scrollTo({ top: 0, behavior: 'instant' });
        lenis?.scrollTo(0, { immediate: true, force: true });
    }, [location.key, location.state, lenis]);
    return null;
}
