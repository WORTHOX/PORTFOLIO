import React from 'react';

const WatermarkOverlay = () => {
    return (
        <div className="absolute inset-0 z-50 pointer-events-none overflow-hidden flex items-center justify-center select-none">
            {/* Tiled Pattern - More visible */}
            <div className="absolute inset-0 opacity-[0.07] flex flex-wrap content-center justify-center gap-32 p-10 rotate-12 scale-150">
                {Array.from({ length: 20 }).map((_, i) => (
                    <span key={i} className="text-white font-mono text-sm font-bold uppercase tracking-[0.3em] whitespace-nowrap">
                        Sumit Prasad • Portfolio
                    </span>
                ))}
            </div>

            {/* Central Stamp - Thicker */}
            <div className="relative border-4 border-white/20 p-8 rounded-lg -rotate-12 backdrop-blur-[2px]">
                <div className="absolute inset-0 border border-white/30 m-1"></div>
                <div className="text-center">
                    <h2 className="text-4xl md:text-6xl font-black text-white/20 tracking-tighter uppercase mb-2 drop-shadow-lg">
                        CONFIDENTIAL
                    </h2>
                    <p className="text-white/40 font-mono text-xs md:text-sm font-bold uppercase tracking-[0.5em]">
                        Do Not Distribute
                    </p>
                </div>
            </div>
        </div>
    );
};

export default WatermarkOverlay;
