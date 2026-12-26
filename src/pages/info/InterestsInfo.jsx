import React, { useState, useEffect } from 'react';
import { FaPalette, FaFighterJet, FaMapMarkedAlt, FaCube } from 'react-icons/fa';
import L4fBg from '../../assets/images/backgrounds/L4f.webp';
import Footer from '../../components/Footer';
import ScrollToNext from '../../components/ScrollToNext';

// --- IMAGE SETS ---

// Set 1: Frame 2 (Exploration)
import ImgSet1_A from '../../assets/images/portfolio use/1.webp';
import ImgSet1_B from '../../assets/images/portfolio use/2.webp';
import ImgSet1_C from '../../assets/images/portfolio use/3.webp';

// Set 2: Frame 4 (Aesthetics)
import ImgSet2_A from '../../assets/images/portfolio use/5.webp';
import ImgSet2_B from '../../assets/images/portfolio use/6.webp';

// Set 3: Frame 3 (Hardware)
import ImgSet3_A from '../../assets/images/portfolio use/10.webp';
import ImgSet3_B from '../../assets/images/portfolio use/11.webp';

// Set 4: Frame 5 (Adventure - Bottom Wide)
import ImgSet4_A from '../../assets/images/portfolio use/13.webp';
import ImgSet4_B from '../../assets/images/portfolio use/14.webp';

// Leftovers: Frame 1 (Elevation - Biggest)
import Leftover1 from '../../assets/images/portfolio use/20240922_094125.webp';
import Leftover2 from '../../assets/images/portfolio use/20240922_172834.webp';
import Leftover3 from '../../assets/images/portfolio use/20240923_123438.webp';
import Leftover4 from '../../assets/images/portfolio use/20251220_112306.webp';
import Leftover6 from '../../assets/images/portfolio use/IMG20220910164846.webp';
import Leftover7 from '../../assets/images/portfolio use/IMG20221015175954.webp';
import Leftover8 from '../../assets/images/portfolio use/IMG20221129165932.webp';
import Leftover9 from '../../assets/images/portfolio use/IMG20230214163604.webp';

import { motion as Motion, AnimatePresence } from 'framer-motion';

// --- COMPONENTS ---

const RotatingImage = ({ currentImage, images, title, subtitle, index, className }) => {
    return (
        <Motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            data-gallery-images={JSON.stringify(images)} className={`relative group overflow-hidden border border-white/10 ${className}`}
        >
            <AnimatePresence mode="wait">
                <Motion.img
                    key={currentImage}
                    src={currentImage}
                    loading="lazy" decoding="async"
                    alt={title}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 1, ease: "linear" }}
                    className="w-full h-full object-cover"
                />
            </AnimatePresence>

            <div className="absolute bottom-0 left-0 p-6 bg-gradient-to-t from-black via-black/50 to-transparent w-full z-10">
                <span className="text-rose-400 font-mono text-xs uppercase tracking-widest">{index} • {subtitle}</span>
                <h3 className="text-xl md:text-2xl font-bebas text-white mt-1 group-hover:translate-x-2 transition-transform duration-500">{title}</h3>
            </div>
        </Motion.div>
    );
};

const SectionHeader = ({ title, subtitle, color = "text-rose-400" }) => (
    <div className="mb-10 md:mb-24 relative pl-4 md:pl-0 border-l-2 border-white/10 md:border-none">
        {subtitle && <div className={`mb-2 text-xs sm:text-sm font-mono ${color} uppercase tracking-widest`}>{subtitle}</div>}
        <h2 className="text-5xl md:text-8xl font-bebas text-white opacity-90 leading-none">{title}</h2>
        <div className={`absolute -bottom-4 left-0 md:left-2 w-24 h-1 bg-gradient-to-r from-rose-500 to-transparent`}></div>

    </div>
);

const InterestCard = ({ icon, title, description, delay, large, tall }) => (
    <Motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay }}
        viewport={{ once: true }}
        className={`group relative border border-white/10 bg-black/40 backdrop-blur-sm p-8 hover:border-rose-500/30 transition-all duration-300 ${large ? 'md:col-span-2' : ''} ${tall ? 'md:row-span-2' : ''}`}
    >
        <div className="absolute top-0 right-0 p-4 opacity-20 group-hover:opacity-100 transition-opacity duration-300">
            <div className="text-rose-500 text-4xl">{icon}</div>
        </div>

        <h3 className="text-2xl font-bebas text-white mb-4 group-hover:text-rose-200 transition-colors relative z-10">{title}</h3>
        <p className="text-gray-300 font-light text-sm leading-relaxed relative z-10 group-hover:text-white transition-colors ml-4 border-l border-rose-500/30 pl-4">
            {description}
        </p>
    </Motion.div>
);

// Define sets outside to prevent re-renders
const IMAGE_SETS = [
    [Leftover1, Leftover2, Leftover3, Leftover4, Leftover6, Leftover7, Leftover8, Leftover9],
    [ImgSet1_A, ImgSet1_B, ImgSet1_C],
    [ImgSet3_A, ImgSet3_B],
    [ImgSet2_A, ImgSet2_B],
    [ImgSet4_A, ImgSet4_B]
];

