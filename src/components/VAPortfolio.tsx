import React from "react";
import { Images } from "../assets/Assets";
import PortfolioPdfLinks from "./PortfolioPdfLinks";
import ProjectsVA from "./sections/ProjectsVA";
import { postPurchaseImages, abandonedCartImages, segmentedCampaignImages } from "../data/caseStudyImages";
import CaseStudies, { SectionTitle, type CaseStudy } from "./sections/CaseStudies";

// Add screenshots to a case study with `media` (see src/data/caseStudyImages.ts).
// Abandoned Cart is listed first because it's the strongest piece.
const caseStudies: CaseStudy[] = [
    {
        title: "Abandoned Cart Recovery",
        problem: "Roughly 70% of online shoppers abandon checkout before buying — lost revenue with no way to follow up.",
        solution: "A Shopify \"Checkout Started\" trigger starts a Klaviyo flow with a time delay, a conditional check that skips anyone who already purchased, and a recovery email that pulls the actual abandoned product name and the customer's first name.",
        tools: ["Shopify", "Klaviyo"],
        highlight: "Conditional logic ensures customers who already purchased never receive a redundant email.",
        media: abandonedCartImages,
        result: "Recovers lost sales automatically, with no manual follow-up.",
    },
    {
        title: "Post-Purchase Follow-Up",
        problem: "Every new order needs a prompt, branded confirmation, but sending these by hand doesn't scale.",
        solution: "A Shopify \"Placed Order\" event triggers a Klaviyo flow that sends a personalized thank-you email automatically.",
        tools: ["Shopify", "Klaviyo"],
        media: postPurchaseImages,
        result: "Every customer gets an instant, personalized confirmation without manual work.",
    },
    {
        title: "Segmented Sale Campaign",
        problem: "Sending the same promo to everyone devalues loyal customers and annoys first-time buyers.",
        solution: "Built a dynamic \"Recent Purchasers – 30 Days\" segment that updates itself, then sent a targeted campaign to just that group.",
        tools: ["Shopify", "Klaviyo"],
        media: segmentedCampaignImages,
        result: "Promotions reach the right audience, and the segment keeps itself current.",
    },
    {
        title: "Shopify + Klaviyo + n8n Integration",
        problem: "Business owners juggle several tools with no single view of what's happening.",
        solution: "n8n listens for new Shopify orders via webhook, logs the details to a Google Sheet or sends a Slack/Discord notification, and can update a custom property on the Klaviyo profile.",
        tools: ["Shopify", "Klaviyo", "n8n"],
        result: "Connects the tools without manual data entry.",
        inProgress: true,
    },
];

// Paste your Cal.com / Calendly link here (e.g. "https://cal.com/your-name/intro").
// While empty, the booking buttons are hidden so there's no dead link.
const BOOKING_URL = "https://cal.com/john-rev-puno/30min";

const skills: { group: string; items: string }[] = [
    { group: "E-commerce", items: "Shopify (Liquid, theme customization, Admin API, webhooks)" },
    { group: "Marketing Automation", items: "Klaviyo (Flows, Segments, Campaigns, personalization)" },
    { group: "Automation / Integration", items: "n8n (webhooks, API integrations, workflow logic)" },
    { group: "Background", items: "Full-stack development (JavaScript, API integrations, debugging)" },
];

