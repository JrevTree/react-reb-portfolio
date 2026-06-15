import React from "react";
import { Images } from "../../assets/Assets";

const HeroSectionVA: React.FC = () => {
return (
        <div className="relative flex flex-row items-center gap-8 bg-white text-black rounded-xl px-12 py-10 min-h-[300px] shadow-md">
            {/* Left: text */}
            <div className="flex flex-col space-y-4 max-w-xl">
                <div className="font-bold text-[22px] tracking-wide">JOHN REV PUNO</div>
                <div className="font-bold text-[18px]">Aspiring VA Automation Specialist</div>
                <p className="text-[14px] leading-relaxed text-gray-700">
                    As a software developer transitioning into automation, I'm learning to build workflows using <span className="text-orange-400 font-semibold">n8n</span>, Google Sheets, and AI tools. My portfolio showcases practical projects focused on improving efficiency and reducing manual work.
                </p>
                <p className="text-[14px] leading-relaxed text-gray-700">
                    I'm currently seeking opportunities to gain real-world exposure to automation and client-facing projects.
                </p>
            </div>

            {/* Right: Groot image */}
            <div className="flex items-center justify-center shrink-0 ">
                <img src={Images.Groot} alt="Groot" className="h-[280px] ml-[180px]" />
            </div>

        </div>
    );
}

export default HeroSectionVA;
