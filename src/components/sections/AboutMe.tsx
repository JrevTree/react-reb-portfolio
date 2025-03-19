import { Images } from "../../assets/Assets";

const AboutMe: React.FC = () => {
    return <>
        <div className="flex flex-col items-start rounded-lg shadow-md border-gray-300 bg-white p-8">
            {/* <div className="font-bold">ABOUT ME</div> */}
            <div className="flex flex-row items-center">
                <div className="w-1/2 flex flex-col items-start">
                    <div className="font-bold text-[32px]">
                        JOHN REV PUNO
                    </div>
                    <div className="font-bold text-[18px]">
                        FULL STACK DEVELOPER
                    </div>
                    <div className="text-justify">Hey there! I'm John Rev Puno, a passionate Full-Stack Developer specializing in Angular, React, and Python. I love building efficient, scalable, and user-friendly applications that solve real-world problems.</div>
                </div>
                <div className="w-1/2 items-center flex-row">
                    <img src={Images.Groot} className="h-[350px] ml-[100px]"/>
                </div>
            </div>
        </div>
    </>
}

export default AboutMe;