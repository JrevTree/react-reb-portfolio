import AboutMe from "./sections/AboutMe";
import HeroSection from "./sections/HeroSection";
import TechStack from "./sections/TechStack";
import Hackathons from "./sections/Hackathons";
import Projects from "./sections/Projects";

const MainPage: React.FC = () => {
    return <>
        <div className="space-y-8">
            <HeroSection />
            <AboutMe />
            <TechStack />
            <Projects />
            <Hackathons />
        </div>
    </>
}

export default MainPage;