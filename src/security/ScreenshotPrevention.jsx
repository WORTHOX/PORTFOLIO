import { useEffect } from 'react';

/**
 * Screenshot Prevention - Makes it difficult to capture screen content
 * Note: Cannot prevent all screenshot methods (e.g., phone cameras)
 */
export default function ScreenshotPrevention() {
    useEffect(() => {
        // Prevent Print Screen key
        const handleKeyDown = (e) => {
            // Detect Print Screen
            if (e.key === 'PrintScreen' || e.keyCode === 44) {
                e.preventDefault();
                alert('Screenshots are disabled on this website');
                return false;
            }

            // Prevent Ctrl+P (Print)
            if ((e.ctrlKey || e.metaKey) && e.key === 'p') {
                e.preventDefault();
                alert('Printing is disabled on this website');
                return false;
            }

            // Prevent Ctrl+S (Save)
            if ((e.ctrlKey || e.metaKey) && e.key === 's') {
                e.preventDefault();
                alert('Saving is disabled on this website');
                return false;
            }

            // Prevent Ctrl+Shift+I (DevTools)
            if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key === 'I') {
                e.preventDefault();
                return false;
            }

            // Prevent F12 (DevTools)
            if (e.key === 'F12' || e.keyCode === 123) {
                e.preventDefault();
                return false;
            }
        };

        // Blur content when window loses focus (screenshot attempt)
        const handleBlur = () => {
            document.body.style.filter = 'blur(5px)';
        };

        const handleFocus = () => {
            document.body.style.filter = 'none';
        };

        // Disable context menu globally
        const handleContextMenu = (e) => {
            e.preventDefault();
            return false;
        };

        // Prevent text selection
        const handleSelectStart = (e) => {
            e.preventDefault();
            return false;
        };

        // Prevent drag
        const handleDragStart = (e) => {
            e.preventDefault();
            return false;
        };

        // Add event listeners
        document.addEventListener('keydown', handleKeyDown);
        document.addEventListener('keyup', handleKeyDown);
        window.addEventListener('blur', handleBlur);
        window.addEventListener('focus', handleFocus);
        document.addEventListener('contextmenu', handleContextMenu);
        document.addEventListener('selectstart', handleSelectStart);
        document.addEventListener('dragstart', handleDragStart);

        // Disable text selection via CSS
        document.body.style.userSelect = 'none';
        document.body.style.webkitUserSelect = 'none';
        document.body.style.msUserSelect = 'none';
        document.body.style.mozUserSelect = 'none';

        // Prevent image dragging
        const images = document.querySelectorAll('img');
        images.forEach(img => {
            img.setAttribute('draggable', 'false');
            img.style.pointerEvents = 'none';
        });

        // Cleanup
        return () => {
            document.removeEventListener('keydown', handleKeyDown);
            document.removeEventListener('keyup', handleKeyDown);
            window.removeEventListener('blur', handleBlur);
            window.removeEventListener('focus', handleFocus);
            document.removeEventListener('contextmenu', handleContextMenu);
            document.removeEventListener('selectstart', handleSelectStart);
            document.removeEventListener('dragstart', handleDragStart);

            document.body.style.userSelect = '';
            document.body.style.filter = '';
        };
    }, []);

    // Invisible watermark overlay
    return (
        <div
            className="fixed inset-0 pointer-events-none z-[9999]"
            style={{
                background: 'repeating-linear-gradient(45deg, transparent, transparent 100px, rgba(255,255,255,0.01) 100px, rgba(255,255,255,0.01) 200px)',
                mixBlendMode: 'overlay'
            }}
        >
            <div className="absolute inset-0 flex items-center justify-center opacity-5 text-[200px] font-bold text-white rotate-[-30deg]">
                © SUMIT PRASAD
            </div>
        </div>
    );
}
