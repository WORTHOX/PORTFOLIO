import React, { useRef, useState, useEffect } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { PerspectiveCamera, MeshTransmissionMaterial, Float, Environment } from '@react-three/drei';
import * as THREE from 'three';
import { motion } from "framer-motion";
import { useNavigate } from 'react-router-dom';
import FadeContent from "../../components/FadeContent";

// The "Artifact" - Icosahedron (Geometric Complexity)
function ProjectArtifact({ scrollProgress }) {
    const meshRef = useRef();
    const groupRef = useRef();
    const { mouse } = useThree();

    useFrame((state) => {
        if (!groupRef.current) return;

        // ANIMATION LOGIC
        if (scrollProgress < 0.05) {
            // Idle State
            const targetRotationY = mouse.x * 0.5;
            const targetRotationX = -mouse.y * 0.2;
            groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetRotationY, 0.1);
            groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetRotationX, 0.1);

            if (meshRef.current) {
                meshRef.current.rotation.z += 0.002;
                meshRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.1;
                meshRef.current.scale.setScalar(1);
            }
            groupRef.current.position.set(2.5, 0, 0);
            groupRef.current.rotation.z = 0;
        } else {
            // SPIRAL TRANSITION (Same as Home)
            const t = scrollProgress;

            // Spiral Params
            const theta = t * Math.PI * 1.5;
            const currentTheta = -theta;

            // Tight Growth
            const spiralRadius = 2.5 * Math.exp(0.08 * theta);

            // Raw Positions
            const rawX = spiralRadius * Math.cos(currentTheta);
            const rawZ = (spiralRadius * Math.sin(currentTheta)) * 0.4; // Flattened depth

            // Center Force (Lerp to X=0, Z=6.5)
            const centerStrength = Math.pow(t, 3);
            const finalX = THREE.MathUtils.lerp(rawX, 0, centerStrength);
            const finalZ = THREE.MathUtils.lerp(rawZ, 6.5, centerStrength);

            groupRef.current.position.x = finalX;
            groupRef.current.position.z = finalZ;
            groupRef.current.position.y = 0;

            // Rotation (Vertical Spin Only)
            groupRef.current.rotation.x = t * Math.PI; // Slight tilt allowed for Icosahedron? User said "Stay as it is" (Vertical). 
            // Home has rotation.x = 0. But Icosahedron looks cool spinning.
            // Let's stick to Home logic strictly for consistency:
            groupRef.current.rotation.x = 0;
            groupRef.current.rotation.z = 0;
            groupRef.current.rotation.y = t * Math.PI * 4;

            // Expansion
            if (meshRef.current) {
                if (t > 0.96) {
                    const explosionT = (t - 0.96) * 25;
                    const scale = 1 + (explosionT * 80);
                    meshRef.current.scale.setScalar(scale);
                } else {
                    meshRef.current.scale.setScalar(1);
                }
            }
        }
    });

    return (
        <group ref={groupRef} position={[2.5, 0, 0]}>
            {/* Conditional Float (Disable during transition for stability) */}
            <Float speed={scrollProgress < 0.1 ? 2 : 0} rotationIntensity={scrollProgress < 0.1 ? 0.2 : 0} floatIntensity={scrollProgress < 0.1 ? 0.5 : 0}>
                <mesh ref={meshRef}>
                    <icosahedronGeometry args={[2.2, 0]} />
                    <MeshTransmissionMaterial
                        backside
                        samples={16}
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
            </Float>
        </group>
    );
}

function SceneLighting() {
    return (
        <>
            <ambientLight intensity={0.4} />
            <spotLight position={[15, 15, 10]} intensity={2} angle={0.4} penumbra={1} color="#ffffff" />
            <pointLight position={[-10, 0, -10]} intensity={1} color="#c4a484" />
            <Environment preset="city" />
        </>
    );
}

export default function ProjectsLanding() {
    const navigate = useNavigate();
    const [scrollProgress, setScrollProgress] = useState(0);
    const [hasNavigated, setHasNavigated] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
            const currentScroll = window.scrollY;
            const progress = Math.min(Math.max(currentScroll / totalScroll, 0), 1);
            setScrollProgress(progress);

            if (progress > 0.99 && !hasNavigated) {
                setHasNavigated(true);
                navigate('/projects/info');
            }
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, [hasNavigated, navigate]);

    const uiOpacity = Math.max(0, 1 - (scrollProgress * 2.5));
    const whiteoutOpacity = Math.max(0, (scrollProgress - 0.9) * 10);

    return (
        <div className="relative w-full h-[350vh] bg-[#050505]">
            {/* 1. FIXED BACKGROUND */}
            <div className="fixed inset-0 z-0">
                <div className="absolute inset-0 bg-gradient-to-b from-[#1a1a1a] via-[#14100b] to-[#0a0a0a] opacity-90 z-[-1]"></div>
                <div className="absolute inset-0 opacity-10 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] z-[-1] mix-blend-overlay"></div>

                <Canvas>
                    <PerspectiveCamera makeDefault position={[0, 0, 8]} />
                    <SceneLighting />
                    <ProjectArtifact scrollProgress={scrollProgress} />
                </Canvas>
            </div>

            {/* 2. FIXED UI */}
            <div
                className="fixed inset-0 z-10 w-full max-w-7xl mx-auto px-8 grid grid-cols-1 lg:grid-cols-5 h-screen pointer-events-none transition-opacity duration-100"
                style={{ opacity: uiOpacity }}
            >
                <motion.div
                    className="col-span-1 lg:col-span-3 flex flex-col justify-between h-full pointer-events-auto pl-4 md:pl-0 py-24 md:py-32 pr-12"
                >
                    <div className="flex flex-col justify-center space-y-2">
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
                            <motion.h1
                                className="text-4xl md:text-7xl font-bebas uppercase mb-1 text-white tracking-wider cursor-default select-none leading-none origin-top-left relative"
                                initial={{ x: -20 }}
                                animate={{ x: 0 }}
                                transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
                            >
                                Selected <br />
                                <span className="relative inline-block text-transparent bg-clip-text bg-gradient-to-r from-gray-100 via-[#d4c5b0] to-gray-400 animate-gradient-x pb-2">
                                    Projects
                                    <span className="absolute inset-0 bg-repeat opacity-20 pointer-events-none mix-blend-overlay" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noise%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noise)%22 opacity=%220.5%22/%3E%3C/svg%3E")' }}></span>
                                </span>
                            </motion.h1>
                        </FadeContent>

                        <div className="flex flex-col md:flex-row items-center justify-start gap-2 md:gap-3 text-xs md:text-sm font-mono text-gray-400 uppercase tracking-widest">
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

                    <div className="mt-6">
                        <div
                            className="inline-flex items-center gap-2 cursor-pointer opacity-60 hover:opacity-100 transition-opacity"
                            onClick={() => window.scrollTo({ top: window.innerHeight, behavior: 'smooth' })}
                        >
                            <span className="text-xs font-mono text-white whitespace-nowrap leading-tight animate-pulse">
                                Scroll To View
                            </span>
                        </div>
                    </div>
                </motion.div>
                <div className="col-span-1 lg:col-span-2"></div>
            </div>

            {/* 3. WHITEOUT */}
            <div
                className="fixed inset-0 bg-white z-50 pointer-events-none"
                style={{ opacity: whiteoutOpacity }}
            />
        </div>
    );
}
