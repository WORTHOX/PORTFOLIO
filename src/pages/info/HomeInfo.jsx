import React, { useRef, useState } from 'react';
import WatermarkOverlay from '../../components/WatermarkOverlay';

import ScrollToNext from '../../components/ScrollToNext';
import TechStack from '../../components/TechStack';
import { motion, useScroll, useTransform } from 'framer-motion';
import { FaGraduationCap, FaBrain, FaLightbulb, FaRocket, FaArrowRight } from 'react-icons/fa';
import Footer from '../../components/Footer';
import L1eBg from '../../assets/images/backgrounds/L1e.jpg';
import Marksheet10 from '../../assets/marksheets/10th marksheet.pdf';
import Marksheet12 from '../../assets/marksheets/12th marksheet.pdf';
import MarksheetUni from '../../assets/marksheets/University Marksheet.pdf';
import BTechCertificate from '../../assets/certificate/B. Tech degree certificate.pdf';
import ResumePdf from '../../assets/Sumit Prasad.pdf';

// --- COMPONENTS ---

const SectionHeader = ({ title, subtitle, color = "text-cyan-400" }) => (
    <div className="mb-16 md:mb-24 relative pl-4 md:pl-0 border-l-2 border-white/10 md:border-none">
        <h2 className="text-5xl md:text-8xl font-bebas text-white opacity-90 leading-none">{title}</h2>
        <div className={`absolute -bottom-4 left-0 md:left-2 w-24 h-1 bg-gradient-to-r from-cyan-500 to-transparent`}></div>
        {subtitle && <div className={`absolute top-0 left-6 md:left-2 text-sm font-mono ${color} uppercase tracking-widest translate-y-2 md:-translate-y-full`}>{subtitle}</div>}
    </div>
);

const EducationItem = ({ year, title, subtitle, description, tags, onOpenMarksheet, onOpenCertificate }) => (
    <div className="group relative py-16 border-b border-white/5 hover:border-cyan-500/30 transition-all duration-500">
        <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/[0.02] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 lg:gap-16 relative z-10">

            <div className="flex-grow pt-2 order-2 lg:order-1">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-4">
                    <div>
                        <h3 className="text-4xl md:text-5xl font-bebas text-white group-hover:text-cyan-200 transition-colors duration-300">
                            {title}
                        </h3>
                        <span className="font-mono text-cyan-500/60 uppercase tracking-[0.2em] text-sm block mt-2">
                            {subtitle}
                        </span>
                    </div>
                </div>

                <p className="text-gray-400 font-light text-base leading-relaxed max-w-2xl opacity-60 group-hover:opacity-100 transition-opacity duration-500">
                    {description}
                </p>

                <div className="flex flex-wrap items-center gap-4 mt-8">
                    {onOpenMarksheet && (
                        <button
                            onClick={onOpenMarksheet}
                            className="px-4 py-2 border border-cyan-500/30 text-cyan-400 font-mono text-xs uppercase tracking-widest hover:bg-cyan-500/10 hover:border-cyan-500 transition-all duration-300"
                        >
                            View Marksheet
                        </button>
                    )}

                    {onOpenCertificate && (
                        <button
                            onClick={onOpenCertificate}
                            className="px-4 py-2 border border-purple-500/30 text-purple-400 font-mono text-xs uppercase tracking-widest hover:bg-purple-500/10 hover:border-purple-500 transition-all duration-300"
                        >
                            View Degree Certificate
                        </button>
                    )}

                    <div className="flex flex-wrap gap-2">
                        {tags && tags.map(tag => (
                            <span key={tag} className="px-3 py-1 border border-white/10 rounded-full text-[10px] font-mono text-gray-500 group-hover:text-cyan-400 group-hover:border-cyan-500/30 transition-colors">
                                {tag}
                            </span>
                        ))}
                    </div>
                </div>
            </div>

            {/* Year - Massive & Architectural (Moved to Right) */}
            <span className="text-7xl md:text-9xl font-bebas text-white/5 group-hover:text-cyan-500 group-hover:-translate-x-4 transition-all duration-500 leading-none select-none order-1 lg:order-2">
                {year}
            </span>

        </div>
    </div>
);

const TraitCard = ({ icon, title, desc, delay }) => (
    <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay, duration: 0.5 }}
        className="p-8 border border-white/5 bg-white/[0.02] hover:bg-white/[0.04] hover:border-cyan-500/30 transition-all duration-300 group"
    >
        <div className="text-cyan-500/50 text-3xl mb-6 group-hover:text-cyan-400 group-hover:scale-110 transition-all duration-300">{icon}</div>
        <h3 className="text-xl font-bebas text-white mb-3 tracking-wider group-hover:text-cyan-200 transition-colors">{title}</h3>
        <p className="text-sm text-gray-400 font-light leading-relaxed font-sans">{desc}</p>
    </motion.div>
);

