# VA Portfolio — Current State (for review)

Please review this portfolio page and suggest concrete improvements: copy, structure, credibility, conversion (getting clients to contact or book), and design. Say which suggestions are highest impact.

## Context

- **Owner:** John Rev Puno, a software developer (full-stack) repositioning as an automation specialist / virtual assistant.
- **Target clients:** small e-commerce brands and business owners (non-technical), found via Upwork, OnlineJobs.ph and direct outreach.
- **Positioning:** Shopify + Klaviyo + n8n automation specialist, not a generic VA.
- **URL:** `https://react-reb-portfolio.vercel.app/VA-Portfolio`
- **Related page:** `https://react-reb-portfolio.vercel.app/` is a separate full-stack developer portfolio. The VA page links to it and vice versa.
- **Tech:** React 19 + Vite + Tailwind 4, hosted on Vercel. Single page, content hardcoded, no backend.
- **Visitor goal:** a business owner skimming for under 60 seconds should understand what I do and be able to contact me.

## Page structure (top to bottom)

1. Hero
2. About
3. Case Studies
4. More n8n projects (from my earlier portfolio)
5. Skills & Tools
6. Contact
7. Link to the software dev portfolio

## Content (current copy)

### 1. Hero
- Name: JOHN REV PUNO
- Headline: "I connect Shopify, Klaviyo, and n8n so stores run on autopilot."
- Subheadline: "Helping small e-commerce brands automate order follow-ups, recover abandoned carts, and sync their tools — without hiring a full-time developer."
- Buttons: "See my work" (scrolls to case studies), "Contact me" (scrolls to contact). A "Book a free consultation" button exists in the code but is **hidden**, because no booking link is set yet.
- Image: Groot illustration (right side).

### 2. About
"I'm a software developer turned automation specialist. Years of working with API integrations, debugging, and workflow logic mean my automations are built to be reliable, not just connected. I focus on Shopify, Klaviyo, and n8n — a specialist for e-commerce brands, not a generic virtual assistant."
Link: "Also a full-stack developer → see my dev work" (goes to `/`).

### 3. Case Studies
Each card shows: Problem, Solution, tool badges, optional highlight callout, optional screenshots/GIFs (**none added yet**), Result.

**Abandoned Cart Recovery** (Shopify, Klaviyo)
- Problem: Roughly 70% of online shoppers abandon checkout before buying — lost revenue with no way to follow up.
- Solution: A Shopify "Checkout Started" trigger starts a Klaviyo flow with a time delay, a conditional check that skips anyone who already purchased, and a recovery email that pulls the actual abandoned product name and the customer's first name.
- Highlight: Conditional logic ensures customers who already purchased never receive a redundant email.
- Result: Recovers lost sales automatically, with no manual follow-up.

**Post-Purchase Follow-Up** (Shopify, Klaviyo)
- Problem: Every new order needs a prompt, branded confirmation, but sending these by hand doesn't scale.
- Solution: A Shopify "Placed Order" event triggers a Klaviyo flow that sends a personalized thank-you email automatically.
- Result: Every customer gets an instant, personalized confirmation without manual work.

**Segmented Sale Campaign** (Shopify, Klaviyo)
- Problem: Sending the same promo to everyone devalues loyal customers and annoys first-time buyers.
- Solution: Built a dynamic "Recent Purchasers – 30 Days" segment that updates itself, then sent a targeted campaign to just that group.
- Result: Promotions reach the right audience, and the segment keeps itself current.

**Shopify + Klaviyo + n8n Integration** (Shopify, Klaviyo, n8n) — badge: COMING SOON (not built yet)
- Problem: Business owners juggle several tools with no single view of what's happening.
- Solution: n8n listens for new Shopify orders via webhook, logs the details to a Google Sheet or sends a Slack/Discord notification, and can update a custom property on the Klaviyo profile.
- Result: Connects the tools without manual data entry.

### 4. N8N Automation Projects (existing, richer cards)
Each has a description, context, tech pills, a 5-step flow, a workflow screenshot, and "What I learned."
1. **Google Maps Business Lead Generator** (n8n, Google Maps API): pulls local business leads into a Google Sheet, with deduplication.
2. **Website Submission Automation** (n8n, HubSpot, Slack, Gmail, Google Sheets): form webhook → HubSpot → Slack alert → welcome email → log to Sheets.
3. **TrendWear PH — AI Customer Support Agent** (n8n, OpenAI, AI Agent): 24/7 AI replies for a local fashion brand.
4. **AI Invoice Processing** (n8n, OCR, OpenAI, Google Sheets): extracts invoice data and routes approvals (auto-approve under $500).
5. **Email Automation** (n8n, Gmail/SMTP): classifies incoming email and sends auto-replies.
6. **FB Post Automation** (n8n, Facebook API): auto-publishes Facebook posts from a Google Sheet.

### 5. Skills & Tools
- E-commerce: Shopify (Liquid, theme customization, Admin API, webhooks)
- Marketing Automation: Klaviyo (Flows, Segments, Campaigns, personalization)
- Automation / Integration: n8n (webhooks, API integrations, workflow logic)
- Background: Full-stack development (JavaScript, API integrations, debugging)

### 6. Contact
- Email: puno.jrev@gmail.com
- LinkedIn and GitHub links
- A "Book a free 30-min intro call" button exists in the code but is **hidden** until a booking link is set.

### 7. Footer link
"See my software dev projects →" (goes to `/`).

## Known gaps (already aware of these)

- No screenshots, flow diagrams or demo GIFs on the Shopify and Klaviyo case studies yet.
- Case study 4 is not built yet.
- The booking link (Cal.com / Calendly) is not set, so booking buttons are hidden.
- No testimonials, client names or measurable results. The Result lines are general benefit statements, not real metrics.
- No Upwork or OnlineJobs.ph profile links.
- Contact is a mailto link only, with no form.
- The layout uses fixed two-column grids and has not been checked on mobile.
- The hero image is a Groot illustration, not a photo of me.

## Questions for the reviewer

1. Does the headline and positioning make sense to a non-technical store owner?
2. Is the case study format (Problem / Solution / Tools / Result) persuasive? What's missing?
3. Is the order of sections right? Should the n8n projects be merged into the case studies?
4. How should I handle having no client results or testimonials yet?
5. What would make a visitor more likely to book a call or send an email?
6. Which of the known gaps should I fix first?
