import React from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import FadeContent from "./FadeContent";

export default function Layout({ children, isLoading, hasLandingIntroPlayed }) {
    const location = useLocation();
    const navigate = useNavigate();

    // Check if current page is an Info page
    const isInfoPage = location.pathname.includes('/info');

    const routes = ['/', '/works', '/projects', '/interests'];
    const currentIndex = routes.indexOf(location.pathname);

    const handlePrev = () => {
        const prevIndex = (currentIndex - 1 + routes.length) % routes.length;
        navigate(routes[prevIndex]);
    };

    const handleNext = () => {
        const nextIndex = (currentIndex + 1) % routes.length;
        navigate(routes[nextIndex]);
    };

    // Hide navigation on loading OR on Info pages
    const showNav = !isLoading && !isInfoPage;

    // Determine navbar text color based on page
    const isDarkPage = location.pathname === '/' || location.pathname === '/contact' || location.pathname === '/projects' || location.pathname === '/interests' || location.pathname === '/works';
    const navTextColor = isDarkPage ? 'text-white' : 'text-black';
    const navHoverColor = isDarkPage ? 'hover:text-gray-300' : 'hover:text-gray-600';
    const navLineColor = isDarkPage ? 'bg-white' : 'bg-black';

    return (
        <div className="relative min-h-screen">
            {/* Top Navigation - Hidden during preloader AND on Info pages */}
            {showNav && (
                <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-6 pointer-events-none">
                    {/* 
                        Use FadeContent to handle the fade-out logic.
                        1. Appear instantly (duration 0, delay 0)
                        2. Disappear after 1.5s (to match Hero transition start)
                        3. Only vanish on Home/Playground pages
                    */}
                    {(location.pathname === '/') ? (
                        // If we have already played the landing intro, don't show the navbar name on Home
                        // because the Hero content name "Sumit Prasad" is already visible.
                        !hasLandingIntroPlayed ? (
                            <FadeContent
                                blur={true}
                                duration={0} // Appear instantly
                                initialOpacity={0}
                                delay={0}
                                disappearAfter={1500} // Wait 1.5s
                                disappearDuration={500} // Then fade out
                                className={`text-2xl font-bebas tracking-wider ${navTextColor} pointer-events-auto`}
                            >
                                <Link to="/">Sumit Prasad</Link>
                            </FadeContent>
                        ) : (
                            // Placeholder to keep "Contact Us" on the right when name is hidden
                            <div className={`text-2xl font-bebas tracking-wider text-transparent select-none pointer-events-none`}>
                                Sumit Prasad
                            </div>
                        )
                    ) : (
                        <div className={`text-2xl font-bebas tracking-wider ${navTextColor} pointer-events-auto`}>
                            <Link to="/">Sumit Prasad</Link>
                        </div>
                    )}

                    <Link
                        to="/contact"
                        className={`flex items-center gap-2 text-sm uppercase tracking-wider ${navTextColor} ${navHoverColor} transition-colors pointer-events-auto`}
                    >
                        Contact Us
                        <span>→</span>
                    </Link>
                </nav>
            )}

            {/* Page Content */}
            {children}

            {/* Bottom Navigation - Hidden during preloader AND on Info pages */}
            {showNav && (
                <nav className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50">
                    <div className="flex items-center gap-1 bg-black/20 backdrop-blur-md rounded-full px-6 py-3 border border-white/10">
                        <button
                            onClick={handlePrev}
                            className="p-2 hover:bg-white/10 rounded-full transition-colors"
                        >
                            <span className="text-white">&lt;</span>
                        </button>

                        <div className="flex items-center gap-6 px-4">
                            <Link
                                to="/"
                                className={`text-xs uppercase tracking-wider transition-colors ${location.pathname === '/' ? 'text-white font-bold' : 'text-gray-300 hover:text-white'}`}
                            >
                                Home
                            </Link>
                            <Link
                                to="/works"
                                className={`text-xs uppercase tracking-wider transition-colors ${location.pathname === '/works' ? 'text-white font-bold' : 'text-gray-300 hover:text-white'}`}
                            >
                                Works
                            </Link>
                            <Link
                                to="/projects"
                                className={`text-xs uppercase tracking-wider transition-colors ${location.pathname === '/projects' ? 'text-white font-bold' : 'text-gray-300 hover:text-white'}`}
                            >
                                Projects
                            </Link>
                            <Link
                                to="/interests"
                                className={`text-xs uppercase tracking-wider transition-colors ${location.pathname === '/interests' ? 'text-white font-bold' : 'text-gray-300 hover:text-white'}`}
                            >
                                Interests
                            </Link>
                        </div>

                        <button
                            onClick={handleNext}
                            className="p-2 hover:bg-white/10 rounded-full transition-colors"
                        >
                            <span className="text-white">&gt;</span>
                        </button>
                    </div>
                </nav>
            )}
        </div>
    );
}