const MarksheetModal = ({ isOpen, onClose, pdfUrl, downloadUrl }) => {
    if (!isOpen) return null;
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm" onClick={onClose}>
            <div className="bg-[#0a0a0a] w-full max-w-5xl h-[85vh] border border-white/10 rounded-lg relative flex flex-col" onClick={e => e.stopPropagation()}>
                <div className="flex justify-between items-center p-4 border-b border-white/10">
                    <h3 className="text-xl font-bebas text-white tracking-wider">DOCUMENT VIEWER</h3>
                    <div className="flex items-center gap-6">
                        {downloadUrl && (
                            <a href={downloadUrl} download="Sumit_Prasad_Resume.pdf" className="text-cyan-400 hover:text-cyan-300 font-mono text-xs uppercase tracking-widest flex items-center gap-2 transition-colors">
                                [ DOWNLOAD PDF ] <FaArrowRight />
                            </a>
                        )}
                        <button onClick={onClose} className="text-gray-400 hover:text-white transition-colors font-mono text-xs">
                            [ CLOSE ]
                        </button>
                    </div>
                </div>
                <div className="flex-grow bg-white/5 relative">
                    <iframe src={`${pdfUrl}#toolbar=0&navpanes=0&scrollbar=0`} className="w-full h-full" title="Document Viewer"></iframe>
                    <WatermarkOverlay />
                </div>
            </div>
        </div>
    );
};

