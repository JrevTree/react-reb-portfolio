import { Images } from "../../assets/Assets";

interface HackathonProps {
    title?: string;
    listImages?: string[],
    place?: string,
    description?: string,
    techStack?: string[]
}

const listHackathons: HackathonProps[] = [
    {
        title: "CONNEXT HACKATHON", place: "2nd PLACE",
        techStack: ["FLUTTER", "REACT"], description: "The Enstack 'Enhack' Hackathon is not your average coding competition. It's an electrifying 48-hour coding marathon filled with fun, food, and camaraderie. We're here to show small businesses some serious love and turn your ideas into impactful solutions that make a positive difference for Filipino SMEs."
    },
    {
        title: "EnHack Hackathon for SMEs", place: "CHAMPION",
        techStack: ["FLUTTER", "REACT"], description: "The Enstack 'Enhack' Hackathon is not your average coding competition. It's an electrifying 48-hour coding marathon filled with fun, food, and camaraderie. We're here to show small businesses some serious love and turn your ideas into impactful solutions that make a positive difference for Filipino SMEs."
    },
    { title: "AI4ALLMINDS Hackathon", place: "CHAMPION" },
    { title: "The Blokc Web 3 Hackathon", place: "3rd PLACE" },
    { title: "Ark of Dreams and Ateneo Web3 Hack", place: "CHAMPION" },
    { title: "Xircus Web 3 Hackathon", place: "CHAMPION" },
    { title: "Indigitous Hack", place: "3rd PLACE", description: "Indigitous #HACK is a global, mission-focused hackathon that brings together people to collaborate and innovate, using technology to take the Gospel to new people, places, and spaces, with the goal of advancing God's Kingdom through digital solutions. " },
    { title: "Indigitous Hack", place: "2nd PLACE", description: "Indigitous #HACK is a global, mission-focused hackathon that brings together people to collaborate and innovate, using technology to take the Gospel to new people, places, and spaces, with the goal of advancing God's Kingdom through digital solutions. " },
    { title: "PNP ITMS Hack", place: "TOP 10 FINALIST" },
    { title: "Impact Hackathon", place: "TOP 10 FINALIST" },
    { title: "Galileo Hackathon", place: "" },
    { title: "Unionbank Hackathon", place: "" },

]

const HackathonCard: React.FC<HackathonProps> = (props) => {
    const { title, place, description, techStack = [] } = props;

    return <>
        <div className="flex flex-col px-8 py-8 border rounded-lg shadow-md border-gray-300 bg-white items-start space-y-2 h-[390px]">
            <div className="items-start flex flex-col">
                <div className="text-[16px] font-semibold">{title}</div>
                <div className="flex flex-row items-center">
                    <div className="text-[16px] font-semibold text-yellow-800">{place}</div>
                    {/* {place == "CHAMPION" && <img src={Images.Confetti} className="h-7" />} */}
                </div>
            </div>
            <img src={Images.Spongebob2} alt={title} className="h-50 mb-2 self-center w-full" />
            {techStack.length != 0 && <div className="text-[12px] flex flex-col items-start">
                <div className="text-blue-500 font-bold">Tech Stack</div>
                <div className="flex flex-wrap">
                    <div className="font-bold">{techStack.join(", ")}</div>
                </div>
            </div>}
            <div className="text-left text-[12px] line-clamp-3 overflow-hidden text-ellipsis">{
                description != null ? description : "JUST HACKATHON WE JOINED"
            }</div>
        </div>
    </>
}

const Hackathons: React.FC = () => {
    return <>
        <div className="items-start flex flex-col space-y-2">
            <div className="flex flex-row space-x-2">
                <div className="font-bold text-[24px]">HACKATHONS</div>
                <div className="font-bold text-yellow-700 text-[16px] flex items-center">[ 4x CHAMPION ]</div>
            </div>
            <div className="grid grid-cols-3 gap-4 items-start">
                {listHackathons.map((item, index) => (
                    <HackathonCard key={index} title={item.title} place={item.place} description={item.description} techStack={item.techStack} />
                ))}
            </div>
        </div>
    </>
}


export default Hackathons;