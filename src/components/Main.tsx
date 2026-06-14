import AboutMe from "./sections/AboutMe";
import TechStack from "./sections/TechStack";
import Hackathons from "./sections/Hackathons";
import Projects from "./sections/Projects";
import Contact from "./sections/Contact";

const MainPage: React.FC = () => {
    return <>
        <div className="space-y-8">
            {/* <HeroSection /> */}
            <AboutMe />
            <TechStack />
            <Projects />
            <Hackathons />
            <Contact />
        </div>
    </>
}

export default MainPage;