import React, { useState } from "react";
import Slider from "react-slick";
import type { CaseImage } from "../data/caseStudyImages";
import Lightbox from "./Lightbox";

interface ImageCarouselProps {
    images: CaseImage[];
    interval?: number; // ms between slides
}

// Same slider as the dev projects (react-slick: dots + auto-advance, pauses on hover).
const ImageCarousel: React.FC<ImageCarouselProps> = ({ images, interval = 4000 }) => {
    const [index, setIndex] = useState(0);
    const [lightboxOpen, setLightboxOpen] = useState(false);

    if (images.length === 0) return null;

    const reduceMotion = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const settings = {
        dots: true,
        infinite: images.length > 1,
        speed: 500,
        slidesToShow: 1,
        slidesToScroll: 1,
        arrows: false,
        autoplay: images.length > 1 && !reduceMotion && !lightboxOpen,
        autoplaySpeed: interval,
        pauseOnHover: true,
        beforeChange: (_: number, next: number) => setIndex(next),
    };

    return (
        <div className="w-full pb-8">
            <Slider {...settings}>
                {images.map((img, i) => (
                    <div key={i}>
                        <div
                            role="button"
                            tabIndex={0}
                            aria-label={`Enlarge image: ${img.caption}`}
                            onClick={() => { setIndex(i); setLightboxOpen(true); }}
                            onKeyDown={e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setIndex(i); setLightboxOpen(true); } }}
                            className="cursor-zoom-in focus-visible:outline-2 focus-visible:outline-orange-600 focus-visible:outline-offset-2 rounded-lg"
                        >
                            <img src={img.src} alt={img.caption} className="w-full aspect-[16/10] object-contain rounded-lg border border-[#E5E5E5] bg-[#FAFAFA]" />
                        </div>
                        <p className="mt-3 text-[13px] text-center text-[#6B6B6B]">{img.caption}</p>
                    </div>
                ))}
            </Slider>

            {lightboxOpen && (
                <Lightbox images={images} startIndex={index} onClose={() => setLightboxOpen(false)} />
            )}
        </div>
    );
};

export default ImageCarousel;