const VAPortfolio: React.FC = () => (
    <div className="space-y-8">
        {/* Hero */}
        <div className="flex flex-row items-center gap-8 bg-white text-black rounded-xl px-12 py-10 min-h-[300px] shadow-md">
            <div className="flex flex-col space-y-4 max-w-xl">
                <div className="font-bold text-[22px] tracking-wide">JOHN REV PUNO</div>
                <div className="font-bold text-[18px]">
                    I connect <span className="text-orange-400">Shopify</span>, <span className="text-orange-400">Klaviyo</span>, and <span className="text-orange-400">n8n</span> so stores run on autopilot.
                </div>
                <p className="text-[14px] leading-relaxed text-gray-700">
                    Helping small e-commerce brands automate order follow-ups, recover abandoned carts, and sync their tools — without hiring a full-time developer.
                </p>
                <div className="flex flex-row gap-3 pt-1">
                    {BOOKING_URL && (
                        <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="text-[13px] font-semibold px-4 py-2 rounded-lg bg-orange-500 !text-white hover:bg-orange-600">Book a free consultation</a>
                    )}
                    <a href="#case-studies" className="text-[13px] font-semibold px-4 py-2 rounded-lg border border-orange-400 !text-orange-600 hover:bg-orange-50">See my work</a>
                    <a href="#contact" className="text-[13px] font-semibold px-4 py-2 rounded-lg border border-orange-400 !text-orange-600 hover:bg-orange-50">Contact me</a>
                </div>
                <PortfolioPdfLinks />
            </div>
            <div className="flex items-center justify-center shrink-0 ml-auto">
                <img src={Images.Groot} alt="Groot" className="h-[240px]" />
            </div>
        </div>

        {/* About */}
        <div className="flex flex-col space-y-2">
            <SectionTitle>ABOUT</SectionTitle>
            <div className="bg-white rounded-xl px-8 py-6 shadow-md text-[14px] leading-relaxed text-gray-700 text-left">
                I'm a software developer turned automation specialist. Years of working with API integrations, debugging, and workflow logic
                mean my automations are built to be reliable, not just connected. I focus on Shopify, Klaviyo, and n8n — a specialist
                for e-commerce brands, not a generic virtual assistant.
                <div className="pt-3">
                    <a href="/" className="text-[13px] font-semibold !text-orange-600 hover:!text-orange-700">Also a full-stack developer → see my dev work</a>
                </div>
            </div>
        </div>

        {/* Case studies */}
        <div id="case-studies"><CaseStudies items={caseStudies} /></div>

        {/* More n8n work (existing) */}
        <ProjectsVA />

        {/* Skills */}
        <div className="flex flex-col space-y-2">
            <SectionTitle>SKILLS &amp; TOOLS</SectionTitle>
            <div className="grid grid-cols-2 gap-4">
                {skills.map((s, i) => (
                    <div key={i} className="bg-white rounded-xl px-6 py-4 shadow-md text-left">
                        <div className="text-[13px] font-semibold text-orange-600">{s.group}</div>
                        <div className="text-[13px] text-gray-700">{s.items}</div>
                    </div>
                ))}
            </div>
        </div>

        {/* Contact */}
        <div id="contact" className="flex flex-col space-y-2">
            <SectionTitle>CONTACT</SectionTitle>
            <div className="bg-white rounded-xl px-8 py-6 shadow-md flex flex-row flex-wrap items-center gap-6 text-[14px]">
                {BOOKING_URL && (
                    <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="font-semibold px-4 py-2 rounded-lg bg-orange-500 !text-white hover:bg-orange-600">Book a free 30-min intro call</a>
                )}
                <a href="mailto:puno.jrev@gmail.com" className="inline-flex items-center gap-2 text-[13px] font-semibold px-4 py-2 rounded-lg border border-orange-400 !text-orange-600 hover:bg-orange-50"><svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="#EA4335" aria-hidden="true"><path d="M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 0 1 0 19.366V5.457c0-2.023 2.309-3.178 3.927-1.964L5.455 4.64 12 9.548l6.545-4.91 1.528-1.145C21.69 2.28 24 3.434 24 5.457z" /></svg>puno.jrev@gmail.com</a>
                <a href="https://www.linkedin.com/in/john-rev-puno-98066a187/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-[13px] font-semibold px-4 py-2 rounded-lg border border-orange-400 !text-orange-600 hover:bg-orange-50"><svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="#0A66C2" aria-hidden="true"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" /></svg>LinkedIn</a>
                <a href="https://github.com/JrevTree" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-[13px] font-semibold px-4 py-2 rounded-lg border border-orange-400 !text-orange-600 hover:bg-orange-50"><svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="#111111" aria-hidden="true"><path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" /></svg>GitHub</a>
            </div>
        </div>

        {/* Link to software dev portfolio */}
        <div className="flex justify-center pb-8">
            <a href="/" className="text-[14px] font-semibold px-5 py-2.5 rounded-lg border border-orange-400 !text-orange-600 hover:bg-orange-50">See my software dev projects →</a>
        </div>
    </div>
);

export default VAPortfolio;
