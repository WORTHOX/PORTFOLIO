import { useEffect } from 'react';

/**
 * DOM Integrity Monitor - Detects tampering and code injection
 * Monitors for unauthorized DOM modifications
 */
export default function DOMIntegrity() {
    useEffect(() => {
        // Track original scripts
        const originalScripts = Array.from(document.querySelectorAll('script')).map(s => s.src);

        // Detect script injection
        const checkScriptInjection = () => {
            const currentScripts = Array.from(document.querySelectorAll('script'));
            const newScripts = currentScripts.filter(s => !originalScripts.includes(s.src) && s.src);

            if (newScripts.length > 0) {
                console.warn('⚠️ Unauthorized script detected:', newScripts);
                // Optional: Take action (blur, redirect, log)
            }
        };

        // Monitor DOM mutations
        const observer = new MutationObserver((mutations) => {
            mutations.forEach((mutation) => {
                // Check for new script tags
                if (mutation.type === 'childList') {
                    mutation.addedNodes.forEach((node) => {
                        if (node.nodeName === 'SCRIPT') {
                            console.warn('⚠️ Dynamic script injection detected!');
                            // Optional: Remove the script
                            // node.remove();
                        }

                        // Check for iframe injection
                        if (node.nodeName === 'IFRAME') {
                            console.warn('⚠️ Iframe injection detected!');
                        }
                    });
                }
            });
        });

        // Start observing
        observer.observe(document.documentElement, {
            childList: true,
            subtree: true,
            attributes: false
        });

        // Periodic integrity check
        const integrityInterval = setInterval(() => {
            checkScriptInjection();


            // Check for console hijacking
            if (typeof console.log !== 'function') {
                console.warn('⚠️ Console has been tampered with!');
            }
        }, 5000);

        // Prevent debugger
        const debuggerCheck = () => {
            const start = performance.now();
            debugger;
            const end = performance.now();
            if (end - start > 100) {
                console.log('%c⚠️ Debugger detected!', 'color: red; font-size: 20px;');
            }
        };

        // Run debugger check occasionally (not too often to avoid annoyance)
        const debuggerInterval = setInterval(debuggerCheck, 10000);

        // Cleanup
        return () => {
            observer.disconnect();
            clearInterval(integrityInterval);
            clearInterval(debuggerInterval);
        };
    }, []);

    return null;
}
