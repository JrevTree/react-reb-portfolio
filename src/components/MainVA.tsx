import React from "react";
import HeroSectionVA from "./sections/HeroSectionVA";
import TechStack from "./sections/TechStack";
import Projects from "./sections/Projects";
import Hackathons from "./sections/Hackathons";

const MainVA: React.FC = () => {
    return (
        <div className="space-y-8">
            <HeroSectionVA />
            <TechStack />
            <Projects />
            <Hackathons />
        </div>
    );
};

export default MainVA;
