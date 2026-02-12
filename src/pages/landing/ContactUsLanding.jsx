import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaPaperPlane, FaCheck } from 'react-icons/fa';
import L5aBg from '../../assets/images/backgrounds/L5a.jpg';
import ContactPP from '../../assets/images/ContactPP.png';

export default function ContactUsLanding() {
    const [formState, setFormState] = useState({
        name: '',
        email: '',
        organization: '',
        serviceNeed: '',
        message: ''
    });

    const [isSending, setIsSending] = useState(false);
    const [sendError, setSendError] = useState(null);
    const [sendSuccess, setSendSuccess] = useState(false);

    const handleChange = (e) => {
        setFormState({ ...formState, [e.target.name]: e.target.value });
        if (sendError) setSendError(null);
        if (sendSuccess) setSendSuccess(false);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSending(true);
        setSendError(null);
        setSendSuccess(false);

        try {
            const response = await fetch("https://formsubmit.co/ajax/sumitprasad.work@gmail.com", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Accept": "application/json"
                },
                body: JSON.stringify({
                    name: formState.name,
                    email: formState.email,
                    organization: formState.organization,
                    project_type: formState.serviceNeed,
                    message: formState.message,
                    _subject: `New Portfolio Message from ${formState.name}`,
                    _template: "table"
                })
            });

            if (response.ok) {
                setSendSuccess(true);
                setFormState({ name: '', email: '', organization: '', serviceNeed: '', message: '' });
            } else {
                throw new Error("Form submission failed");
            }
        } catch (error) {
            console.error('Submission Error:', error);
            setSendError('Failed to send message. Please try again or email sumitprasad.work@gmail.com directly.');
        } finally {
            setIsSending(false);
        }
    };

    return (
        <div className="relative min-h-screen bg-[#050505] text-white selection:bg-cyan-500/30 overflow-y-auto flex flex-col">
            {/* Background Image L5a - Fixed & Parallax-like */}
            <div className="fixed inset-0 z-0">
                <img
                    src={L5aBg}
                    alt="Background"
                    className="w-full h-full object-cover scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-br from-[#050505] via-[#050505]/60 to-transparent"></div>
                <div className="absolute inset-0 opacity-[0.03] bg-[url('https://grainy-gradients.vercel.app/noise.svg')] mix-blend-overlay"></div>
            </div>

            {/* Main Content Container - Allowed to grow naturally */}
            <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12 flex flex-col justify-center py-20">
                {/* 
                   GRID FIX: Removed 'items-center'. 
                   Now columns stretch/align to top by default.
                   This allows exact alignment of left content top with form content top.
                */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16">

                    {/* 
                       Left Column: 
                       - justify-between: Pushes footer to bottom.
                       - pt-8 md:pt-12: Matches the padding of the Form Container (p-8 md:p-12).
                       - This ensures "Sumit Prasad" aligns horizontally with "01. Who are you?"
                    */}
                    <div className="lg:col-span-5 flex flex-col justify-between pt-8 md:pt-12 pb-2">
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8 }}
                            className="space-y-6"
                        >
                            {/* Profile / Avatar Section */}
                            <div className="flex items-center gap-5">
                                <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-white/10 p-1">
                                    <img
                                        src={ContactPP}
                                        alt="Sumit"
                                        className="w-full h-full rounded-full object-cover bg-gray-800"
                                        onError={(e) => { e.target.src = 'https://ui-avatars.com/api/?name=Sumit+Prasad&background=0D8ABC&color=fff'; }}
                                    />
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold">Sumit Prasad</h3>
                                    <p className="text-sm text-gray-400 font-mono">Data Analyst & Data Scientist</p>
                                </div>
                            </div>

                            <h1 className="text-5xl md:text-7xl font-bebas leading-[0.9]">
                                Let's Start <br />
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">
                                    A Project Together
                                </span>
                            </h1>

                            <p className="text-gray-400 text-lg leading-relaxed max-w-md font-sans border-l-2 border-white/10 pl-6">
                                I help organizations decode their data to drive growth, optimize performance, and build intelligent systems.
                            </p>
                        </motion.div>

                        {/* Contact Info Footer (Left Side) - Pushed to bottom */}
                        <div className="space-y-4">
                            <div>
                                <p className="text-[10px] uppercase tracking-widest text-gray-500 mb-1">Email</p>
                                <a href="mailto:sumitprasad.work@gmail.com" className="text-lg hover:text-cyan-400 transition-colors">sumitprasad.work@gmail.com</a>
                            </div>
                            <div className="hidden md:block">
                                <p className="text-[10px] uppercase tracking-widest text-gray-500 mb-1">Socials</p>
                                <div className="flex gap-4 text-sm font-mono text-gray-400">
                                    <a href="https://www.linkedin.com/in/sumitprasadwork/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">LinkedIn</a>
                                    <a href="https://github.com/WORTHOX" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">GitHub</a>
                                    <a href="https://www.instagram.com/_sumit_2853/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Instagram</a>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Column: The Form - Full Height Stretch */}
                    <div className="lg:col-span-7 flex flex-col justify-center">
                        <motion.form
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2, duration: 0.8 }}
                            onSubmit={handleSubmit}
                            className="w-full bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 md:p-12 flex flex-col shadow-[0_0_50px_rgba(0,0,0,0.3)]"
                        >
                            <div className="space-y-6 flex-grow flex flex-col">
                                {/* 01 Identity */}
                                <div className="space-y-5">
                                    <h4 className="text-xs font-mono uppercase tracking-widest text-gray-500 mb-4 border-b border-white/10 pb-2">01. Who are you?</h4>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                        <div className="space-y-2">
                                            <label className="text-sm text-gray-400 ml-1">Your Name</label>
                                            <input
                                                type="text"
                                                name="name"
                                                value={formState.name}
                                                onChange={handleChange}
                                                placeholder="John Doe *"
                                                required
                                                className="w-full bg-black/20 border-b border-white/20 rounded-t-lg px-4 py-3 focus:outline-none focus:border-cyan-500/50 focus:bg-white/[0.02] transition-colors duration-300 text-white placeholder-gray-600"
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-sm text-gray-400 ml-1">Your Email</label>
                                            <input
                                                type="email"
                                                name="email"
                                                value={formState.email}
                                                onChange={handleChange}
                                                placeholder="john@doe.com *"
                                                required
                                                className="w-full bg-black/20 border-b border-white/20 rounded-t-lg px-4 py-3 focus:outline-none focus:border-cyan-500/50 focus:bg-white/[0.02] transition-colors duration-300 text-white placeholder-gray-600"
                                            />
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm text-gray-400 ml-1">Organization (Optional)</label>
                                        <input
                                            type="text"
                                            name="organization"
                                            value={formState.organization}
                                            onChange={handleChange}
                                            placeholder="Company Ltd."
                                            className="w-full bg-black/20 border-b border-white/20 rounded-t-lg px-4 py-3 focus:outline-none focus:border-cyan-500/50 focus:bg-white/[0.02] transition-colors duration-300 text-white placeholder-gray-600"
                                        />
                                    </div>
                                </div>

                                {/* 02 Services */}
                                <div className="space-y-5">
                                    <h4 className="text-xs font-mono uppercase tracking-widest text-gray-500 mb-4 border-b border-white/10 pb-2">02. What do you need?</h4>
                                    <div className="space-y-2">
                                        <label className="text-sm text-gray-400 ml-1">Service or Project Type</label>
                                        <input
                                            type="text"
                                            name="serviceNeed"
                                            value={formState.serviceNeed}
                                            onChange={handleChange}
                                            placeholder="e.g. Data Visualization, ML Model Development..."
                                            required
                                            className="w-full bg-black/20 border-b border-white/20 rounded-t-lg px-4 py-3 focus:outline-none focus:border-cyan-500/50 focus:bg-white/[0.02] transition-colors duration-300 text-white placeholder-gray-600"
                                        />
                                    </div>
                                </div>

                                {/* 03 Message - Expanded to Rows 6 */}
                                <div className="space-y-5 pb-2 flex-grow flex flex-col">
                                    <h4 className="text-xs font-mono uppercase tracking-widest text-gray-500 mb-4 border-b border-white/10 pb-2">03. Your Message</h4>
                                    <textarea
                                        name="message"
                                        value={formState.message}
                                        onChange={handleChange}
                                        rows="6"
                                        style={{ minHeight: '150px' }}
                                        placeholder="Tell me about your project, goals, and timeline..."
                                        className="w-full bg-black/20 border-b border-white/20 rounded-t-lg px-4 py-3 focus:outline-none focus:border-cyan-500/50 focus:bg-white/[0.02] transition-colors duration-300 text-white placeholder-gray-600 resize-none h-full"
                                    ></textarea>
                                </div>
                            </div>

                            {/* Status Messages */}
                            <AnimatePresence>
                                {sendSuccess && (
                                    <motion.div
                                        initial={{ opacity: 0, height: 0 }}
                                        animate={{ opacity: 1, height: 'auto' }}
                                        exit={{ opacity: 0, height: 0 }}
                                        className="mb-4 p-4 bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 rounded-lg text-sm flex items-center gap-3"
                                    >
                                        <FaCheck className="flex-shrink-0" /> Your message has been sent successfully! I'll get back to you soon.
                                    </motion.div>
                                )}
                                {sendError && (
                                    <motion.div
                                        initial={{ opacity: 0, height: 0 }}
                                        animate={{ opacity: 1, height: 'auto' }}
                                        exit={{ opacity: 0, height: 0 }}
                                        className="mb-4 p-4 bg-rose-500/10 border border-rose-500/20 text-rose-400 rounded-lg text-sm"
                                    >
                                        {sendError}
                                    </motion.div>
                                )}
                            </AnimatePresence>

                            {/* Submit Action - Pushed Down with PT-10 */}
                            <div className="pt-10 mt-auto border-t border-white/10 flex justify-end">
                                <button
                                    type="submit"
                                    disabled={isSending}
                                    className={`group relative px-6 py-2 bg-white text-black font-bold uppercase tracking-widest text-xs rounded-lg overflow-hidden transition-all hover:bg-gray-100 hover:scale-[1.01] hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed`}
                                >
                                    <span className="relative z-10 flex items-center justify-center gap-2">
                                        {isSending ? 'Sending...' : 'Send Message'}
                                        {!isSending && <FaPaperPlane className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />}
                                    </span>
                                </button>
                            </div>

                        </motion.form>
                    </div>

                </div>
            </div>
        </div>
    );
}
