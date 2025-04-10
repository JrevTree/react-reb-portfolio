import { Images } from "../../assets/Assets";

const AboutMe: React.FC = () => {
    return <>
        <div className="flex flex-col items-start rounded-lg shadow-md border-gray-300 bg-white p-8">
            {/* <div className="font-bold text-left text-[24px]">ABOUT ME</div> */}
            <div className="flex flex-row items-center">
                <div className="w-1/2 flex flex-col items-start pl-[24px] space-y-2">
                    <div className="font-bold text-[28px]">
                        JOHN REV PUNO
                    </div>
                    <div className="font-bold text-[16px]">
                        FULL STACK DEVELOPER
                    </div>
                    <div className="text-justify">
                        Hey there! I'm John Rev Puno, Full-Stack Developer focused on building efficient, scalable, and user-friendly applications. I enjoy solving real-world problems through technology and continuously learning new ways to improve my craft.
                    </div>
                </div>
                <div className="w-1/2 items-center flex-row">
                    <img src={Images.Groot} className="h-[280px] pl-[180px]" />
                </div>
            </div>
        </div>
    </>
}

export default AboutMe;