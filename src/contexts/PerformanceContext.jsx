import { createContext, useContext, useState, useEffect } from 'react';
import { detectDevicePerformance, getPerformanceSettings, prefersReducedMotion } from '../utils/PerformanceDetector';

const PerformanceContext = createContext();

export const usePerformance = () => {
    const context = useContext(PerformanceContext);
    if (!context) {
        throw new Error('usePerformance must be used within PerformanceProvider');
    }
    return context;
};

export const PerformanceProvider = ({ children }) => {
    const [performanceTier, setPerformanceTier] = useState('medium');
    const [settings, setSettings] = useState(getPerformanceSettings('medium'));
    const [reducedMotion, setReducedMotion] = useState(false);
    const [isDetecting, setIsDetecting] = useState(true);

    useEffect(() => {
        // Detect performance tier
        const tier = detectDevicePerformance();
        const detectedSettings = getPerformanceSettings(tier);
        const userPrefersReducedMotion = prefersReducedMotion();

        setPerformanceTier(tier);
        setSettings(detectedSettings);
        setReducedMotion(userPrefersReducedMotion);
        setIsDetecting(false);

        // Override if user prefers reduced motion
        if (userPrefersReducedMotion) {
            setSettings(prev => ({
                ...prev,
                enableParallax: false,
                enableSmoothScroll: false,
                animationQuality: 'low'
            }));
        }

        // Log performance info in development
        if (import.meta.env.DEV) {
            console.log('🚀 Performance Tier:', tier);
            console.log('⚙️ Settings:', detectedSettings);
            console.log('♿ Reduced Motion:', userPrefersReducedMotion);
        }
    }, []);

    // Allow manual override
    const setManualTier = (tier) => {
        setPerformanceTier(tier);
        setSettings(getPerformanceSettings(tier));
    };

    const value = {
        performanceTier,
        settings,
        reducedMotion,
        isDetecting,
        setManualTier,
        isHighPerformance: performanceTier === 'high',
        isMediumPerformance: performanceTier === 'medium',
        isLowPerformance: performanceTier === 'low',
    };

    return (
        <PerformanceContext.Provider value={value}>
            {children}
        </PerformanceContext.Provider>
    );
};
