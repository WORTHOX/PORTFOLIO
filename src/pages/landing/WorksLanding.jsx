import React, { useRef, useState, useEffect } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { PerspectiveCamera, MeshTransmissionMaterial, Float, Environment } from '@react-three/drei';
import * as THREE from 'three';
import { motion } from "framer-motion";
import { useNavigate, useLocation } from 'react-router-dom';
import FadeContent from "../../components/FadeContent";
import useAutoScrollReset from '../../hooks/useAutoScrollReset';
import L2Bg from '../../assets/images/backgrounds/L2l.jpeg'; // Corrected: L2 Background for 2nd Page (Works)

// The "Artifact" - Octahedron (Diamond/Gem)
function WorkArtifact({ scrollProgress }) {
    const meshRef = useRef();
    const groupRef = useRef();
    const { mouse } = useThree();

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
        groupRef.current.position.x = finalX;
        groupRef.current.position.z = finalZ;
        groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.1 * idleStrength;

        // 4. Rotations
        // Mirrored spin direction? Previously -t*PI*4
        const spiralRotY = -t * Math.PI * 4;
        const mouseRotY = mouse.x * 0.5 * idleStrength;
        const mouseRotX = -mouse.y * 0.2 * idleStrength;

        groupRef.current.rotation.y = spiralRotY + mouseRotY;
        groupRef.current.rotation.x = mouseRotX;
        groupRef.current.rotation.z = 0;

        // Mesh Logic
        if (meshRef.current) {
            // Constant spin
            meshRef.current.rotation.y += 0.002;

            // Idle bob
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
            <Float speed={scrollProgress < 0.1 ? 1.5 : 0} rotationIntensity={scrollProgress < 0.1 ? 0.2 : 0} floatIntensity={scrollProgress < 0.1 ? 0.5 : 0}>
                <mesh ref={meshRef}>
                    <octahedronGeometry args={[2.5, 0]} />
                    <MeshTransmissionMaterial
                        backside
                        samples={16}
                        thickness={0.5}
                        chromaticAberration={0.4 + (scrollProgress * 2)}
                        anisotropy={0.3}
                        distortion={0.2 + (scrollProgress * 2)}
                        distortionScale={0.3}
                        temporalDistortion={0.1}
                        color="#00fa9a" // Medium Spring Green
                        metalness={0.5}
                        roughness={0.1}
                    />
                </mesh>
                <mesh scale={[1.01, 1.01, 1.01]}>
                    <octahedronGeometry args={[2.5, 0]} />
                    <meshBasicMaterial color="#ccffcc" wireframe transparent opacity={0.1 + scrollProgress} />
                </mesh>
            </Float>
        </group>
    );
}

function SceneLighting() {
    return (
        <>
            <ambientLight intensity={0.5} />
            <spotLight position={[15, 15, 10]} intensity={2} angle={0.4} penumbra={1} color="#e0ffe0" />
            <pointLight position={[-10, 0, -10]} intensity={1} color="#00ffcc" />
            <Environment preset="forest" />
        </>
    );
}

// ... (WorkArtifact component remains unchanged) ...

