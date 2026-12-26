import { createContext, useContext, useEffect, useState } from 'react';
import Lenis from 'lenis';
import { usePerformance } from '../contexts/PerformanceContext';

const LenisContext = createContext(null);
// eslint-disable-next-line react-refresh/only-export-components
export const useLenis = () => useContext(LenisContext);

export function LenisProvider({ children }) {
    const { reducedMotion } = usePerformance();
    const [lenis, setLenis] = useState(null);
    useEffect(() => {
        if (reducedMotion || matchMedia('(pointer: coarse)').matches) return;
        const instance = new Lenis({ duration: 0.5, easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)), smoothWheel: true, wheelMultiplier: 2, autoRaf: true });
        // The state exposes the external Lenis instance to route effects.
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setLenis(instance);
        return () => instance.destroy();
    }, [reducedMotion]);
    return <LenisContext.Provider value={lenis}>{children}</LenisContext.Provider>;
}
