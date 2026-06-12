import React, { useState, useRef } from "react";
import { VaN8nAssets } from "../../assets/Assets";

interface FlowStep {
    step: number;
    label: string;
    detail: string;
}

interface VAProjectProps {
    title: string;
    description?: string;
    problemContext?: string;
    whatILearned?: string;
    techStack?: string[];
    createdDate?: string;
    images?: string[];
    flow?: FlowStep[];
}

const listVAProjects: VAProjectProps[] = [
    {
        title: "FB Post Automation",
        description: "Saves 2–3 hours/week by auto-publishing Facebook posts from a Google Sheet — no manual posting needed.",
        problemContext: "Built for a small business owner who was manually scheduling every post by hand.",
        whatILearned: "Handling Facebook API rate limits and structuring Google Sheets as a lightweight CMS.",
        techStack: ["n8n", "Facebook API"],
        createdDate: "April 19",
        images: [VaN8nAssets.FbAutomation],
        flow: [
            { step: 1, label: "Schedule Trigger", detail: "Runs automatically at a scheduled time — no manual trigger needed." },
            { step: 2, label: "Fetch Post Data", detail: "Pulls the next scheduled post and image from a Google Sheet." },
            { step: 3, label: "AI Content Polish", detail: "OpenAI rewrites the caption to improve tone and reach." },
            { step: 4, label: "Publish via Facebook API", detail: "Posts directly to the Facebook page via the Graph API." },
            { step: 5, label: "Update Sheet", detail: "Marks the post as done so it won't publish again." },
        ]
    },
    {
        title: "Email Automation",
        description: "Filters and auto-responds to incoming emails based on rules — cuts inbox management time significantly.",
        problemContext: "Built to handle repetitive inbox tasks that were eating up hours each week.",
        whatILearned: "Structuring email classification logic and handling edge cases in automated reply flows.",
        techStack: ["n8n", "Gmail / SMTP"],
        createdDate: "May 20",
        images: [VaN8nAssets.EmailAutomation],
        flow: [
            { step: 1, label: "Gmail Trigger", detail: "Watches for new emails matching a specific label or filter — triggers automatically." },
            { step: 2, label: "Parse & Classify", detail: "Pulls out sender, subject, and body; identifies what the email is asking for." },
            { step: 3, label: "Condition Router", detail: "Sends the email to the right branch based on its category." },
            { step: 4, label: "Draft Reply", detail: "Writes a tailored reply using an AI prompt or pre-set template." },
            { step: 5, label: "Send & Archive", detail: "Sends the reply via SMTP and archives the thread automatically." },
        ]
    },
    {
        title: "Google Maps Business Lead Generator",
        description: "Pulls and organizes local business leads from Google Maps automatically — no copy-pasting required.",
        problemContext: "Built to replace manual copy-pasting of business info from Google Maps.",
        whatILearned: "Working with Google Places API pagination and building deduplication logic without a database.",
        techStack: ["n8n", "Google Maps API"],
        createdDate: "June 6",
        images: [VaN8nAssets.LeadsMapGenerator],
        flow: [
            { step: 1, label: "Input Keywords", detail: "Takes a business category and location — the only inputs needed to run." },
            { step: 2, label: "Google Maps API Call", detail: "Hits the Google Places API to fetch matching local business listings." },
            { step: 3, label: "Extract Lead Data", detail: "Grabs name, address, phone, website, and rating from each result." },
            { step: 4, label: "Deduplicate", detail: "Skips leads already captured to keep the sheet clean." },
            { step: 5, label: "Save to Sheet", detail: "Adds new leads straight to a Google Sheet, ready for outreach." },
        ]
    },
    {
        title: "TrendWear PH — AI Customer Support Agent",
        description: "Handles customer inquiries 24/7 for a local fashion brand using an AI agent — zero manual replies needed.",
        problemContext: "Built for a local fashion brand that couldn't afford 24/7 customer support staff.",
        whatILearned: "Building an AI agent with structured context injection and keeping responses on-brand without over-prompting.",
        techStack: ["n8n", "OpenAI", "AI Agent"],
        createdDate: "June 7",
        images: [VaN8nAssets.AiSupportAgent],
        flow: [
            { step: 1, label: "Message Received", detail: "Webhook catches every incoming customer message from chat or form." },
            { step: 2, label: "Intent Detection", detail: "AI Agent figures out what the customer is asking — order, return, product, etc." },
            { step: 3, label: "Knowledge Lookup", detail: "Searches the store's FAQ and catalog for relevant context." },
            { step: 4, label: "Generate Response", detail: "OpenAI writes a helpful, on-brand reply based on that context." },
            { step: 5, label: "Send & Log", detail: "Sends the reply instantly and saves the conversation to a log." },
        ]
    },
]

interface VAProjectCardProps extends VAProjectProps {
    expanded: boolean;
    onToggle: () => void;
}

