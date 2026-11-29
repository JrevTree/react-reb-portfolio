import React from "react";

export interface VAItem {
    title: string;
    description: string;
    techStack?: string[];
    highlights?: string[];
    link?: string;
}

interface VASectionProps {
    heading: string;
    items: VAItem[];
}

const VASection: React.FC<VASectionProps> = ({ heading, items }) => (
    <div className="flex flex-col space-y-2">
        <div className="flex items-center gap-3">
            <div className="w-1 h-7 bg-orange-400 rounded-full" />
            <div className="font-bold text-[24px]">{heading}</div>
        </div>
        <div className="grid grid-cols-2 gap-4">
            {items.map((item, i) => (
                <div key={i} className="flex flex-col px-8 py-6 border border-orange-400 rounded-xl bg-white items-start space-y-3 shadow-orange-100 shadow-lg">
                    <div className="flex flex-row items-center space-x-2">
                        <div className="w-3 h-3 rounded-full bg-orange-500" />
                        <div className="text-[18px] font-semibold">{item.title}</div>
                    </div>
                    <div className="text-[13px] text-left text-gray-600">{item.description}</div>
                    {item.techStack && (
                        <div className="flex flex-wrap gap-2">
                            {item.techStack.map((t, j) => (
                                <span key={j} className="text-[11px] font-semibold px-2 py-1 rounded-full bg-orange-50 text-orange-600 border border-orange-200">{t}</span>
                            ))}
                        </div>
                    )}
                    {item.highlights && (
                        <ul className="list-disc pl-5 text-[12px] text-left text-gray-500 space-y-1">
                            {item.highlights.map((h, j) => <li key={j}>{h}</li>)}
                        </ul>
                    )}
                    {item.link && (
                        <a href={item.link} target="_blank" rel="noopener noreferrer" className="text-[12px] font-semibold">View project →</a>
                    )}
                </div>
            ))}
        </div>
    </div>
);

export default VASection;
