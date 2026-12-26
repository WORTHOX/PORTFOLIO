import { useEffect, useRef } from 'react';

// Observe the actual empty space in the overlay rather than measuring DOM layout
// every WebGL frame. This keeps the artwork clear of copy on short/narrow phones.
export function usePrismSlot(slotRef) {
    const bounds = useRef(null);
    useEffect(() => {
        const slot = slotRef.current;
        if (!slot) return;
        const update = () => {
            const { top, bottom, height } = slot.getBoundingClientRect();
            bounds.current = height > 0 ? { top, bottom } : null;
        };
        update();
        const observer = new ResizeObserver(update);
        observer.observe(slot);
        if (slot.parentElement) observer.observe(slot.parentElement);
        window.addEventListener('resize', update, { passive: true });
        return () => {
            observer.disconnect();
            window.removeEventListener('resize', update);
        };
    }, [slotRef]);
    return bounds;
}

export function compactPrismPlacement(size, viewport, bounds, radius) {
    const baseScale = Math.min(0.56, viewport.width / 7.5, size.height / 1500);
    const baseY = -viewport.height * 0.16;
    if (!bounds || !size.height || !viewport.height) return { scale: baseScale, y: baseY };

    const gap = Math.max(0, bounds.bottom - bounds.top);
    // 10% projection allowance covers the perspective of the spinning shape.
    const padding = Math.min(8, gap * 0.1);
    const scale = Math.min(baseScale, Math.max(0.01, (gap - padding * 2) / size.height * viewport.height / (2 * radius * 1.1)));
    const pixelRadius = radius * scale * size.height / viewport.height * 1.1;
    const desiredCenter = size.height * 0.66;
    const nearestCenter = Math.max(bounds.top + padding + pixelRadius, Math.min(bounds.bottom - padding - pixelRadius, desiredCenter));
    return { scale, y: (0.5 - nearestCenter / size.height) * viewport.height };
}
