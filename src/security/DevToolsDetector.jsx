import { useEffect, useState } from 'react';

/**
 * DevTools Detector - Detects when browser DevTools is opened
 * Uses multiple detection methods for reliability
 */
export default function DevToolsDetector() {
    const [isDevToolsOpen, setIsDevToolsOpen] = useState(false);
    const [showWarning, setShowWarning] = useState(false);

    useEffect(() => {
        let devToolsCheckInterval;
        const threshold = 160;

        // Method 1: Window size detection
        const checkWindowSize = () => {
            const widthThreshold = window.outerWidth - window.innerWidth > threshold;
            const heightThreshold = window.outerHeight - window.innerHeight > threshold;
            return widthThreshold || heightThreshold;
        };

        // Method 2: Console detection
        const checkConsole = () => {
            const element = new Image();
            let detected = false;
            Object.defineProperty(element, 'id', {
                get: () => {
                    detected = true;
                    throw new Error('DevTools detected');
                }
            });
            console.log(element);
            console.clear();
            return detected;
        };

        // Method 3: Debugger detection
        const checkDebugger = () => {
            const start = performance.now();
            debugger; // Will pause if DevTools open
            const end = performance.now();
            return end - start > 100; // If paused, time difference is large
        };

        // Method 4: toString detection
        const devtools = {
            open: false,
            orientation: null
        };

        const element = new Image();
        Object.defineProperty(element, 'id', {
            get: function () {
                devtools.open = true;
                devtools.orientation = (window.outerWidth - window.innerWidth > threshold) ? 'vertical' : 'horizontal';
            }
        });

        // Combined detection
        const detectDevTools = () => {
            const sizeDetected = checkWindowSize();

            // Show warning if detected
            if (sizeDetected) {
                if (!isDevToolsOpen) {
                    setIsDevToolsOpen(true);
                    setShowWarning(true);
                    console.log('%cWarning!', 'color: red; font-size: 40px; font-weight: bold;');
                    console.log('%cThis site is protected. Unauthorized code inspection may be logged.', 'color: orange; font-size: 16px;');
                }
            } else {
                setIsDevToolsOpen(false);
            }
        };

        // Start monitoring
        devToolsCheckInterval = setInterval(detectDevTools, 1000);
        detectDevTools(); // Initial check

        // Cleanup
        return () => {
            clearInterval(devToolsCheckInterval);
        };
    }, [isDevToolsOpen]);

    // Warning overlay
    if (showWarning) {
        return (
            <div
                className="fixed inset-0 z-[99999] flex items-center justify-center pointer-events-none"
                style={{
                    backdropFilter: isDevToolsOpen ? 'blur(10px)' : 'none',
                    transition: 'backdrop-filter 0.3s ease'
                }}
            >
                {isDevToolsOpen && (
                    <div className="bg-red-500/10 border-2 border-red-500 rounded-lg p-8 max-w-md text-center pointer-events-auto backdrop-blur-sm">
                        <div className="text-6xl mb-4">🚨</div>
                        <h2 className="text-2xl font-bold text-red-500 mb-4">
                            Developer Tools Detected
                        </h2>
                        <p className="text-gray-300 mb-4">
                            This website's code is protected. Unauthorized code inspection or copying is prohibited.
                        </p>
                        <p className="text-sm text-gray-400">
                            © 2026 Sumit Prasad. All rights reserved.
                        </p>
                        <button
                            onClick={() => setShowWarning(false)}
                            className="mt-4 px-6 py-2 bg-red-500 text-white rounded hover:bg-red-600 transition"
                        >
                            I Understand
                        </button>
                    </div>
                )}
            </div>
        );
    }

    return null;
}
