import React, { useState } from 'react';
import WatermarkOverlay from '../../components/WatermarkOverlay';

import ScrollToNext from '../../components/ScrollToNext';
import Footer from '../../components/Footer';
import { motion } from 'framer-motion';
import { FaCertificate, FaTrophy, FaBriefcase, FaExternalLinkAlt, FaEye } from 'react-icons/fa';
import L2cBg from '../../assets/images/backgrounds/L2g.jpeg';
import ArdeCert from '../../assets/certificate/ARDE Internship Certificate.pdf';
import GtreCert from '../../assets/certificate/GTRE Internship Certificate.pdf';
import NptelCert from '../../assets/certificate/Data Analytics with Python.pdf';

// --- COMPONENTS ---
const SectionHeader = ({ title, subtitle, color = "text-emerald-400" }) => (
    <div className="mb-16 md:mb-24 relative pl-4 md:pl-0 border-l-2 border-white/10 md:border-none">
        <h2 className="text-5xl md:text-8xl font-bebas text-white opacity-90 leading-none">{title}</h2>
        <div className={`absolute -bottom-4 left-0 md:left-2 w-24 h-1 bg-gradient-to-r from-emerald-500 to-transparent`}></div>
        {subtitle && <div className={`absolute top-0 left-6 md:left-2 text-sm font-mono ${color} uppercase tracking-widest translate-y-2 md:-translate-y-full`}>{subtitle}</div>}
    </div>
);

const ExperienceItem = ({ year, duration, role, company, points, onOpenCertificate, isLast }) => (
    <div className={`group relative py-16 ${!isLast ? 'border-b border-white/5' : ''} hover:border-emerald-500/30 transition-all duration-500`}>
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/[0.02] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 lg:gap-16 relative z-10">

            <div className="flex-grow pt-2 order-2 lg:order-1">
                <div className="mb-6">
                    <h3 className="text-4xl md:text-6xl font-bebas text-white group-hover:text-emerald-200 transition-colors duration-300 leading-none">
                        {company}
                    </h3>
                    <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-4 mt-3">
                        <span className="text-lg font-bold text-white/80">{role}</span>
                        <span className="hidden md:block text-emerald-500/30">•</span>
                        <span className="font-mono text-emerald-500/60 uppercase tracking-widest text-xs">
                            {duration}
                        </span>
                    </div>
                </div>

                {points && (
                    <ul className="space-y-3 max-w-2xl">
                        {points.map((point, idx) => (
                            <li key={idx} className="flex items-start gap-3 text-gray-400 font-light text-base leading-relaxed opacity-60 group-hover:opacity-100 transition-opacity duration-500">
                                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500/50 mt-2.5 shrink-0"></span>
                                {point}
                            </li>
                        ))}
                    </ul>
                )}

                {onOpenCertificate && (
                    <button
                        onClick={onOpenCertificate}
                        className="mt-8 px-5 py-2 border border-emerald-500/30 text-emerald-400 font-mono text-xs uppercase tracking-widest hover:bg-emerald-500/10 hover:border-emerald-500 transition-all duration-300 flex items-center gap-2"
                    >
                        <FaEye /> View Certificate
                    </button>
                )}
            </div>

            {/* Massive Year */}
            <span className="text-7xl md:text-9xl font-bebas text-white/5 group-hover:text-emerald-500 group-hover:-translate-x-4 transition-all duration-500 leading-none select-none order-1 lg:order-2">
                {year}
            </span>

        </div>
    </div>
);

const CertificationCard = ({ title, issuer, score, link, onOpenCertificate }) => (
    <motion.div
        whileHover={{ y: -5 }}
        className="bg-white/[0.02] border border-white/5 p-6 hover:border-emerald-500/30 transition-colors group flex flex-col justify-between"
    >
        <div>
            <div className="flex justify-between items-start mb-4">
                <FaCertificate className="text-emerald-500/30 text-xl group-hover:text-emerald-400 transition-colors" />
                {score && <span className="text-[10px] font-mono border border-emerald-500/20 px-2 py-1 rounded text-emerald-200/60 uppercase tracking-wider">{score}</span>}
            </div>

            <h3 className="text-lg font-bold text-white mb-1 leading-tight group-hover:text-emerald-100 transition-colors">{title}</h3>
            <p className="text-xs font-mono text-gray-500 uppercase tracking-widest mb-4">{issuer}</p>
        </div>

        {link ? (
            <a href={link} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-xs text-emerald-400 hover:text-emerald-300 transition-colors uppercase tracking-widest mt-auto">
                Verify Credential <FaExternalLinkAlt size={10} />
            </a>
        ) : onOpenCertificate ? (
            <button onClick={onOpenCertificate} className="inline-flex items-center gap-2 text-xs text-emerald-400 hover:text-emerald-300 transition-colors uppercase tracking-widest mt-auto text-left">
                View Certificate <FaEye size={12} />
            </button>
        ) : null}
    </motion.div>
);

const CertificateModal = ({ isOpen, onClose, pdfUrl }) => {
    if (!isOpen) return null;
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm" onClick={onClose}>
            <div className="bg-[#0a0a0a] w-full max-w-5xl h-[85vh] border border-white/10 rounded-lg relative flex flex-col" onClick={e => e.stopPropagation()}>
                <div className="flex justify-between items-center p-4 border-b border-white/10">
                    <h3 className="text-xl font-bebas text-white tracking-wider">CERTIFICATE OF ACHIEVEMENT</h3>
                    <button onClick={onClose} className="text-gray-400 hover:text-white transition-colors font-mono text-xs">
                        [ CLOSE ]
                    </button>
                </div>
                <div className="flex-grow bg-white/5 relative">
                    <iframe src={`${pdfUrl}#toolbar=0&navpanes=0&scrollbar=0`} className="w-full h-full" title="Certificate Viewer"></iframe>
                    <WatermarkOverlay />
                </div>
            </div>
        </div>
    );
};

