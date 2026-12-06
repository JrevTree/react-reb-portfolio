import React from "react";

export interface CaseStudy {
    title: string;
    problem: string;
    solution: string;
    tools: string[];
    result: string;
    highlight?: string;        // key detail that signals skill
    media?: string[];          // screenshots / GIFs (imported asset URLs)
    inProgress?: boolean;
}

const SectionTitle: React.FC<{ children: React.ReactNode }> = ({ children }) => (
    <div className="flex items-center gap-3">
        <div className="w-1 h-7 bg-orange-400 rounded-full" />
        <div className="font-bold text-[24px]">{children}</div>
    </div>
);

const Row: React.FC<{ label: string; children: React.ReactNode }> = ({ label, children }) => (
    <p className="text-[13px] text-left text-gray-600">
        <span className="font-semibold text-gray-800">{label}: </span>
        {children}
    </p>
);

const CaseStudyCard: React.FC<CaseStudy> = ({ title, problem, solution, tools, result, highlight, media = [], inProgress }) => (
    <div className="flex flex-col px-8 py-6 border border-orange-400 rounded-xl bg-white items-start space-y-3 shadow-orange-100 shadow-lg">
        <div className="flex flex-row items-center space-x-2">
            <div className="w-3 h-3 rounded-full bg-orange-500" />
            <div className="text-[18px] font-semibold">{title}</div>
            {inProgress && (
                <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-gray-100 text-gray-500 border border-gray-200">COMING SOON</span>
            )}
        </div>
        <Row label="Problem">{problem}</Row>
        <Row label="Solution">{solution}</Row>
        <div className="flex flex-wrap gap-2">
            {tools.map((t, i) => (
                <span key={i} className="text-[11px] font-semibold px-2 py-1 rounded-full bg-orange-50 text-orange-600 border border-orange-200">{t}</span>
            ))}
        </div>
        {highlight && (
            <p className="text-[12px] text-left text-orange-700 bg-orange-50 border border-orange-100 rounded-lg px-3 py-2">{highlight}</p>
        )}
        {media.length > 0 && (
            <div className="w-full flex flex-col gap-3 pt-3 border-t border-gray-100">
                {media.map((src, i) => (
                    <img key={i} src={src} alt={`${title} ${i + 1}`} className="w-full rounded-lg object-contain border border-gray-100" />
                ))}
            </div>
        )}
        <div className="w-full pt-3 border-t border-gray-100">
            <Row label="Result">{result}</Row>
        </div>
    </div>
);

const CaseStudies: React.FC<{ items: CaseStudy[] }> = ({ items }) => (
    <div className="flex flex-col space-y-2">
        <SectionTitle>CASE STUDIES</SectionTitle>
        <div className="grid grid-cols-2 gap-4">
            {items.map((item, i) => <CaseStudyCard key={i} {...item} />)}
        </div>
    </div>
);

export { SectionTitle };
export default CaseStudies;
