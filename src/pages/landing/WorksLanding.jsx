import React, { useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera, MeshTransmissionMaterial, Float, Environment } from '@react-three/drei';
import * as THREE from 'three';
import { motion } from "framer-motion";
import FadeContent from "../../components/FadeContent";

// The "Artifact" - Octahedron (Diamond/Gem)
function WorkArtifact() {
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
            // Slow, steady rotation for a premium look
            meshRef.current.rotation.y += 0.005;
            meshRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.1;
        }
    });

    return (
        <group ref={groupRef}>
            <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.5}>
                <mesh ref={meshRef}>
                    <octahedronGeometry args={[2.5, 0]} />
                    <MeshTransmissionMaterial
                        backside
                        samples={16}
                        thickness={0.5}
                        chromaticAberration={0.4}
                        anisotropy={0.3}
                        distortion={0.2}
                        distortionScale={0.3}
                        temporalDistortion={0.1}
                        color="#00fa9a" // Medium Spring Green
                        metalness={0.5}
                        roughness={0.1}
                    />
                </mesh>
                {/* Wireframe overlay */}
                <mesh scale={[1.01, 1.01, 1.01]}>
                    <octahedronGeometry args={[2.5, 0]} />
                    <meshBasicMaterial color="#ccffcc" wireframe transparent opacity={0.1} />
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

export default function WorksLanding() {
    return (
        <div className="w-full h-screen bg-[#020b0a] relative overflow-hidden flex items-center">
            {/* Background Gradient - Deep Emerald/Dark Teal */}
            <div className="absolute inset-0 bg-gradient-to-b from-[#021a15] via-[#020b0a] to-[#011410] opacity-90 z-0"></div>
            {/* Subtle Texture Overlay */}
            <div className="absolute inset-0 opacity-10 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] z-0 mix-blend-overlay"></div>

            {/* UI Overlay - Mirrored Layout (Right Content) */}
            <div className="relative z-10 w-full max-w-7xl mx-auto px-8 grid grid-cols-1 lg:grid-cols-5 h-full pointer-events-none">

                {/* Left Column: Space for 3D Artifact (2/5 cols) */}
                <div className="col-span-1 lg:col-span-2"></div>

                {/* Right Column: Text Content (3/5 cols) */}
                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 1, ease: "easeOut" }}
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
                                    {/* Noise Texture Overlay */}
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
                        <div className="inline-flex items-center gap-2 cursor-pointer opacity-60 hover:opacity-100 transition-opacity">
                            <span className="text-xs font-mono text-[#00fa9a] whitespace-nowrap leading-tight animate-pulse">
                                Scroll To Experience
                            </span>
                        </div>
                    </div>
                </motion.div>
            </div>

            {/* 3D Scene Layer */}
            <div className="absolute inset-0 z-0">
                <Canvas>
                    <PerspectiveCamera makeDefault position={[0, 0, 8]} />
                    <SceneLighting />
                    {/* Mirrored Position: Left Side */}
                    <group position={[-2.5, 0, 0]}>
                        <WorkArtifact />
                    </group>
                    <OrbitControls enableZoom={false} enablePan={false} enableRotate={false} />
                </Canvas>
            </div>
        </div>
    );
}
