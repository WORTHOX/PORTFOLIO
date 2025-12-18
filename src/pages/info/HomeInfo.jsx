import React from 'react';
import ScrollToNext from '../../components/ScrollToNext';
import TechStack from '../../components/TechStack';
import { motion } from 'framer-motion';
import { FaLinkedin, FaGithub, FaEnvelope, FaFileDownload, FaCode } from 'react-icons/fa';
import Footer from '../../components/Footer';
import L1eBg from '../../assets/images/backgrounds/L1e.jpg';

const SectionTitle = ({ children }) => (
    <h2 className="text-2xl md:text-3xl font-bebas tracking-wider text-white mb-6 flex items-center gap-3">
        {children}
        <span className="flex-grow h-[1px] bg-gradient-to-r from-[var(--color-neon-cyan)] to-transparent opacity-50"></span>
    </h2>
);

export default function HomeInfo() {
    return (
        <div className="min-h-screen bg-[#050505] text-white px-4 md:px-8 py-24 relative z-10 w-full overflow-hidden">
            {/* Background Image L1e - Fixed behind everything */}
            <div className="fixed inset-0 z-[-1]">
                <img
                    src={L1eBg}
                    alt="Background"
                    className="w-full h-full object-cover opacity-60"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-black/80"></div>
            </div>

            <div className="max-w-5xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                >
                    <div className="flex flex-col md:flex-row justify-between items-baseline mb-8">
                        <h1 className="text-5xl md:text-8xl font-bebas mb-2 text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400">
                            Sumit Prasad
                        </h1>
                        <div className="flex gap-4 text-xl">
                            <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="text-gray-400 hover:text-[#0077b5] transition-colors"><FaLinkedin /></a>
                            <a href="https://github.com" target="_blank" rel="noreferrer" className="text-gray-400 hover:text-white transition-colors"><FaGithub /></a>
                            <a href="https://leetcode.com" target="_blank" rel="noreferrer" className="text-gray-400 hover:text-[#ffa116] transition-colors"><FaCode /></a>
                            <a href="mailto:sumitprasad.work@gmail.com" className="text-gray-400 hover:text-red-400 transition-colors"><FaEnvelope /></a>
                        </div>
                    </div>

                    {/* About / Overview */}
                    <div className="mb-12">
                        <p className="text-lg md:text-xl text-gray-300 font-sans leading-relaxed border-l-4 border-[var(--color-neon-cyan)] pl-6 py-4 bg-[rgba(0,243,255,0.02)]">
                            Computer Science undergraduate with strong foundations in <strong>Python, SQL, Machine Learning, Artificial Intelligence, and Generative AI</strong>.
                            Seeking internship or entry-level opportunities as a Data Analyst, Data Scientist, or ML Engineer.
                            Dedicated to applying analytical skills and AI-driven solutions to deliver measurable value and support organizational growth.
                        </p>

                        <div className="mt-8 flex gap-4">
                            <button className="px-6 py-2 border border-[var(--color-neon-cyan)] text-[var(--color-neon-cyan)] text-sm uppercase tracking-wider hover:bg-[var(--color-neon-cyan)] hover:text-black transition-all flex items-center gap-2">
                                <FaFileDownload /> Download Resume
                            </button>
                            <button className="px-6 py-2 border border-[#333] text-gray-400 text-sm uppercase tracking-wider hover:border-white hover:text-white transition-all">
                                View CV
                            </button>
                        </div>
                    </div>

                    {/* Education Section */}
                    <div className="mb-20">
                        <SectionTitle>Education Timeline</SectionTitle>
                        <div className="relative border-l border-[#333] ml-4 space-y-12">
                            {/* Parul University */}
                            <div className="relative pl-8">
                                <div className="absolute -left-[5px] top-2 w-2.5 h-2.5 bg-[#00f3ff] rounded-full shadow-[0_0_10px_#00f3ff]" />
                                <h3 className="text-xl font-bold text-white">Parul University</h3>
                                <div className="text-md text-[var(--color-neon-purple)] font-mono mb-1">Bachelor of Engineering & Technology in CSE</div>
                                <div className="text-sm text-gray-500 mb-2">2021 – 2025 | Vadodara, Gujarat, India</div>
                                <div className="text-sm text-gray-400">CGPA: 7.40</div>
                            </div>

                            {/* KV DRDO XII */}
                            <div className="relative pl-8">
                                <div className="absolute -left-[5px] top-2 w-2.5 h-2.5 bg-[#555] rounded-full hover:bg-[var(--color-neon-cyan)] transition-colors" />
                                <h3 className="text-xl font-bold text-white">Kendriya Vidyalaya DRDO</h3>
                                <div className="text-md text-gray-400 font-mono mb-1">Higher Secondary (XII)</div>
                                <div className="text-sm text-gray-500 mb-2">2021 | Bengaluru, Karnataka, India</div>
                                <div className="text-sm text-gray-400">Score: 84.4%</div>
                            </div>

                            {/* KV DRDO X */}
                            <div className="relative pl-8">
                                <div className="absolute -left-[5px] top-2 w-2.5 h-2.5 bg-[#333] rounded-full hover:bg-[var(--color-neon-cyan)] transition-colors" />
                                <h3 className="text-xl font-bold text-gray-400">Kendriya Vidyalaya DRDO</h3>
                                <div className="text-md text-gray-500 font-mono mb-1">Secondary (X)</div>
                                <div className="text-sm text-gray-500 mb-2">2019 | Bengaluru, Karnataka, India</div>
                                <div className="text-sm text-gray-400">Score: 85.6%</div>
                            </div>
                        </div>
                    </div>

                    {/* Skills Section */}
                    <div className="mb-20">
                        <SectionTitle>Technical Arsenal</SectionTitle>
                        <TechStack />
                    </div>

                </motion.div>
            </div>

            <Footer />
            <ScrollToNext nextPath="/works" nextName="Featured Works" />
        </div>
    );
}
