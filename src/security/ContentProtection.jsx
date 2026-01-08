import { useEffect } from 'react';

/**
 * Content Protection - Prevents content downloads and copying
 * Allows resume download as exception
 */
export default function ContentProtection() {
    useEffect(() => {
        // Disable right-click everywhere except on resume links
        // Disable right-click everywhere except on resume links
        const handleContextMenu = (e) => {
            // Allow right-click on resume download links
            const link = e.target.closest('a');
            if (link && (
                link.href?.includes('SUMIT') ||
                link.href?.includes('resume') ||
                link.href?.includes('cv') ||
                link.download
            )) {
                return true; // Allow
            }

            e.preventDefault();
            return false;
        };

        // Disable text selection except for resume modal
        const handleSelectStart = (e) => {
            const target = e.target;
            // Allow selection in modals or specific areas if needed
            if (target.closest('[data-allow-select]')) {
                return true;
            }
            e.preventDefault();
            return false;
        };

        // Prevent copying
        const handleCopy = (e) => {
            const target = e.target;
            if (target.closest('[data-allow-select]')) {
                return true;
            }
            e.preventDefault();
            e.clipboardData?.clearData();
            return false;
        };

        // Prevent cutting
        const handleCut = (e) => {
            e.preventDefault();
            return false;
        };

        // Prevent dragging
        const handleDragStart = (e) => {
            // Allow dragging for resume downloads
            const link = e.target.closest('a');
            if (link && link.download) {
                return true;
            }
            e.preventDefault();
            return false;
        };

        // Disable save shortcuts
        const handleKeyDown = (e) => {
            // Ctrl+S or Cmd+S
            if ((e.ctrlKey || e.metaKey) && e.key === 's') {
                e.preventDefault();
                alert('Saving is disabled on this website');
                return false;
            }

            // Ctrl+P or Cmd+P (Print)
            if ((e.ctrlKey || e.metaKey) && e.key === 'p') {
                e.preventDefault();
                alert('Printing is disabled on this website');
                return false;
            }

            // Ctrl+A or Cmd+A (Select All)
            if ((e.ctrlKey || e.metaKey) && e.key === 'a') {
                const target = e.target;
                if (!target.closest('[data-allow-select]')) {
                    e.preventDefault();
                    return false;
                }
            }

            // Ctrl+C or Cmd+C (Copy)
            if ((e.ctrlKey || e.metaKey) && e.key === 'c') {
                const target = e.target;
                if (!target.closest('[data-allow-select]')) {
                    e.preventDefault();
                    return false;
                }
            }
        };

        // Add event listeners
        document.addEventListener('contextmenu', handleContextMenu);
        document.addEventListener('selectstart', handleSelectStart);
        document.addEventListener('copy', handleCopy);
        document.addEventListener('cut', handleCut);
        document.addEventListener('dragstart', handleDragStart);
        document.addEventListener('keydown', handleKeyDown);

        // Apply CSS to prevent selection
        document.body.style.userSelect = 'none';
        document.body.style.webkitUserSelect = 'none';
        document.body.style.webkitTouchCallout = 'none';

        // Prevent image downloads
        const preventImageDownload = () => {
            const images = document.querySelectorAll('img');
            images.forEach(img => {
                img.setAttribute('draggable', 'false');
                img.addEventListener('contextmenu', (e) => {
                    e.preventDefault();
                    return false;
                });
            });
        };

        preventImageDownload();

        // Re-apply to new images (for dynamic content)
        const observer = new MutationObserver(preventImageDownload);
        observer.observe(document.body, {
            childList: true,
            subtree: true
        });

        // Cleanup
        return () => {
            document.removeEventListener('contextmenu', handleContextMenu);
            document.removeEventListener('selectstart', handleSelectStart);
            document.removeEventListener('copy', handleCopy);
            document.removeEventListener('cut', handleCut);
            document.removeEventListener('dragstart', handleDragStart);
            document.removeEventListener('keydown', handleKeyDown);
            observer.disconnect();

            document.body.style.userSelect = '';
            document.body.style.webkitUserSelect = '';
            document.body.style.webkitTouchCallout = '';
        };
    }, []);

    return null;
}
