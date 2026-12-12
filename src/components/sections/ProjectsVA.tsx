import React, { useState } from "react";
import Lightbox from "../Lightbox";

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
    {
        title: "AI Invoice Processing",
        description: "Automatically extracts, validates, and routes vendor invoices for approval — no manual data entry needed.",
        problemContext: "Built to eliminate manual invoice data entry and speed up the approval process for finance teams.",
        whatILearned: "Combining OCR with AI extraction for structured data, and designing conditional approval routing based on amount thresholds.",
        techStack: ["n8n", "OCR", "OpenAI", "Google Sheets"],
        createdDate: "July 17",
        images: [VaN8nAssets.InvoiceProcessing],
        flow: [
            { step: 1, label: "Email Received", detail: "Gmail trigger detects invoice PDF attachment." },
            { step: 2, label: "OCR & Extract", detail: "Text pulled from PDF, AI structures it into vendor, amount, dates." },
            { step: 3, label: "Validate & De-dupe", detail: "Checks required fields and flags duplicates." },
            { step: 4, label: "Approval Routing", detail: "Auto-approves under $500, sends manager approval email for larger amounts." },
            { step: 5, label: "Log & Archive", detail: "Updates Google Sheet, files PDF, notifies finance." },
        ]
    },
]

type VAProjectCardProps = VAProjectProps;

const FlowSection: React.FC<{ flow: FlowStep[] }> = ({ flow }) => (
    <div className="w-full flex flex-col space-y-3 pt-3 border-t border-gray-100">
        <div className="text-[13px] font-semibold text-gray-400 uppercase tracking-wide">Automation Flow</div>
        <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-0 md:flex-wrap">
            {flow.map((s, i) => (
                <React.Fragment key={i}>
                    <div className="flex flex-row md:flex-col items-center md:text-center gap-3 md:gap-0 md:w-[90px]">
                        <div className="w-6 h-6 rounded-full bg-orange-500 text-white text-[10px] font-bold flex items-center justify-center shrink-0">
                            {s.step}
                        </div>
                        <div className="text-[12px] md:text-[10px] font-semibold text-gray-800 md:mt-1 leading-tight text-left md:text-center">{s.label}</div>
                        <div className="text-[11px] text-gray-500 mt-0.5 leading-snug hidden">{s.detail}</div>
                    </div>
                    {i < flow.length - 1 && (
                        <div className="hidden md:block text-orange-300 text-[14px] px-0.5 shrink-0 mb-4">→</div>
                    )}
                </React.Fragment>
            ))}
        </div>
    </div>
);

const VAProjectCard: React.FC<VAProjectCardProps> = ({ title, description, problemContext, whatILearned, techStack = [], images = [], flow = [] }) => {
    const [lightboxAt, setLightboxAt] = useState<number | null>(null);

    return (
        <div className="flex flex-col px-5 py-5 md:px-8 md:py-6 border border-orange-400 rounded-xl bg-white items-start space-y-3 shadow-orange-100 shadow-lg">
            {/* Header */}
            <div className="flex flex-row items-center gap-x-2">
                <div className="w-3 h-3 rounded-full bg-orange-500 shrink-0"></div>
                <div className="text-[18px] font-semibold">{title}</div>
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

            {/* Content */}
            <div className="w-full">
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
                                        className="w-full rounded-lg object-contain object-top border border-gray-100 cursor-zoom-in"
                                        onClick={() => setLightboxAt(i)}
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

            {lightboxAt !== null && (
                <Lightbox
                    images={images.map(src => ({ src, caption: title }))}
                    startIndex={lightboxAt}
                    onClose={() => setLightboxAt(null)}
                />
            )}
        </div>
    );
}

const ProjectsVA: React.FC = () => {
    return (
        <div className="flex flex-col space-y-2">
            <div className="flex items-center gap-3">
                <div className="w-1 h-7 bg-orange-400 rounded-full" />
                <div className="font-bold text-[24px]">N8N AUTOMATION PROJECTS</div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:[&>*:last-child:nth-child(odd)]:col-span-2 md:[&>*:last-child:nth-child(odd)]:justify-self-center md:[&>*:last-child:nth-child(odd)]:w-[calc(50%-0.5rem)]">
                {listVAProjects.map((item, index) => (
                    <VAProjectCard key={index} {...item} />
                ))}
            </div>
        </div>
    );
}

export default ProjectsVA;
