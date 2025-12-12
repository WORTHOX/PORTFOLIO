import React, { useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';

export default function ScrollToNext({ nextPath, nextName }) {
    const containerRef = useRef(null);
    const navigate = useNavigate();
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end end"]
    });

    const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [0, 1, 1]);

    useEffect(() => {
        const unsubscribe = scrollYProgress.on("change", (value) => {
            if (value > 0.99) {  // Changed from 0.9 to 0.99 - requires almost complete scroll
                navigate(nextPath);
            }
        });

        return () => unsubscribe();
    }, [scrollYProgress, navigate, nextPath]);

    return (
        <motion.div
            ref={containerRef}
            style={{ opacity }}
            className="h-screen flex items-center justify-center">
            <div className="text-center">
                <motion.div
                    animate={{ y: [0, 10, 0] }}
                    transition={{ repeat: Infinity, duration: 2 }}
                    className="text-sm text-gray-500 uppercase tracking-widest">
                    Scroll to {nextName} ↓
                </motion.div>
            </div>
        </motion.div>
    );
}
