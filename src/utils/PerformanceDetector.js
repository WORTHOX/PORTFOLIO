/**
 * Performance Detector - Detects device capabilities
 * Returns performance tier: 'high', 'medium', or 'low'
 */

export const detectDevicePerformance = () => {
    // Check if running on server
    if (typeof window === 'undefined') {
        return 'medium';
    }

    // Content-only mobile routes use native scrolling and never need a GPU probe.
    if (matchMedia('(max-width: 767px), (pointer: coarse) and (max-width: 1023px)').matches && /\/(?:info|contact)\/?$/.test(location.pathname)) {
        return 'low';
    }

    let score = 0;

    // 1. CPU Cores (weight: 30%)
    const cores = navigator.hardwareConcurrency || 2;
    if (cores >= 8) score += 30;
    else if (cores >= 4) score += 20;
    else if (cores >= 2) score += 10;
    else score += 5;

    // 2. Memory (weight: 25%)
    const memory = navigator.deviceMemory || 4; // GB
    if (memory >= 8) score += 25;
    else if (memory >= 4) score += 15;
    else if (memory >= 2) score += 8;
    else score += 3;

    // 3. GPU Check (weight: 25%)
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');

    if (gl) {
        const debugInfo = gl.getExtension('WEBGL_debug_renderer_info');
        if (debugInfo) {
            const renderer = gl.getParameter(debugInfo.UNMASKED_RENDERER_WEBGL);
            if (/swiftshader|llvmpipe|software/i.test(renderer)) { gl.getExtension("WEBGL_lose_context")?.loseContext(); return "low"; }

            // High-end GPUs
            if (renderer.match(/RTX|RX 6|M1|M2|M3|Apple GPU/i)) {
                score += 25;
            }
            // Mid-range GPUs
            else if (renderer.match(/GTX|RX 5|Intel Iris|Radeon/i)) {
                score += 15;
            }
            // Low-end/integrated
            else {
                score += 8;
            }
        } else {
            score += 10; // Default if can't detect
        }
    } else {
        score += 5; // No WebGL support
    }

    gl?.getExtension("WEBGL_lose_context")?.loseContext();

    // 4. Connection Speed (weight: 10%)
    const connection = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
    if (connection) {
        const effectiveType = connection.effectiveType;
        if (effectiveType === '4g') score += 10;
        else if (effectiveType === '3g') score += 5;
        else score += 2;
    } else {
        score += 5; // Default
    }

    // 5. Screen Resolution (weight: 10%)
    const width = window.screen.width;
    const height = window.screen.height;
    const pixels = width * height;

    if (pixels >= 2073600) score += 10; // 1920x1080 or higher
    else if (pixels >= 921600) score += 7; // 1280x720
    else score += 3;

    // Determine tier based on total score (out of 100)
    if (matchMedia("(pointer: coarse)").matches && score >= 70) return "medium";
    if (score >= 70) return 'high';
    if (score >= 40) return 'medium';
    return 'low';
};

/**
 * Get performance settings based on tier
 */
export const getPerformanceSettings = (tier) => {
    const settings = {
        high: {
            // Three.js settings
            prismSamples: 16,
            enableBloom: true,
            enableShadows: true,
            targetFPS: 60,
            pixelRatio: Math.min(window.devicePixelRatio, 2),

            // Animation settings
            enableParallax: true,
            enableSmoothScroll: true,
            animationQuality: 'high',

            // Image settings
            imageQuality: 'high',
            lazyLoadThreshold: 500,

            // Security settings
            devToolsCheckInterval: 1000,
            enableBlurEffects: true,
        },

        medium: {
            // Three.js settings
            prismSamples: 8,
            enableBloom: false,
            enableShadows: false,
            targetFPS: 50,
            pixelRatio: 1.5,

            // Animation settings
            enableParallax: true,
            enableSmoothScroll: true,
            animationQuality: 'medium',

            // Image settings
            imageQuality: 'medium',
            lazyLoadThreshold: 300,

            // Security settings
            devToolsCheckInterval: 2000,
            enableBlurEffects: true,
        },

        low: {
            // Three.js settings
            prismSamples: 4,
            enableBloom: false,
            enableShadows: false,
            targetFPS: 30,
            pixelRatio: 1,

            // Animation settings
            enableParallax: false,
            enableSmoothScroll: false,
            animationQuality: 'low',

            // Image settings
            imageQuality: 'low',
            lazyLoadThreshold: 100,

            // Security settings
            devToolsCheckInterval: 3000,
            enableBlurEffects: false,
        }
    };

    return settings[tier] || settings.medium;
};

/**
 * Check if user prefers reduced motion
 */
export const prefersReducedMotion = () => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    return mediaQuery.matches;
};

/**
 * Get device info for debugging
 */
export const getDeviceInfo = () => {
    return {
        cores: navigator.hardwareConcurrency || 'unknown',
        memory: navigator.deviceMemory ? `${navigator.deviceMemory}GB` : 'unknown',
        platform: navigator.platform,
        userAgent: navigator.userAgent,
        screenResolution: `${window.screen.width}x${window.screen.height}`,
        pixelRatio: window.devicePixelRatio,
        connection: navigator.connection?.effectiveType || 'unknown'
    };
};
