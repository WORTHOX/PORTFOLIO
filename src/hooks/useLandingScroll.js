import { useCallback, useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useLenis } from '../components/LenisContext';
import { usePerformance } from '../contexts/PerformanceContext';

export function useLandingScroll(detailPath) {
    const location = useLocation();
    const navigate = useNavigate();
    const lenis = useLenis();
    const { reducedMotion } = usePerformance();
    const returning = Boolean(location.state?.reverseAnimation && !reducedMotion);
    const [scrollProgress, setScrollProgress] = useState(() => returning ? 1 : 0);
    const sceneReady = useRef(false);
    const onSceneReady = useCallback(() => { sceneReady.current = true; }, []);
    const locked = useRef(false);

    useEffect(() => {
        let frame = 0;
        let reverseFrame = 0;
        let unlockTimer = 0;
        let reversing = returning;
        const maxScroll = () => Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
        const update = () => {
            frame = 0;
            if (reversing) return;
            const max = maxScroll();
            const progress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
            setScrollProgress(progress);
            if (progress > 0.99 && !locked.current) {
                locked.current = true;
                navigate(detailPath, { state: { fromImmersive: true } });
            }
        };
        const onScroll = () => { if (!frame && !reversing) frame = requestAnimationFrame(update); };
        const consumeReturn = () => {
            // This marker is a one-time transition, not a persistent route preference.
            if (history.state?.usr?.reverseAnimation) {
                history.replaceState({ ...history.state, usr: { ...history.state.usr, reverseAnimation: false } }, '');
            }
        };
        window.addEventListener('scroll', onScroll, { passive: true });
        locked.current = true;
        if (returning) {
            // Drive the actual monolith, UI and whiteout directly. Native scroll events
            // can be coalesced or blocked by Lenis/mobile scroll restoration.
            lenis?.stop();
            const applyProgress = (progress) => {
                setScrollProgress(progress);
                window.scrollTo({ top: maxScroll() * progress, behavior: 'instant' });
            };
            const waitStarted = performance.now();
            let lastTime = 0;
            let elapsed = 0;
            const animate = (now) => {
                // A slow shader/frame must not consume the whole visible animation.
                elapsed += Math.min(100, Math.max(0, now - lastTime));
                lastTime = now;
                const t = Math.min(1, elapsed / 3400);
                const progress = t <= 0.2441 ? 0.25 * t / 0.2441 : t <= 0.7235 ? 0.25 + 0.5 * (t - 0.2441) / 0.4794 : 0.75 + 0.25 * (t - 0.7235) / 0.2765;
                applyProgress(1 - progress);
                if (t < 1) reverseFrame = requestAnimationFrame(animate);
                else {
                    lenis?.scrollTo(0, { immediate: true, force: true });
                    lenis?.start();
                    reversing = false;
                    consumeReturn();
                    unlockTimer = window.setTimeout(() => { locked.current = false; }, 300);
                }
            };
            const waitForScene = (now) => {
                if (!sceneReady.current && now - waitStarted < 12000) {
                    reverseFrame = requestAnimationFrame(waitForScene);
                    return;
                }
                lastTime = now;
                reverseFrame = requestAnimationFrame(animate);
            };
            reverseFrame = requestAnimationFrame((now) => {
                applyProgress(1);
                waitForScene(now);
            });
        } else {
            window.scrollTo({ top: 0, behavior: 'instant' });
            lenis?.scrollTo(0, { immediate: true, force: true });
            if (location.state?.reverseAnimation) consumeReturn();
            locked.current = false;
            onScroll();
        }
        return () => {
            window.removeEventListener('scroll', onScroll);
            cancelAnimationFrame(frame);
            cancelAnimationFrame(reverseFrame);
            clearTimeout(unlockTimer);
            lenis?.start();
        };
    }, [detailPath, location.key, location.state, navigate, lenis, reducedMotion, returning]);

    return { scrollProgress, onSceneReady };
}