export default function InterestsInfo() {
    const [indices, setIndices] = useState([0, 0, 0, 0, 0]);

    useEffect(() => {
        const interval = setInterval(() => {
            setIndices(prev => {
                const next = [...prev];
                const randomIndex = Math.floor(Math.random() * 5);
                next[randomIndex] = (next[randomIndex] + 1) % IMAGE_SETS[randomIndex].length;
                return next;
            });
        }, 10000); // Change one image every 10 seconds

        return () => clearInterval(interval);
    }, []);

    return (
        <div className="min-h-screen bg-[#050505] text-white selection:bg-rose-500/30 selection:text-rose-200 overflow-hidden font-sans">

            {/* Background Texture - L4 (Rose/Personal Theme) */}
            <div className="fixed inset-0 z-0 pointer-events-none">
                <picture><source media="(max-width: 767px)" srcSet="/mobile/L4f.webp" /><img src={L4fBg} alt="" className="w-full h-full object-cover" /></picture>
                <div className="absolute inset-0 bg-gradient-to-b from-black via-black/80 to-black"></div>
                <div className="absolute inset-0 bg-[url('/noise.png')] opacity-20 mix-blend-overlay"></div>
            </div>

            <main className="relative z-10 px-5 md:px-12 pt-24 pb-12 md:py-32 max-w-[1400px] mx-auto">
                <div className="flex flex-col justify-center items-start min-h-0 md:min-h-[50vh] mb-12 md:mb-24">
                    <span className="font-mono text-rose-400 tracking-[0.3em] uppercase text-sm block mb-4">Passion & Soul</span>
                    <h1 className="text-[12vw] lg:text-[10rem] font-bebas leading-[0.8] tracking-tighter text-white mix-blend-difference mb-6">
                        LIFE <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-400 via-pink-200 to-rose-400">BEYOND</span>
                    </h1>
                </div>

                {/* --- INTERESTS GRID --- */}
                <section className="mb-32">
                    <SectionHeader title="PURSUITS" subtitle="PERSONAL INTERESTS" />

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-16 auto-rows-fr">
                        <InterestCard
                            icon={<FaMapMarkedAlt />}
                            title="The Nomad Soul"
                            description="Raised in an Army background, I've lived across 24 states. This nomadic upbringing ingrained a deep adaptability and a diverse cultural lens that influences my creative work."
                            delay={0.1}
                            large={true}
                        />

                        <InterestCard
                            icon={<FaPalette />}
                            title="Creative Synergy"
                            description={
                                <>
                                    <span className="block mb-4">
                                        A fusion of digital culture and traditional art. I believe true creativity lies in the intersection of disciplines.
                                    </span>
                                    <span className="block mb-2 text-rose-400 font-mono text-xs uppercase tracking-widest">Analog Roots</span>
                                    <span className="block mb-4">
                                        When screens fade, I pick up the pencil. I focus on drawing anime characters, capturing emotion through the eyes. It's about conveying a feeling, not just lines.
                                    </span>
                                    <span className="block mb-2 text-rose-400 font-mono text-xs uppercase tracking-widest">Digital Realm</span>
                                    <span className="block">
                                        Immersed in various storytelling mediums. These visual narratives fuel my UI/UX intuition, teaching me about expression and user immersion.
                                    </span>
                                </>
                            }
                            delay={0.2}
                            tall={true}
                        />

                        <InterestCard
                            icon={<FaCube />}
                            title="Algorithmic Speed"
                            description="Fascination with permutations. Solving 2x2 to 5x5, Megaminx, and Gear Cubes. It's hands-on algorithm execution and pattern recognition."
                            delay={0.3}
                        />

                        <InterestCard
                            icon={<FaFighterJet />}
                            title="Defence & Automation"
                            description="Obsessed with Defence Technology and building automation tools. My engineering philosophy is military-grade: precise, functional, and aesthetic."
                            delay={0.4}
                        />
                    </div>
                </section>

                {/* --- VISUAL VAULT (GALLERY) --- */}
                <section className="mb-32">
                    <SectionHeader title="VISUAL VAULT" subtitle="SNAPSHOTS OF INSPIRATION" color="text-rose-400" />

                    <div className="grid grid-cols-1 md:grid-cols-12 gap-4 mt-16 md:h-[1000px]">

                        {/* 1. Large Highlight - Focal Point */}
                        <RotatingImage
                            currentImage={IMAGE_SETS[0][indices[0]]} images={IMAGE_SETS[0]}
                            title="MISTY PEAKS"
                            subtitle="ELEVATION"
                            index="01"
                            className="md:col-span-8 md:row-span-2"
                        />

                        {/* 2. Side Panel Upper */}
                        <RotatingImage
                            currentImage={IMAGE_SETS[1][indices[1]]} images={IMAGE_SETS[1]}
                            title="THE UNKNOWN"
                            subtitle="EXPLORATION"
                            index="02"
                            className="md:col-span-4 md:row-span-1"
                        />

                        {/* 3. Side Panel Lower */}
                        <RotatingImage
                            currentImage={IMAGE_SETS[2][indices[2]]} images={IMAGE_SETS[2]}
                            title="CIRCUITRY"
                            subtitle="HARDWARE"
                            index="03"
                            className="md:col-span-4 md:row-span-1"
                        />

                        {/* 4. Bottom Row Left */}
                        <RotatingImage
                            currentImage={IMAGE_SETS[3][indices[3]]} images={IMAGE_SETS[3]}
                            title="DIGITAL DREAMSCAPES"
                            subtitle="AESTHETICS"
                            index="04"
                            className="md:col-span-4 md:row-span-1"
                        />

                        {/* 5. Bottom Row Right */}
                        <RotatingImage
                            currentImage={IMAGE_SETS[4][indices[4]]} images={IMAGE_SETS[4]}
                            title="HORIZON BEYOND"
                            subtitle="ADVENTURE"
                            index="05"
                            className="md:col-span-8 md:row-span-1"
                        />

                    </div>
                </section>

                <Footer />
                <ScrollToNext nextPath="/" nextName="Home" />
            </main>
        </div>
    );
}
