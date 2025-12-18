import React from 'react';
import ScrollToNext from '../../components/ScrollToNext';
import Footer from '../../components/Footer';
import { motion } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt, FaCode } from 'react-icons/fa';
import L3eBg from '../../assets/images/backgrounds/L3e.jpg';

// Helper Component
const ProjectCard = ({ title, type, stack, description, points, links }) => (
    <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
        className="mb-12 bg-[#0a0a0a]/80 backdrop-blur-sm border border-[#222] rounded-xl overflow-hidden hover:border-[var(--color-neon-purple)] transition-colors group"
    >
        <div className="p-6 md:p-8">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-4">
                <div>
                    <span className="text-xs font-mono text-[var(--color-neon-cyan)] uppercase tracking-widest mb-1 block">{type}</span>
                    <h3 className="text-2xl md:text-3xl font-bold text-white group-hover:text-[var(--color-neon-purple)] transition-colors">{title}</h3>
                </div>
                <div className="flex gap-3 mt-3 md:mt-0">
                    <a href={links.github} className="p-2 bg-[#111] rounded-full text-gray-400 hover:text-white hover:bg-[#333] transition-all" title="View Code">
                        <FaGithub size={18} />
                    </a>
                    {links.live && (
                        <a href={links.live} className="p-2 bg-[#111] rounded-full text-gray-400 hover:text-[var(--color-neon-cyan)] hover:bg-[#333] transition-all" title="Live Demo">
                            <FaExternalLinkAlt size={16} />
                        </a>
                    )}
                </div>
            </div>

            <div className="flex flex-wrap gap-2 mb-6">
                {stack.map((tech) => (
                    <span key={tech} className="px-3 py-1 bg-[#111] border border-[#333] rounded-full text-xs text-gray-300 font-mono">
                        {tech}
                    </span>
                ))}
            </div>

            <ul className="space-y-3 text-gray-400 text-sm leading-relaxed mb-6">
                {points.map((point, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                        <span className="text-[var(--color-neon-purple)] mt-1.5 text-[6px]">●</span>
                        <span>{point}</span>
                    </li>
                ))}
            </ul>
        </div>
    </motion.div>
);

export default function ProjectsInfo() {
    return (
        <div className="min-h-screen bg-[#050505] text-white px-4 md:px-8 py-24 relative z-10 w-full overflow-hidden">
            {/* Background Image L3e - Fixed behind everything */}
            <div className="fixed inset-0 z-[-1]">
                <img
                    src={L3eBg}
                    alt="Background"
                    className="w-full h-full object-cover opacity-60"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/50 to-black/90"></div>
            </div>

            <div className="max-w-5xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                >
                    <h1 className="text-5xl md:text-7xl font-bebas mb-16 text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">
                        Selected Projects
                    </h1>

                    <div className="grid grid-cols-1 gap-8">
                        {/* Project 1 */}
                        <ProjectCard
                            title="Job Listing Portal"
                            type="Freelance Project"
                            stack={["HTML", "CSS", "JavaScript", "PHP"]}
                            points={[
                                "Developed a static job listing portal website for a client to display company information and job openings.",
                                "Implemented responsive multi-page layouts with animated UI elements.",
                                "Added a contact form using PHP for job applications and feedback collection.",
                                "Prototyped a social interaction section inspired by Instagram to showcase future engagement features."
                            ]}
                            links={{ github: "#" }}
                        />

                        {/* Project 2 */}
                        <ProjectCard
                            title="Bharat Abhiyantrik"
                            type="Desktop Application"
                            stack={["Electron.js", "Node.js", "Express.js", "MongoDB", "Chart.js"]}
                            points={[
                                "Built an offline desktop app for mechanical engineers with a material composition database, replacing outdated tools.",
                                "Developed an admin panel with Excel import and full CRUD support for updating international material standards.",
                                "Used MongoDB for storage and Chart.js to visualize chemical compositions and trends.",
                                "Designed for offline use and internal deployment in petroleum-based industries."
                            ]}
                            links={{ github: "#" }}
                        />
                    </div>

                </motion.div>
            </div>

            <Footer />
            <ScrollToNext nextPath="/interests" nextName="Interests" />
        </div>
    );
}
