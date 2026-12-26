import { useEffect, useRef } from 'react';
import { FaArrowRight } from 'react-icons/fa';

export default function DocumentDialog({ isOpen, onClose, title, pdfUrl }) {
    const dialogRef = useRef(null);
    useEffect(() => {
        const dialog = dialogRef.current;
        if (isOpen && !dialog.open) dialog.showModal();
        else if (!isOpen && dialog.open) dialog.close();
        return () => { if (dialog.open) dialog.close(); };
    }, [isOpen]);
    return (
        <dialog ref={dialogRef} onCancel={onClose} onClick={e => { if (e.target === e.currentTarget) onClose(); }}
            aria-labelledby="document-title" className="m-auto p-0 w-[calc(100%-2rem)] max-w-5xl max-h-[90dvh] bg-[#0a0a0a] text-white border border-white/10 rounded-lg backdrop:bg-black/90">
            <div className={'flex flex-col ' + (pdfUrl ? 'h-[85dvh]' : '')}>
                <div className="flex justify-between items-start gap-3 p-4 border-b border-white/10">
                    <h2 id="document-title" className="text-xl font-bebas text-white tracking-wider">{title}</h2>
                    <div className="flex items-center flex-wrap justify-end gap-3">
                        {pdfUrl && <a href={pdfUrl} download="Sumit_Prasad_Resume.pdf" className="text-cyan-400 font-mono text-xs uppercase tracking-widest flex items-center gap-2">Download PDF <FaArrowRight /></a>}
                        <button type="button" onClick={onClose} autoFocus className="text-gray-400 hover:text-white transition-colors font-mono text-xs">[ CLOSE ]</button>
                    </div>
                </div>
                {pdfUrl ? <iframe src={isOpen ? pdfUrl : undefined} className="flex-1 w-full min-h-0" title="Resume viewer" /> : (
                    <div className="p-6 sm:p-10 space-y-5">
                        <p className="text-gray-300">This document is kept private to protect personal information. You can request verification directly.</p>
                        <a href={'mailto:sumitprasad.work@gmail.com?subject=' + encodeURIComponent('Verification request: ' + title)} className="inline-flex items-center gap-2 border border-cyan-500/30 px-4 py-3 font-mono text-xs uppercase tracking-widest text-cyan-400 hover:bg-cyan-500/10">Request verification <FaArrowRight /></a>
                    </div>
                )}
            </div>
        </dialog>
    );
}
