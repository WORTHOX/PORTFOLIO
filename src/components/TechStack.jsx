import React from 'react';
import { motion } from 'framer-motion';

export default function TechStack() {
    // 1. Icon-based Skills (Badges)
    // User requested specific icons from skillicons.dev
    const iconUrl = "https://skillicons.dev/icons?i=python,cpp,js,html,css,react,nodejs,express,mongodb,angular,spring,java,tensorflow,pytorch,git,docker,mysql,matlab,anaconda,vscode,postman,idea&theme=dark";

    // 2. Text-based Skills (Core Concepts & Soft Skills)
    const conceptGroups = [
        {
            title: "Core Concepts",
            skills: ["Data Structures & Algorithms", "Object-Oriented Programming (OOPs)", "Software Development Life Cycle (SDLC)", "Machine Learning", "Deep Learning", "Natural Language Processing (NLP)"]
        },
        {
            title: "Soft Skills",
            skills: ["Problem Solving", "Teamwork & Collaboration", "Public Speaking", "Leadership", "Adaptability"]
        }
    ];

    return (
        <div className="space-y-12">
            {/* Badges Section */}
            <div>
                <h3 className="text-sm font-mono text-gray-400 uppercase tracking-widest mb-6 border-l-2 border-[var(--color-neon-cyan)] pl-3">
                    Technologies & Tools
                </h3>
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5 }}
                    className="flex flex-wrap gap-4"
                >
                    <img src={iconUrl} alt="Tech Stack Icons" className="max-w-full h-auto" />
                </motion.div>
            </div>

            {/* Concepts Section (Pointers) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {conceptGroups.map((group, index) => (
                    <div key={group.title}>
                        <h3 className="text-sm font-mono text-gray-400 uppercase tracking-widest mb-4 border-l-2 border-[var(--color-neon-purple)] pl-3">
                            {group.title}
                        </h3>
                        <ul className="space-y-2">
                            {group.skills.map((skill, idx) => (
                                <motion.li
                                    key={skill}
                                    initial={{ opacity: 0, x: -10 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    transition={{ delay: idx * 0.05 }}
                                    className="flex items-start gap-3 text-gray-300 text-sm md:text-base hover:text-[var(--color-neon-cyan)] transition-colors"
                                >
                                    <span className="text-[var(--color-neon-purple)] mt-1.5 text-[8px]">▶</span>
                                    {skill}
                                </motion.li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>
        </div>
    );
}
