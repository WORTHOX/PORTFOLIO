import { createContext, useContext, useMemo, useState } from 'react';
import { detectDevicePerformance, getPerformanceSettings } from '../utils/PerformanceDetector';

import { useReducedMotion } from '../hooks/useReducedMotion';

const PerformanceContext = createContext(null);

// Context and hook intentionally share a module.
// eslint-disable-next-line react-refresh/only-export-components
export const usePerformance = () => {
    const context = useContext(PerformanceContext);
    if (!context) throw new Error('usePerformance must be used within PerformanceProvider');
    return context;
};

export function PerformanceProvider({ children }) {
    const [performanceTier, setManualTier] = useState(detectDevicePerformance);
    const reducedMotion = useReducedMotion();
    const settings = useMemo(() => {
        const detected = getPerformanceSettings(performanceTier);
        return reducedMotion ? { ...detected, enableParallax: false, enableSmoothScroll: false, animationQuality: 'low' } : detected;
    }, [performanceTier, reducedMotion]);
    const value = useMemo(() => ({ performanceTier, settings, reducedMotion, setManualTier }), [performanceTier, settings, reducedMotion]);
    return <PerformanceContext.Provider value={value}>{children}</PerformanceContext.Provider>;
}
