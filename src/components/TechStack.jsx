import React from 'react';
import { motion } from 'framer-motion';

export default function TechStack() {
    const technologies = [
        { name: 'React', category: 'Frontend' },
        { name: 'Node.js', category: 'Backend' },
        { name: 'TypeScript', category: 'Language' },
        { name: 'Tailwind CSS', category: 'Styling' },
        { name: 'MongoDB', category: 'Database' },
        { name: 'Express', category: 'Backend' },
    ];

    return (
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {technologies.map((tech, index) => (
                <motion.div
                    key={tech.name}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="bg-neutral-900 border border-neutral-800 rounded-lg p-4 hover:border-neutral-700 transition-colors">
                    <div className="text-white font-medium">{tech.name}</div>
                    <div className="text-neutral-500 text-sm">{tech.category}</div>
                </motion.div>
            ))}
        </div>
    );
}