export default function HomeInfo() {
    const { scrollYProgress } = useScroll();
    const heroOpacity = useTransform(scrollYProgress, [0, 0.3], [1, 0]);
    const heroScale = useTransform(scrollYProgress, [0, 0.3], [1, 0.95]);

    const [selectedMarksheet, setSelectedMarksheet] = useState(null);
    const [isResumeOpen, setIsResumeOpen] = useState(false);

    return (
        <div className="min-h-screen bg-[#050505] text-white selection:bg-cyan-500/30 selection:text-cyan-200 overflow-hidden font-sans">

            <MarksheetModal
                isOpen={!!selectedMarksheet || isResumeOpen}
                onClose={() => { setSelectedMarksheet(null); setIsResumeOpen(false); }}
                pdfUrl={isResumeOpen ? ResumePdf : selectedMarksheet}
                downloadUrl={isResumeOpen ? ResumePdf : null}
            />

            {/* Background Texture */}
            <div className="fixed inset-0 z-0 pointer-events-none">
                <img src={L1eBg} alt="" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-b from-black via-black/80 to-black"></div>
                <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay"></div>
            </div>

            <main className="relative z-10 px-6 md:px-12 py-32 max-w-[1400px] mx-auto">

                {/* --- 1. HERO SECTION --- */}
                <motion.section
                    style={{ opacity: heroOpacity, scale: heroScale }}
                    className="min-h-[50vh] flex flex-col justify-center max-w-[1400px] mx-auto"
                >
                    <div className="grid grid-cols-1 lg:grid-cols-[1.5fr_1fr] gap-12 items-center">
                        <div>
                            <motion.div
                                initial={{ y: 50, opacity: 0 }}
                                animate={{ y: 0, opacity: 1 }}
                                transition={{ duration: 0.8 }}
                            >
                                <span className="font-mono text-cyan-400 tracking-[0.3em] uppercase text-sm block mb-4">The Architect</span>
                                <h1 className="text-[15vw] lg:text-[12rem] font-bebas leading-[0.8] tracking-tighter text-white mix-blend-difference mb-6">
                                    SUMIT <br />
                                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-500 via-white to-gray-500">PRASAD</span>
                                </h1>
                            </motion.div>

                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 0.4, duration: 1 }}
                                className="border-l-2 border-cyan-500/50 pl-8 max-w-xl"
                            >
                                <p className="text-xl md:text-2xl font-light text-gray-300 leading-relaxed">
                                    A Data Scientist and Analyst turning raw
                                    <span className="text-white font-normal mx-1">data</span>
                                    into strategic insights and predictive monoliths.
                                </p>
                            </motion.div>

                            {/* Resume View Button */}
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.6, duration: 0.8 }}
                                className="mt-12 mb-8 md:mb-0"
                            >
                                <button
                                    onClick={() => setIsResumeOpen(true)}
                                    className="group relative inline-flex items-center gap-3 px-8 py-4 bg-white/5 border border-white/10 overflow-hidden hover:border-cyan-500/50 transition-all duration-500"
                                >
                                    <div className="absolute inset-0 bg-cyan-500/10 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out"></div>
                                    <span className="relative font-mono text-sm text-cyan-400 uppercase tracking-widest group-hover:text-cyan-300 transition-colors">
                                        [ VIEW_CV ]
                                    </span>
                                    <FaArrowRight className="text-cyan-500/50 group-hover:text-cyan-400 group-hover:translate-x-1 transition-all duration-300" />
                                </button>
                            </motion.div>
                        </div>

                        <div className="bg-white/[0.03] backdrop-blur-md p-8 border-t border-white/10">
                            <h3 className="font-bebas text-2xl mb-4 text-white">Core Philosophy</h3>
                            <p className="text-gray-400 font-mono text-xs leading-loose uppercase tracking-wide">
                                Data analysis is not just about numbers; it is about uncovering the narrative within complexity.
                                Every data point contributes to a larger symphony of evidence-based decisions.
                                I build intelligent systems that drive strategic growth through data.
                            </p>
                            <div className="mt-6 flex flex-wrap gap-2">
                                <span className="px-3 py-1 bg-cyan-900/20 text-cyan-400 text-[10px] font-mono uppercase tracking-wider rounded-sm">Precision</span>
                                <span className="px-3 py-1 bg-purple-900/20 text-purple-400 text-[10px] font-mono uppercase tracking-wider rounded-sm">Innovation</span>
                                <span className="px-3 py-1 bg-white/5 text-gray-300 text-[10px] font-mono uppercase tracking-wider rounded-sm">Minimalism</span>
                            </div>
                        </div>
                    </div>
                </motion.section>


                {/* --- 2. TRAITS GRID (Classical Cards) --- */}
                <section className="py-24 max-w-[1400px] mx-auto border-t border-white/5">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <TraitCard
                            icon={<FaBrain />}
                            title="Analytical Rigor"
                            desc="Extracting meaning from noise. I apply rigorous statistical methods to ensure data integrity and accuracy."
                            delay={0.1}
                        />
                        <TraitCard
                            icon={<FaLightbulb />}
                            title="Predictive Modeling"
                            desc="Translating historical data into future foresight. I build models that anticipate trends and optimize outcomes."
                            delay={0.2}
                        />
                        <TraitCard
                            icon={<FaRocket />}
                            title="AI & Data Strategy"
                            desc="Leveraging machine learning and big data to build self-evolving systems and data-driven roadmaps."
                            delay={0.3}
                        />
                    </div>
                </section>


                {/* --- 3. TIMELINE (Vertical Classical) --- */}
                <section className="pt-32 pb-0">
                    <SectionHeader title="ACADEMIC LOG" subtitle="HISTORY" />

                    <div className="mt-16 border-y border-white/10 pl-1 md:pl-6">
                        <EducationItem
                            year="2021-25"
                            title="Parul University"
                            subtitle="B.Tech in Computer Science"
                            description="Specialized in core software engineering principles, algorithms, and system design. Maintained a consistent high performance record while leading technical events and hackathons."
                            tags={["Vadodara", "7.40 CGPA", "Engineering"]}
                            onOpenMarksheet={() => setSelectedMarksheet(MarksheetUni)}
                            onOpenCertificate={() => setSelectedMarksheet(BTechCertificate)}
                        />
                        <EducationItem
                            year="2021"
                            title="Kendriya Vidyalaya DRDO"
                            subtitle="Higher Secondary (XII)"
                            description="Focused on Physics, Chemistry, and Mathematics (PCM). Developed a strong analytical foundation and participated in regional science exhibitions."
                            tags={["Bengaluru", "84.4%", "Science"]}
                            onOpenMarksheet={() => setSelectedMarksheet(Marksheet12)}
                        />
                        <EducationItem
                            year="2019"
                            title="Kendriya Vidyalaya DRDO"
                            subtitle="Secondary School (X)"
                            description="Built the initial academic groundwork with distinction. Active member of computers and electronics clubs."
                            tags={["Bengaluru", "85.8%", "General"]}
                            onOpenMarksheet={() => setSelectedMarksheet(Marksheet10)}
                            isLast={true}
                        />
                    </div>
                </section>


                {/* --- 4. ARSENAL (Clean Tech Stack) --- */}
                <section className="pt-55 pb-32">
                    <div className="max-w-[1400px] mx-auto">
                        <div className="flex flex-col md:flex-row justify-between items-end mb-8">
                            <SectionHeader title="ARSENAL" subtitle="SKILLS" />
                            <p className="text-gray-500 font-mono text-xs uppercase tracking-widest mb-4 md:mb-12 max-w-md text-right">
                                Tools and technologies leveraged to build high-performance digital solutions.
                            </p>
                        </div>

                        <div className="bg-white/[0.02] border border-white/5 p-8 md:p-16">
                            <TechStack />
                        </div>
                    </div>
                </section>

                <Footer />
                <ScrollToNext nextPath="/works" nextName="Featured Works" />
            </main>
        </div>
    );
}
