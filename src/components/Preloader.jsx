import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion as Motion } from "framer-motion";
import gsap from "gsap";
import DecryptedText from "./DecryptedText";
import { BackgroundRippleEffect } from "./BackgroundRippleEffect";

const Preloader = ({ loading, name = "Sumit", duration = 4.0, onFinish }) => {
    const counterRef = useRef(null);
    const fillRef = useRef(null);
    const underlineRef = useRef(null);
    const containerRef = useRef(null);
    const textRef = useRef(null);
    const underlineWrapperRef = useRef(null);
    const bottomInfoRef = useRef(null);
    const [particles, setParticles] = useState([]);

    // Sequential Animation States
    const line1 = loading;
    const [line2, setLine2] = useState(false);
    const [line3, setLine3] = useState(false);

    useEffect(() => {
        if (loading) {
            // Trigger Text Sequence (Speed 45ms)
            // Line 1: "Crafting Digital Experiences" (28 chars) -> 1260ms


            const t1 = setTimeout(() => setLine2(true), 1260);
            // Line 2: "Welcome to my Creative Universe" (31 chars) -> 1395ms + 1260 start = 2655ms
            const t2 = setTimeout(() => setLine3(true), 2655);
            const watchdog = setTimeout(onFinish, 8500);

            // ... (font ready check essentially same, slightly abbreviated for diff context if needed) ...
            document.fonts.ready.then(() => {
                if (textRef.current && underlineWrapperRef.current && containerRef.current) {
                    const textRect = textRef.current.getBoundingClientRect();
                    const containerRect = containerRef.current.getBoundingClientRect();
                    if (textRect.width > 0) {
                        underlineWrapperRef.current.style.width = `${textRect.width}px`;
                        underlineWrapperRef.current.style.position = 'absolute';
                        underlineWrapperRef.current.style.left = `${textRect.left - containerRect.left}px`;
                        underlineWrapperRef.current.style.top = `${textRect.bottom - containerRect.top}px`;
                        underlineWrapperRef.current.style.marginTop = '10px';
                        underlineWrapperRef.current.style.opacity = 1;
                    }
                }
            });

            const tl = gsap.timeline({
                defaults: { ease: "power2.inOut" },
            });

            // 1. Counter Animation (2-Phase: Fast Start -> Slow End)
            const counterObj = { value: 0 };

            // Phase 1: 0% -> 89% in 2.8s (Fast)
            tl.to(counterObj, {
                value: 90,
                duration: 2.8,
                ease: "power2.inOut",
                onUpdate: () => {
                    if (counterRef.current) counterRef.current.textContent = `${Math.round(counterObj.value)}% `;
                }
            }, 0);

            // Phase 2: 89% -> 100% in 1.2s (Slow)
            tl.to(counterObj, {
                value: 100,
                duration: 1.2,
                ease: "linear",
                onUpdate: () => {
                    if (counterRef.current) counterRef.current.textContent = `${Math.round(counterObj.value)}% `;
                }
            }, 2.8); // Starts at 2.8s


            // 2. Liquid Fill Animation (Sync with full duration 4.0s)
            tl.fromTo(
                fillRef.current,
                { attr: { y: "100%" } },
                { attr: { y: "20%" }, duration: 4.0, ease: "power1.inOut" },
                0
            );

            // 3. Underline Animation (Left to Right) - Starts near end
            tl.fromTo(
                underlineRef.current,
                { width: "0%" },
                { width: "100%", duration: 0.9, ease: "power3.out" },
                3.6 // Start slightly before end
            );

            // 4. Box Expansion (vertical)
            tl.to(
                underlineRef.current,
                { height: "30px", duration: 0.5, ease: "power2.inOut" },
                ">"
            );

            // 5. Screen Fill (Transition with Rotation) - SLOWER (1.8s)
            tl.to(
                underlineRef.current,
                {
                    rotation: 180,
                    scale: 150,
                    duration: 2,
                    ease: "power2.inOut",
                    zIndex: 60
                },
                ">"
            );

            // Trigger onFinish
            tl.call(() => {
                if (onFinish) onFinish();
            }, null, ">-0.6");

            // 5.5 Particle Effect
            tl.call(() => {
                if (!underlineRef.current) return;
                // ... (particle generation logic same) ...
                const particlesArray = [];
                const numParticles = 150;
                const rect = underlineRef.current.getBoundingClientRect();
                for (let i = 0; i < numParticles; i++) {
                    // Simple re-implementation of loop for context if needed, or rely on existing
                    // For replaced_file_content, I'll keep it cleaner if I can verify lines.
                    // IMPORTANT: Since I am replacing a huge chunk, I should just include the particle logic setup briefly or trust the existing if outside range?
                    // The range ends at 133.
                    // I will re-include the particle setup call.
                    const progress = i / numParticles;
                    particlesArray.push({
                        id: i,
                        x: rect.left + (rect.width * progress),
                        y: rect.top + (rect.height * Math.random()),
                        size: Math.random() * 3 + 1,
                        speedX: (Math.random() - 0.5) * 500,
                        speedY: (Math.random() - 0.5) * 500,
                        rotation: Math.random() * 360,
                        delay: progress * 3 + Math.random() * 0.5,
                    });
                }
                setParticles(particlesArray);
            }, null, "+=0.1");

            return () => {
                clearTimeout(t1);
                clearTimeout(t2);
                clearTimeout(watchdog);
                tl.kill();
            };

        }
    }, [loading, duration, onFinish]);

    return (
        <AnimatePresence mode="wait">
            {loading && (
                <Motion.div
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
                        <div ref={underlineWrapperRef} className="h-1 flex justify-start opacity-0 transition-opacity duration-300">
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
                            {/* 
                                Sequential 3-Line Flow:
                                Speed = 45ms.
                                Delays optimized for continuous reading effect.
                             */}
                            <DecryptedText
                                text="Crafting Digital Experiences"
                                animate={true}
                                reveal={line1}
                                speed={45}
                                sequential={true}
                                characters="ABCD1234!?"
                                parentClassName="text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-400 to-white animate-gradient-x"
                                className="text-transparent"
                                encryptedClassName="text-transparent"
                            />
                            <DecryptedText
                                text="Welcome to my Creative Universe"
                                animate={true}
                                reveal={line2}
                                speed={45}
                                sequential={true}
                                characters="ABCD1234!?"
                                parentClassName="text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-400 to-white animate-gradient-x"
                                className="text-transparent"
                                encryptedClassName="text-transparent"
                            />

                            <DecryptedText
                                text="Loading..."
                                animate={true}
                                reveal={line3}
                                speed={45}
                                sequential={true}
                                characters="ABCD1234!?"
                                parentClassName="text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-400 to-white animate-gradient-x"
                                className="text-transparent"
                                encryptedClassName="text-transparent"
                            />
                        </div>
                    </div>

                    {/* Particle Scattering Effect */}
                    <div className="fixed inset-0 z-[70] pointer-events-none">
                        {particles.map((particle) => (
                            <Motion.div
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
                </Motion.div>
            )}
        </AnimatePresence>
    );
};

export default Preloader;
