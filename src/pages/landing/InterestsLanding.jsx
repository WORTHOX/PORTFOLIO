import React, { useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera, MeshTransmissionMaterial, Float, Environment } from '@react-three/drei';
import * as THREE from 'three';
import { motion } from "framer-motion";
import FadeContent from "../../components/FadeContent";

// The "Artifact" - TorusKnot (Organic/Creative)
function InterestArtifact() {
    const meshRef = useRef();
    const groupRef = useRef();
    const { mouse } = useThree();

    useFrame((state) => {
        if (groupRef.current) {
            const targetRotationY = mouse.x * 0.5;
            const targetRotationX = -mouse.y * 0.2;
            groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetRotationY, 0.1);
            groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetRotationX, 0.1);
        }
        if (meshRef.current) {
            // Complex rotation for a "funky" feel
            meshRef.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.3) * 0.2;
            meshRef.current.rotation.x += 0.005;
            meshRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.6) * 0.15;
        }
    });

    return (
        <group ref={groupRef}>
            <Float speed={2.5} rotationIntensity={0.3} floatIntensity={0.6}>
                <mesh ref={meshRef}>
                    <torusKnotGeometry args={[1.3, 0.4, 128, 32]} />
                    <MeshTransmissionMaterial
                        backside
                        samples={16}
                        thickness={0.5}
                        chromaticAberration={0.6} // High aberration for funky look
                        anisotropy={0.4}
                        distortion={0.5}
                        distortionScale={0.6}
                        temporalDistortion={0.2}
                        color="#ff00cc" // Neon Pink base
                        metalness={0.5}
                        roughness={0.15}
                    />
                </mesh>
                {/* Wireframe overlay - Cyan */}
                <mesh scale={[1.02, 1.02, 1.02]}>
                    <torusKnotGeometry args={[1.3, 0.4, 128, 32]} />
                    <meshBasicMaterial color="#00f3ff" wireframe transparent opacity={0.05} />
                </mesh>
            </Float>
        </group>
    );
}

function SceneLighting() {
    return (
        <>
            <ambientLight intensity={0.4} />
            <spotLight position={[15, 15, 10]} intensity={2} angle={0.4} penumbra={1} color="#ff00cc" />
            <pointLight position={[-10, -5, -10]} intensity={1.5} color="#00f3ff" />
            <Environment preset="warehouse" />
        </>
    );
}

export default function InterestsLanding() {
    return (
        <div className="w-full h-screen bg-[#030005] relative overflow-hidden flex items-center">
            {/* Background Gradient - Funky Dark */}
            <div className="absolute inset-0 bg-gradient-to-b from-[#1a001a] via-[#030005] to-[#0f0a00] opacity-90 z-0"></div>
            {/* Vibrant Overlay */}
            <div className="absolute inset-0 bg-gradient-to-tr from-pink-900/20 via-transparent to-yellow-900/20 z-0 mix-blend-screen"></div>

            {/* UI Overlay - Mirrored Layout (Right Content) */}
            <div className="relative z-10 w-full max-w-7xl mx-auto px-8 grid grid-cols-1 lg:grid-cols-5 h-full pointer-events-none">

                {/* Left Column: 3D Artifact */}
                <div className="col-span-1 lg:col-span-2"></div>

                {/* Right Column: Content */}
                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    className="col-span-1 lg:col-span-3 flex flex-col justify-between h-full pointer-events-auto pl-4 md:pl-0 py-24 md:py-32 lg:pr-12 text-right items-end"
                >
                    <div className="flex flex-col justify-center space-y-2 items-end">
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
                            <motion.h1
                                className="text-4xl md:text-7xl font-bebas uppercase mb-1 text-white tracking-wider cursor-default select-none leading-none origin-top-right text-right relative"
                                initial={{ x: 20 }}
                                animate={{ x: 0 }}
                                transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
                            >
                                Creative <br />
                                <span className="relative inline-block text-transparent bg-clip-text bg-gradient-to-r from-[#ff00cc] via-[#ffcc00] to-[#00f3ff] animate-gradient-x pb-2">
                                    Interests
                                    <span className="absolute inset-0 bg-repeat opacity-20 pointer-events-none mix-blend-overlay" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noise%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noise)%22 opacity=%220.5%22/%3E%3C/svg%3E")' }}></span>
                                </span>
                            </motion.h1>
                        </FadeContent>

                        <div className="flex flex-col md:flex-row items-center justify-end gap-2 md:gap-3 text-xs md:text-sm font-mono text-gray-400 uppercase tracking-widest">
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

                    <div className="mt-6">
                        <div className="inline-flex items-center gap-2 cursor-pointer opacity-60 hover:opacity-100 transition-opacity">
                            <span className="text-xs font-mono text-[#ff00cc] whitespace-nowrap leading-tight animate-pulse">
                                Scroll To Jam
                            </span>
                        </div>
                    </div>
                </motion.div>
            </div>

            {/* 3D Scene */}
            <div className="absolute inset-0 z-0">
                <Canvas>
                    <PerspectiveCamera makeDefault position={[0, 0, 8]} />
                    <SceneLighting />
                    <group position={[-2.5, 0, 0]}>
                        <InterestArtifact />
                    </group>
                    <OrbitControls enableZoom={false} enablePan={false} enableRotate={false} />
                </Canvas>
            </div>
        </div>
    );
}
