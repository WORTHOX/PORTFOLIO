import DevToolsDetector from './DevToolsDetector';
import ScreenshotPrevention from './ScreenshotPrevention';
import ContentProtection from './ContentProtection';
import DOMIntegrity from './DOMIntegrity';
import SecurityHeaders from './SecurityHeaders';
import MobileSecurity from './MobileSecurity';

/**
 * CodeProtection - Main security wrapper component
 * Combines all security measures into one component
 */
export default function CodeProtection({ children }) {
    // Only enable in production
    const isProduction = import.meta.env.PROD;

    if (!isProduction) {
        // Development mode - no protection for easier debugging
        return <>{children}</>;
    }

    return (
        <>
            {/* Security layer components */}
            <SecurityHeaders />
            <DevToolsDetector />
            <ScreenshotPrevention />
            <ContentProtection />
            <DOMIntegrity />
            <MobileSecurity />

            {/* Main application content */}
            {children}
        </>
    );
}
