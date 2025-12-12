import React, { useRef, useState, useEffect } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { PerspectiveCamera, MeshTransmissionMaterial, Float, Environment } from '@react-three/drei';
import * as THREE from 'three';
import { motion } from "framer-motion";
import { useNavigate } from 'react-router-dom';
import FadeContent from "../../components/FadeContent";

// PROPS for Monolith: passing scrollProgress directly
function Monolith({ scrollProgress }) {
    const meshRef = useRef();
    const groupRef = useRef();
    const { viewport, mouse } = useThree();

    useFrame((state, delta) => {
        if (!groupRef.current) return;

        // ANIMATION LOGIC
        // If progress is low (< 0.05), act like Idle
        if (scrollProgress < 0.05) {
            // Normal Mouse Follow (Idle)
            // Need to dampen simple mouse movement
            const targetRotationY = mouse.x * 0.5;
            const targetRotationX = -mouse.y * 0.2;
            groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetRotationY, 0.1);
            groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetRotationX, 0.1);

            // Idle Float
            if (meshRef.current) {
                meshRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.1;
                meshRef.current.rotation.y += 0.002;
                // Reset scale if we came back
                meshRef.current.scale.setScalar(1);
            }
            // Reset Position (Idle State)
            groupRef.current.position.set(2.5, 0, 0);
            groupRef.current.rotation.z = 0;
        }
        else {
            // XZ-PLANE SPIRAL TRANSITION (Keyboard Plane)
            const t = scrollProgress;

            // Parameters for the path
            // Reduced angle range for a "smaller" loop
            const theta = t * Math.PI * 1.5;

            // Radius expansion - Slower growth
            const thetaScale = 1 + (t * 1.5);

            // Modified Golden Spiral for XZ Plane
            const currentTheta = -theta;

            // Tighten the spiral growth
            const spiralRadius = 2.5 * Math.exp(0.08 * theta);

            // Calculate Raw Spiral Positions
            const rawX = spiralRadius * Math.cos(currentTheta);
            // Squeeze Z-axis to prevent going "too much back"
            // Multiply by 0.4 to flatten the depth of the loop even further
            const rawZ = (spiralRadius * Math.sin(currentTheta)) * 0.4;

            // CENTER FORCE:
            // As we get closer to the end (t > 0.5), we want to force the X position to 0
            // so it aligns with the camera for the "Screen Cover" effect.
            // Lerp from "raw spiral X" to "0".

            const centerStrength = Math.pow(t, 3); // Strong ease-in to center logic at the end
            const finalX = THREE.MathUtils.lerp(rawX, 0, centerStrength);

            // Z Logic: We want it to end right in front of the camera (Cam Z=8)
            // Raw spiral Z might not be enough.
            // Let's blend raw Z with a forceful approach to Z=6.5
            const finalZ = THREE.MathUtils.lerp(rawZ, 6.5, centerStrength);

            // Apply calculated positions
            groupRef.current.position.x = finalX;
            groupRef.current.position.z = finalZ;
            groupRef.current.position.y = 0; // "Vertical only" means stays on this plane

            // ROTATION: "Stays the way as it is"
            // Means UPRIGHT. Rotation only on Y axis (spinning).
            groupRef.current.rotation.x = 0;
            groupRef.current.rotation.z = 0;

            // Spin on Y axis nicely
            groupRef.current.rotation.y = t * Math.PI * 4;

            // WHITE OUT EXPLOSION
            if (meshRef.current) {
                // Trigger explosion slightly later, when it's centered
                if (t > 0.96) {
                    const explosionT = (t - 0.96) * 25;
                    const scale = 1 + (explosionT * 80); // Bigger scale to ensure coverage
                    meshRef.current.scale.setScalar(scale);
                } else {
                    meshRef.current.scale.setScalar(1);
                }
            }
        }
    });

    return (
        // Initial rotation to align face? No, user wants it to correspond to "keyboard plane".
        // The movement is on the floor (XZ). The Object is vertical (Y).
        <group ref={groupRef} position={[2.5, 0, 0]}>
            <Float speed={scrollProgress < 0.1 ? 1.5 : 0} rotationIntensity={scrollProgress < 0.1 ? 0.05 : 0} floatIntensity={scrollProgress < 0.1 ? 0.5 : 0}>
                <mesh ref={meshRef}>
                    <boxGeometry args={[1.8, 4.5, 1.8]} />
                    <MeshTransmissionMaterial
                        backside
                        samples={16}
                        thickness={0.5}
                        chromaticAberration={0.3 + (scrollProgress * 2)}
                        anisotropy={0.3}
                        distortion={0.2 + (scrollProgress * 2)}
                        distortionScale={0.3}
                        temporalDistortion={0.1}
                        color="#a0c0ff"
                        metalness={0.4}
                        roughness={0.2}
                    />
                </mesh>
                {/* Internal Core */}
                <mesh scale={[0.5, 0.8, 0.5]}>
                    <boxGeometry args={[1.8, 4.5, 1.8]} />
                    <meshBasicMaterial color="#00f3ff" wireframe transparent opacity={0.1 + scrollProgress} />
                </mesh>
            </Float>
        </group>
    );
}

