import { useEffect } from 'react';

export const useContentProtection = () => {
    useEffect(() => {
        // --- 1. DISABLE CONTEXT MENU (Right Click) ---
        const handleContextMenu = (e) => {
            e.preventDefault();
            e.stopPropagation();
            return false;
        };

        // --- 2. DISABLE KEYBOARD SHORTCUTS & INSPECT ---
        const handleKeyDown = (e) => {
            // Prevent F12, Ctrl+Shift+I, Ctrl+Shift+J, Ctrl+U
            // Prevent Save (Ctrl+S), Print (Ctrl+P), Copy (Ctrl+C)
            if (
                e.key === 'F12' ||
                (e.ctrlKey && e.shiftKey && (e.key === 'I' || e.key === 'J' || e.key === 'C')) ||
                (e.ctrlKey && (e.key === 'u' || e.key === 'U' || e.key === 's' || e.key === 'S' || e.key === 'p' || e.key === 'P')) ||
                (e.metaKey && (e.key === 's' || e.key === 'S' || e.key === 'p' || e.key === 'P')) // Mac Cmd+S/P
            ) {
                e.preventDefault();
                e.stopPropagation();
                return false;
            }

            // WINDOWS PRINT SCREEN "BLINK" DEFENSE
            if (e.key === 'PrintScreen') {
                e.preventDefault();
                document.documentElement.style.visibility = 'hidden';
                navigator.clipboard.writeText('');
                setTimeout(() => {
                    document.documentElement.style.visibility = 'visible';
                }, 1000);
            }
        };

        // --- 3. ANTI-DEBUGGER (Aggressive "No Inspect" Mode) ---
        // Continuously triggers debugger to freeze DevTools if opened
        const antiDebugInterval = setInterval(() => {
            // This casts a wide net to annoy anyone trying to inspect
            (function () { }.constructor('debugger')());
        }, 1000);

        // --- 4. MOBILE: DISABLE LONG PRESS & DRAG ---
        // Prevents "Save Image" context menu on Android/iOS
        const handleTouchStart = (e) => {
            // We can't block ALL touchstart (stops scrolling), but we can block specific targets if needed.
            // But CSS '-webkit-touch-callout: none' is better for iOS.
            // For images/iframes, we can intercept:
            if (e.target.tagName === 'IMG' || e.target.tagName === 'IFRAME') {
                e.preventDefault();
            }
        };

        // --- 5. WINDOW BLUR (Screen Capture Prevention) ---
        const handleBlur = () => {
            document.documentElement.style.filter = 'blur(20px)';
        };
        const handleFocus = () => {
            document.documentElement.style.filter = 'none';
        };

        // --- ATTACH LISTENERS ---
        window.addEventListener('contextmenu', handleContextMenu, true);
        window.addEventListener('keydown', handleKeyDown, true);
        window.addEventListener('touchstart', handleTouchStart, { passive: false }); // Mobile
        window.addEventListener('blur', handleBlur);
        window.addEventListener('focus', handleFocus);

        // --- CSS INJECTION (The "Nuclear" Option) ---
        const style = document.createElement('style');
        style.id = 'protection-css';
        style.innerHTML = `
            html, body {
                -webkit-user-select: none !important;
                -moz-user-select: none !important;
                -ms-user-select: none !important;
                user-select: none !important;
                -webkit-touch-callout: none !important; /* iOS Long Press Disable */
                -webkit-tap-highlight-color: transparent !important;
            }
            img, iframe, video {
                pointer-events: none !important; /* Disables ALL mouse interaction on media */
                user-drag: none !important;
                -webkit-user-drag: none !important;
            }
            /* Hide everything when printing */
            @media print {
                html, body {
                    display: none !important;
                }
            }
        `;
        document.head.appendChild(style);

        return () => {
            window.removeEventListener('contextmenu', handleContextMenu, true);
            window.removeEventListener('keydown', handleKeyDown, true);
            window.removeEventListener('touchstart', handleTouchStart);
            window.removeEventListener('blur', handleBlur);
            window.removeEventListener('focus', handleFocus);
            clearInterval(antiDebugInterval);

            const existingStyle = document.getElementById('protection-css');
            if (existingStyle) document.head.removeChild(existingStyle);
            document.documentElement.style.filter = 'none';
            document.documentElement.style.visibility = 'visible';
        };
    }, []);
};
