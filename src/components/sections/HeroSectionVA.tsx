import React from "react";
import PortfolioPdfLinks from "../PortfolioPdfLinks";
import ContactLinks from "../ContactLinks";
import { Images } from "../../assets/Assets";

const HeroSectionVA: React.FC = () => {
return (
        <div className="relative flex flex-row items-center gap-8 bg-white text-black rounded-xl px-12 py-10 min-h-[300px] shadow-md">
            {/* Left: text */}
            <div className="flex flex-col space-y-4 max-w-xl">
                <div className="font-bold text-[22px] tracking-wide">JOHN REV PUNO</div>
                <div className="font-bold text-[18px]">Full-Stack Developer</div>
                <p className="text-[14px] leading-relaxed text-gray-700">
                    I build efficient, scalable, and user-friendly applications. I enjoy solving real-world problems through technology and continuously learning new ways to improve my craft.
                </p>
                <p className="text-[14px] leading-relaxed text-gray-700">
                    Below are my tech stack, software projects, and hackathons.
                </p>
                <a href="/VA-Portfolio" className="text-[13px] font-semibold !text-orange-600 hover:!text-orange-700">Looking for automation help? → See my VA portfolio</a>

                {/* Contact links */}
                <ContactLinks />
                <PortfolioPdfLinks />
            </div>

            {/* Right: Groot image */}
            <div className="flex items-center justify-center shrink-0 ">
                <img src={Images.Groot} alt="Groot" className="h-[280px] ml-[180px]" />
            </div>

        </div>
    );
}

export default HeroSectionVA;