function SceneLighting() {
    return (
        <>
            <ambientLight intensity={0.5} />
            <spotLight position={[15, 15, 10]} intensity={2} angle={0.4} penumbra={1} color="#ffffff" />
            <pointLight position={[-10, 0, -10]} intensity={1} color="#4a9eff" />
            <Environment preset="studio" />
        </>
    );
}

export default function HomeLanding({ isPreloaderActive, hasLandingIntroPlayed, setHasLandingIntroPlayed }) {
    const navigate = useNavigate();
    const [scrollProgress, setScrollProgress] = useState(0);
    const [hasNavigated, setHasNavigated] = useState(false);

    // NATIVE SCROLL ENGINE
    useEffect(() => {
        const handleScroll = () => {
            // Total scrollable height is defined by the container height (e.g. 400vh)
            // scrollY goes from 0 to (scrollHeight - innerHeight)
            const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
            const currentScroll = window.scrollY;

            // Clamp 0 to 1
            const progress = Math.min(Math.max(currentScroll / totalScroll, 0), 1);
            setScrollProgress(progress);

            // Trigger Navigation
            if (progress > 0.99 && !hasNavigated) {
                setHasNavigated(true);
                navigate('/home/info');
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, [hasNavigated, navigate]);

    // Calculate Opacity for UI (Fades out as you scroll)
    const uiOpacity = Math.max(0, 1 - (scrollProgress * 2.5)); // Fades out completely by 40% scroll
    const whiteoutOpacity = Math.max(0, (scrollProgress - 0.9) * 10); // Fades in from 90% to 100%

    return (
        // MAIN CONTAINER: High height to enable native scrolling
        <div className="relative w-full h-[350vh] bg-[#0a0a0a]">

            {/* 1. FIXED 3D BACKGROUND (Stays in place) */}
            <div className="fixed inset-0 z-0">
                {/* Background Gradient */}
                <div className="absolute inset-0 bg-gradient-to-b from-gray-800/80 via-black to-gray-900 opacity-90 z-[-1]"></div>
                <div className="absolute inset-0 bg-gradient-to-br from-blue-900/20 via-transparent to-blue-950/30 z-[-1]"></div>

                <Canvas>
                    <PerspectiveCamera makeDefault position={[0, 0, 8]} />
                    <SceneLighting />

                    {/* Pass simple number prop to Monolith - Reactive & Fast */}
                    <Monolith scrollProgress={scrollProgress} />
                </Canvas>
            </div>

            {/* 2. FIXED UI OVERLAY (Restored Original Layout) */}
            {/* pointer-events-none ensures scroll passes through to body */}
            <div
                className="fixed inset-0 z-10 w-full max-w-7xl mx-auto px-8 grid grid-cols-1 lg:grid-cols-5 h-screen pointer-events-none transition-opacity duration-100"
                style={{ opacity: uiOpacity }}
            >
                {/* Left Column: Text Content */}
                <motion.div
                    className="col-span-1 lg:col-span-3 flex flex-col justify-between h-full pointer-events-auto pl-4 md:pl-0 py-24 md:py-32"
                >
                    {!isPreloaderActive && (
                        <>
                            <div className="flex flex-col justify-center space-y-2">
                                <div className="mb-1">
                                    <span className="text-xs font-mono text-[var(--color-neon-cyan)] tracking-[0.2em] uppercase opacity-80">
                                        Welcome to my workspace
                                    </span>
                                </div>

                                <FadeContent
                                    blur={true}
                                    duration={1000}
                                    ease="power2.out"
                                    initialOpacity={hasLandingIntroPlayed ? 1 : 0}
                                    delay={hasLandingIntroPlayed ? 0 : 2300}
                                    style={{ opacity: hasLandingIntroPlayed ? 1 : 0 }}
                                    onComplete={() => {
                                        if (!hasLandingIntroPlayed && setHasLandingIntroPlayed) {
                                            setHasLandingIntroPlayed(true);
                                        }
                                    }}
                                >
                                    <motion.h1
                                        className="text-4xl md:text-7xl font-bebas uppercase mb-1 text-white tracking-wider cursor-default select-none leading-none origin-top-left"
                                        initial={{ x: hasLandingIntroPlayed ? 0 : -20 }}
                                        animate={{ x: 0 }}
                                        transition={{ duration: 1, delay: hasLandingIntroPlayed ? 0 : 2.3, ease: "easeOut" }}
                                    >
                                        Sumit <br />
                                        <span className="relative inline-block text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-500 to-blue-400 animate-gradient-x pb-2">
                                            Prasad
                                            <span className="absolute inset-0 bg-repeat opacity-20 pointer-events-none mix-blend-overlay" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noise%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noise)%22 opacity=%220.5%22/%3E%3C/svg%3E")' }}></span>
                                        </span>
                                    </motion.h1>
                                </FadeContent>

                                <div className="flex flex-col md:flex-row items-center justify-start gap-2 md:gap-3 text-xs md:text-sm font-mono text-gray-400 uppercase tracking-widest">
                                    <span>Creative Developer</span>
                                    <span className="hidden md:inline text-[var(--color-neon-purple)]">|</span>
                                    <span>Problem Solver</span>
                                    <span className="hidden md:inline text-[var(--color-neon-purple)]">|</span>
                                </div>

                                <p className="mt-4 text-sm md:text-base text-gray-400 max-w-lg font-sans leading-relaxed">
                                    Hi there! I'm glad you stopped by. I build digital experiences with heart and precision. Think of this as our shared space to innovate—let's make something amazing together.
                                </p>
                            </div>

                            {/* Scroll Hint */}
                            <div className="mt-6">
                                <div
                                    className="inline-flex items-center gap-2 cursor-pointer opacity-60 hover:opacity-100 transition-opacity"
                                    onClick={() => window.scrollTo({ top: window.innerHeight, behavior: 'smooth' })}
                                >
                                    <span className="text-xs font-mono text-[var(--color-neon-cyan)] whitespace-nowrap leading-tight animate-pulse">
                                        Scroll To Explore My World
                                    </span>
                                </div>
                            </div>
                        </>
                    )}
                </motion.div>
                <div className="col-span-1 lg:col-span-2"></div>
            </div>

            {/* 3. WHITEOUT OVERLAY (Fixed on top) */}
            <div
                className="fixed inset-0 bg-white z-50 pointer-events-none"
                style={{ opacity: whiteoutOpacity }}
            />
        </div>
    );
}
