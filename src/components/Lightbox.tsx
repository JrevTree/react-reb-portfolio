import React, { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import type { CaseImage } from "../data/caseStudyImages";

interface LightboxProps {
    images: CaseImage[];
    startIndex: number;
    onClose: () => void;
}

const Lightbox: React.FC<LightboxProps> = ({ images, startIndex, onClose }) => {
    const [index, setIndex] = useState(startIndex);
    const closeRef = useRef<HTMLButtonElement>(null);
    const dialogRef = useRef<HTMLDivElement>(null);

    const prev = useCallback(() => setIndex(i => (i - 1 + images.length) % images.length), [images.length]);
    const next = useCallback(() => setIndex(i => (i + 1) % images.length), [images.length]);

    useEffect(() => {
        const opener = document.activeElement as HTMLElement | null;
        closeRef.current?.focus();
        const prevOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";

        const onKey = (e: KeyboardEvent) => {
            if (e.key === "Escape") onClose();
            else if (e.key === "ArrowLeft") prev();
            else if (e.key === "ArrowRight") next();
            else if (e.key === "Tab" && dialogRef.current) {
                // keep focus inside the dialog
                const focusable = dialogRef.current.querySelectorAll<HTMLElement>("button");
                const first = focusable[0];
                const last = focusable[focusable.length - 1];
                if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
                else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
            }
        };
        document.addEventListener("keydown", onKey);
        return () => {
            document.removeEventListener("keydown", onKey);
            document.body.style.overflow = prevOverflow;
            opener?.focus();
        };
    }, [onClose, prev, next]);

    const current = images[index];
    const navBtn = "absolute top-1/2 -translate-y-1/2 w-10 h-10 md:w-12 md:h-12 !p-0 rounded-full !bg-orange-600 hover:!bg-orange-500 hover:!border-transparent text-white text-[24px] leading-none flex items-center justify-center opacity-90 hover:opacity-100 focus-visible:opacity-100 focus-visible:outline-2 focus-visible:outline-white transition-opacity cursor-pointer";

    return createPortal(
        <div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-label="Image viewer"
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-3 md:p-6"
            onClick={onClose}
        >
            <button ref={closeRef} type="button" aria-label="Close" onClick={onClose}
                className="absolute top-4 right-4 w-10 h-10 !p-0 rounded-full !bg-orange-600 hover:!bg-orange-500 hover:!border-transparent text-white text-[20px] leading-none opacity-90 hover:opacity-100 focus-visible:opacity-100 focus-visible:outline-2 focus-visible:outline-white cursor-pointer">
                ✕
            </button>

            {images.length > 1 && (
                <button type="button" aria-label="Previous image" onClick={e => { e.stopPropagation(); prev(); }} className={`${navBtn} left-2 md:left-4`}>‹</button>
            )}

            <figure className="flex flex-col items-center max-w-[1100px] max-h-full" onClick={e => e.stopPropagation()}>
                <img src={current.src} alt={current.caption ?? "Enlarged image"} className="max-w-full max-h-[78vh] object-contain rounded-lg bg-white" />
                <figcaption className="mt-4 text-[14px] text-white/90 text-center max-w-[640px]">
                    {current.caption}
                    {images.length > 1 && (
                        <span className={`block text-white/60 ${current.caption ? "mt-1" : ""}`}>{index + 1} / {images.length}</span>
                    )}
                </figcaption>
            </figure>

            {images.length > 1 && (
                <button type="button" aria-label="Next image" onClick={e => { e.stopPropagation(); next(); }} className={`${navBtn} right-2 md:right-4`}>›</button>
            )}
        </div>,
        document.body
    );
};

export default Lightbox;
