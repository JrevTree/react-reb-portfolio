import React from "react";
import { Images, SkillAssets } from "../assets/Assets";
import PortfolioPdfLinks from "./PortfolioPdfLinks";
import ContactLinks from "./ContactLinks";
import ProjectsVA from "./sections/ProjectsVA";
import { postPurchaseImages, abandonedCartImages, segmentedCampaignImages, integrationImages } from "../data/caseStudyImages";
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
        problem: "Business owners juggle several tools with no single view of what's happening — a new order in Shopify doesn't automatically alert the team or feed into marketing automation.",
        solution: "n8n listens for new Shopify orders via webhook, logs the order details to a Google Sheet, sends a real-time Discord notification to the team, then looks up the customer's Klaviyo profile and updates it with custom last_order_value and last_order_date properties — extending Klaviyo's native order tracking so marketing flows can segment and personalize around a customer's most recent purchase.",
        tools: ["Shopify", "Klaviyo", "n8n", "Google Sheets", "Discord"],
        media: integrationImages,
        result: "Connects the tools without manual data entry — every paid order is logged, the team is notified instantly, and Klaviyo gains a ready-to-use property for building targeted email segments (e.g. recent high-value customers, or win-back flows for lapsed buyers).",
    },
];

// Paste your Cal.com / Calendly link here (e.g. "https://cal.com/your-name/intro").
// While empty, the booking buttons are hidden so there's no dead link.
const BOOKING_URL = "https://cal.com/john-rev-puno/30min";

const skills: { group: string; items: string; tools: { name: string; logo: string }[] }[] = [
    { group: "E-commerce", items: "Shopify (Liquid, theme customization, Admin API, webhooks)", tools: [{ name: "Shopify", logo: SkillAssets.Shopify }] },
    { group: "Marketing & Automation", items: "Klaviyo (Flows, Segments, Campaigns, personalization) · n8n (webhooks, API integrations, workflow logic)", tools: [{ name: "Klaviyo", logo: SkillAssets.Klaviyo }, { name: "n8n", logo: SkillAssets.N8n }] },
    { group: "AI", items: "Claude (AI-assisted building, prompt design, and AI agents in automation workflows)", tools: [{ name: "Claude", logo: SkillAssets.Claude }] },
    { group: "Background", items: "Full-stack development (JavaScript, React, Flutter, API integrations, debugging)", tools: [{ name: "JavaScript", logo: SkillAssets.JavaScript }, { name: "React", logo: Images.React }, { name: "Flutter", logo: Images.Flutter }] },
];

const VAPortfolio: React.FC = () => (
    <div className="space-y-8">
        {/* Hero */}
        <div className="flex flex-col-reverse md:flex-row items-center gap-6 md:gap-8 bg-white text-black rounded-xl px-5 py-6 md:px-12 md:py-10 md:min-h-[300px] shadow-md">
            <div className="flex flex-col space-y-4 w-full max-w-xl">
                <div className="font-bold text-[22px] tracking-wide">JOHN REV PUNO</div>
                <div className="font-bold text-[18px]">
                    I connect <span className="text-orange-400">Shopify</span>, <span className="text-orange-400">Klaviyo</span>, and <span className="text-orange-400">n8n</span> so stores run on autopilot.
                </div>
                <p className="text-[14px] leading-relaxed text-gray-700">
                    Helping small e-commerce brands automate order follow-ups, recover abandoned carts, and sync their tools — without hiring a full-time developer.
                </p>
                <div className="flex flex-row flex-wrap justify-center md:justify-start gap-3 pt-1">
                    {BOOKING_URL && (
                        <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="text-[13px] font-semibold px-4 py-2 rounded-lg bg-orange-500 !text-white hover:bg-orange-600">Book a free consultation</a>
                    )}
                    <a href="#case-studies" className="text-[13px] font-semibold px-4 py-2 rounded-lg border border-orange-400 !text-orange-600 hover:bg-orange-50">See my work</a>
                    <a href="#contact" className="text-[13px] font-semibold px-4 py-2 rounded-lg border border-orange-400 !text-orange-600 hover:bg-orange-50">Contact me</a>
                </div>
                <PortfolioPdfLinks />
            </div>
            <div className="flex items-center justify-center shrink-0 md:ml-auto">
                <img src={Images.Groot} alt="Groot" className="h-[150px] md:h-[240px]" />
            </div>
        </div>

        {/* About */}
        <div className="flex flex-col space-y-2">
            <SectionTitle>ABOUT</SectionTitle>
            <div className="bg-white rounded-xl px-5 py-5 md:px-8 md:py-6 shadow-md text-[14px] leading-relaxed text-gray-700 text-left">
                I'm a software developer turned automation specialist. Years of working with API integrations, debugging, and workflow logic
                mean my automations are built to be reliable, not just connected. I focus on Shopify, Klaviyo, and n8n — a specialist
                for e-commerce brands, not a generic virtual assistant.
                <div className="pt-3">
                    <a href="/" className="text-[13px] font-semibold !text-orange-600 hover:!text-orange-700">Also a full-stack developer → see my dev work</a>
                </div>
            </div>
        </div>

        {/* Skills */}
        <div className="flex flex-col space-y-2">
            <SectionTitle>SKILLS &amp; TOOLS</SectionTitle>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {skills.map((s, i) => (
                    <div key={i} className="bg-white rounded-xl px-6 py-4 shadow-md text-left">
                        <div className="text-[13px] font-semibold text-orange-600">{s.group}</div>
                        <div className="text-[13px] text-gray-700">{s.items}</div>
                        <div className="flex flex-wrap gap-2 pt-3">
                            {s.tools.map((t, j) => (
                                <span key={j} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-gray-200 shadow-sm">
                                    <img src={t.logo} alt="" className="w-4 h-4 object-contain shrink-0" />
                                    <span className="text-[11px] font-semibold text-gray-700 whitespace-nowrap">{t.name}</span>
                                </span>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>

        {/* Case studies */}
        <div id="case-studies"><CaseStudies items={caseStudies} /></div>

        {/* More n8n work (existing) */}
        <ProjectsVA />

        {/* Contact */}
        <div id="contact" className="flex flex-col space-y-2">
            <SectionTitle>CONTACT</SectionTitle>
            <div className="bg-white rounded-xl px-5 py-5 md:px-8 md:py-6 shadow-md flex flex-row flex-wrap justify-center md:justify-start items-center gap-4 md:gap-6 text-[14px]">
                {BOOKING_URL && (
                    <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="font-semibold px-4 py-2 rounded-lg bg-orange-500 !text-white hover:bg-orange-600">Book a free 30-min intro call</a>
                )}
                <ContactLinks />
            </div>
        </div>

        {/* Link to software dev portfolio */}
        <div className="flex justify-center pb-8">
            <a href="/" className="text-[14px] font-semibold px-5 py-2.5 rounded-lg border border-orange-400 !text-orange-600 hover:bg-orange-50">See my software dev projects →</a>
        </div>
    </div>
);

export default VAPortfolio;
