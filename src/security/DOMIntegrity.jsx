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

        // Periodic integrity check
        const integrityInterval = setInterval(() => {
            checkScriptInjection();

            // Check for console hijacking
            if (typeof console.log !== 'function') {
                console.warn('⚠️ Console has been tampered with!');
            }
        }, 5000);



        // Cleanup
        return () => {
            clearInterval(integrityInterval);
        };
    }, []);

    return null;
}