export default function WorksInfo() {
    const [selectedCertificate, setSelectedCertificate] = useState(null);

    return (
        <div className="min-h-screen bg-[#050505] text-white selection:bg-emerald-500/30 selection:text-emerald-200 overflow-hidden font-sans">

            <CertificateModal
                isOpen={!!selectedCertificate}
                onClose={() => setSelectedCertificate(null)}
                pdfUrl={selectedCertificate}
            />

            {/* Background Texture - L2 (Emerald/Gold Theme) */}
            <div className="fixed inset-0 z-0 pointer-events-none">
                <img src={L2cBg} alt="" className="w-full h-full object-cover opacity-85" />
                <div className="absolute inset-0 bg-gradient-to-b from-black via-black/80 to-black"></div>
                <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay"></div>
            </div>

            <main className="relative z-10 px-6 md:px-12 py-32 max-w-[1400px] mx-auto">
                <div className="flex flex-col justify-center items-start min-h-[50vh] mb-24">
                    <span className="font-mono text-emerald-500 tracking-[0.3em] uppercase text-sm block mb-4">Career & Growth</span>
                    <h1 className="text-[12vw] lg:text-[10rem] font-bebas leading-[0.8] tracking-tighter text-white mix-blend-difference mb-6">
                        WORK <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 via-emerald-200 to-emerald-600">HISTORY</span>
                    </h1>
                </div>

                {/* --- 1. EXPERIENCE TIMELINE --- */}
                <section className="pt-1 pb-0">
                    <SectionHeader title="JOURNEY" subtitle="PROFESSIONAL EXPERIENCE" />

                    <div className="mt-16 border-y border-white/10 pl-1 md:pl-6 relative">
                        <div className="absolute -top-[1px] left-0 w-24 h-[3px] bg-emerald-500 z-10"></div>
                        <ExperienceItem
                            year="2025"
                            duration="Jan 2025 – May 2025"
                            role="Software Developer Intern"
                            company="ARDE, DRDO"
                            points={[
                                "Spearheaded the development of a Project Management System using Angular 12 and Spring Boot, optimizing secure dual-role access.",
                                "Architected Admin and Employee dashboards enabling real-time task tracking and hierarchical reporting.",
                                "Integrated Highcharts for complex analytics, visualizing team performance and project health.",
                            ]}
                            onOpenCertificate={() => setSelectedCertificate(ArdeCert)}
                        />
                        <ExperienceItem
                            year="2023"
                            duration="May 2023 – Jun 2023"
                            role="Analytics Engineer Intern"
                            company="GTRE, DRDO"
                            points={[
                                "Engineered real-time data acquisition architectures using LabVIEW for mission-critical aerospace applications.",
                                "Analyzed large-scale embedded datasets to optimize aircraft engine performance metrics.",
                            ]}
                            onOpenCertificate={() => setSelectedCertificate(GtreCert)}
                            isLast={true}
                        />
                    </div>
                </section>

                {/* --- 2. CERTIFICATIONS & AWARDS --- */}
                <section className="pt-50 pb-32">
                    <div className="grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-16">
                        <div>
                            <SectionHeader title="BADGES" subtitle="CERTIFICATIONS & AWARDS" />
                            <p className="text-gray-400 font-light text-sm leading-relaxed max-w-xs mt-8">
                                Validated expertise in AI, Cloud Computing, and Data Science through industry-recognized certifications.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <CertificationCard
                                title="Data Analytics with Python"
                                issuer="NPTEL, IIT Roorkee"
                                score="72%"
                                onOpenCertificate={() => setSelectedCertificate(NptelCert)}
                            />
                            <CertificationCard
                                title="OCI 2025 AI Foundations Associate"
                                issuer="Oracle"
                                link="https://catalog-education.oracle.com/ords/certview/sharebadge?id=85918E546AD5FEB56449A76E284FBEBB5F3AD361413C3D44ED3BB2AA02DE9AA1"
                            />
                            <CertificationCard
                                title="OCI 2025 Data Science Professional"
                                issuer="Oracle"
                                link="https://catalog-education.oracle.com/ords/certview/sharebadge?id=C7D1009F81B43FCB831B9F37DA88A3983A9625F15D7FAC61B1955BB2317466A1"
                            />
                            <CertificationCard
                                title="OCI 2025 Gen AI Professional"
                                issuer="Oracle"
                                link="https://catalog-education.oracle.com/ords/certview/sharebadge?id=882A6743593D7AD65F6D32E46B60F1DE6E40EE4E08C79903E1459CF2007491C0"
                            />

                            {/* Award */}
                            <motion.div
                                className="sm:col-span-2 bg-emerald-900/10 border border-emerald-500/20 p-6 flex items-start gap-6 rounded-lg mt-4"
                            >
                                <FaTrophy className="text-2xl text-yellow-400 shrink-0 mt-1" />
                                <div>
                                    <h3 className="text-xl font-bebas text-white mb-1">Finalist: Odoo Hackathon</h3>
                                    <p className="text-gray-400 text-sm font-light">
                                        Recognized for rapid problem-solving and innovation under high pressure. Delivered a working prototype within constraints.
                                    </p>
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </section>

                <Footer />
                <ScrollToNext nextPath="/projects" nextName="Projects" />
            </main>
        </div>
    );
}
