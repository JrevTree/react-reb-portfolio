import React from "react";
import { Images } from "../../assets/Assets";

const HeroSectionVA: React.FC = () => {
return (
        <div className="relative flex flex-row items-center gap-8 bg-white text-black rounded-xl px-12 py-16 min-h-[420px]">
            {/* Left: text */}
            <div className="flex flex-col space-y-4 max-w-xl">
                <div className="font-bold text-[22px] tracking-wide">JOHN REV PUNO</div>
                <div className="font-bold text-[18px]">Aspiring VA Automation Specialist</div>
                <p className="text-[14px] leading-relaxed text-gray-700">
                    I create automation workflows using <span className="text-orange-400 font-semibold">n8n</span>, Google Sheets, and AI tools to eliminate repetitive tasks and improve productivity. My portfolio showcases hands-on projects including lead management, data processing, CRM updates, and workflow automation.
                </p>
                <p className="text-[14px] leading-relaxed text-gray-700">
                    Currently focused on building practical automation solutions and expanding my automation skills.
                </p>
            </div>

            {/* Right: Groot image */}
            <div className="flex items-center justify-center shrink-0 ml-auto">
                <img src={Images.Groot} alt="Groot" className="h-[280px] object-contain" />
            </div>

        </div>
    );
}

export default HeroSectionVA;
