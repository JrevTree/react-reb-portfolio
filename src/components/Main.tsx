import AboutMe from "./sections/AboutMe";
import HeroSection from "./sections/HeroSection";
import Projects from "./sections/Projects";
import TechStack from "./sections/TechStack";

const MainPage: React.FC = () => {
    return <>
        <HeroSection/>
        <AboutMe/>
        <TechStack/>
        <Projects/>
    </>
}

export default MainPage;