import React, { useRef, useState, useEffect } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera, MeshTransmissionMaterial, Float, Environment } from '@react-three/drei';
import * as THREE from 'three';
import { motion } from "framer-motion";
import { useNavigate } from 'react-router-dom';
import FadeContent from "../../components/FadeContent";

// The "Monolith" - A perfect Cube (Floating Artifact)
function Monolith() {
    const meshRef = useRef();
    const groupRef = useRef();
    const { viewport, mouse } = useThree();

    useFrame((state, delta) => {
        // Normal Mouse Follow (Idle)
        if (groupRef.current) {
            const targetRotationY = mouse.x * 0.5;
            const targetRotationX = -mouse.y * 0.2;
            groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetRotationY, 0.1);
            groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetRotationX, 0.1);
        }

        // Idle Float
        if (meshRef.current) {
            meshRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.1;
        }
    });

    return (
        <group ref={groupRef}>
            <Float speed={1.5} rotationIntensity={0.05} floatIntensity={0.5}>
                <mesh ref={meshRef}>
                    <boxGeometry args={[1.8, 4.5, 1.8]} />
                    <MeshTransmissionMaterial
                        backside
                        samples={16}
                        thickness={0.5}
                        chromaticAberration={0.3}
                        anisotropy={0.3}
                        distortion={0.2}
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
                    <meshBasicMaterial color="#00f3ff" wireframe transparent opacity={0.1} />
                </mesh>
            </Float>
        </group>
    );
}

// Background Fog and Lighting
function SceneLighting() {
    return (
        <>
            <ambientLight intensity={0.5} />
            <spotLight position={[15, 15, 10]} intensity={2} angle={0.4} penumbra={1} color="#ffffff" />
            <pointLight position={[-10, 0, -10]} intensity={1} color="#4a9eff" />

            {/* Environment map for realistic reflections */}
            <Environment preset="studio" />
        </>
    );
}

export default function HomeLanding({ isPreloaderActive, hasLandingIntroPlayed, setHasLandingIntroPlayed }) {
    const navigate = useNavigate();

    const handleNavigate = () => {
        navigate('/home/info');
    };

    // Scroll Awareness Logic
    useEffect(() => {
        const handleWheel = (e) => {
            if (e.deltaY > 0 && !isPreloaderActive) {
                handleNavigate();
            }
        };

        let touchStartY = 0;
        const handleTouchStart = (e) => { touchStartY = e.touches[0].clientY; };
        const handleTouchMove = (e) => {
            const touchEndY = e.touches[0].clientY;
            if (touchStartY - touchEndY > 50 && !isPreloaderActive) {
                handleNavigate();
            }
        };

        window.addEventListener('wheel', handleWheel);
        window.addEventListener('touchstart', handleTouchStart);
        window.addEventListener('touchmove', handleTouchMove);

        return () => {
            window.removeEventListener('wheel', handleWheel);
            window.removeEventListener('touchstart', handleTouchStart);
            window.removeEventListener('touchmove', handleTouchMove);
        };
    }, [isPreloaderActive]);

    return (
        <div className="w-full h-screen bg-[#0a0a0a] relative overflow-hidden flex items-center">
            {/* Background Gradient - Gray/Black with subtle blue tint */}
            <div className="absolute inset-0 bg-gradient-to-b from-gray-800/80 via-black to-gray-900 opacity-90 z-0"></div>
            {/* Subtle Blue Overlay for atmosphere */}
            <div className="absolute inset-0 bg-gradient-to-br from-blue-900/20 via-transparent to-blue-950/30 z-0"></div>

            {/* UI Overlay - integrated Content from HomeLanding */}
            {/* Removed pt-24/items-center to allow full-height flex column splitting */}
            <div className="relative z-10 w-full max-w-7xl mx-auto px-8 grid grid-cols-1 lg:grid-cols-5 h-full pointer-events-none">
                {/* Left Column: Text Content (Takes 3/5 cols) */}
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    // changed to justify-between to push button to bottom
                    className="col-span-1 lg:col-span-3 flex flex-col justify-between h-full pointer-events-auto pl-4 md:pl-0 py-24 md:py-32"
                >
                    {/* Only render content when preloader is done to trigger fresh animation */}
                    {!isPreloaderActive && (
                        <>
                            {/* Top Content Block */}
                            <div className="flex flex-col justify-center space-y-2">
                                <div className="mb-1">
                                    <span className="text-xs font-mono text-[var(--color-neon-cyan)] tracking-[0.2em] uppercase opacity-80">
                                        Welcome to my workspace
                                    </span>
                                </div>

                                {/*
                                    LAYOUT ANIMATION FLIP:
                                    Name fades out from Navbar at 1.5s
                                    Hero content fades IN at 1.5s using FadeContent to match.
                                */}
                                <FadeContent
                                    blur={true}
                                    duration={1000}
                                    ease="power2.out"
                                    initialOpacity={hasLandingIntroPlayed ? 1 : 0}
                                    delay={hasLandingIntroPlayed ? 0 : 2300} // Skip delay if intro already played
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
                                            {/* Noise Texture Overlay */}
                                            <span className="absolute inset-0 bg-repeat opacity-20 pointer-events-none mix-blend-overlay" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noise%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noise)%22 opacity=%220.5%22/%3E%3C/svg%3E")' }}></span>
                                        </span>
                                    </motion.h1>
                                </FadeContent>

                                <div className="flex flex-col md:flex-row items-center justify-start gap-2 md:gap-3 text-xs md:text-sm font-mono text-gray-400 uppercase tracking-widest">
                                    <span>Creative Developer</span>
                                    <span className="hidden md:inline text-[var(--color-neon-purple)]">|</span>
                                    <span>Problem Solver</span>
                                </div>

                                {/* 
                                    Paragraph: 
                                    - Adjusted max-w to 'max-w-lg' (approx 512px) to force ~3 lines of text.
                                    - Reduced mt-4 to mt-2 for tighter spacing.
                                */}
                                <p className="mt-4 text-sm md:text-base text-gray-400 max-w-lg font-sans leading-relaxed">
                                    Hi there! I'm glad you stopped by. I build digital experiences with heart and precision. Think of this as our shared space to innovate—let's make something amazing together.
                                </p>
                            </div>

                            {/* Scroll Button - Custom Text Re-added by User Request */}
                            <div className="mt-6">
                                <div
                                    onClick={handleNavigate}
                                    className="inline-flex items-center gap-2 cursor-pointer opacity-60 hover:opacity-100 transition-opacity"
                                >
                                    <span className="text-xs font-mono text-[var(--color-neon-cyan)] whitespace-nowrap leading-tight animate-pulse">
                                        Scroll To Explore My World
                                    </span>
                                </div>
                            </div>
                        </>
                    )}
                </motion.div>

                {/* Right Column: Space for 3D Monolith (2/5 cols) */}
                <div className="col-span-1 lg:col-span-2"></div>
            </div>

            {/* 3D Scene Layer */}
            <div className="absolute inset-0 z-0">
                <Canvas>
                    <PerspectiveCamera makeDefault position={[0, 0, 8]} />

                    <SceneLighting />

                    {/* Shifted Monolith to the Right */}
                    <group position={[2.5, 0, 0]}>
                        <Monolith />
                    </group>

                    <OrbitControls
                        enableZoom={false}
                        enablePan={false}
                        enableRotate={false} // Disable orbital spin
                    />
                </Canvas>
            </div>
        </div>
    );
}
