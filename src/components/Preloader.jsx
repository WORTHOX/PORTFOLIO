import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import gsap from "gsap";
import DecryptedText from "./DecryptedText";
import { BackgroundRippleEffect } from "./BackgroundRippleEffect";

const Preloader = ({ loading, name = "Sumit", duration = 4, onFinish }) => {
    const counterRef = useRef(null);
    const fillRef = useRef(null);
    const underlineRef = useRef(null);
    const containerRef = useRef(null);
    const textRef = useRef(null);
    const underlineWrapperRef = useRef(null);
    const bottomInfoRef = useRef(null);
    const [particles, setParticles] = useState([]);

    useEffect(() => {
        if (loading) {
            // Wait for fonts to be ready to ensure accurate measurement
            document.fonts.ready.then(() => {
                if (textRef.current && underlineWrapperRef.current && containerRef.current) {
                    const textRect = textRef.current.getBoundingClientRect();
                    const containerRect = containerRef.current.getBoundingClientRect();

                    // Set wrapper to match text width
                    if (textRect.width > 0) {
                        underlineWrapperRef.current.style.width = `${textRect.width}px`;

                        // Use absolute positioning relative to the container for precise placement
                        // Calculate position relative to the container
                        const relativeTop = textRect.bottom - containerRect.top;
                        const relativeLeft = textRect.left - containerRect.left;

                        underlineWrapperRef.current.style.position = 'absolute';
                        underlineWrapperRef.current.style.left = `${relativeLeft}px`;
                        underlineWrapperRef.current.style.top = `${relativeTop}px`; // Start exactly at text bottom
                        underlineWrapperRef.current.style.marginTop = '10px'; // Add a fixed small gap
                        underlineWrapperRef.current.style.opacity = 1;
                    }
                }
            });

            const tl = gsap.timeline({
                defaults: { ease: "power2.inOut" },
            });

            // 1. Counter Animation (0% -> 100%)
            const counterObj = { value: 0 };
            tl.to(
                counterObj,
                {
                    value: 100,
                    duration: duration,
                    onUpdate: () => {
                        if (counterRef.current) {
                            counterRef.current.textContent = `${Math.round(counterObj.value)}% `;
                        }
                    },
                },
                0
            );

            // 2. Liquid Fill Animation (Height 0% -> 100%)
            tl.fromTo(
                fillRef.current,
                { attr: { y: "100%" } },
                { attr: { y: "20%" }, duration: duration, ease: "power1.inOut" },
                0
            );

            // 3. Underline Animation (Right to Left)
            tl.fromTo(
                underlineRef.current,
                { width: "0%" },
                { width: "100%", duration: 0.8, ease: "power3.out" },
                duration - 0.5
            );

            // 4. Box Expansion (vertical)
            tl.to(
                underlineRef.current,
                { height: "30px", duration: 0.5, ease: "power2.inOut" },
                ">"
            );

            // 5. Screen Fill (Transition with Rotation)
            // Rotate 180deg and expand to fill screen
            tl.to(
                underlineRef.current,
                {
                    rotation: 180,
                    scale: 150, // Massive scale to ensure coverage
                    duration: 2,
                    ease: "power2.inOut",
                    zIndex: 60
                },
                ">"
            );

            // Trigger onFinish at 1.5s (approx 135deg)
            // This mounts the Home page in the background
            tl.call(() => {
                if (onFinish) onFinish();
            }, null, ">-0.5");

            // 5.5 Create particle scattering effect from the bar
            tl.call(() => {
                if (!underlineRef.current) return;

                const particlesArray = [];
                const numParticles = 150;
                const rect = underlineRef.current.getBoundingClientRect();

                // Create particles along the bar itself
                for (let i = 0; i < numParticles; i++) {
                    const progress = i / numParticles;
                    particlesArray.push({
                        id: i,
                        // Start from the bar's position
                        x: rect.left + (rect.width * progress),
                        y: rect.top + (rect.height * Math.random()),
                        size: Math.random() * 3 + 1,
                        speedX: (Math.random() - 0.5) * 500,
                        speedY: (Math.random() - 0.5) * 500,
                        rotation: Math.random() * 360,
                        // Progressive delay - particles scatter over 3 seconds
                        delay: progress * 3 + Math.random() * 0.5,
                    });
                }
                setParticles(particlesArray);
            }, null, "+=0.3"); // Start as bar is expanding

            // Fade outs handled by AnimatePresence exit transition
        }
    }, [loading, duration, onFinish]);

    return (
        <AnimatePresence mode="wait">
            {loading && (
                <motion.div
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5, delay: 0.5 }}
                    className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black text-white overflow-hidden"
                >
                    {/* Background Ripple Effect */}
                    <div className="absolute inset-0 z-0">
                        <BackgroundRippleEffect />
                    </div>

                    <div
                        ref={containerRef}
                        className="relative z-10 w-full max-w-4xl px-4 flex flex-col items-center mb-16 md:mb-24"
                        style={{ opacity: loading ? undefined : 0 }} // Prevent flicker on exit
                    >
                        {/* SVG Liquid Text */}
                        <svg
                            viewBox="0 0 800 300"
                            className="w-full h-auto font-bebas font-bold uppercase tracking-tighter"
                        >
                            <defs>
                                <mask id="text-mask">
                                    <rect x="0" y="0" width="100%" height="100%" fill="black" />
                                    <text
                                        x="50%"
                                        y="50%"
                                        textAnchor="middle"
                                        dominantBaseline="middle"
                                        fill="white"
                                        fontSize="140"
                                    >
                                        {name}
                                    </text>
                                </mask>
                                <linearGradient id="liquidGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                                    <stop offset="0%" stopColor="#ffffff" />
                                    <stop offset="35%" stopColor="#d1d5db" />
                                    <stop offset="100%" stopColor="#8e72e8" />
                                </linearGradient>
                                <linearGradient id="shineGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                                    <stop offset="0%" stopColor="rgba(255,255,255,0.8)" />
                                    <stop offset="50%" stopColor="rgba(255,255,255,0.2)" />
                                    <stop offset="100%" stopColor="rgba(255,255,255,0)" />
                                </linearGradient>
                            </defs>

                            {/* Base Outline */}
                            <text
                                ref={textRef}
                                x="50%"
                                y="50%"
                                textAnchor="middle"
                                dominantBaseline="middle"
                                stroke="rgba(255,255,255,0.2)"
                                strokeWidth="2"
                                fill="none"
                                fontSize="140"
                            >
                                {name}
                            </text>

                            {/* Liquid Fill */}
                            <g mask="url(#text-mask)">
                                <rect
                                    ref={fillRef}
                                    x="10%"
                                    y="100%"
                                    width="80%"
                                    height="60%"
                                    fill="url(#liquidGradient)"
                                />
                                {/* Shine overlay */}
                                <rect
                                    x="0"
                                    y="0"
                                    width="100%"
                                    height="40%"
                                    fill="url(#shineGradient)"
                                />
                            </g>
                        </svg>

                        {/* Underline Element */}
                        <div ref={underlineWrapperRef} className="h-1 flex justify-end opacity-0 transition-opacity duration-300">
                            <div
                                ref={underlineRef}
                                className="h-1"
                                style={{
                                    width: "0%",
                                    background: "linear-gradient(90deg, #FAFBFF 0%, #e6e2fbff 35%, #dfe9f9ff 100%)"
                                }}
                            ></div>
                        </div>
                    </div>

                    {/* Bottom Info */}
                    <div
                        ref={bottomInfoRef}
                        className="absolute bottom-8 left-8 flex items-center gap-6 z-10"
                        style={{ opacity: loading ? undefined : 0 }} // Prevent flicker on exit
                    >
                        <div className="relative w-32 h-32 md:w-48 md:h-48 rounded-full border border-white/20 flex items-center justify-center">
                            <h1
                                ref={counterRef}
                                className="text-4xl md:text-6xl font-normal tracking-tighter tabular-nums text-transparent bg-clip-text bg-gradient-to-b from-white to-gray-600 font-bebas"
                            >
                                0%
                            </h1>
                        </div>
                        <div className="hidden md:flex flex-col items-start gap-1 text-xs uppercase tracking-wider font-medium">
                            <DecryptedText
                                text="Crafting Digital Experiences"
                                animateOn="view"
                                revealDirection="start"
                                speed={80}
                                maxIterations={35}
                                characters="ABCD1234!?"
                                parentClassName="text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-400 to-white animate-gradient"
                                className="text-transparent"
                                encryptedClassName="text-transparent"
                            />
                            <DecryptedText
                                text="Welcome to my Creative Universe"
                                animateOn="view"
                                revealDirection="start"
                                speed={80}
                                maxIterations={35}
                                characters="ABCD1234!?"
                                parentClassName="text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-400 to-white animate-gradient"
                                className="text-transparent"
                                encryptedClassName="text-transparent"
                            />

                            <DecryptedText
                                text="Loading..."
                                animateOn="view"
                                revealDirection="start"
                                speed={80}
                                maxIterations={35}
                                characters="ABCD1234!?"
                                parentClassName="text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-400 to-white animate-gradient"
                                className="text-transparent"
                                encryptedClassName="text-transparent"
                            />
                        </div>
                    </div>

                    {/* Particle Scattering Effect */}
                    <div className="fixed inset-0 z-[70] pointer-events-none">
                        {particles.map((particle) => (
                            <motion.div
                                key={particle.id}
                                initial={{
                                    x: particle.x,
                                    y: particle.y,
                                    opacity: 1,
                                    scale: 1,
                                    rotate: particle.rotation,
                                }}
                                animate={{
                                    x: particle.x + particle.speedX,
                                    y: particle.y + particle.speedY,
                                    opacity: 0,
                                    scale: 0,
                                    rotate: particle.rotation + 720,
                                }}
                                transition={{
                                    duration: 1.5,
                                    ease: "easeOut",
                                    delay: particle.delay,
                                }}
                                className="absolute rounded-[1px]"
                                style={{
                                    width: `${particle.size}px`,
                                    height: `${particle.size}px`,
                                    background: "linear-gradient(135deg, #FAFBFF, #F0F6FF)",
                                    boxShadow: "0 0 2px rgba(255,255,255,0.5)",
                                }}
                            />
                        ))}
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default Preloader;
