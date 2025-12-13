
import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const Footer = () => {
    return (
        <footer className="w-full bg-black text-white py-20 px-8 md:px-16 border-t border-white/10 relative z-10">
            {/* Top Section: CTA */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                viewport={{ once: true }}
                className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-end gap-12 mb-20 pointer-events-auto"
            >
                <div className="flex-1">
                    <h2 className="text-5xl md:text-8xl font-bebas tracking-wide leading-[0.9] mb-6">
                        Let's Build Something
                        <span className="block text-gray-500">Immersive Together</span>
                    </h2>
                    <p className="max-w-md text-gray-400 font-mono text-sm tracking-widest uppercase mb-8">
                        Get in touch to explore how we can help your vision reach its full potential.
                    </p>
                    <a
                        href="mailto:sumitpdgaya1984@gmail.com"
                        className="inline-flex items-center gap-3 px-8 py-4 bg-white text-black font-bold uppercase tracking-widest text-sm hover:bg-gray-200 transition-colors rounded-full"
                    >
                        Write Us
                        <span className="text-lg">↗</span>
                    </a>
                </div>
            </motion.div>

            {/* Divider */}
            <motion.div
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                transition={{ duration: 1.5, ease: "circOut" }}
                viewport={{ once: true }}
                className="w-full h-px bg-white/20 mb-16 origin-left"
            ></motion.div>

            {/* Bottom Section: Info & Links */}
            <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 1, delay: 0.2 }}
                viewport={{ once: true }}
                className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 text-sm font-mono tracking-wider uppercase pointer-events-auto"
            >

                {/* Column 1: Brand/Address */}
                <div className="col-span-1 flex flex-col gap-6">
                    <div className="text-3xl font-bebas tracking-widest">
                        Sumit<span className="text-gray-500">Prasad</span>
                    </div>
                    <div className="text-gray-500 leading-relaxed">
                        Creative Developer<br />
                        Based in India<br />
                        Open to Remote
                    </div>
                    <div className="text-gray-600 text-xs mt-auto">
                        © {new Date().getFullYear()} Sumit Prasad.<br />All Rights Reserved.
                    </div>
                </div>

                {/* Column 2: Navigation */}
                <div className="col-span-1 flex flex-col gap-4">
                    <span className="text-gray-500 mb-2">Explore</span>
                    <Link to="/works/info" className="hover:text-gray-300 transition-colors">Selected Works</Link>
                    <Link to="/projects/info" className="hover:text-gray-300 transition-colors">Projects</Link>
                    <Link to="/interests/info" className="hover:text-gray-300 transition-colors">Interests</Link>
                    <Link to="/contact" className="hover:text-gray-300 transition-colors">Contact</Link>
                </div>

                {/* Column 3: Socials */}
                <div className="col-span-1 flex flex-col gap-4">
                    <span className="text-gray-500 mb-2">Socials</span>
                    <a href="https://www.instagram.com/_sumit_2853/" target="_blank" rel="noopener noreferrer" className="hover:text-gray-300 transition-colors">Instagram</a>
                    <a href="https://www.linkedin.com/in/sumitprasadwork/" target="_blank" rel="noopener noreferrer" className="hover:text-gray-300 transition-colors">LinkedIn</a>
                    <a href="https://github.com/WORTHOX" target="_blank" rel="noopener noreferrer" className="hover:text-gray-300 transition-colors">Github</a>
                </div>

                {/* Column 4: Context */}
                <div className="col-span-1 flex flex-col gap-4">
                    <span className="text-gray-500 mb-2">Manifesto</span>
                    <p className="text-gray-400 normal-case font-sans leading-relaxed text-xs">
                        "Your ideas deserve the right hands." <br /><br />
                        Crafting digital experiences that merge technical precision with artistic intuition.
                    </p>
                </div>
            </motion.div>

            {/* Background Texture Overlay */}
            <div className="absolute inset-0 opacity-10 pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')] mix-blend-overlay"></div>
        </footer>
    );
};

export default Footer;
