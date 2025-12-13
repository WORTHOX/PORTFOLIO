import React from 'react';
import ScrollToNext from '../../components/ScrollToNext';
import Footer from '../../components/Footer';
import TechStack from '../../components/TechStack';
import { motion } from 'framer-motion';

const SectionTitle = ({ children }) => (
    <h2 className="text-2xl md:text-3xl font-bebas tracking-wider text-white mb-6 flex items-center gap-3">
        <span className="w-8 h-[1px] bg-[var(--color-neon-purple)]"></span>
        {children}
        <span className="w-full h-[1px] bg-[#222]"></span>
    </h2>
);

const ExperienceCard = ({ role, company, duration, points }) => (
    <div className="mb-8 border-l-2 border-[#333] pl-6 relative hover:border-[var(--color-neon-cyan)] transition-colors duration-300">
        <div className="absolute -left-[5px] top-0 w-2 h-2 bg-[#333] rounded-full" />
        <h3 className="text-xl font-bold text-white">{role}</h3>
        <div className="flex justify-between items-center text-sm text-gray-500 font-mono mb-3 uppercase tracking-wide">
            <span>{company}</span>
            <span>{duration}</span>
        </div>
        <ul className="space-y-2 text-gray-400 text-sm leading-relaxed">
            {points.map((point, idx) => (
                <li key={idx}>- {point}</li>
            ))}
        </ul>
    </div>
);

export default function HomeInfo() {
    return (
        <div className="min-h-screen bg-[#050505] text-white px-4 md:px-8 py-24 relative z-10">
            <div className="max-w-5xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                >
                    <h1 className="text-5xl md:text-8xl font-bebas mb-12 text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-500">
                        Profile Data
                    </h1>

                    {/* About Section */}
                    <div className="mb-20">
                        <p className="text-lg md:text-xl text-gray-300 font-sans leading-relaxed max-w-3xl border-l-4 border-[var(--color-neon-cyan)] pl-6 py-2 bg-[rgba(0,243,255,0.02)]">
                            Computer Science undergraduate with strong foundations in Python, SQL, Machine Learning, and AI.
                            Dedicated to applying analytical skills and AI-driven solutions to deliver measurable value.
                        </p>
                    </div>

                    {/* Skills Section */}
                    <div className="mb-20">
                        <SectionTitle>Technical Arsenal</SectionTitle>
                        <TechStack />
                    </div>

                    {/* Experience Section */}
                    <div className="mb-20">
                        <SectionTitle>Mission History</SectionTitle>
                        <ExperienceCard
                            role="Software Developer"
                            company="Armament Research & Development Establishment (ARDE), DRDO"
                            duration="Jan 2025 – May 2025"
                            points={[
                                "Developed a Project Management System using Angular 12, Spring Boot, and Oracle 19c.",
                                "Designed Admin and Employee dashboards with secure role-based access.",
                                "Integrated analytics dashboards using Highcharts for task distribution and insights."
                            ]}
                        />
                        <ExperienceCard
                            role="Analytics Engineer"
                            company="Gas Turbine Research Establishment (GTRE), DRDO"
                            duration="May 2023 – Jun 2023"
                            points={[
                                "Utilized LabVIEW to design system architectures for real-time data acquisition.",
                                "Processed and analyzed embedded datasets to evaluate aircraft engine performance.",
                                "Applied data analysis to support optimization of aerospace propulsion systems."
                            ]}
                        />
                    </div>

                    {/* Education Section */}
                    <div className="mb-20">
                        <SectionTitle>Training Modules</SectionTitle>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div className="bg-[#0a0a0a] p-6 border border-[#222]">
                                <h3 className="text-lg font-bold text-white">Parul University</h3>
                                <p className="text-sm text-gray-500 font-mono mb-2">B.Tech in CSE (CGPA 7.40)</p>
                                <p className="text-xs text-gray-600">2021 – 2025 | Vadodara, Gujarat</p>
                            </div>
                            <div className="bg-[#0a0a0a] p-6 border border-[#222]">
                                <h3 className="text-lg font-bold text-white">Kendriya Vidyalaya DRDO</h3>
                                <p className="text-sm text-gray-500 font-mono mb-2">XII (84.4%) & X (85.6%)</p>
                                <p className="text-xs text-gray-600">Bengaluru, Karnataka</p>
                            </div>
                        </div>
                    </div>

                </motion.div>
            </div>

            <Footer />
            <ScrollToNext nextPath="/works" nextName="Featured Works" />
        </div>
    );
}
