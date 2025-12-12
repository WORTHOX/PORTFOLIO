import React from "react";
import { motion } from "framer-motion";
import { BackgroundRippleEffect } from "../../components/BackgroundRippleEffect";

export default function ContactUsLanding() {
    return (
        <div className="relative min-h-screen overflow-hidden">
            <BackgroundRippleEffect />

            <section className="h-full flex flex-col items-center justify-center pt-0 w-full relative z-10">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1.2, ease: "circOut" }}
                    className="text-center px-4 max-w-4xl"
                >
                    <div className="mb-4">
                        <span className="text-xs md:text-sm font-mono text-[var(--color-neon-cyan)] tracking-[0.2em] uppercase opacity-80">
                            Communication Channel // Open
                        </span>
                    </div>

                    <h1 className="text-6xl md:text-9xl font-bebas uppercase mb-6 text-white tracking-wider">
                        Get In Touch
                    </h1>

                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.5, duration: 1 }}
                        className="text-lg md:text-2xl text-gray-400 mb-12 font-sans"
                    >
                        Have a project in mind or just want to chat?
                        <br className="hidden md:block" />
                        I'd love to hear from you.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.8, duration: 0.8 }}
                        className="flex flex-col gap-6 items-center"
                    >
                        {/* Email */}
                        <a
                            href="mailto:sumitpdgaya1984@gmail.com"
                            className="group relative inline-flex items-center gap-3 px-8 py-4 border border-[var(--color-neon-purple)] rounded-sm bg-[rgba(153,51,255,0.05)] backdrop-blur-sm hover:bg-[rgba(153,51,255,0.15)] transition-all duration-300"
                        >
                            <span className="text-sm md:text-base font-mono text-[var(--color-neon-purple)]">
                                sumitpdgaya1984@gmail.com
                            </span>
                            <svg className="w-5 h-5 text-[var(--color-neon-purple)] group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                            </svg>
                        </a>

                        {/* Social Links */}
                        <div className="flex gap-6 mt-4">
                            <motion.a
                                href="#"
                                whileHover={{ scale: 1.1 }}
                                className="text-gray-500 hover:text-[var(--color-neon-cyan)] transition-colors"
                            >
                                <span className="text-sm font-mono">LinkedIn</span>
                            </motion.a>
                            <motion.a
                                href="#"
                                whileHover={{ scale: 1.1 }}
                                className="text-gray-500 hover:text-[var(--color-neon-cyan)] transition-colors"
                            >
                                <span className="text-sm font-mono">GitHub</span>
                            </motion.a>
                            <motion.a
                                href="#"
                                whileHover={{ scale: 1.1 }}
                                className="text-gray-500 hover:text-[var(--color-neon-cyan)] transition-colors"
                            >
                                <span className="text-sm font-mono">Twitter</span>
                            </motion.a>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 1.2 }}
                        className="mt-16"
                    >
                        <button
                            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                            className="inline-flex items-center gap-2 px-4 py-2 border border-gray-700 rounded-sm bg-[rgba(255,255,255,0.02)] backdrop-blur-sm hover:border-gray-500 transition-colors"
                        >
                            <span className="text-xs font-mono text-gray-500">Back to Top</span>
                            <span className="text-gray-500">↑</span>
                        </button>
                    </motion.div>
                </motion.div>
            </section>
        </div>
    );
}