const FlowSection: React.FC<{ flow: FlowStep[] }> = ({ flow }) => (
    <div className="w-full flex flex-col space-y-3 pt-3 border-t border-gray-100">
        <div className="text-[13px] font-semibold text-gray-400 uppercase tracking-wide">Automation Flow</div>
        <div className="flex flex-row items-start gap-0 flex-wrap">
            {flow.map((s, i) => (
                <React.Fragment key={i}>
                    <div className="flex flex-col items-center text-center w-[140px]">
                        <div className="w-8 h-8 rounded-full bg-orange-500 text-white text-[12px] font-bold flex items-center justify-center shrink-0">
                            {s.step}
                        </div>
                        <div className="text-[12px] font-semibold text-gray-800 mt-1">{s.label}</div>
                        <div className="text-[11px] text-gray-500 mt-0.5 leading-snug">{s.detail}</div>
                    </div>
                    {i < flow.length - 1 && (
                        <div className="text-orange-300 text-[18px] mt-2 px-1 shrink-0">→</div>
                    )}
                </React.Fragment>
            ))}
        </div>
    </div>
);

const VAProjectCard: React.FC<VAProjectCardProps> = ({ title, description, problemContext, whatILearned, techStack = [], images = [], flow = [], expanded, onToggle }) => {
    const contentRef = useRef<HTMLDivElement>(null);

    return (
        <div
            onClick={onToggle}
            className={`
                flex flex-col px-8 py-6 border rounded-xl bg-white items-start space-y-3 cursor-pointer
                transition-all duration-300 ease-in-out
                hover:-translate-y-1 hover:shadow-lg
                ${expanded ? "border-orange-400 shadow-orange-100 shadow-lg" : "border-gray-200 shadow-md"}
            `}
        >
            {/* Header */}
            <div className="flex flex-row items-center justify-between w-full">
                <div className="flex flex-row items-center space-x-2">
                    <div className={`w-3 h-3 rounded-full transition-all duration-300 ${expanded ? "bg-orange-500 scale-125" : "bg-orange-400"}`}></div>
                    <div className="text-[18px] font-semibold">{title}</div>
                </div>
                <div className={`text-gray-400 text-[14px] transition-transform duration-300 ${expanded ? "rotate-180" : "rotate-0"}`}>
                    ▼
                </div>
            </div>

            {/* Description */}
            <div className="text-[13px] text-left text-gray-600">{description}</div>

            {/* Problem context */}
            {problemContext && (
                <p className="text-[12px] text-left text-gray-400 italic">{problemContext}</p>
            )}

            {/* Tech Stack pills */}
            {techStack.length > 0 && (
                <div className="flex flex-wrap gap-2">
                    {techStack.map((tech, i) => (
                        <span
                            key={i}
                            className="text-[11px] font-semibold px-2 py-1 rounded-full bg-orange-50 text-orange-600 border border-orange-200"
                        >
                            {tech}
                        </span>
                    ))}
                </div>
            )}

            {/* Expandable content */}
            <div
                ref={contentRef}
                style={{
                    maxHeight: expanded ? contentRef.current?.scrollHeight + "px" : "0px",
                    opacity: expanded ? 1 : 0,
                }}
                className="w-full overflow-hidden transition-all duration-500 ease-in-out"
            >
                <div className="flex flex-col space-y-6">
                    {/* Flow steps */}
                    {flow.length > 0 && <FlowSection flow={flow} />}

                    {/* Workflow preview */}
                    {images.length > 0 && (
                        <div className="w-full flex flex-col space-y-3 pt-3 border-t border-gray-100">
                            <div className="text-[13px] font-semibold text-gray-400 uppercase tracking-wide">Workflow Preview</div>
                            <div className="flex flex-col gap-4">
                                {images.map((src, i) => (
                                    <img
                                        key={i}
                                        src={src}
                                        alt={`${title} preview ${i + 1}`}
                                        className="w-full rounded-lg object-contain object-top border border-gray-100"
                                    />
                                ))}
                            </div>
                        </div>
                    )}

                    {/* What I learned */}
                    {whatILearned && (
                        <div className="pt-3 border-t border-gray-100">
                            <p className="text-[12px] text-gray-500">
                                <span className="font-semibold text-gray-600">What I learned: </span>
                                {whatILearned}
                            </p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

const ProjectsVA: React.FC = () => {
    const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

    const handleToggle = (index: number) => {
        setExpandedIndex(prev => prev === index ? null : index);
    };

    return (
        <div className="flex flex-col space-y-2">
            <div className="flex items-center gap-3">
                <div className="w-1 h-7 bg-orange-400 rounded-full" />
                <div className="font-bold text-[24px]">N8N AUTOMATION PROJECTS</div>
            </div>
            <div className="grid grid-cols-2 gap-4">
                {listVAProjects.map((item, index) => (
                    <div
                        key={index}
                        className={`transition-all duration-300 ${expandedIndex === index ? "col-span-2" : "col-span-1"}`}
                    >
                        <VAProjectCard
                            {...item}
                            expanded={expandedIndex === index}
                            onToggle={() => handleToggle(index)}
                        />
                    </div>
                ))}
            </div>
        </div>
    );
}

export default ProjectsVA;
