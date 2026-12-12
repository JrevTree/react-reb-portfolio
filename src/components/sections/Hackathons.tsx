
interface HackathonProps {
    title?: string;
    listImages?: string[],
    place?: string,
    description?: string,
    techStack?: string[]
}

const listHackathons: HackathonProps[] = [
    // Champions
    {
        title: "EnHack Hackathon for SMEs", place: "CHAMPION",
        techStack: ["FLUTTER", "REACT"], description: "The Enstack 'Enhack' Hackathon is not your average coding competition. It's an electrifying 48-hour coding marathon filled with fun, food, and camaraderie. We're here to show small businesses some serious love and turn your ideas into impactful solutions that make a positive difference for Filipino SMEs."
    },
    { title: "AI4ALLMINDS Hackathon", place: "CHAMPION" },
    { title: "Ark of Dreams and Ateneo Web3 Hack", place: "CHAMPION" },
    { title: "Xircus Web 3 Hackathon", place: "CHAMPION" },
    // 2nd Place
    {
        title: "CONNEXT HACKATHON", place: "2nd PLACE",
        techStack: ["FLUTTER", "REACT"], description: "The Enstack 'Enhack' Hackathon is not your average coding competition. It's an electrifying 48-hour coding marathon filled with fun, food, and camaraderie. We're here to show small businesses some serious love and turn your ideas into impactful solutions that make a positive difference for Filipino SMEs."
    },
    { title: "Indigitous Hack", place: "2nd PLACE", description: "Indigitous #HACK is a global, mission-focused hackathon that brings together people to collaborate and innovate, using technology to take the Gospel to new people, places, and spaces, with the goal of advancing God's Kingdom through digital solutions. " },
    // 3rd Place
    { title: "The Blokc Web 3 Hackathon", place: "3rd PLACE" },
    { title: "Indigitous Hack", place: "3rd PLACE", description: "Indigitous #HACK is a global, mission-focused hackathon that brings together people to collaborate and innovate, using technology to take the Gospel to new people, places, and spaces, with the goal of advancing God's Kingdom through digital solutions. " },
    // Top 10
    { title: "PNP ITMS Hack", place: "TOP 10 FINALIST" },
    { title: "Impact Hackathon", place: "TOP 10 FINALIST" },
    // Participated
    { title: "Galileo Hackathon", place: "" },
    { title: "Unionbank Hackathon", place: "" },
]

const HackathonCard: React.FC<HackathonProps> = (props) => {
    const { title, place, description, techStack = [] } = props;
    const isChampion = place === "CHAMPION";

    return <>
        <div className={`flex flex-col px-4 py-4 border rounded-lg shadow-md items-start space-y-1 h-[110px] overflow-hidden ${isChampion ? "border-orange-400 bg-orange-50" : "border-gray-300 bg-white"}`}>
            <div className="items-start flex flex-col">
                <div className="text-[13px] font-semibold truncate w-full">{title}</div>
                <div className={`text-[13px] font-bold flex items-center gap-1 ${isChampion ? "text-orange-500" : "text-yellow-800"}`}>
                    {isChampion && <span>🏆</span>}{place}
                </div>
            </div>
            {techStack.length != 0 && <div className="text-[11px] flex flex-col items-start">
                <div className="text-blue-500 font-bold">Tech Stack</div>
                <div className="font-bold truncate">{techStack.join(", ")}</div>
            </div>}
            <div className="text-left text-[11px] line-clamp-2 text-ellipsis text-gray-600 w-full">{
                description != null ? description : "JUST HACKATHON WE JOINED"
            }</div>
        </div>
    </>
}

const Hackathons: React.FC = () => {
    return <>
        <div className="items-start flex flex-col space-y-2">
            <div className="flex flex-row flex-wrap items-center gap-x-3 gap-y-1">
                <div className="w-1 h-7 bg-orange-400 rounded-full" />
                <div className="font-bold text-[24px]">HACKATHONS</div>
                <div className="font-bold text-yellow-700 text-[16px] flex items-center">[ 4x CHAMPION ]</div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 items-start">
                {listHackathons.map((item, index) => (
                    <HackathonCard key={index} title={item.title} place={item.place} description={item.description} techStack={item.techStack} />
                ))}
            </div>
        </div>
    </>
}


export default Hackathons;