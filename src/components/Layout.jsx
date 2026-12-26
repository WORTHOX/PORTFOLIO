import React from "react";

import { Link, useLocation, useNavigate } from "react-router-dom";
import { motion as Motion, useScroll, useMotionValueEvent } from "framer-motion";
import FadeContent from "./FadeContent";
import { isCompactScreen } from "../mobileLanding";

export default function Layout({ children, isLoading, hasLandingIntroPlayed }) {
    const location = useLocation();
    const navigate = useNavigate();
    const [hidden, setHidden] = React.useState(false);
    const { scrollY } = useScroll();

    useMotionValueEvent(scrollY, "change", (latest) => {
        const previous = scrollY.getPrevious();
        if (latest > previous && latest > 50) {
            setHidden(true);
        } else {
            setHidden(false);
        }
    });

    // Check if current page is an Info page
    const isInfoPage = location.pathname.includes('/info');
    const compact = isCompactScreen();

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

    // Hide navigation on loading (only).
    // Note: We now control Bottom Nav visibility separately.
    const showNav = !isLoading;

    // Determine navbar text color based on page
    const isDarkPage = true;
    const navTextColor = isDarkPage ? 'text-white' : 'text-black';
    const navHoverColor = isDarkPage ? 'hover:text-gray-300' : 'hover:text-gray-600';


    return (
        <div className="relative min-h-screen">

            {/* Top Navigation - Visible even on Info pages */}
            {showNav && (
                <Motion.nav
                    variants={{
                        visible: { y: 0 },
                        hidden: { y: "-100%" },
                    }}
                    animate={isInfoPage && hidden && !compact ? "hidden" : "visible"}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-4 sm:px-8 py-4 sm:py-6 pointer-events-none ${compact && isInfoPage ? "compact-detail-nav" : ""}`}
                >
                    {/* LEFT SIDE: Name or Return Button */}
                    <div className="flex items-center gap-2 sm:gap-4 pointer-events-auto min-w-0">
                        {/* Standard Name Logic */}
                        {(location.pathname === '/') ? (
                            !hasLandingIntroPlayed ? (
                                <FadeContent
                                    blur={true}
                                    duration={0}
                                    initialOpacity={0}
                                    delay={0}
                                    disappearAfter={1500}
                                    disappearDuration={500}
                                    className={`text-xl sm:text-2xl font-bebas tracking-wider whitespace-nowrap ${navTextColor}`}
                                >
                                    <Link to="/" reloadDocument={compact} className="inline-flex min-h-11 items-center">Sumit Prasad</Link>
                                </FadeContent>
                            ) : (
                                // Invisible placeholder to keep alignment
                                <div className={`text-xl sm:text-2xl font-bebas tracking-wider whitespace-nowrap text-transparent select-none pointer-events-none`}>
                                    Sumit Prasad
                                </div>
                            )
                        ) : (
                            <div className={`text-xl sm:text-2xl font-bebas tracking-wider whitespace-nowrap ${navTextColor}`}>
                                <Link to="/" reloadDocument={compact} className="inline-flex min-h-11 items-center">Sumit Prasad</Link>
                            </div>
                        )}

                        {/* Return Button for Info Pages - Right side of Name */}
                        {isInfoPage && (
                            <button
                                onClick={() => {
                                    const parentPath = location.pathname.replace('/info', '').replace('/home', '/');
                                    const target = parentPath === '' ? '/' : parentPath;
                                    navigate(target, { state: { reverseAnimation: true } });
                                }}
                                className={`group min-h-11 flex flex-col items-start justify-center ml-1 sm:ml-4 text-[9px] sm:text-[10px] font-mono tracking-widest uppercase ${navTextColor} opacity-60 hover:opacity-100 transition-opacity leading-tight text-left`}
                            >
                                <span className="opacity-70">Return to</span>
                                <span className="font-bold border-b border-transparent group-hover:border-current transition-all">
                                    {location.pathname.includes('home') ? 'Home' :
                                        location.pathname.includes('works') ? 'Works' :
                                            location.pathname.includes('projects') ? 'Projects' :
                                                location.pathname.includes('interests') ? 'Interests' : 'Page'}
                                </span>
                            </button>
                        )}
                    </div>

                    {/* RIGHT SIDE: Contact Link */}
                    <Link
                        to="/contact"
                        className={`flex min-h-11 items-center gap-1 sm:gap-2 text-[11px] sm:text-sm uppercase tracking-wider whitespace-nowrap ${navTextColor} ${navHoverColor} transition-colors pointer-events-auto`}
                    >
                        Contact Us
                        <span>→</span>
                    </Link>
                </Motion.nav>
            )}

            {/* Page Content */}
            {children}

            {/* Bottom Navigation - Hidden on Info pages and Contact page */}
            {showNav && !isInfoPage && currentIndex >= 0 && (
                <nav aria-label="Portfolio navigation" className="fixed bottom-4 sm:bottom-8 left-1/2 -translate-x-1/2 z-50 w-max max-w-[calc(100vw-16px)]">
                    <div className="flex items-center gap-0.5 sm:gap-1 bg-black/20 backdrop-blur-md rounded-full px-1 sm:px-6 py-1.5 sm:py-3 border border-white/10">
                        <button
                            onClick={handlePrev} aria-label="Previous section"
                            className="p-2 sm:p-2 shrink-0 min-h-10 hover:bg-white/10 rounded-full transition-colors"
                        >
                            <span className="text-white">&lt;</span>
                        </button>

                        <div className="flex flex-1 min-w-0 items-center justify-between gap-2 sm:gap-6 px-1 sm:px-4">
                            <Link
                                to="/"
                                className={`text-[10px] sm:text-xs uppercase tracking-wider transition-colors ${location.pathname === '/' ? 'text-white font-bold' : 'text-gray-300 hover:text-white'}`}
                            >
                                Home
                            </Link>
                            <Link
                                to="/works"
                                className={`text-[10px] sm:text-xs uppercase tracking-wider transition-colors ${location.pathname === '/works' ? 'text-white font-bold' : 'text-gray-300 hover:text-white'}`}
                            >
                                Works
                            </Link>
                            <Link
                                to="/projects"
                                className={`text-[10px] sm:text-xs uppercase tracking-wider transition-colors ${location.pathname === '/projects' ? 'text-white font-bold' : 'text-gray-300 hover:text-white'}`}
                            >
                                Projects
                            </Link>
                            <Link
                                to="/interests"
                                className={`text-[10px] sm:text-xs uppercase tracking-wider transition-colors ${location.pathname === '/interests' ? 'text-white font-bold' : 'text-gray-300 hover:text-white'}`}
                            >
                                Interests
                            </Link>
                        </div>

                        <button
                            onClick={handleNext} aria-label="Next section"
                            className="p-2 sm:p-2 shrink-0 min-h-10 hover:bg-white/10 rounded-full transition-colors"
                        >
                            <span className="text-white">&gt;</span>
                        </button>
                    </div>
                </nav>
            )}
        </div>
    );
}
