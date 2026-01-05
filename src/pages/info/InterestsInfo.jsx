import React from 'react';
import ScrollToNext from '../../components/ScrollToNext';
import Footer from '../../components/Footer';
import { motion } from 'framer-motion';
import { FaPalette, FaGamepad, FaFighterJet, FaMapMarkedAlt, FaCube } from 'react-icons/fa';
import L4fBg from '../../assets/images/backgrounds/L4f.jpg';
import SketchImg from '../../assets/gallery/sketch.png';
import TravelImg from '../../assets/gallery/travel.png';
import TechImg from '../../assets/gallery/tech.png';
import GamingImg from '../../assets/gallery/gaming.png';

// --- COMPONENTS ---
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
                <img src={L4fBg} alt="" className="w-full h-full object-cover opacity-70" />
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
                                        When screens fade, I turn to charcoal sketching and keyboard composition. Finding rhythm in music and structure in architectural drawing helps me orchestrate better code.
                                    </span>
                                    <span className="block mb-2 text-rose-400 font-mono text-xs uppercase tracking-widest">Digital Realm</span>
                                    <span className="block">
                                        Immersed in the open worlds of Genshin Impact and the narrative depth of Anime. These visual encyclopedias fuel my UI/UX intuition, teaching me about world-building and user immersion.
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

                    <div className="grid grid-cols-1 md:grid-cols-12 gap-4 mt-16 md:h-[800px]">

                        {/* 1. Sketch - Large, Artistic - 8 cols */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="md:col-span-8 md:row-span-2 relative group overflow-hidden border border-white/10"
                        >
                            <img src={SketchImg} alt="Architectural Sketch" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-80 group-hover:opacity-100 grayscale group-hover:grayscale-0" />
                            <div className="absolute bottom-0 left-0 p-6 bg-gradient-to-t from-black via-black/50 to-transparent w-full">
                                <span className="text-rose-400 font-mono text-xs uppercase tracking-widest">01 • Sketching</span>
                                <h3 className="text-2xl font-bebas text-white mt-1">BRUTALIST FORMS</h3>
                            </div>
                        </motion.div>

                        {/* 2. Travel - Mood - 4 cols */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 }}
                            viewport={{ once: true }}
                            className="md:col-span-4 md:row-span-1 relative group overflow-hidden border border-white/10"
                        >
                            <img src={TravelImg} alt="Travel Photography" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-80 group-hover:opacity-100 grayscale group-hover:grayscale-0" />
                            <div className="absolute bottom-0 left-0 p-6 bg-gradient-to-t from-black via-black/50 to-transparent w-full">
                                <span className="text-rose-400 font-mono text-xs uppercase tracking-widest">02 • Exploration</span>
                                <h3 className="text-xl font-bebas text-white mt-1">THE UNKNOWN</h3>
                            </div>
                        </motion.div>

                        {/* 3. Tech - Macro - 4 cols */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            viewport={{ once: true }}
                            className="md:col-span-4 md:row-span-1 relative group overflow-hidden border border-white/10"
                        >
                            <img src={TechImg} alt="Hardware Macro" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-80 group-hover:opacity-100 grayscale group-hover:grayscale-0" />
                            <div className="absolute bottom-0 left-0 p-6 bg-gradient-to-t from-black via-black/50 to-transparent w-full">
                                <span className="text-rose-400 font-mono text-xs uppercase tracking-widest">03 • Hardware</span>
                                <h3 className="text-xl font-bebas text-white mt-1">CIRCUITRY</h3>
                            </div>
                        </motion.div>

                        {/* 4. Gaming - Wide - 12 cols (Full Width Strip) */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3 }}
                            viewport={{ once: true }}
                            className="md:col-span-12 md:row-span-1 h-64 md:h-auto relative group overflow-hidden border border-white/10"
                        >
                            <img src={GamingImg} alt="Cyberpunk Aesthetic" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-80 group-hover:opacity-100 grayscale group-hover:grayscale-0" />
                            <div className="absolute bottom-0 left-0 p-6 bg-gradient-to-t from-black via-black/50 to-transparent w-full">
                                <span className="text-rose-400 font-mono text-xs uppercase tracking-widest">04 • Aesthetics</span>
                                <h3 className="text-2xl font-bebas text-white mt-1">DIGITAL DREAMSCAPES</h3>
                            </div>
                        </motion.div>

                    </div>
                </section>

                <Footer />
                <ScrollToNext nextPath="/" nextName="Home" />
            </main>
        </div>
    );
}