export default function WorksLanding() {
    const navigate = useNavigate();
    const location = useLocation();
    const [scrollProgress, setScrollProgress] = useState(0);
    const [hasNavigated, setHasNavigated] = useState(false);

    // REVERSE ANIMATION: Detect if returning from info page
    useEffect(() => {
        const shouldAnimate = location.state?.reverseAnimation;
        if (location.state?.reverseAnimation) {
            window.history.replaceState({}, document.title);
        }

        if (shouldAnimate && location.pathname === '/works') {
            setHasNavigated(true);
            const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
            window.scrollTo(0, maxScroll);


            requestAnimationFrame(() => {
                setTimeout(() => {
                    const startScroll = maxScroll;
                    const endScroll = 0;
                    const duration = 3400;
                    const startTime = performance.now();

                    // 3-Phase Variable Speed: 25% in 0.83s, 50% in 1.63s, 25% in 0.94s
                    const customEasing = (timeProgress) => {
                        if (timeProgress <= 0.2441) {
                            return 0.25 * (timeProgress / 0.2441);
                        }
                        if (timeProgress <= 0.7235) {
                            return 0.25 + (0.50 * ((timeProgress - 0.2441) / 0.4794));
                        }
                        return 0.75 + (0.25 * ((timeProgress - 0.7235) / 0.2765));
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

            window.history.replaceState({}, document.title);
        }
    }, [location]);

    useEffect(() => {
        const handleScroll = () => {
            const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
            const currentScroll = window.scrollY;
            const progress = Math.min(Math.max(currentScroll / totalScroll, 0), 1);
            setScrollProgress(progress);

            if (progress > 0.99 && !hasNavigated) {
                setHasNavigated(true);
                navigate('/works/info');
            }
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, [hasNavigated, navigate]);

    const uiOpacity = Math.max(0, 1 - (scrollProgress * 2.5));
    const whiteoutOpacity = Math.max(0, (scrollProgress - 0.9) * 10);

    return (
        <div className="relative w-full h-[800vh] bg-[#020b0a]">
            {/* 1. FIXED BACKGROUND */}
            <div className="fixed inset-0 z-0">
                {/* Experimental Background Image (Alive) */}
                <div className="absolute inset-0 z-[-2] overflow-hidden">
                    <motion.img
                        src={L2Bg}
                        alt=""
                        className="w-full h-full object-cover"
                        initial={{ scale: 1, opacity: 0.5 }}
                        animate={{
                            scale: [1, 1.15, 1],
                            opacity: [0.5, 0.85, 0.5],
                        }}
                        transition={{
                            duration: 25, // Slightly different duration for variety
                            repeat: Infinity,
                            ease: "easeInOut"
                        }}
                    />
                </div>
                {/* Background Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-b from-[#021a15]/90 via-[#020b0a]/60 to-[#011410]/90 z-[-1]"></div>

                <Canvas>
                    <PerspectiveCamera makeDefault position={[0, 0, 8]} />
                    <SceneLighting />
                    <WorkArtifact scrollProgress={scrollProgress} />
                </Canvas>
            </div>

            {/* 2. FIXED UI (Mirrored Layout) */}
            <div
                className="fixed inset-0 z-10 w-full max-w-7xl mx-auto px-8 grid grid-cols-1 lg:grid-cols-5 h-screen pointer-events-none transition-opacity duration-100"
                style={{ opacity: uiOpacity }}
            >
                {/* Left Column: Empty (Mirror) */}
                <div className="col-span-1 lg:col-span-2"></div>

                {/* Right Column: Text Content */}
                <motion.div
                    className="col-span-1 lg:col-span-3 flex flex-col justify-between h-full pointer-events-auto pl-4 md:pl-0 py-24 md:py-32 lg:pr-12 text-right items-end"
                >
                    <div className="flex flex-col justify-center space-y-2 items-end">
                        <div className="mb-1">
                            <span className="text-xs font-mono text-[#00fa9a] tracking-[0.2em] uppercase opacity-80">
                                Professional Journey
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
                            <motion.h1
                                className="text-4xl md:text-7xl font-bebas uppercase mb-1 text-white tracking-wider cursor-default select-none leading-none origin-top-right text-right relative"
                                initial={{ x: 20 }}
                                animate={{ x: 0 }}
                                transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
                            >
                                Professional <br />
                                <span className="relative inline-block text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-cyan-400 to-lime-400 animate-gradient-x pb-2">
                                    Internships
                                    <span className="absolute inset-0 bg-repeat opacity-20 pointer-events-none mix-blend-overlay" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noise%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noise)%22 opacity=%220.5%22/%3E%3C/svg%3E")' }}></span>
                                </span>
                            </motion.h1>
                        </FadeContent>

                        <div className="flex flex-col md:flex-row items-center justify-end gap-2 md:gap-3 text-xs md:text-sm font-mono text-gray-400 uppercase tracking-widest">
                            <span>SDE</span>
                            <span className="hidden md:inline text-emerald-500">|</span>
                            <span>Data Analytics</span>
                            <span className="hidden md:inline text-emerald-500">|</span>
                            <span>System Design</span>
                        </div>

                        <p className="mt-4 text-sm md:text-base text-gray-400 max-w-lg font-sans leading-relaxed text-right">
                            Building scalable solutions in real-world environments. My experience spans from data-driven insights to architecting robust software systems.
                        </p>
                    </div>

                    <div className="mt-6">
                        <div
                            className="inline-flex items-center gap-2 cursor-pointer opacity-60 hover:opacity-100 transition-opacity"
                            onClick={() => window.scrollTo({ top: window.innerHeight, behavior: 'smooth' })}
                        >
                            <span className="text-xs font-mono text-[#00fa9a] whitespace-nowrap leading-tight animate-pulse">
                                Scroll To Experience
                            </span>
                        </div>
                    </div>
                </motion.div>
            </div>

            {/* 3. WHITEOUT */}
            <div
                className="fixed inset-0 bg-white z-50 pointer-events-none"
                style={{ opacity: whiteoutOpacity }}
            />
        </div>
    );
}
