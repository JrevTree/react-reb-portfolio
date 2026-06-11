import React from "react";
import HeroSectionVA from "./sections/HeroSectionVA";
import TechStack from "./sections/TechStack";
import Hackathons from "./sections/Hackathons";
import Projects from "./sections/Projects";
import ProjectsVA from "./sections/ProjectsVA";

const MainVA: React.FC = () => {
    return <>
        <div className="space-y-8">
            <HeroSectionVA />
            <ProjectsVA />
            <TechStack />
            <Projects />
            <Hackathons />
        </div>
    </>
}

export default MainVA;
