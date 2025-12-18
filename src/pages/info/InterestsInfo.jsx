import React from 'react';
import ScrollToNext from '../../components/ScrollToNext';
import Footer from '../../components/Footer';
import { motion } from 'framer-motion';
import { FaMusic, FaUsers, FaLightbulb, FaHeart } from 'react-icons/fa';
import L4fBg from '../../assets/images/backgrounds/L4f.jpg';

const SectionTitle = ({ children }) => (
    <h2 className="text-2xl md:text-3xl font-bebas tracking-wider text-white mb-8 flex items-center gap-3">
        {children}
        <span className="flex-grow h-[1px] bg-gradient-to-r from-[var(--color-neon-cyan)] to-transparent opacity-50"></span>
    </h2>
);

// Helper Component
const InterestCard = ({ icon, title, description }) => (
    <motion.div
        whileHover={{ scale: 1.02 }}
        className="bg-[#0a0a0a]/80 backdrop-blur-sm border border-[#222] p-6 rounded-xl hover:border-[var(--color-neon-cyan)] transition-colors h-full"
    >
        <div className="text-[var(--color-neon-purple)] text-2xl mb-4">{icon}</div>
        <h3 className="text-xl font-bold text-white mb-2">{title}</h3>
        <p className="text-gray-400 text-sm leading-relaxed">{description}</p>
    </motion.div>
);

export default function InterestsInfo() {
    return (
        <div className="min-h-screen bg-[#050505] text-white px-4 md:px-8 py-24 relative z-10 w-full overflow-hidden">
            {/* Background Image L4f - Fixed behind everything */}
            <div className="fixed inset-0 z-[-1]">
                <img
                    src={L4fBg}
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
                    <div className="mb-16">
                        <h1 className="text-4xl md:text-6xl font-bebas mb-4 text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400">
                            Beyond Code
                        </h1>
                        <p className="text-lg text-gray-400 max-w-2xl font-sans leading-relaxed">
                            While technology drives my career, these passions drive my spirit. They keep me grounded, creative, and constantly learning.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-20">
                        <InterestCard
                            icon={<FaMusic />}
                            title="Music & Performance"
                            description="Active participant in college musical events as a keyboard player. Music teaches me rhythm, harmony, and the importance of synchronization—skills that surprisingly translate well to coding!"
                        />
                        <InterestCard
                            icon={<FaUsers />}
                            title="Community & Events"
                            description="I thrive in collaborative environments. Whether organizing tech fests or participating in hackathons, I love the energy of people coming together to build and create."
                        />
                        <InterestCard
                            icon={<FaLightbulb />}
                            title="Problem Solving"
                            description="Beyond algorithms, I enjoy solving real-world puzzles. Finding efficient, elegant solutions to everyday challenges is a mindset I carry everywhere."
                        />
                        <InterestCard
                            icon={<FaHeart />}
                            title="Continuous Learning"
                            description="The tech landscape changes daily. I'm passionate about staying curious, whether it's exploring a new AI model or learning a new instrument."
                        />
                    </div>

                </motion.div>
            </div>

            <Footer />
            <ScrollToNext nextPath="/" nextName="Home" />
        </div>
    );
}
