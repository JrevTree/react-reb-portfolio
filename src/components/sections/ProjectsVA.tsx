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
    techStack?: string[];
    createdDate?: string;
    images?: string[];
    flow?: FlowStep[];
}

const listVAProjects: VAProjectProps[] = [
    {
        title: "FB Post Automation",
        description: "Automates Facebook post scheduling and publishing using n8n workflows.",
        techStack: ["n8n", "Facebook API"],
        createdDate: "April 19",
        images: [VaN8nAssets.FbAutomation],
        flow: [
            { step: 1, label: "Schedule Trigger", detail: "Fires at a set time or interval to kick off the workflow." },
            { step: 2, label: "Fetch Post Data", detail: "Reads post content and media from a Google Sheet or data source." },
            { step: 3, label: "AI Content Polish", detail: "OpenAI refines the caption for tone and engagement." },
            { step: 4, label: "Publish via Facebook API", detail: "Sends the finalized post to the target Facebook page." },
            { step: 5, label: "Update Sheet", detail: "Marks the row as published and logs the timestamp." },
        ]
    },
    {
        title: "Email Automation",
        description: "Automated email workflows for sending, filtering, and responding to emails.",
        techStack: ["n8n", "Gmail / SMTP"],
        createdDate: "May 20",
        images: [VaN8nAssets.EmailAutomation],
        flow: [
            { step: 1, label: "Gmail Trigger", detail: "Listens for new incoming emails matching a label or filter." },
            { step: 2, label: "Parse & Classify", detail: "Extracts sender, subject, and body; categorizes the intent." },
            { step: 3, label: "Condition Router", detail: "Routes to the correct branch based on email type." },
            { step: 4, label: "Draft Reply", detail: "Generates a contextual reply using an AI prompt or template." },
            { step: 5, label: "Send & Archive", detail: "Sends the reply via SMTP and archives the original thread." },
        ]
    },
    {
        title: "Google Maps Business Lead Generator",
        description: "Scrapes and compiles business leads from Google Maps using automated n8n workflows.",
        techStack: ["n8n", "Google Maps API"],
        createdDate: "June 6",
        images: [VaN8nAssets.LeadsMapGenerator],
        flow: [
            { step: 1, label: "Input Keywords", detail: "Accepts a business category and target location as parameters." },
            { step: 2, label: "Google Maps API Call", detail: "Queries the Places API to retrieve matching business listings." },
            { step: 3, label: "Extract Lead Data", detail: "Pulls name, address, phone, website, and rating from each result." },
            { step: 4, label: "Deduplicate", detail: "Filters out already-captured leads using a reference sheet." },
            { step: 5, label: "Save to Sheet", detail: "Appends new leads to a Google Sheet for outreach." },
        ]
    },
    {
        title: "TrendWear PH — AI Customer Support Agent",
        description: "AI-powered customer support agent for TrendWear PH, handling inquiries and responses automatically.",
        techStack: ["n8n", "OpenAI", "AI Agent"],
        createdDate: "June 7",
        images: [VaN8nAssets.AiSupportAgent],
        flow: [
            { step: 1, label: "Message Received", detail: "Webhook captures incoming customer message from chat or form." },
            { step: 2, label: "Intent Detection", detail: "AI Agent classifies the inquiry (order, return, product, etc.)." },
            { step: 3, label: "Knowledge Lookup", detail: "Searches the store's FAQ and product catalog for context." },
            { step: 4, label: "Generate Response", detail: "OpenAI composes a helpful, on-brand reply." },
            { step: 5, label: "Send & Log", detail: "Delivers the reply to the customer and logs the conversation." },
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

const VAProjectCard: React.FC<VAProjectCardProps> = ({ title, description, techStack = [], createdDate, images = [], flow = [], expanded, onToggle }) => {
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

            {/* Date */}
            {createdDate && ( 
                <div className="text-[12px] text-gray-400">Created {createdDate}</div>
            )}

            {/* Description */}
            <div className="text-[13px] text-left text-gray-600">{description}</div>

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
                            <div className="grid grid-cols-2 gap-4">
                                {images.map((src, i) => (
                                    <img
                                        key={i}
                                        src={src}
                                        alt={`${title} preview ${i + 1}`}
                                        className="w-full h-[420px] rounded-lg object-contain border border-gray-100"
                                    />
                                ))}
                            </div>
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
            <div className="font-bold text-left text-[24px]">N8N AUTOMATION PROJECTS</div>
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
