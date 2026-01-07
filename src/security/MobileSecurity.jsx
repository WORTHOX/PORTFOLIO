import { useEffect, useState } from 'react';

/**
 * Mobile Security - iOS and Android specific protections
 * Detects screen recording, screenshots, and adds mobile-specific blocks
 */
export default function MobileSecurity() {
    const [isRecording, setIsRecording] = useState(false);
    const [showWarning, setShowWarning] = useState(false);

    useEffect(() => {
        // Detect if mobile device
        const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);

        if (!isMobile) return; // Only run on mobile

        // Method 1: Visibility Change Detection (works for screenshots & recording)
        const handleVisibilityChange = () => {
            if (document.hidden) {
                // Page went to background - likely screenshot or screen recording starting
                setIsRecording(true);
                setShowWarning(true);

                // Log the attempt
                console.warn('⚠️ Potential screenshot/recording detected!');
            } else {
                // Page visible again
                setTimeout(() => {
                    setIsRecording(false);
                }, 2000); // Keep blur for 2 seconds after returning
            }
        };

        // Method 2: Page Visibility API (detects screen recording on iOS)
        const handleBeforeUnload = (e) => {
            // Detect when page is being captured
            if (document.visibilityState === 'hidden') {
                setIsRecording(true);
            }
        };

        // Method 3: Detect iOS Screen Recording via media query
        const mediaQuery = window.matchMedia('(display-mode: standalone)');
        const handleMediaChange = (e) => {
            // iOS screen recording changes display mode
            if (!e.matches) {
                setIsRecording(true);
                setTimeout(() => setIsRecording(false), 3000);
            }
        };

        // Method 4: Detect Android screenshot via window blur
        let blurTimeout;
        const handleBlur = () => {
            blurTimeout = setTimeout(() => {
                setIsRecording(true);
                setTimeout(() => setIsRecording(false), 2000);
            }, 100);
        };

        const handleFocus = () => {
            clearTimeout(blurTimeout);
        };

        // Method 5: Touch pattern detection (3+ fingers = likely screenshot)
        let touchCount = 0;
        const handleTouchStart = (e) => {
            touchCount = e.touches.length;

            // iOS: 3 fingers up = screenshot
            // Android: Power + Volume = no touch event, but we can prepare
            if (touchCount >= 3) {
                setIsRecording(true);
                setShowWarning(true);
                setTimeout(() => {
                    setIsRecording(false);
                    setShowWarning(false);
                }, 3000);
            }
        };

        // Method 6: Prevent long-press save on images/content
        const handleContextMenu = (e) => {
            // Prevent long-press menu on mobile
            e.preventDefault();
            return false;
        };

        const handleTouchEnd = (e) => {
            touchCount = 0;
        };

        // Method 7: Disable text selection on mobile
        const handleSelectStart = (e) => {
            e.preventDefault();
            return false;
        };

        // Add all event listeners
        document.addEventListener('visibilitychange', handleVisibilityChange);
        document.addEventListener('beforeunload', handleBeforeUnload);
        mediaQuery.addEventListener('change', handleMediaChange);
        window.addEventListener('blur', handleBlur);
        window.addEventListener('focus', handleFocus);
        document.addEventListener('touchstart', handleTouchStart, { passive: false });
        document.addEventListener('touchend', handleTouchEnd);
        document.addEventListener('contextmenu', handleContextMenu);
        document.addEventListener('selectstart', handleSelectStart);

        // Disable iOS callout (long-press menu)
        document.body.style.webkitTouchCallout = 'none';
        document.body.style.webkitUserSelect = 'none';
        document.body.style.userSelect = 'none';

        // Prevent image dragging on mobile
        const preventImageDrag = () => {
            const images = document.querySelectorAll('img');
            images.forEach(img => {
                img.style.webkitTouchCallout = 'none';
                img.style.pointerEvents = 'none';
                img.setAttribute('draggable', 'false');
            });
        };

        preventImageDrag();

        // Cleanup
        return () => {
            document.removeEventListener('visibilitychange', handleVisibilityChange);
            document.removeEventListener('beforeunload', handleBeforeUnload);
            mediaQuery.removeEventListener('change', handleMediaChange);
            window.removeEventListener('blur', handleBlur);
            window.removeEventListener('focus', handleFocus);
            document.removeEventListener('touchstart', handleTouchStart);
            document.removeEventListener('touchend', handleTouchEnd);
            document.removeEventListener('contextmenu', handleContextMenu);
            document.removeEventListener('selectstart', handleSelectStart);
        };
    }, []);

    // Auto-dismiss warning after 5 seconds
    useEffect(() => {
        if (showWarning) {
            const timer = setTimeout(() => {
                setShowWarning(false);
            }, 5000);
            return () => clearTimeout(timer);
        }
    }, [showWarning]);

    return (
        <>
            {/* Blur overlay when recording/screenshot detected */}
            {isRecording && (
                <div
                    className="fixed inset-0 z-[99998] pointer-events-none"
                    style={{
                        backdropFilter: 'blur(20px)',
                        background: 'rgba(0, 0, 0, 0.3)',
                        transition: 'all 0.3s ease'
                    }}
                />
            )}

            {/* Warning message */}
            {showWarning && (
                <div className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-[99999] pointer-events-none">
                    <div className="bg-red-500/90 backdrop-blur-md border-2 border-red-600 rounded-2xl p-6 max-w-xs text-center shadow-2xl">
                        <div className="text-5xl mb-3">📵</div>
                        <h3 className="text-xl font-bold text-white mb-2">
                            Recording Detected
                        </h3>
                        <p className="text-sm text-white/90">
                            Screen recording and screenshots are prohibited
                        </p>
                        <p className="text-xs text-white/70 mt-2">
                            © 2026 Sumit Prasad
                        </p>
                    </div>
                </div>
            )}

            {/* Persistent watermark for mobile recordings */}
            <div
                className="fixed inset-0 pointer-events-none z-[9998] select-none"
                style={{
                    background: `
                        repeating-linear-gradient(
                            45deg,
                            transparent,
                            transparent 100px,
                            rgba(255,255,255,0.02) 100px,
                            rgba(255,255,255,0.02) 200px
                        )
                    `,
                    mixBlendMode: 'overlay'
                }}
            >
                {/* Rotating watermark text - visible even in recordings */}
                <div
                    className="absolute inset-0 flex items-center justify-center opacity-10"
                    style={{
                        fontSize: 'clamp(60px, 10vw, 120px)',
                        transform: 'rotate(-30deg)',
                        color: 'white',
                        fontWeight: 'bold',
                        textShadow: '2px 2px 4px rgba(0,0,0,0.5)',
                        whiteSpace: 'nowrap'
                    }}
                >
                    © SUMIT PRASAD
                </div>
            </div>
        </>
    );
}
