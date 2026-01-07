import React, { useRef, useState, useEffect } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { PerspectiveCamera, MeshTransmissionMaterial, Float, Environment } from '@react-three/drei';
import * as THREE from 'three';
import { motion } from "framer-motion";
import { useNavigate, useLocation } from 'react-router-dom';
import FadeContent from "../../components/FadeContent";
import L1Bg from '../../assets/images/backgrounds/L1b.jpg'; // Experimental: L1 Background


// PROPS for Monolith: passing scrollProgress directly
function Monolith({ scrollProgress }) {
    const meshRef = useRef();
    const groupRef = useRef();
    const { viewport, mouse } = useThree();

    useFrame((state, delta) => {
        if (!groupRef.current) return;

        // UNIFIED ANIMATION LOGIC (Smooth Blend)
        const t = scrollProgress;

        // 1. Calculate Spiral Position (Valid from t=0)
        // At t=0, theta=0, radius=2.5, x=2.5, z=0 (Matches Idle Start)
        const theta = t * Math.PI * 1.5;
        const thetaScale = 1 + (t * 1.5);
        const currentTheta = -theta;
        const spiralRadius = 2.5 * Math.exp(0.08 * theta);

        const rawX = spiralRadius * Math.cos(currentTheta);
        const rawZ = (spiralRadius * Math.sin(currentTheta)) * 0.4;

        const centerStrength = Math.pow(t, 3);
        const finalX = THREE.MathUtils.lerp(rawX, 0, centerStrength);
        const finalZ = THREE.MathUtils.lerp(rawZ, 6.5, centerStrength);

        // 2. Idle Influence (Fades out by 10% scroll)
        const idleStrength = Math.max(0, 1 - t * 10);

        // 3. Apply Transforms
        groupRef.current.position.x = finalX;
        groupRef.current.position.z = finalZ;
        // Bobbing only from Idle
        groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.1 * idleStrength;

        // Rotations: Blend Spiral Spin + Mouse Tilt
        // Spiral Spin
        const spiralRotY = t * Math.PI * 4;

        // Mouse Tilt (Direct mapping for stability during transition)
        const mouseRotY = mouse.x * 0.5 * idleStrength;
        const mouseRotX = -mouse.y * 0.2 * idleStrength;

        groupRef.current.rotation.y = spiralRotY + mouseRotY;
        groupRef.current.rotation.x = mouseRotX;
        groupRef.current.rotation.z = 0;

        // Mesh Internal Animation
        if (meshRef.current) {
            // Constant Spin
            meshRef.current.rotation.y += 0.002;

            // Idle Float (Opposite bob for complexity?) or just keep it simple
            // Let's keep the internal Y bob from the idle logic, but scaled
            meshRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.1 * idleStrength;

            // Whiteout Expansion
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
    const location = useLocation();
    const [scrollProgress, setScrollProgress] = useState(0);
    const [hasNavigated, setHasNavigated] = useState(false);

    // REVERSE ANIMATION: Detect if returning from info page
    useEffect(() => {
        // CRITICAL: Capture and clear state IMMEDIATELY to prevent race conditions
        const shouldAnimate = location.state?.reverseAnimation;
        if (location.state?.reverseAnimation) {
            window.history.replaceState({}, document.title);
        }

        // Now validate pathname - only proceed if we're actually on HOME landing page
        if (shouldAnimate && location.pathname === '/') {
            // 1. Instantly jump to bottom (without triggering navigation)
            setHasNavigated(true); // Prevent forward navigation
            const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
            window.scrollTo(0, maxScroll);

            // 2. Custom Animated Scroll - 3.4 seconds with 3-phase timing
            requestAnimationFrame(() => {
                setTimeout(() => {
                    const startScroll = maxScroll;
                    const endScroll = 0;
                    const duration = 3400; // 3.4 seconds (0.83 + 1.63 + 0.94)
                    const startTime = performance.now();

                    // 3-Phase Variable Speed: 25% in 0.83s, 50% in 1.63s, 25% in 0.94s
                    const customEasing = (timeProgress) => {
                        if (timeProgress <= 0.2441) { // 0-0.83s (0.83/3.4 = 0.2441)
                            return 0.25 * (timeProgress / 0.2441);
                        }
                        if (timeProgress <= 0.7235) { // 0.83-2.46s (2.46/3.4 = 0.7235)
                            return 0.25 + (0.50 * ((timeProgress - 0.2441) / 0.4794));
                        }
                        return 0.75 + (0.25 * ((timeProgress - 0.7235) / 0.2765)); // 2.46-3.4s
                    };

                    const animateScroll = (currentTime) => {
                        const elapsed = currentTime - startTime;
                        const timeProgress = Math.min(elapsed / duration, 1);
                        const scrollProgress = customEasing(timeProgress);

                        const currentScroll = startScroll + (endScroll - startScroll) * scrollProgress;
                        window.scrollTo(0, currentScroll);

                        if (timeProgress < 1) {
                            requestAnimationFrame(animateScroll);
                        } else {
                            setTimeout(() => setHasNavigated(false), 500);
                        }
                    };

                    requestAnimationFrame(animateScroll);
                }, 100);
            });
        }
    }, [location]);

    // NATIVE SCROLL ENGINE
    useEffect(() => {
        const handleScroll = () => {
            const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
            const currentScroll = window.scrollY;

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
        <div className="relative w-full h-[800vh] bg-[#0a0a0a]">

            {/* 1. FIXED 3D BACKGROUND (Stays in place) */}
            <div className="fixed inset-0 z-0">
                {/* Experimental Background Image (Alive) */}
                <div className="absolute inset-0 z-[-2] overflow-hidden">
                    <motion.img
                        src={L1Bg}
                        alt=""
                        className="w-full h-full object-cover scale-x-[-1]"
                        initial={{ scale: 1, opacity: 0.5 }}
                        animate={{
                            scale: [1, 1.15, 1],
                            opacity: [0.5, 0.85, 0.5],
                        }}
                        transition={{
                            duration: 20,
                            repeat: Infinity,
                            ease: "easeInOut"
                        }}
                    />
                </div>
                {/* Background Gradient overlay (Dark Shade) */}
                <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/40 to-black/90 z-[-1]"></div>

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
