import React, { useMemo, useRef, useState, useEffect } from "react";
import { cn } from "../lib/utils";

export const BackgroundRippleEffect = () => {
    const [clickedCell, setClickedCell] = useState(null);
    const [hoveredCell, setHoveredCell] = useState(null);
    const [gridSize, setGridSize] = useState({ rows: 20, cols: 30 });
    const ref = useRef(null);

    const cellSize = 50; // Slightly smaller cells for denser grid

    // Calculate rows and cols to fill the entire viewport
    useEffect(() => {
        const updateGridSize = () => {
            const rows = Math.ceil(window.innerHeight / cellSize) + 2;
            const cols = Math.ceil(window.innerWidth / cellSize) + 2;
            setGridSize({ rows, cols });
        };

        updateGridSize();
        window.addEventListener('resize', updateGridSize);
        return () => window.removeEventListener('resize', updateGridSize);
    }, []);

    const cells = useMemo(() =>
        Array.from({ length: gridSize.rows * gridSize.cols }, (_, idx) => idx),
        [gridSize.rows, gridSize.cols]
    );

    const gridStyle = {
        display: "grid",
        gridTemplateColumns: `repeat(${gridSize.cols}, ${cellSize}px)`,
        gridTemplateRows: `repeat(${gridSize.rows}, ${cellSize}px)`,
    };

    return (
        <div
            ref={ref}
            className="fixed inset-0 h-full w-full bg-[#050505] overflow-hidden -z-10">

            {/* Full-page Grid */}
            <div className="absolute inset-0 flex items-start justify-start">
                <div className="relative" style={gridStyle}>
                    {cells.map((idx) => {
                        const rowIdx = Math.floor(idx / gridSize.cols);
                        const colIdx = idx % gridSize.cols;

                        // Ripple Logic
                        const distance = clickedCell
                            ? Math.hypot(clickedCell.row - rowIdx, clickedCell.col - colIdx)
                            : 0;
                        const delay = clickedCell ? Math.max(0, distance * 50) : 0;
                        const duration = 400 + distance * 50;

                        const isHovered = hoveredCell && hoveredCell.row === rowIdx && hoveredCell.col === colIdx;

                        const style = clickedCell
                            ? {
                                "--delay": `${delay}ms`,
                                "--duration": `${duration}ms`,
                            }
                            : {};

                        return (
                            <div
                                key={idx}
                                className={cn(
                                    "cell relative border-[0.5px] border-[#1a1a1a] transition-colors duration-300 will-change-transform",
                                    clickedCell && "animate-cell-ripple [animation-fill-mode:none]"
                                )}
                                style={{
                                    backgroundColor: isHovered
                                        ? "rgba(0, 243, 255, 0.15)"
                                        : clickedCell && distance < 15
                                            ? `rgba(0, 243, 255, ${Math.max(0.3 - distance * 0.02, 0)})`
                                            : "transparent",
                                    borderColor: isHovered ? "rgba(0, 243, 255, 0.3)" : undefined,
                                    ...style,
                                }}
                                onMouseEnter={() => setHoveredCell({ row: rowIdx, col: colIdx })}
                                onMouseLeave={() => setHoveredCell(null)}
                                onClick={() => {
                                    setClickedCell({ row: rowIdx, col: colIdx });
                                }}
                            />
                        );
                    })}
                </div>
            </div>

            {/* Vignette / Spotlight */}
            <div className="pointer-events-none absolute inset-0 bg-black [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)]" />

            {/* Scanline Overlay (Optional, subtle noise) */}
            <div className="pointer-events-none absolute inset-0 opacity-[0.03] bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
        </div>
    );
};
