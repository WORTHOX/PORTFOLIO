import { Component, Suspense, useEffect, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, useEnvironment } from '@react-three/drei';
import { usePerformance } from '../contexts/PerformanceContext';

// A lost WebGL context or failed HDR download must never unmount navigation or text.
class SceneBoundary extends Component {
    state = { failed: false };
    static getDerivedStateFromError() { return { failed: true }; }
    render() { return this.state.failed ? this.props.fallback : this.props.children; }
}

function StaticPrism({ color, shape, onReady }) {
    useEffect(() => { onReady?.(); }, [onReady]);
    return <div aria-hidden="true" className="scene-fallback" data-prism-shape={shape} style={{ '--prism-color': color }}><div className="scene-fallback-prism" /></div>;
}

// Suspend inside the readiness component itself: a separate sibling's frame
// callback may run before the HDR fetch has completed in a concurrent canvas.
export function SceneEnvironment({ files, onReady }) {
    const map = useEnvironment({ files });
    const frames = useRef(0);
    useFrame(() => {
        if (++frames.current === 2) onReady?.();
    });
    return <Environment map={map} />;
}

export default function SceneCanvas({ children, color = '#a0c0ff', shape = 'monolith', onReady }) {
    const { settings, reducedMotion } = usePerformance();
    const fallback = <StaticPrism color={color} shape={shape} onReady={onReady} />;
    return (
        <SceneBoundary fallback={fallback}>
            <Canvas
                dpr={Math.min(window.devicePixelRatio || 1, settings.pixelRatio)}
                gl={{ antialias: settings.animationQuality !== 'low', powerPreference: 'high-performance' }}
                frameloop={reducedMotion ? 'demand' : 'always'}
                fallback={<StaticPrism color={color} shape={shape} />}
                aria-hidden="true"
            >
                <Suspense fallback={null}>{children}</Suspense>
            </Canvas>
        </SceneBoundary>
    );
}
