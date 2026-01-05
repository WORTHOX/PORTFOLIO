import React from 'react';

const WatermarkOverlay = () => {
    // Create a grid of text for the watermark
    const rows = Array.from({ length: 10 });
    const cols = Array.from({ length: 6 });

    return (
        <div className="absolute inset-0 z-50 pointer-events-none overflow-hidden flex flex-col justify-between p-4 select-none">
            {rows.map((_, r) => (
                <div key={r} className="flex justify-between opacity-20 whitespace-nowrap">
                    {cols.map((_, c) => (
                        <span
                            key={c}
                            className="text-gray-500 font-black text-2xl uppercase tracking-[0.5em] -rotate-12 transform mx-8"
                            style={{ textShadow: '0 0 5px rgba(0,0,0,0.5)' }}
                        >
                            Sumit Prasad • Confidential
                        </span>
                    ))}
                </div>
            ))}

            {/* Diagonal massive overlay */}
            <div className="absolute inset-0 flex items-center justify-center opacity-[0.03]">
                <h1 className="text-[10vw] font-black text-white -rotate-45 whitespace-nowrap">
                    PREVIEW ONLY • DO NOT COPY
                </h1>
            </div>
        </div>
    );
};

export default WatermarkOverlay;
