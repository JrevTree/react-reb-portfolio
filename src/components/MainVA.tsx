import React from "react";
import HeroSectionVA from "./sections/HeroSectionVA";
import TechStack from "./sections/TechStack";
import Hackathons from "./sections/Hackathons";
import Projects from "./sections/Projects";
import ProjectsVA from "./sections/ProjectsVA";
import Contact from "./sections/Contact";

const MainVA: React.FC = () => {
    return <>
        <div className="space-y-8">
            <HeroSectionVA />
            <Contact />
            <ProjectsVA />
            <div className="flex items-center gap-4">
                <div className="flex items-center gap-3">
                    <div className="w-1 h-7 bg-orange-400 rounded-full" />
                    <div className="font-bold text-[24px] whitespace-nowrap">SOFTWARE DEVELOPMENT</div>
                </div>
                <div className="flex-1 h-px bg-gray-300" />
            </div>
            <TechStack />
            <Projects />
            <Hackathons />
        </div>
    </>
}

export default MainVA;
