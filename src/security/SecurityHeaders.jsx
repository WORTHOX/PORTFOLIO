import { useEffect } from 'react';

/**
 * Security Headers Component
 * Injects CSP and other security meta tags
 */
export default function SecurityHeaders() {
    useEffect(() => {
        // Add CSP meta tag if not already present
        if (!document.querySelector('meta[http-equiv="Content-Security-Policy"]')) {
            const csp = document.createElement('meta');
            csp.httpEquiv = 'Content-Security-Policy';
            csp.content = `
                default-src 'self';
                script-src 'self' 'unsafe-inline' 'unsafe-eval';
                style-src 'self' 'unsafe-inline' https://fonts.googleapis.com;
                img-src 'self' data: https: blob:;
                font-src 'self' data: https://fonts.gstatic.com;
                connect-src 'self' https:;
                frame-src 'self' blob: data:;
                object-src 'self' blob: data:;
                frame-ancestors 'none';
                base-uri 'self';
                form-action 'self';
            `.replace(/\s+/g, ' ').trim();
            document.head.appendChild(csp);
        }

        // Add X-Frame-Options equivalent
        if (!document.querySelector('meta[http-equiv="X-Frame-Options"]')) {
            const xFrame = document.createElement('meta');
            xFrame.httpEquiv = 'X-Frame-Options';
            xFrame.content = 'DENY';
            document.head.appendChild(xFrame);
        }

        // Add copyright meta
        if (!document.querySelector('meta[name="copyright"]')) {
            const copyright = document.createElement('meta');
            copyright.name = 'copyright';
            copyright.content = '© 2026 Sumit Prasad. All rights reserved.';
            document.head.appendChild(copyright);
        }

        // Add robots meta for sensitive pages
        if (!document.querySelector('meta[name="robots"]')) {
            const robots = document.createElement('meta');
            robots.name = 'robots';
            robots.content = 'noarchive, noimageindex';
            document.head.appendChild(robots);
        }

        // Console warning
        console.log(
            '%c⚠️ WARNING ⚠️',
            'color: red; font-size: 60px; font-weight: bold; text-shadow: 2px 2px 4px black;'
        );
        console.log(
            '%cThis website is protected by advanced security measures.',
            'color: orange; font-size: 20px; font-weight: bold;'
        );
        console.log(
            '%c\n' +
            '🔒 Unauthorized code inspection, copying, or reproduction is PROHIBITED.\n' +
            '⚖️ This website and its contents are protected by copyright law.\n' +
            '👁️ Security monitoring is active. Violations may be logged.\n' +
            '\n' +
            '© 2026 Sumit Prasad. All rights reserved.\n',
            'color: white; font-size: 14px; line-height: 1.8;'
        );
        console.log(
            '%cIf you\'re a recruiter or want to collaborate, please contact me via the website!',
            'color: #00ff00; font-size: 16px; font-weight: bold;'
        );

    }, []);

    return null;
}
