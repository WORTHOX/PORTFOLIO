import React from 'react';
import ScrollToNext from '../../components/ScrollToNext';
import Footer from '../../components/Footer';
import { motion } from 'framer-motion';
import { FaCertificate, FaTrophy, FaBriefcase } from 'react-icons/fa';
import L2cBg from '../../assets/images/backgrounds/L2c.jpg';

const SectionTitle = ({ children, icon }) => (
    <h2 className="text-2xl md:text-3xl font-bebas tracking-wider text-white mb-8 flex items-center gap-3">
        <span className="text-[var(--color-neon-cyan)]">{icon}</span>
        {children}
        <span className="flex-grow h-[1px] bg-gradient-to-r from-[var(--color-neon-cyan)] to-transparent opacity-50"></span>
    </h2>
);

// Helper Components
const ExperienceCard = ({ role, company, duration, points }) => (
    <motion.div
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
        className="mb-10 pl-6 border-l-2 border-[#333] hover:border-[var(--color-neon-cyan)] transition-colors relative"
    >
        <div className="absolute -left-[5px] top-0 w-2.5 h-2.5 bg-[#333] rounded-full group-hover:bg-[var(--color-neon-cyan)]" />
        <h3 className="text-xl md:text-2xl font-bold text-white mb-1 group-hover:text-[var(--color-neon-cyan)] transition-colors">{role}</h3>
        <div className="flex flex-col md:flex-row md:justify-between md:items-center text-sm font-mono text-gray-500 uppercase tracking-wider mb-4">
            <span className="text-[var(--color-neon-purple)]">{company}</span>
            <span>{duration}</span>
        </div>
        <ul className="space-y-2 text-gray-300 text-sm leading-relaxed">
            {points.map((point, idx) => (
                <li key={idx} className="flex items-start gap-2">
                    <span className="text-[var(--color-neon-cyan)] mt-1.5 text-[6px]">●</span>
                    <span>{point}</span>
                </li>
            ))}
        </ul>
    </motion.div>
);

const CertificationItem = ({ title, issuer, score, link }) => (
    <motion.div
        whileHover={{ x: 5 }}
        className="p-4 bg-[#0a0a0a]/80 backdrop-blur-sm border border-[#222] hover:border-[var(--color-neon-cyan)] transition-colors rounded-lg mb-4"
    >
        <h4 className="text-lg font-bold text-white mb-1">{title}</h4>
        <div className="flex justify-between items-center text-sm font-mono text-gray-400">
            <span>{issuer}</span>
            {score && <span className="text-[var(--color-neon-purple)]">{score}</span>}
        </div>
        {link && (
            <a href={link} className="inline-block mt-3 text-xs text-[var(--color-neon-cyan)] hover:underline uppercase tracking-wider">
                View Certificate &rarr;
            </a>
        )}
    </motion.div>
);

export default function WorksInfo() {
    return (
        <div className="min-h-screen bg-[#050505] text-white px-4 md:px-8 py-24 relative z-10 w-full overflow-hidden">
            {/* Background Image L2c - Fixed behind everything */}
            <div className="fixed inset-0 z-[-1]">
                <img
                    src={L2cBg}
                    alt="Background"
                    className="w-full h-full object-cover opacity-60"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/50 to-black/90"></div>
            </div>

            <div className="max-w-4xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                >
                    <h1 className="text-5xl md:text-7xl font-bebas mb-16 text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400">
                        Professional Journey
                    </h1>

                    {/* Internships Section */}
                    <div className="mb-20">
                        <SectionTitle icon={<FaBriefcase />}>Internships</SectionTitle>
                        <ExperienceCard
                            role="Software Developer"
                            company="Armament Research & Development Establishment (ARDE), DRDO, Pune"
                            duration="Jan 2025 – May 2025"
                            points={[
                                "Developed a Project Management System using Angular 12, Spring Boot, and Oracle 19c with secure dual-role access.",
                                "Designed separate Admin and Employee dashboards with secure login, role-based access, and dynamic routing.",
                                "Enabled task assignment, real-time progress reporting, and review submission with built-in comment threads.",
                                "Integrated analytics dashboards using Highcharts for task distribution, completion rates, and employee-wise insights."
                            ]}
                        />
                        <ExperienceCard
                            role="Analytics Engineer"
                            company="Gas Turbine Research Establishment (GTRE), DRDO, Bengaluru"
                            duration="May 2023 – Jun 2023"
                            points={[
                                "Utilized LabVIEW to design and configure system architectures for real-time data acquisition in aerospace applications.",
                                "Processed and analyzed embedded datasets to evaluate aircraft engine performance under diverse operating conditions.",
                                "Applied data analysis, signal processing, and performance monitoring methodologies to support optimization of aerospace propulsion systems."
                            ]}
                        />
                    </div>

                    {/* Certifications Section */}
                    <div className="mb-20">
                        <SectionTitle icon={<FaCertificate />}>Certifications</SectionTitle>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <CertificationItem
                                title="Data Analytics with Python"
                                issuer="NPTEL, IIT Roorkee"
                                score="Score: 72%"
                            />
                            <CertificationItem
                                title="OCI 2025 Certified AI Foundations Associate"
                                issuer="Oracle"
                                link="#"
                            />
                            <CertificationItem
                                title="OCI 2025 Certified Data Science Professional"
                                issuer="Oracle"
                                link="#"
                            />
                            <CertificationItem
                                title="OCI 2025 Certified Generative AI Professional"
                                issuer="Oracle"
                                link="#"
                            />
                        </div>
                    </div>

                    {/* Hackathons Section */}
                    <div className="mb-20">
                        <SectionTitle icon={<FaTrophy />}>Achievements</SectionTitle>
                        <motion.div
                            whileHover={{ scale: 1.01 }}
                            className="bg-gradient-to-r from-[#111] to-[#0a0a0a] p-6 border-l-4 border-[var(--color-neon-purple)] rounded-r-lg"
                        >
                            <h3 className="text-xl font-bold text-white mb-2">Finalist in Odoo Hackathon</h3>
                            <p className="text-gray-400 text-sm leading-relaxed">
                                Recognized for showcasing exceptional problem-solving and teamwork skills in a competitive environment.
                                Demonstrated ability to innovate and deliver solutions under tight deadlines.
                            </p>
                        </motion.div>
                    </div>

                </motion.div>
            </div>

            <Footer />
            <ScrollToNext nextPath="/projects" nextName="Projects" />
        </div>
    );
}
