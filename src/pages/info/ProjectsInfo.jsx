import React from 'react';
import ScrollToNext from '../../components/ScrollToNext';
import Footer from '../../components/Footer';
import { motion as Motion } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';
import L3eBg from '../../assets/images/backgrounds/L3e.webp';

// --- COMPONENTS ---
const SectionHeader = ({ title, subtitle, color = "text-purple-400" }) => (
    <div className="mb-10 md:mb-24 relative pl-4 md:pl-0 border-l-2 border-white/10 md:border-none">
        {subtitle && <div className={`mb-2 text-xs sm:text-sm font-mono ${color} uppercase tracking-widest`}>{subtitle}</div>}
        <h2 className="text-5xl md:text-8xl font-bebas text-white opacity-90 leading-none">{title}</h2>
        <div className={`absolute -bottom-4 left-0 md:left-2 w-24 h-1 bg-gradient-to-r from-purple-500 to-transparent`}></div>

    </div>
);

const ProjectCard = ({ title, type, stack, points, links, index }) => {
    // Dynamic top offset for sticky stacking effect
    // Base offset (e.g., 8rem / 128px) + incremental step
    const stickyTop = `calc(15vh + ${index * 40}px)`;

    return (
        <Motion.div
            style={{ "--sticky-top": stickyTop }}
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true, margin: "-10%" }}
            className="relative md:sticky md:top-[var(--sticky-top)] w-full mb-8 md:mb-24 last:mb-0"
        >
            <div className="group relative border border-white/10 bg-[#080808] backdrop-blur-xl p-5 md:p-12 hover:border-purple-500/40 transition-all duration-500 shadow-2xl shadow-black/50 overflow-hidden">

                {/* Card Index (Subtle Background Number) */}
                <span aria-hidden="true" className="hidden md:block absolute -top-6 -right-6 text-[120px] font-bebas text-white/5 group-hover:text-purple-500/10 transition-colors pointer-events-none select-none">
                    0{index + 1}
                </span>

                {/* Hover Gradient */}
                <div className="absolute inset-0 bg-gradient-to-b from-purple-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>

                {/* Content */}
                <div className="relative z-10">
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 border-b border-white/5 pb-8">
                        <div>
                            <span className="text-xs font-mono text-purple-400 uppercase tracking-[0.2em] block mb-3">{type}</span>
                            <h3 className="text-4xl md:text-5xl font-bebas text-white group-hover:text-purple-200 transition-colors">{title}</h3>
                        </div>
                        <div className="flex gap-6 mt-6 md:mt-0">
                            {links.github && (
                                <a href={links.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-gray-300 hover:text-white transition-colors group/link">
                                    <FaGithub size={20} />
                                    <span className="text-xs font-mono opacity-100 md:opacity-0 group-hover/link:opacity-100 transition-opacity translate-x-2 group-hover/link:translate-x-0">CODE</span>
                                </a>
                            )}
                            {links.live && (
                                <a href={links.live} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-gray-300 hover:text-purple-400 transition-colors group/link">
                                    <FaExternalLinkAlt size={18} />
                                    <span className="text-xs font-mono opacity-100 md:opacity-0 group-hover/link:opacity-100 transition-opacity translate-x-2 group-hover/link:translate-x-0">DEMO</span>
                                </a>
                            )}
                        </div>
                    </div>

                    <p className="text-gray-300 font-light text-lg leading-relaxed mb-8 max-w-3xl">
                        {points[0]}
                    </p>

                    <ul className="space-y-4 mb-8">
                        {points.slice(1).map((point, idx) => (
                            <li key={idx} className="flex items-start gap-4 text-gray-300 font-light text-sm leading-relaxed">
                                <span className="w-1.5 h-1.5 rounded-full bg-purple-500/50 mt-2 shrink-0"></span>
                                {point}
                            </li>
                        ))}
                    </ul>

                    <div className="flex flex-wrap gap-2 pt-6 border-t border-white/5">
                        {stack.map((tech) => (
                            <span key={tech} className="px-4 py-1.5 bg-white/5 border border-white/5 rounded-full text-xs text-gray-400 font-mono uppercase tracking-wider group-hover:bg-purple-500/10 group-hover:text-purple-300 group-hover:border-purple-500/20 transition-all">
                                {tech}
                            </span>
                        ))}
                    </div>
                </div>
            </div>
        </Motion.div>
    );
};

