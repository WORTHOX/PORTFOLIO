import React from 'react';

const WatermarkOverlay = () => {
    return (
        <div className="absolute inset-0 z-50 pointer-events-none overflow-hidden flex flex-wrap content-center justify-center opacity-[0.03]">
            {Array.from({ length: 20 }).map((_, i) => (
                <div
                    key={i}
                    className="w-full text-center transform -rotate-45 text-4xl font-black text-white whitespace-nowrap py-12 select-none"
                    style={{ textShadow: "0 0 5px rgba(0,0,0,0.5)" }}
                >
                    SUMIT PRASAD • SUMIT PRASAD • SUMIT PRASAD
                </div>
            ))}
        </div>
    );
};

export default WatermarkOverlay;
