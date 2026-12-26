import React, { useRef, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion as Motion, useSpring, useTransform, useMotionValue } from 'framer-motion';

import { isCompactScreen } from '../mobileLanding';

export default function ScrollToNext({ nextPath, nextName }) {
    if (isCompactScreen()) {
        return <div className="detail-next relative z-40 py-10 px-6">
            <a href={nextPath} className="flex items-center justify-between gap-4 border border-white/20 rounded-lg p-5 text-base font-medium text-white min-h-14">Next: {nextName || 'Explore'} <span aria-hidden="true">→</span></a>
        </div>;
    }
    return <DesktopScrollToNext nextPath={nextPath} />;
}

function DesktopScrollToNext({ nextPath }) {
    const containerRef = useRef(null);
    const navigate = useNavigate();

    // Use MotionValue for direct shared value manipulation without re-renders
    const progress = useMotionValue(0);
    const springProgress = useSpring(progress, { stiffness: 100, damping: 30 });
    const scaleX = useTransform(springProgress, [0, 100], [0, 1]);

    // Refs for internal logic to avoid closure staleness
    const isLockedRef = useRef(false);
    const [isLockedState, setIsLockedState] = useState(false); // For UI updates like text
    const inactivityTimer = useRef(null);
    const isNavigating = useRef(false);

    // 1. Detect Bottom & Lock
    useEffect(() => {
        const handleScroll = () => {
            if (isLockedRef.current) return;

            const scrollPosition = window.scrollY + window.innerHeight;
            const docHeight = document.documentElement.scrollHeight;

            // 50px tolerance
            if (docHeight - scrollPosition < 50) {
                isLockedRef.current = true;
                setIsLockedState(true);
                document.body.style.overflow = 'hidden';
            }
        };

        window.addEventListener('scroll', handleScroll);
        // Check on mount
        handleScroll();

        return () => {
            window.removeEventListener('scroll', handleScroll);
            document.body.style.overflow = '';
        };
    }, []);

    // 2. Wheel Logic (The "Tracker")
    useEffect(() => {
        const handleWheel = (e) => {
            if (!isLockedRef.current) return;

            // Reset Inactivity Timer on every scroll event
            if (inactivityTimer.current) clearTimeout(inactivityTimer.current);

            const delta = e.deltaY;

            // Unlock if scrolling UP significant amount at 0 progress
            if (delta < -20 && progress.get() <= 0) {
                isLockedRef.current = false;
                setIsLockedState(false);
                document.body.style.overflow = '';
                return;
            }

            // Calculate new progress
            const current = progress.get();
            // Ultra-Low Sensitivity: 0.02 means you need to scroll significantly more
            let next = current + (delta * 0.02);

            // Clamp
            if (next < 0) next = 0;
            if (next > 100) next = 100;

            progress.set(next);

            // Navigate if full (with delay for visual completeness)
            if (next >= 100 && !isNavigating.current) {
                isNavigating.current = true;
                progress.set(100); // Ensure it's maxed

                // Allow the spring animation to catch up and the user to see "Full"
                setTimeout(() => {
                    navigate(nextPath);
                    document.body.style.overflow = '';
                }, 500);
            }

            // Set Inactivity Reset (1.9s)
            // Only reset if we are NOT navigating
            if (!isNavigating.current) {
                inactivityTimer.current = setTimeout(() => {
                    // If not complete, reset to 0
                    if (progress.get() < 100) {
                        progress.set(0);
                    }
                }, 1900);
            }
        };

        window.addEventListener('wheel', handleWheel, { passive: false });

        return () => {
            window.removeEventListener('wheel', handleWheel);
            if (inactivityTimer.current) clearTimeout(inactivityTimer.current);
            document.body.style.overflow = '';
        };
    }, [navigate, nextPath, progress]);

    // Dynamic Text
    const getQuote = (path) => {
        if (path.includes('works')) return "Witness the architecture of my magnum opus.";
        if (path.includes('projects')) return "Decode the blueprint of my digital arsenal.";
        if (path.includes('interests')) return "Venture beyond the syntax into the unknown.";
        return "Ascend back to the genesis.";
    };

    const quote = getQuote(nextPath);

    return (
        <div
            ref={containerRef}
            className="relative h-[40vh] w-full flex flex-col items-center justify-center bg-transparent overflow-hidden z-40"
        >
            <div className="relative z-50 flex flex-col items-center justify-center px-6 text-center max-w-4xl mx-auto w-full">

                <Motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="text-2xl md:text-3xl font-serif italic text-white mb-8 leading-tight selection:bg-cyan-500/30"
                >
                    {quote}
                </Motion.h2>

                {/* Progress Bar Track: Smaller width (w-32 approx 128px), h-3 thickness, Center Origin */}
                <div className="w-32 h-3 bg-white/20 rounded-full overflow-hidden mb-6 relative backdrop-blur-sm border border-white/10">
                    <Motion.div
                        style={{ scaleX }}
                        className="absolute top-0 left-0 bottom-0 w-full bg-cyan-400 origin-center shadow-[0_0_20px_rgba(34,211,238,0.8)]"
                    />
                </div>

                <div className="flex items-center gap-3">
                    <Motion.span
                        animate={{ opacity: isLockedState ? 1 : 0.5, scale: isLockedState ? 1.05 : 1 }}
                        className="text-xs font-mono uppercase tracking-[0.2em] text-gray-300 transition-colors duration-300"
                    >
                        {isLockedState ? "SCROLL TO FILL" : "SCROLL DOWN"}
                    </Motion.span>
                </div>
            </div>
        </div>
    );
}
