import React, { useState, useEffect } from 'react';
import { FaPalette, FaFighterJet, FaMapMarkedAlt, FaCube } from 'react-icons/fa';
import L4fBg from '../../assets/images/backgrounds/L4f.jpg';
import Footer from '../../components/Footer';
import ScrollToNext from '../../components/ScrollToNext';

// --- IMAGE SETS ---

// Set 1: Frame 2 (Exploration)
import ImgSet1_A from '../../assets/images/portfolio use/1.jpg';
import ImgSet1_B from '../../assets/images/portfolio use/2.jpg';
import ImgSet1_C from '../../assets/images/portfolio use/3.jpg';

// Set 2: Frame 4 (Aesthetics)
import ImgSet2_A from '../../assets/images/portfolio use/5.jpg';
import ImgSet2_B from '../../assets/images/portfolio use/6.jpg';

// Set 3: Frame 3 (Hardware)
import ImgSet3_A from '../../assets/images/portfolio use/10.jpg';
import ImgSet3_B from '../../assets/images/portfolio use/11.jpg';

// Set 4: Frame 5 (Adventure - Bottom Wide)
import ImgSet4_A from '../../assets/images/portfolio use/13.jpg';
import ImgSet4_B from '../../assets/images/portfolio use/14.jpg';

// Leftovers: Frame 1 (Elevation - Biggest)
import Leftover1 from '../../assets/images/portfolio use/20240922_094125.jpg';
import Leftover2 from '../../assets/images/portfolio use/20240922_172834.jpg';
import Leftover3 from '../../assets/images/portfolio use/20240923_123438.jpg';
import Leftover4 from '../../assets/images/portfolio use/20251220_112306.jpg';
import Leftover6 from '../../assets/images/portfolio use/IMG20220910164846.jpg';
import Leftover7 from '../../assets/images/portfolio use/IMG20221015175954.jpg';
import Leftover8 from '../../assets/images/portfolio use/IMG20221129165932.jpg';
import Leftover9 from '../../assets/images/portfolio use/IMG20230214163604.jpg';

import { motion, AnimatePresence } from 'framer-motion';

// --- COMPONENTS ---

const RotatingImage = ({ images, title, subtitle, index, className, stagger = 0 }) => {
    const [current, setCurrent] = useState(0);

    useEffect(() => {
        // Delay the start of the interval to stagger transitions
        const startTimeout = setTimeout(() => {
            const interval = setInterval(() => {
                if (images && images.length > 0) {
                    setCurrent((prev) => (prev + 1) % images.length);
                }
            }, 60000);
            return () => clearInterval(interval);
        }, stagger);

        return () => clearTimeout(startTimeout);
    }, [images, stagger]);

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className={`relative group overflow-hidden border border-white/10 ${className}`}
        >
            <AnimatePresence mode="wait">
                <motion.img
                    key={images[current]}
                    src={images[current]}
                    alt={title}
                    initial={{ opacity: 0, scale: 1.1 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 1.5, ease: "easeInOut" }}
                    className="w-full h-full object-cover transition-all duration-700"
                />
            </AnimatePresence>

            <div className="absolute bottom-0 left-0 p-6 bg-gradient-to-t from-black via-black/50 to-transparent w-full z-10">
                <span className="text-rose-400 font-mono text-xs uppercase tracking-widest">{index} • {subtitle}</span>
                <h3 className="text-xl md:text-2xl font-bebas text-white mt-1 group-hover:translate-x-2 transition-transform duration-500">{title}</h3>
            </div>
        </motion.div>
    );
};

const SectionHeader = ({ title, subtitle, color = "text-rose-400" }) => (
    <div className="mb-16 md:mb-24 relative pl-4 md:pl-0 border-l-2 border-white/10 md:border-none">
        <h2 className="text-5xl md:text-8xl font-bebas text-white opacity-90 leading-none">{title}</h2>
        <div className={`absolute -bottom-4 left-0 md:left-2 w-24 h-1 bg-gradient-to-r from-rose-500 to-transparent`}></div>
        {subtitle && <div className={`absolute top-0 left-6 md:left-2 text-sm font-mono ${color} uppercase tracking-widest translate-y-2 md:-translate-y-full`}>{subtitle}</div>}
    </div>
);

const InterestCard = ({ icon, title, description, delay, large, tall }) => (
    <motion.div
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
    </motion.div>
);

export default function InterestsInfo() {
    return (
        <div className="min-h-screen bg-[#050505] text-white selection:bg-rose-500/30 selection:text-rose-200 overflow-hidden font-sans">

            {/* Background Texture - L4 (Rose/Personal Theme) */}
            <div className="fixed inset-0 z-0 pointer-events-none">
                <img src={L4fBg} alt="" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-b from-black via-black/80 to-black"></div>
                <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay"></div>
            </div>

            <main className="relative z-10 px-6 md:px-12 py-32 max-w-[1400px] mx-auto">
                <div className="flex flex-col justify-center items-start min-h-[50vh] mb-24">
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

                        {/* 1. Large Highlight - Focal Point (Leftovers - Biggest) */}
                        <RotatingImage
                            images={[Leftover1, Leftover2, Leftover3, Leftover4, Leftover6, Leftover7, Leftover8, Leftover9]}
                            title="MISTY PEAKS"
                            subtitle="ELEVATION"
                            index="01"
                            className="md:col-span-8 md:row-span-2"
                            stagger={0}
                        />

                        {/* 2. Side Panel Upper (Set 1: 1, 2, 3) */}
                        <RotatingImage
                            images={[ImgSet1_A, ImgSet1_B, ImgSet1_C]}
                            title="THE UNKNOWN"
                            subtitle="EXPLORATION"
                            index="02"
                            className="md:col-span-4 md:row-span-1"
                            stagger={4000}
                        />

                        {/* 3. Side Panel Lower (Set 3: 10, 11) */}
                        <RotatingImage
                            images={[ImgSet3_A, ImgSet3_B]}
                            title="CIRCUITRY"
                            subtitle="HARDWARE"
                            index="03"
                            className="md:col-span-4 md:row-span-1"
                            stagger={8000}
                        />

                        {/* 4. Bottom Row Left - Narrower (Set 2: 5, 6) */}
                        <RotatingImage
                            images={[ImgSet2_A, ImgSet2_B]}
                            title="DIGITAL DREAMSCAPES"
                            subtitle="AESTHETICS"
                            index="04"
                            className="md:col-span-4 md:row-span-1"
                            stagger={12000}
                        />

                        {/* 5. Bottom Row Right - Expanded (Set 4: 13, 14 - Bottom Big) */}
                        <RotatingImage
                            images={[ImgSet4_A, ImgSet4_B]}
                            title="HORIZON BEYOND"
                            subtitle="ADVENTURE"
                            index="05"
                            className="md:col-span-8 md:row-span-1"
                            stagger={16000}
                        />

                    </div>
                </section>

                <Footer />
                <ScrollToNext nextPath="/" nextName="Home" />
            </main>
        </div>
    );
}
