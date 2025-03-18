

import { Images } from "../../assets/images";


interface TechCardProps {
    title: string;
    imageUri: string
}


const listFrontEnd: TechCardProps[] = [
    { title: 'ANGULAR', imageUri: Images.Angular },
    { title: 'FLUTTER', imageUri: Images.Flutter },
    { title: 'IOS SWIFT', imageUri: Images.IosSwift },
    { title: 'UiPATH', imageUri: Images.UiPath },
]

const listBackEnd: TechCardProps[] = [
    { title: 'FLASK', imageUri: Images.Flask },
    { title: 'ASP.NET', imageUri: Images.AspNet },
    { title: 'DJANGO', imageUri: Images.Django },
]

const TechCard: React.FC<TechCardProps> = ({ title, imageUri }) => {
    return <>
        <div className="flex flex-col items-center p-4 border rounded-lg shadow-md">
            <img src={imageUri} alt={title} className="w-16 h-16 object-contain mb-2" />
            <div className="text-[12px] font-semibold">{title}</div>
        </div>
    </>
}

const AboutMe: React.FC = () => {
    return <>
        <div className="flex flex-col">

            <div>
                TECH STACK
                <div className="flex flex-col items-start">
                    <div className="font-bold">FRONT END:</div>
                    <div className="flex flex-wrap gap-4">
                        {listFrontEnd.map((tech, index) => (
                            <TechCard key={index} title={tech.title} imageUri={tech.imageUri} />
                        ))}
                    </div>
                </div>
                <div className="flex flex-col items-start mt-4">
                    <div className="font-bold">BACK END:</div>
                    <div className="flex flex-wrap gap-4">
                        {listBackEnd.map((tech, index) => (
                            <TechCard key={index} title={tech.title} imageUri={tech.imageUri} />
                        ))}
                    </div>
                </div>
            </div>
        </div>
    </>
}

export default AboutMe;