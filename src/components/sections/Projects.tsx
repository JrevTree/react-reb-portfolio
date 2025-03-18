import { Images } from "../../assets/images";
interface Hackathon {
    title?: string;
    listImages?: string[],
    place?: string
}

const HackathonCard: React.FC<Hackathon> = ({
    title,
    listImages,
    place
}) => {
    return <>
        <div className="flex flex-col items-center px-8 py-8 border rounded-lg shadow-md border-gray-400 items-start mt-4 space-y-2">
            <div className="items-start flex flex-col">
                <div className="text-[16px] font-semibold">{title}</div>
                <div className="text-[16px] font-semibold text-yellow-800">{place}</div>
            </div>
            <img src={Images.Spongebob2} alt={title} className="h-40 mb-2 self-center" />
            <div className="text-left text-[12px]">Ramdom DescriptionRamdom DescriptionRamdom DescriptionRamdom DescriptionRamdom DescriptionRamdom DescriptionRamdom DescriptionRamdom DescriptionRamdom DescriptionRamdom DescriptionRamdom DescriptionRamdom Description</div>
        </div>
    </>
}

const Projects: React.FC = () => {
    return <>
        <div className="flex flex-col items-start">
            <div className="font-bold ">HACKATHONS</div>
            <HackathonCard title="BASTA HACKATHON" place="CHAMPION"/>
            <HackathonCard title="BASTA HACKATHON" place="CHAMPION"/>
            <HackathonCard title="BASTA HACKATHON" place="CHAMPION"/>
            <HackathonCard title="BASTA HACKATHON" place="CHAMPION"/>
            <HackathonCard title="BASTA HACKATHON" place="CHAMPION"/>
        </div>
    </>
}


export default Projects;