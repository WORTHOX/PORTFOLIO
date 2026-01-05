import React from 'react';
import ScrollToNext from '../../components/ScrollToNext';
import Footer from '../../components/Footer';
import { motion } from 'framer-motion';
import { FaPalette, FaGamepad, FaFighterJet, FaMapMarkedAlt } from 'react-icons/fa';
import L4fBg from '../../assets/images/backgrounds/L4f.jpg';

// --- COMPONENTS ---
const SectionHeader = ({ title, subtitle, color = "text-rose-400" }) => (
    <div className="mb-16 md:mb-24 relative pl-4 md:pl-0 border-l-2 border-white/10 md:border-none">
        <h2 className="text-5xl md:text-8xl font-bebas text-white opacity-90 leading-none">{title}</h2>
        <div className={`absolute -bottom-4 left-0 md:left-2 w-24 h-1 bg-gradient-to-r from-rose-500 to-transparent`}></div>
        {subtitle && <div className={`absolute top-0 left-6 md:left-2 text-sm font-mono ${color} uppercase tracking-widest translate-y-2 md:-translate-y-full`}>{subtitle}</div>}
    </div>
);

const InterestCard = ({ icon, title, description, delay, large }) => (
    <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay }}
        viewport={{ once: true }}
        className={`group relative border border-white/10 bg-black/40 backdrop-blur-sm p-8 hover:border-rose-500/30 transition-all duration-300 ${large ? 'md:col-span-2' : ''}`}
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

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-16">
                        <InterestCard
                            icon={<FaMapMarkedAlt />}
                            title="The Nomad Soul"
                            description="Raised in an Army background, I've lived across 24 states. This nomadic upbringing ingrained a deep adaptability and a diverse cultural lens that influences my creative work."
                            delay={0.1}
                            large={true}
                        />

                        <InterestCard
                            icon={<FaGamepad />}
                            title="Digital Tactics"
                            description="Immersed in the open worlds of Genshin Impact and the fast-paced tactics of Brawl Stars. Gaming is my playground for strategy and resource optimization."
                            delay={0.2}
                        />

                        <InterestCard
                            icon={<FaPalette />}
                            title="Artistic Synthesis"
                            description="From sketching visuals to composing on the keyboard. I believe art isn't just expression; it's the soul of good design and UI/UX."
                            delay={0.3}
                        />

                        <InterestCard
                            icon={<FaFighterJet />}
                            title="Defence & Automation"
                            description="Obsessed with Defence Technology and building automation tools (scrapers) that simplify life. My engineering philosophy is military-grade: precise, functional, and aesthetic."
                            delay={0.4}
                            large={true}
                        />
                    </div>
                </section>

                <Footer />
                <ScrollToNext nextPath="/" nextName="Home" />
            </main>
        </div>
    );
}