export default function ProjectsInfo() {
    return (
        <div className="min-h-screen bg-[#050505] text-white selection:bg-purple-500/30 selection:text-purple-200 overflow-hidden font-sans">

            {/* Background Texture - L3 (Purple/Industrial Theme) */}
            <div className="fixed inset-0 z-0 pointer-events-none">
                <picture><source media="(max-width: 767px)" srcSet="/mobile/L3e.webp" /><img src={L3eBg} alt="" className="w-full h-full object-cover opacity-85" /></picture>
                <div className="absolute inset-0 bg-gradient-to-b from-black via-black/80 to-black"></div>
                <div className="absolute inset-0 bg-[url('/noise.png')] opacity-20 mix-blend-overlay"></div>
            </div>

            <main className="relative z-10 px-5 md:px-12 pt-24 pb-12 md:py-32 max-w-[1400px] mx-auto">
                <div className="flex flex-col justify-center items-start min-h-0 md:min-h-[50vh] mb-12 md:mb-24">
                    <span className="font-mono text-purple-400 tracking-[0.3em] uppercase text-sm block mb-4">Innovation & Code</span>
                    <h1 className="text-[12vw] lg:text-[10rem] font-bebas leading-[0.8] tracking-tighter text-white mix-blend-difference mb-6">
                        BUILD <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-pink-500">LOG</span>
                    </h1>
                </div>

                {/* --- PROJECT DECK --- */}
                <section className="pb-12 md:pb-64"> {/* Extra padding bottom for last card scroll */}
                    <SectionHeader title="DEPLOYMENTS" subtitle="SELECTED WORKS" />

                    <div className="flex flex-col mt-16 px-2 md:px-0">
                        {/* 1. PMS */}
                        <ProjectCard
                            index={0}
                            title="PMS (Project Mgmt System)"
                            type="Enterprise Application"
                            stack={["Angular 12", "Spring Boot", "Oracle 19c", "Highcharts"]}
                            points={[
                                "Architected a scalable RBAC system using Spring Security, ensuring granular access control between Admin and Employee roles with zero data leakage.",
                                "Designed and optimized complex Oracle 19c database schemas, utilizing stored procedures to reduce query execution time by 40% for large datasets.",
                                "Integrated Highcharts for real-time visualization of project KPIs, including burn-down charts, resource velocity heatmaps, and sprint progress tracking.",
                                "Implemented a secure RESTful API layer with JWT authentication, enabling stateless and efficient client-server communication.",
                                "Developed a responsive Angular frontend with modular component architecture, improving maintainability and reducing bundle size."
                            ]}
                            links={{ github: "https://github.com/WORTHOX/PMS.git" }}
                        />

                        {/* 2. Web Scraping ACKO */}
                        <ProjectCard
                            index={1}
                            title="Insurance Data Scraper"
                            type="Data Engineering"
                            stack={["Python", "Selenium", "Beautiful Soup", "Pandas"]}
                            points={["Engineered a high-volume data pipeline capable of scraping 50,000+ daily insurance quotes from ACKO using headless Selenium clusters.",
                                "Implemented advanced stealth mechanisms including user-agent rotation, IP proxy pools, and random jitter to bypass Cloudflare bot detection.",
                                "Utilized Beautiful Soup for rapid DOM parsing and extraction of unstructured premium data, converting it into normalized Pandas DataFrames.",
                                "Automated ETL processes to cleanse, validate, and export structured data into CSV/Excel formats for actuarial risk modeling.",
                                "Built a resilient error-handling system that auto-retries failed requests and logs anomalies for continuous scraper health monitoring."
                            ]}
                            links={{ github: "https://github.com/WORTHOX/Web-Scraping-ACKO.git" }}
                        />

                        {/* 3. Portfolio */}
                        <ProjectCard
                            index={2}
                            title="Portfolio"
                            type="Interactive Experience"
                            stack={["React", "Three.js", "Framer Motion", "Tailwind"]}
                            points={[
                                "Conceptualized and built a 'Classical Modern' digital experience merging glitched WebGL aesthetics with architectural typography.",
                                "Leveraged Framer Motion for complex orchestration of layout transitions, achieving 60fps GPU-accelerated animations across devices.",
                                "Implemented reactive 3D scenes using React Three Fiber, featuring custom shaders and smooth parallax depth effects.",
                                "Optimized Core Web Vitals score to 95+ through aggressive code-splitting, lazy-loading of heavy assets, and semantic HTML structure.",
                                "Designed a custom 'Sticky Deck' navigation pattern, creating a tactile and immersive user journey distinctive from standard templates."
                            ]}
                            links={{}}
                        />

                        {/* 4. Bharat Abhiyantrik */}
                        <ProjectCard
                            index={3}
                            title="Bharat Abhiyantrik"
                            type="Desktop Software"
                            stack={["Electron", "Node.js", "MongoDB", "Chart.js"]}
                            points={["Developed an offline-first desktop application using Electron and Node.js, empowering material scientists to analyze chemical compositions in field environments.",
                                "Integrated Chart.js to render real-time comparative spectral analysis, enabling instant visualization of material property deviations.",
                                "Implemented a local MongoDB database with strict schema validation to ensure data integrity and persistence without internet connectivity.",
                                "Built a secure file I/O system for generating and exporting comprehensive PDF technical reports directly from the application.",
                                "Engineered a modular IPC (Inter-Process Communication) architecture to handle heavy computational tasks without blocking the main UI thread."
                            ]}
                            links={{ github: "#" }}
                        />

                        {/* 5. Job Listing Portal */}
                        <ProjectCard
                            index={4}
                            title="Job Listing Portal"
                            type="Web Development"
                            stack={["PHP", "JavaScript", "HTML/CSS"]}
                            points={["Developed a robust full-stack recruitment platform using raw PHP, handling dynamic job postings and candidate application workflows.",
                                "Designed a normalized relational database schema (MySQL) to efficiently manage complex relationships between recruiters, job roles, and applicants.",
                                "Implemented rigorous security measures including SQL injection prevention, XSS sanitization, and secure session management.",
                                "Created a fully responsive frontend interface ensuring seamless accessibility and navigation across mobile and desktop devices.",
                                "Integrated real-time search and filtering capabilities, allowing users to rapidly narrow down opportunities based on location and skill sets."
                            ]}
                            links={{ github: "#" }}
                        />
                    </div>
                </section>

                <Footer />
                <ScrollToNext nextPath="/interests" nextName="Interests" />
            </main>
        </div>
    );
}
