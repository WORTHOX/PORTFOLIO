import { useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { PerspectiveCamera, MeshTransmissionMaterial, Float } from '@react-three/drei';
import * as THREE from 'three';
import { motion as Motion } from "framer-motion";
import SceneCanvas, { SceneEnvironment } from '../../components/SceneCanvas';
import { useLandingScroll } from '../../hooks/useLandingScroll';
import { compactPrismPlacement, usePrismSlot } from '../../hooks/usePrismPlacement';
import { usePerformance } from '../../contexts/PerformanceContext';
import hdr from '../../assets/environments/potsdamer_platz_1k.hdr?url';
import FadeContent from "../../components/FadeContent";
import L3Bg from '../../assets/images/backgrounds/L3a.webp'; // Corrected: L3 Background for 3rd Page (Projects)

// The "Artifact" - Icosahedron (Geometric Complexity)
function ProjectArtifact({ scrollProgress, prismSlotRef }) {
    const { settings, reducedMotion } = usePerformance();
    const meshRef = useRef();
    const groupRef = useRef();
    const { mouse, viewport, size } = useThree();
    const slotBounds = usePrismSlot(prismSlotRef);

    useFrame((state) => {
        if (!groupRef.current) return;

        // UNIFIED ANIMATION LOGIC
        const t = scrollProgress;

        // 1. Spiral Position
        const theta = t * Math.PI * 1.5;
        const currentTheta = -theta;
        const spiralRadius = 2.5 * Math.exp(0.08 * theta);

        const rawX = spiralRadius * Math.cos(currentTheta);
        const rawZ = (spiralRadius * Math.sin(currentTheta)) * 0.4;

        const centerStrength = Math.pow(t, 3);
        const finalX = THREE.MathUtils.lerp(rawX, 0, centerStrength);
        const finalZ = THREE.MathUtils.lerp(rawZ, 6.5, centerStrength);

        // 2. Idle Influence
        const idleStrength = Math.max(0, 1 - t * 10);

        // 3. Apply Position
        // Portrait/small-screen composition gives text and the prism separate space.
        const compact = size.width < 1024;
        const placement = compact ? compactPrismPlacement(size, viewport, slotBounds.current, 2.2) : null;
        groupRef.current.scale.setScalar(compact ? THREE.MathUtils.lerp(placement.scale, 1, centerStrength) : 1);
        groupRef.current.position.x = finalX * (compact ? 0.12 : Math.min(1, viewport.width / 9));
        groupRef.current.position.z = finalZ;
        // Idle Float on Y
        groupRef.current.position.y = (compact ? placement.y * Math.max(0, 1 - t * 2) : 0) + Math.sin(state.clock.elapsedTime * 0.5) * 0.1 * idleStrength;

        // 4. Rotations
        const spiralRotY = t * Math.PI * 4;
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
        <group ref={groupRef} position={[2.5, 0, 0]}>
            {/* Conditional Float (Disable during transition for stability) */}
            <Float speed={!reducedMotion && scrollProgress < 0.1 ? 1.5 : 0} rotationIntensity={scrollProgress < 0.1 ? 0.05 : 0} floatIntensity={scrollProgress < 0.1 ? 0.5 : 0}>
                {/* Restored from src/prisms/backup/ProjectsLanding_original_prism.txt.
                    Keep the transmission shell and wireframe on the same animated group. */}
                <group ref={meshRef}>
                    <mesh>
                        <icosahedronGeometry args={[2.2, 0]} />
                        <MeshTransmissionMaterial
                            backside={settings.animationQuality !== 'low'}
                            samples={settings.prismSamples}
                            resolution={settings.animationQuality === 'low' ? 128 : 256}
                            thickness={0.5}
                            chromaticAberration={0.5 + (scrollProgress * 2)}
                            anisotropy={0.3}
                            distortion={0.4 + (scrollProgress * 2)}
                            distortionScale={0.4}
                            temporalDistortion={0.1}
                            color="#ffffff"
                            metalness={0.6}
                            roughness={0.1}
                        />
                    </mesh>
                    <mesh scale={[1.01, 1.01, 1.01]}>
                        <icosahedronGeometry args={[2.2, 0]} />
                        <meshBasicMaterial color="#505050" wireframe transparent opacity={0.1 + scrollProgress} />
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
            <spotLight position={[15, 15, 10]} intensity={2} angle={0.4} penumbra={1} color="#ffffff" />
            <pointLight position={[-10, 0, -10]} intensity={1} color="#c4a484" />
            <SceneEnvironment files={hdr} onReady={onReady} />
        </>
    );
}

// ... (ProjectArtifact and SceneLighting components remain unchanged) ...

export default function ProjectsLanding() {
    const prismSlotRef = useRef(null);
    const { scrollProgress, onSceneReady } = useLandingScroll('/projects/info');

    const uiOpacity = Math.max(0, 1 - (scrollProgress * 2.5));
    const whiteoutOpacity = Math.max(0, (scrollProgress - 0.9) * 10);

    return (
        <div data-cinematic-progress={scrollProgress.toFixed(3)} className="immersive-landing relative w-full h-[800vh] bg-[#050505]">
            {/* 1. FIXED BACKGROUND */}
            <div className="fixed inset-0 z-0">
                {/* Experimental Background Image (Alive) */}
                <div className="absolute inset-0 z-[-2] overflow-hidden">
                    <Motion.img
                        src={L3Bg}
                        alt=""
                        className="w-full h-full object-cover"
                        style={{ filter: 'sepia(0.4) saturate(1.4) hue-rotate(-10deg) brightness(0.8) contrast(1.1)' }}
                        initial={{ scale: 1, opacity: 0.5 }}
                        animate={{
                            scale: [1, 1.15, 1],
                            opacity: [0.5, 0.85, 0.5],
                        }}
                        transition={{
                            duration: 22,
                            repeat: Infinity,
                            ease: "easeInOut"
                        }}
                    />
                </div>
                {/* Background Gradient overlay (Mars Sand/Brownish Tint) */}
                <div className="absolute inset-0 bg-gradient-to-b from-[#1a0f05]/90 via-[#3d2b1f]/50 to-[#0f0a05]/90 z-[-1] mix-blend-overlay"></div>
                <div className="absolute inset-0 bg-black/40 z-[-1]"></div>

                <SceneCanvas onReady={onSceneReady} color="#ffffff" shape="icosahedron">
                    <PerspectiveCamera makeDefault position={[0, 0, 8]} />
                    <SceneLighting onReady={onSceneReady} />
                    <ProjectArtifact scrollProgress={scrollProgress} prismSlotRef={prismSlotRef} />
                </SceneCanvas>
            </div>

            {/* 2. FIXED UI */}
            <div
                className="fixed inset-0 z-10 w-full max-w-7xl mx-auto px-6 sm:px-8 grid grid-cols-1 lg:grid-cols-5 h-[100dvh] pointer-events-none transition-opacity duration-100"
                style={{ opacity: uiOpacity }}
            >
                <Motion.div
                    className="landing-prism-content col-span-1 lg:col-span-3 flex flex-col justify-between h-full pointer-events-auto pl-0 lg:pl-4 pt-20 pb-24 md:py-24 lg:py-32 lg:pr-12"
                >
                    <div className="landing-prism-copy flex flex-col justify-center space-y-2">
                        <div className="mb-1">
                            <span className="text-xs font-mono text-gray-400 tracking-[0.2em] uppercase opacity-80">
                                Engineering & Design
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
                                className="text-4xl md:text-7xl font-bebas uppercase mb-1 text-white tracking-wider cursor-default select-none leading-none origin-top-left relative"
                                initial={{ x: -20 }}
                                animate={{ x: 0 }}
                                transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
                            >
                                Selected <br />
                                <span className="relative inline-block text-transparent bg-clip-text bg-gradient-to-r from-gray-100 via-[#d4c5b0] to-gray-400 animate-gradient-x pb-2">
                                    Projects

                                </span>
                            </Motion.h1>
                        </FadeContent>

                        <div className="landing-prism-meta flex flex-col md:flex-row items-start md:items-center justify-start gap-2 md:gap-3 text-xs md:text-sm font-mono text-gray-400 uppercase tracking-widest">
                            <span>Full Stack</span>
                            <span className="hidden md:inline text-gray-600">|</span>
                            <span>Freelance</span>
                            <span className="hidden md:inline text-gray-600">|</span>
                            <span>Open Source</span>
                        </div>

                        <p className="mt-4 text-sm md:text-base text-gray-400 max-w-lg font-sans leading-relaxed">
                            A curated selection of technical challenges I've tackled. From freelance platforms to data visualization tools, here is where code meets purpose.
                        </p>
                    </div>

                    <div ref={prismSlotRef} aria-hidden="true" className="landing-prism-slot flex-1 min-h-0 lg:hidden pointer-events-none" />
                    <div className="mt-6">
                        <button type="button" className="inline-flex items-center gap-2 cursor-pointer opacity-60 hover:opacity-100 transition-opacity"
                            onClick={() => window.scrollTo({ top: window.innerHeight, behavior: 'smooth' })}
                        >
                            <span className="text-xs font-mono text-white whitespace-nowrap leading-tight animate-pulse">
                                Scroll To View
                            </span>
                        </button>
                    </div>
                </Motion.div>
                <div className="hidden lg:block lg:col-span-2"></div>
            </div>

            {/* 3. WHITEOUT */}
            <div
                className="fixed inset-0 bg-white z-50 pointer-events-none"
                style={{ opacity: whiteoutOpacity }}
            />
        </div>
    );
}
