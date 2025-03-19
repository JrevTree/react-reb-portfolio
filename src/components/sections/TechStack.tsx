

import { Images } from "../../assets/Assets";


interface TechCardProps {
    title: string;
    imageUri: string
}


const listFrontEnd: TechCardProps[] = [
    { title: 'REACT JS', imageUri: Images.React },
    { title: 'ANGULAR', imageUri: Images.Angular },
    { title: 'FLUTTER', imageUri: Images.Flutter },
    { title: 'IOS SWIFT', imageUri: Images.IosSwift },
    // { title: 'UiPATH', imageUri: Images.UiPath },
]

const listBackEnd: TechCardProps[] = [
    { title: 'FLASK', imageUri: Images.Flask },
    { title: 'ASP.NET', imageUri: Images.AspNet },
    { title: 'DJANGO', imageUri: Images.Django },
]

const listCloud: TechCardProps[] = [
    { title: 'AMAZON SQS', imageUri: Images.AmazonSQS },
    { title: 'AMAZON LAMBDA', imageUri: Images.AmazonLambda },
]

const listDatabase: TechCardProps[] = [
    { title: 'POSTGRE SQL', imageUri: Images.PostgreSql },
    { title: 'COUCH DB', imageUri: Images.CouchDb },
    { title: 'MYSQL', imageUri: Images.MsSql },
]

const TechCard: React.FC<TechCardProps> = ({ title, imageUri }) => {
    return <>
        <div className="flex flex-col items-center p-4 border rounded-lg shadow-md border-gray-300 w-[120px] h-[120px] bg-white">
            <img src={imageUri} alt={title} className="w-12 h-12 object-contain mb-2" />
            <div className="text-[12px] font-semibold">{title}</div>
        </div>
    </>
}

const TechStack: React.FC = () => {
    return <>
        <div className="flex flex-col items-start ">
            <div className="font-bold text-[24px]">TECH STACK</div>

            <div className="mt-2 flex flex-row">
                <div className="flex flex-col items-start w-full ">
                    <div className="font-bold text-[12px]">FRONT END</div>
                    <div className="flex flex-wrap gap-4 mt-2">
                        {listFrontEnd.map((tech, index) => (
                            <TechCard key={index} title={tech.title} imageUri={tech.imageUri} />
                        ))}
                    </div>
                </div>
                <div className="flex flex-col items-start w-full">
                    <div className="font-bold text-[12px]">BACK END</div>
                    <div className="flex flex-wrap gap-4 mt-2">
                        {listBackEnd.map((tech, index) => (
                            <TechCard key={index} title={tech.title} imageUri={tech.imageUri} />
                        ))}
                    </div>
                </div>
                <div className="flex flex-col items-start w-full ">
                    <div className="font-bold text-[12px]">CLOUD & BACKEND TECHNOLOGIES</div>
                    <div className="flex flex-wrap gap-4 mt-2">
                        {listCloud.map((tech, index) => (
                            <TechCard key={index} title={tech.title} imageUri={tech.imageUri} />
                        ))}
                    </div>
                </div>
                <div className="flex flex-col items-start w-full">
                    <div className="font-bold text-[12px]">DATABASE</div>
                    <div className="flex flex-wrap gap-4 mt-2">
                        {listDatabase.map((tech, index) => (
                            <TechCard key={index} title={tech.title} imageUri={tech.imageUri} />
                        ))}
                    </div>
                </div>
            </div>
        </div>
    </>
}

export default TechStack;