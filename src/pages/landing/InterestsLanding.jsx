import { useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { PerspectiveCamera, MeshTransmissionMaterial, Float } from '@react-three/drei';
import * as THREE from 'three';
import { motion as Motion } from "framer-motion";
import SceneCanvas, { SceneEnvironment } from '../../components/SceneCanvas';
import { useLandingScroll } from '../../hooks/useLandingScroll';
import { compactPrismPlacement, usePrismSlot } from '../../hooks/usePrismPlacement';
import { usePerformance } from '../../contexts/PerformanceContext';
import hdr from '../../assets/environments/empty_warehouse_01_1k.hdr?url';
import FadeContent from "../../components/FadeContent";
import L4Bg from '../../assets/images/backgrounds/L4a.webp'; // Experimental: L4 Background

// The "Artifact" - TorusKnot (Organic/Creative)
function InterestArtifact({ scrollProgress, prismSlotRef }) {
    const { settings, reducedMotion } = usePerformance();
    const meshRef = useRef();
    const groupRef = useRef();
    const { mouse, viewport, size } = useThree();
    const slotBounds = usePrismSlot(prismSlotRef);
    // The original knot's silhouette is identical at lower tessellation.
    // Keep its full 128 × 32 mesh on capable GPUs and reduce triangles on phones.
    const tubularSegments = settings.animationQuality === 'high' ? 128 : settings.animationQuality === 'medium' ? 96 : 64;
    const radialSegments = settings.animationQuality === 'high' ? 32 : settings.animationQuality === 'medium' ? 24 : 16;
    const knotArgs = [1.3, 0.4, tubularSegments, radialSegments];

    useFrame((state) => {
        if (!groupRef.current) return;

        // UNIFIED ANIMATION LOGIC
        const t = scrollProgress;

        // 1. Spiral Position
        const theta = t * Math.PI * 1.5;
        const currentTheta = -theta;
        const spiralRadius = 2.5 * Math.exp(0.08 * theta);

        // MIRRORED X
        const rawX = -1 * (spiralRadius * Math.cos(currentTheta));
        const rawZ = (spiralRadius * Math.sin(currentTheta)) * 0.4;

        const centerStrength = Math.pow(t, 3);
        const finalX = THREE.MathUtils.lerp(rawX, 0, centerStrength);
        const finalZ = THREE.MathUtils.lerp(rawZ, 6.5, centerStrength);

        // 2. Idle Influence
        const idleStrength = Math.max(0, 1 - t * 10);

        // 3. Apply Position
        // Portrait/small-screen composition gives text and the prism separate space.
        const compact = size.width < 1024;
        const placement = compact ? compactPrismPlacement(size, viewport, slotBounds.current, 2.35) : null;
        groupRef.current.scale.setScalar(compact ? THREE.MathUtils.lerp(placement.scale, 1, centerStrength) : 1);
        groupRef.current.position.x = finalX * (compact ? 0.12 : Math.min(1, viewport.width / 9));
        groupRef.current.position.z = finalZ;
        groupRef.current.position.y = (compact ? placement.y * Math.max(0, 1 - t * 2) : 0) + Math.sin(state.clock.elapsedTime * 0.5) * 0.1 * idleStrength;

        // 4. Rotations
        const spiralRotY = -t * Math.PI * 4; // Mirrored Spin
        const mouseRotY = mouse.x * 0.5 * idleStrength;
        const mouseRotX = -mouse.y * 0.2 * idleStrength;

        groupRef.current.rotation.y = spiralRotY + mouseRotY;
        groupRef.current.rotation.x = mouseRotX;
        groupRef.current.rotation.z = 0;

        // Mesh Logic
        if (meshRef.current) {
            // Constant spin (Y axis like HomePage)
            if (!reducedMotion) meshRef.current.rotation.y += 0.002;

            // Idle bob (scaled)
            meshRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.1 * idleStrength;

            // Expansion
            if (t > 0.96) {
                const explosionT = (t - 0.96) * 25;
                const scale = 1 + (explosionT * 80);
                meshRef.current.scale.setScalar(scale);
            } else {
                meshRef.current.scale.setScalar(1);
            }
        }
    });

    return (
        <group ref={groupRef} position={[-2.5, 0, 0]}>
            <Float speed={!reducedMotion && scrollProgress < 0.1 ? 1.5 : 0} rotationIntensity={scrollProgress < 0.1 ? 0.05 : 0} floatIntensity={scrollProgress < 0.1 ? 0.5 : 0}>
                {/* Restored from src/prisms/backup/InterestsLanding_original_prism.txt.
                    Keep the transmission shell and wireframe on the same animated group. */}
                <group ref={meshRef}>
                    <mesh>
                        <torusKnotGeometry args={knotArgs} />
                        <MeshTransmissionMaterial
                            backside={settings.animationQuality !== 'low'}
                            samples={settings.prismSamples}
                            resolution={settings.animationQuality === 'low' ? 128 : 256}
                            thickness={0.5}
                            chromaticAberration={0.6 + (scrollProgress * 2)}
                            anisotropy={0.4}
                            distortion={0.5 + (scrollProgress * 2)}
                            distortionScale={0.6}
                            temporalDistortion={0.2}
                            color="#ff00cc"
                            metalness={0.5}
                            roughness={0.15}
                        />
                    </mesh>
                    <mesh scale={[1.02, 1.02, 1.02]}>
                        <torusKnotGeometry args={knotArgs} />
                        <meshBasicMaterial color="#00f3ff" wireframe transparent opacity={0.05 + scrollProgress} />
                    </mesh>
                </group>
            </Float>
        </group>
    );
}

function SceneLighting({ onReady }) {
    return (
        <>
            <ambientLight intensity={0.4} />
            <spotLight position={[15, 15, 10]} intensity={2} angle={0.4} penumbra={1} color="#ff00cc" />
            <pointLight position={[-10, -5, -10]} intensity={1.5} color="#00f3ff" />
            <SceneEnvironment files={hdr} onReady={onReady} />
        </>
    );
}

// ... (InterestArtifact component remains unchanged) ...

export default function InterestsLanding() {
    const prismSlotRef = useRef(null);
    const { scrollProgress, onSceneReady } = useLandingScroll('/interests/info');

    const uiOpacity = Math.max(0, 1 - (scrollProgress * 2.5));
    const whiteoutOpacity = Math.max(0, (scrollProgress - 0.9) * 10);

    return (
        <div data-cinematic-progress={scrollProgress.toFixed(3)} className="immersive-landing relative w-full h-[800vh] bg-[#030005]">
            {/* 1. FIXED BACKGROUND */}
            <div className="fixed inset-0 z-0">
                {/* Experimental Background Image (Alive) */}
                <div className="absolute inset-0 z-[-2] overflow-hidden">
                    <Motion.img
                        src={L4Bg}
                        alt=""
                        className="w-full h-full object-cover"
                        initial={{ scale: 1, opacity: 0.5 }}
                        animate={{
                            scale: [1, 1.15, 1],
                            opacity: [0.5, 0.85, 0.5],
                        }}
                        transition={{
                            duration: 18,
                            repeat: Infinity,
                            ease: "easeInOut"
                        }}
                    />
                </div>
                {/* Background Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-b from-[#1a001a]/90 via-[#030005]/60 to-[#0f0a00]/90 z-[-1]"></div>

                <SceneCanvas onReady={onSceneReady} color="#ff00cc" shape="torus-knot">
                    <PerspectiveCamera makeDefault position={[0, 0, 8]} />
                    <SceneLighting onReady={onSceneReady} />
                    <InterestArtifact scrollProgress={scrollProgress} prismSlotRef={prismSlotRef} />
                </SceneCanvas>
            </div>

            {/* 2. FIXED UI (Mirrored) */}
            <div
                className="fixed inset-0 z-10 w-full max-w-7xl mx-auto px-6 sm:px-8 grid grid-cols-1 lg:grid-cols-5 h-[100dvh] pointer-events-none transition-opacity duration-100"
                style={{ opacity: uiOpacity }}
            >
                {/* Left Column: Empty */}
                <div className="hidden lg:block lg:col-span-2"></div>

                {/* Right Column: Content */}
                <Motion.div
                    className="landing-prism-content col-span-1 lg:col-span-3 flex flex-col justify-between h-full pointer-events-auto pl-0 lg:pl-4 pt-20 pb-24 md:py-24 lg:py-32 lg:pr-12 text-right items-end"
                >
                    <div className="landing-prism-copy flex flex-col justify-center space-y-2 items-end">
                        <div className="mb-1">
                            <span className="text-xs font-mono text-[#ff00cc] tracking-[0.2em] uppercase opacity-80">
                                Beyond the Code
                            </span>
                        </div>

                        <FadeContent
                            blur={true}
                            duration={1000}
                            ease="power2.out"
                            initialOpacity={0}
                            delay={500}
                            style={{ opacity: 0 }}
                        >
                            <Motion.h1
                                className="text-4xl md:text-7xl font-bebas uppercase mb-1 text-white tracking-wider cursor-default select-none leading-none origin-top-right text-right relative"
                                initial={{ x: 20 }}
                                animate={{ x: 0 }}
                                transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
                            >
                                Creative <br />
                                <span className="relative inline-block text-transparent bg-clip-text bg-gradient-to-r from-[#ff00cc] via-[#ffcc00] to-[#00f3ff] animate-gradient-x pb-2">
                                    Interests

                                </span>
                            </Motion.h1>
                        </FadeContent>

                        <div className="landing-prism-meta flex flex-col md:flex-row items-end md:items-center justify-end gap-2 md:gap-3 text-xs md:text-sm font-mono text-gray-400 uppercase tracking-widest">
                            <span>Music</span>
                            <span className="hidden md:inline text-[#ffcc00]">|</span>
                            <span>Art</span>
                            <span className="hidden md:inline text-[#ffcc00]">|</span>
                            <span>Tech</span>
                        </div>

                        <p className="mt-4 text-sm md:text-base text-gray-400 max-w-lg font-sans leading-relaxed text-right">
                            Where logic meets imagination. Exploring new sounds, visuals, and ideas to keep the creative engine running.
                        </p>
                    </div>

                    <div ref={prismSlotRef} aria-hidden="true" className="landing-prism-slot flex-1 min-h-0 lg:hidden pointer-events-none" />
                    <div className="mt-6">
                        <button type="button" className="inline-flex items-center gap-2 cursor-pointer opacity-60 hover:opacity-100 transition-opacity"
                            onClick={() => window.scrollTo({ top: window.innerHeight, behavior: 'smooth' })}
                        >
                            <span className="text-xs font-mono text-[#ff00cc] whitespace-nowrap leading-tight animate-pulse">
                                Scroll To Jam
                            </span>
                        </button>
                    </div>
                </Motion.div>
            </div>

            {/* 3. WHITEOUT */}
            <div
                className="fixed inset-0 bg-white z-50 pointer-events-none"
                style={{ opacity: whiteoutOpacity }}
            />
        </div>
    );
}
