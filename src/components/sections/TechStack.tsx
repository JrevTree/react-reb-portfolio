
import { Images } from "../../assets/Assets";

interface TechCardProps {
    title: string;
    imageUri: string;
}

const listFrontEnd: TechCardProps[] = [
    { title: 'React JS', imageUri: Images.React },
    { title: 'Angular', imageUri: Images.Angular },
    { title: 'Flutter', imageUri: Images.Flutter },
    { title: 'iOS Swift', imageUri: Images.IosSwift },
]

const listBackEnd: TechCardProps[] = [
    { title: 'Flask', imageUri: Images.Flask },
    { title: 'ASP.NET', imageUri: Images.AspNet },
    { title: 'Django', imageUri: Images.Django },
    { title: 'Amazon SQS', imageUri: Images.AmazonSQS },
    { title: 'Amazon Lambda', imageUri: Images.AmazonLambda },
]

const listDatabase: TechCardProps[] = [
    { title: 'PostgreSQL', imageUri: Images.PostgreSql },
    { title: 'CouchDB', imageUri: Images.CouchDb },
    { title: 'MySQL', imageUri: Images.MsSql },
]

const TechPill: React.FC<TechCardProps> = ({ title, imageUri }) => (
    <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-gray-200 shadow-sm hover:shadow-md hover:border-gray-300 transition-all duration-200 w-fit">
        <img src={imageUri} alt={title} className="w-4 h-4 object-contain shrink-0" />
        <span className="text-[11px] font-semibold text-gray-700 whitespace-nowrap">{title}</span>
    </div>
);

interface CategoryGroupProps {
    label: string;
    items: TechCardProps[];
    accent: string;
}

const CategoryGroup: React.FC<CategoryGroupProps> = ({ label, items }) => (
    <div className="flex flex-row items-center gap-4">
        <span className="text-[10px] font-bold tracking-widest uppercase text-black w-[90px] shrink-0 text-right">{label}</span>
        <div className="w-px self-stretch bg-gray-300 shrink-0" />
        <div className="flex flex-wrap gap-2">
            {items.map((tech, i) => (
                <TechPill key={i} title={tech.title} imageUri={tech.imageUri} />
            ))}
        </div>
    </div>
);

const TechStack: React.FC = () => {
    return (
        <div className="flex flex-col items-start gap-4">
            <div className="flex items-center gap-3">
                <div className="w-1 h-7 bg-orange-400 rounded-full" />
                <div className="font-bold text-[24px]">TECH STACK</div>
            </div>
            <div className="flex flex-col gap-5 w-full">
                <CategoryGroup label="Front End" items={listFrontEnd} accent="" />
                <CategoryGroup label="Cloud & Backend" items={listBackEnd} accent="" />
                <CategoryGroup label="Database" items={listDatabase} accent="" />
            </div>
        </div>
    );
}

export default TechStack;
