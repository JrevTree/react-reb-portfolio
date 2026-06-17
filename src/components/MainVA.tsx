import React, { useState } from "react";
import HeroSectionVA from "./sections/HeroSectionVA";
import Contact from "./sections/Contact";
import ProjectsVA from "./sections/ProjectsVA";
import SoftwareDevModal from "./sections/SoftwareDevModal";

const MainVA: React.FC = () => {
    const [modalOpen, setModalOpen] = useState(false);

    return (
        <>
            <div className="space-y-8">
                <HeroSectionVA />
                <Contact />
                <ProjectsVA />

                {/* Software Development entry point */}
                <div className="flex flex-col space-y-3">
                    <p className="text-[13px] text-gray-500">
                        Full-stack background across mobile, web, and backend — click to explore projects, tech stack, and hackathon highlights.
                    </p>
                    <div>
                        <button
                            onClick={() => setModalOpen(true)}
                            style={{ backgroundColor: 'white', borderColor: '#fb923c' }}
                            className="flex items-center gap-2 px-6 py-3 border-2 text-orange-500 font-bold rounded-xl hover:bg-orange-50 transition-all duration-200"
                        >
                            View Software Development ↗
                        </button>
                    </div>
                </div>
            </div>

            <SoftwareDevModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
        </>
    );
};

export default MainVA;
