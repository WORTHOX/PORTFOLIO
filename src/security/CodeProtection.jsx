import ContentProtection from './ContentProtection';
import DOMIntegrity from './DOMIntegrity';

/**
 * CodeProtection - Security wrapper
 * Keeps ContentProtection & DOMIntegrity only
 * WatermarkOverlay is applied directly in Info pages for document protection
 */
export default function CodeProtection({ children }) {
    // Only enable in production
    const isProduction = import.meta.env.PROD;

    if (!isProduction) {
        return <>{children}</>;
    }

    return (
        <>
            <ContentProtection />
            <DOMIntegrity />
            {children}
        </>
    );
}

