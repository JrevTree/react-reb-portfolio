import React from "react";
import { Images } from "../assets/Assets";
import ProjectsVA from "./sections/ProjectsVA";
import VASection, { type VAItem } from "./sections/VASection";

// TODO: replace these placeholders with your real Shopify / CRM work.
const shopifyProjects: VAItem[] = [
    {
        title: "Shopify Store Setup — Your Project Here",
        description: "Short description of the store you built or managed.",
        techStack: ["Shopify", "Liquid"],
        highlights: ["Product & collection setup", "Theme customization", "Payment & shipping config"],
    },
    {
        title: "Shopify Order Automation — Your Project Here",
        description: "Short description of an order / inventory workflow.",
        techStack: ["Shopify", "n8n"],
        highlights: ["Order notifications", "Inventory sync"],
    },
];

const crmProjects: VAItem[] = [
    {
        title: "CRM Pipeline Setup — Your Project Here",
        description: "Short description of a CRM you configured.",
        techStack: ["HubSpot"],
        highlights: ["Deal stages & pipelines", "Contact import & cleanup"],
    },
    {
        title: "CRM Follow-up Automation — Your Project Here",
        description: "Short description of a CRM automation.",
        techStack: ["HubSpot", "n8n", "Gmail"],
        highlights: ["Lead capture", "Automated follow-up emails"],
    },
];

const VAPortfolio: React.FC = () => (
    <div className="space-y-8">
        <div className="flex flex-row items-center gap-8 bg-white text-black rounded-xl px-12 py-10 min-h-[300px] shadow-md">
            <div className="flex flex-col space-y-4 max-w-xl">
                <div className="font-bold text-[22px] tracking-wide">JOHN REV PUNO</div>
                <div className="font-bold text-[18px]">Virtual Assistant — Shopify, n8n Automation &amp; CRM</div>
                <p className="text-[14px] leading-relaxed text-gray-700">
                    I help businesses run smoother: setting up and managing <span className="text-orange-400 font-semibold">Shopify</span> stores,
                    building <span className="text-orange-400 font-semibold">n8n</span> automations, and keeping <span className="text-orange-400 font-semibold">CRM</span> pipelines organized.
                </p>
                <div className="flex flex-row gap-4 pt-1 text-[13px]">
                    <a href="mailto:puno.jrev@gmail.com">puno.jrev@gmail.com</a>
                    <a href="https://www.linkedin.com/in/john-rev-puno-98066a187/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
                    <a href="https://github.com/JrevTree" target="_blank" rel="noopener noreferrer">GitHub</a>
                </div>
            </div>
            <div className="flex items-center justify-center shrink-0 ml-auto">
                <img src={Images.Groot} alt="Groot" className="h-[240px]" />
            </div>
        </div>

        <VASection heading="SHOPIFY PROJECTS" items={shopifyProjects} />
        <ProjectsVA />
        <VASection heading="CRM PROJECTS" items={crmProjects} />
    </div>
);

export default VAPortfolio;
