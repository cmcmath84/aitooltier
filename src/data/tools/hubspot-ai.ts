import { ToolReview } from "@/lib/types";

export const hubspotAi: ToolReview = {
  slug: "hubspot-ai",
  name: "HubSpot AI",
  tagline: "**HubSpot's new Inbound Agent beta charges 1,000 HubSpot Credits per qualified lead after 14 free days, and Customer Agent now reaches Starter plans.** Agent Hub, HubSpot's home for AI agents, is included in Starter, Professional and Enterprise, and agents bill through credits at $0.010 each. AI is built into HubSpot's CRM and marketing suite to write emails, score leads and build reports.",
  category: "ai-marketing-tools",
  url: "https://hubspot.com",

  scores: {
    easeOfUse: 7,
    outputQuality: 6,
    value: 5,
    features: 8,
    overall: 6.5,
  },

  hasFreeTier: true,
  pricing: [
    {
      plan: "Free CRM",
      price: "$0",
      features: [
        "Free for up to 2 users, no credit card required",
        "Limited AI features",
        "AI email writer",
        "Basic chatbot",
        "Contact management",
      ],
    },
    {
      plan: "Marketing Hub Starter",
      price: "$20",
      period: "seat/month",
      features: [
        "500 HubSpot Credits",
        "1,000 marketing contacts",
        "Agent Hub, Agent Builder and Data Agent",
        "Email marketing, simple marketing automation, CRM segments, ad management",
        "New customers, limited time: $7 per seat per month with an annual commitment, or $10 month-to-month (save up to 65%)",
      ],
    },
    {
      plan: "Marketing Hub Professional",
      price: "$890",
      period: "month",
      features: [
        "Includes 3 Core Seats; additional Core Seats from $45/month",
        "3,000 HubSpot Credits",
        "2,000 marketing contacts",
        "Marketing studio, AEO and Nurture Agent (all beta), social media, video creation and editing",
        "Lead scoring up to 5 scores (AI recommendations are Enterprise-only)",
        "Shown with a lower $800 starting price on HubSpot's pricing page",
        "Required one-time Professional Onboarding fee: $3,000",
      ],
    },
    {
      plan: "Marketing Hub Enterprise",
      price: "$3,600",
      period: "month",
      features: [
        "Includes 5 Core Seats; additional Core Seats from $75/month",
        "5,000 HubSpot Credits",
        "10,000 marketing contacts",
        "Lead scoring with AI recommendations, up to 50 scores",
        "Required one-time Enterprise Onboarding fee: $7,000",
      ],
    },
    {
      plan: "Customer Agent (HubSpot Credits)",
      price: "$0.50",
      period: "per resolved conversation",
      features: [
        "50 HubSpot Credits per resolved text conversation, at $0.010 per credit",
        "Available on Starter, Professional and Enterprise; 14 days of free access when you first set it up",
        "Voice: $0.50 per minute (50 credits per minute, beta)",
        "Counts as resolved if not handed to a human rep for 72 hours, or if the agent qualifies a lead",
      ],
    },
    {
      plan: "Inbound Agent, beta (HubSpot Credits)",
      price: "$10",
      period: "per qualified lead",
      features: [
        "1,000 HubSpot Credits to qualify one lead in a website conversation; 100 credits ($1) for a partly qualified lead",
        "You pay only for the highest outcome in each conversation",
        "14 days of free access after you publish the agent",
        "Available on Starter, Professional and Enterprise",
      ],
    },
    {
      plan: "Prospecting Agent (HubSpot Credits)",
      price: "$1",
      period: "per lead recommendation",
      features: [
        "100 HubSpot Credits to recommend outreach for one lead, at $0.010 per credit",
        "Charged per lead recommendation, not per qualified lead",
        "Starter includes 500 credits, Professional 3,000 and Enterprise 5,000; extra credits via Pay-as-You-Go or capacity packs",
        "Customers on flexible seats-and-credits pricing have different credit rates",
      ],
    },
    {
      plan: "HubSpot AEO (standalone)",
      price: "$50",
      period: "month",
      features: [
        "$45/month if you pay annually",
        "Tracks 25 prompts daily across ChatGPT, Gemini and Perplexity; buy more prompts any time",
        "28-day free trial; no other HubSpot subscription required",
        "Also included in Marketing Hub Professional and Enterprise",
      ],
    },
  ],

  pros: [
    "AI features are woven throughout the platform -- email drafting, blog posts, social copy, reporting all in one place",
    "Predictive lead scoring uses your actual CRM data, not generic models, so it improves over time",
    "The AI chatbot builder is solid for customer-facing support and lead qualification on your site",
    "Content remix feature lets you turn a blog post into social posts, emails, and ads quickly",
    "Using HubSpot from Claude, ChatGPT, Gemini or Microsoft Copilot through its connectors is included with a seat at no extra cost",
  ],
  cons: [
    "The pricing cliff from Starter ($20 per seat per month) to Professional ($890 per month for 3 seats, plus a required $3,000 onboarding fee) is steep, and per-outcome agent charges add up: the Inbound Agent beta uses 1,000 credits per qualified lead",
    "AI-generated marketing copy is bland and generic without significant prompt engineering and editing",
    "You're locked into HubSpot's ecosystem -- the AI only works with HubSpot data and tools",
    "Setup and onboarding is complex even for experienced marketers -- this isn't a plug-and-play tool",
  ],
  knownIssues: [
    {
      description: "Inbound Agent beta with per-lead pricing: HubSpot published its help article on 2026-12-01. The agent chats with visitors on your website, qualifies them against your criteria and offers a meeting link to good fits. It is an opt-in beta for Starter, Professional and Enterprise accounts. After you publish it, you get 14 days of free access. Then it uses 1,000 HubSpot Credits for each qualified lead and 100 credits for a partly qualified one. You pay only for the best outcome in each conversation. Accounts that published it during the private beta were due to start using credits on December 15. The help article, last modified on 2026-12-21, still words that as upcoming, so the credit start is not confirmed on the vendor page as of 2026-12-24.",
      source: "HubSpot Knowledge Base: Create and set up inbound agent (datePublished 2026-12-01); HubSpot Product and Services Catalog credits rate sheet; hubspot.com/new -- fetched 2026-12-10",
      date: "2026-12-01",
    },
    {
      description: "Customer Agent now listed for Starter: HubSpot's Customer Agent page and help article, updated 2026-12-02, now say Starter, Professional or Enterprise is required. Our October check said Professional or Enterprise only. HubSpot does not date the change. The price is the same: 50 credits, or $0.50, per resolved conversation. First-time users can opt in to 14 days of free access. HubSpot's November roundup, posted 2026-12-01, added SMS replies, which need the SMS add-on, plus CRM file access and batch tests across chat, email and voice.",
      source: "hubspot.com Customer Agent page; HubSpot Knowledge Base: Understand the customer agent (dateModified 2026-12-02); HubSpot Community: HubSpot Product Updates for November 2026 (published 2026-12-01) -- fetched 2026-12-10",
      date: "2026-12-02",
    },
    {
      description: "Two AI features are being removed: The November roundup says the AI Clusters tab in Segments goes away on December 9. The removal was due on that date and is not confirmed on the vendor page as of 2026-12-24. The roundup still lists it as upcoming, and HubSpot has not posted a December roundup yet. Saved segments keep working. AI enrichment of the ticket category property ends on January 10, 2027, and HubSpot asks Service Hub Enterprise users to move to topics. The same roundup added Breeze Research reports and brought Brand Voice and Brand Knowledge to Starter plans.",
      source: "HubSpot Community: HubSpot Product Updates for November 2026 (published 2026-12-01), fetched 2026-12-10",
      date: "2026-12-01",
    },
    {
      description: "Headless pricing: On 2026-11-18 HubSpot explained how it will charge for AI tools that work with HubSpot from outside. Everyday use from Claude, ChatGPT, Gemini or Microsoft Copilot through HubSpot's connectors is included with each seat at no extra cost. Your own agents can call HubSpot's existing APIs, and that counts against your plan's API capacity, not credits. HubSpot is building a governed space for outside agents, and work done there will use HubSpot Credits.",
      source: "HubSpot newsroom: HubSpot is headless. Here's how we'll price it (updated 11/18/26), fetched 2026-12-10",
      date: "2026-11-18",
    },
    {
      description: "New CEO: On 2026-11-12 HubSpot said co-founder Brian Halligan is returning as CEO to lead what it calls a refounding of the company. Yamini Rangan stepped down as CEO and from the board the same day. HubSpot, Inc. still owns the product, and no plan or price changes were announced with the news.",
      source: "HubSpot newsroom: HubSpot Announces Leadership Transition (November 12, 2026), fetched 2026-12-10",
      date: "2026-11-12",
    },
    {
      description: "Credit-based agent pricing: HubSpot AI agents now bill through HubSpot Credits at $0.010 per credit. Customer Agent uses 50 credits ($0.50) per resolved text conversation and at the time required Professional or Enterprise (Starter since, see above). Prospecting Agent uses 100 credits ($1.00) per lead outreach recommendation, not per qualified lead. Starter includes 500 credits and Professional 3,000",
      source: "HubSpot product and services catalog, Customer Agent page, Marketing Hub pricing",
      date: "2026-10-29",
    },
    {
      description: "Breeze branding replaced by Agent Hub: HubSpot's AI product page is now titled Agent Hub, which is included in all Starter, Professional and Enterprise editions, and custom agents built in Agent Builder consume HubSpot Credits. Marketing Hub Starter now lists at $20 per seat per month, with a new-customer promotion from $7",
      source: "HubSpot Agent Hub page, Marketing Hub pricing",
      date: "2026-10-29",
    },
    {
      description:
        "AI content assistant sometimes ignores brand voice settings and reverts to generic corporate tone",
      source: "HubSpot Community Forum",
      date: "2026-02",
    },
    {
      description:
        "Predictive lead scoring can produce unreliable scores when CRM data has inconsistent formatting",
      source: "Reddit r/hubspot",
      date: "2026-03",
    },
  ],
  bestFor:
    "Mid-size marketing teams already on HubSpot who want to speed up content creation and lead management.",
  notFor:
    "Small businesses or solopreneurs -- the price tag for meaningful AI features is hard to justify.",
  verdict:
    "HubSpot's AI features are genuinely useful if you're already paying for the Professional tier. The lead scoring and reporting AI are the real standouts. But the massive price jump to access most features, combined with mediocre content generation quality, makes this a tough sell unless HubSpot is already your marketing hub. Customer Agent and the Inbound Agent beta now work on Starter, which softens that jump, but both bill per outcome in credits. The AI is a nice addition to HubSpot -- it's not a reason to buy HubSpot.",

  lastReviewedDate: "2026-12-24",
  dataSources: [
    { name: "HubSpot Community: Releases and Updates board (newest roundup is November 2026)", url: "https://community.hubspot.com/t5/Releases-and-Updates/bg-p/releases-updates", dateAccessed: "2026-12-24" },
    { name: "HubSpot Community: HubSpot Product Updates for November 2026 (re-checked; AI Clusters removal still listed as upcoming)", url: "https://community.hubspot.com/t/hubspot-product-updates-for-november-2026/166292", dateAccessed: "2026-12-24" },
    { name: "HubSpot Knowledge Base: Create and set up inbound agent (re-checked; dateModified 2026-12-21; December 15 credit start still worded as upcoming)", url: "https://knowledge.hubspot.com/ai/create-and-set-up-inbound-agent", dateAccessed: "2026-12-24" },
    { name: "HubSpot Marketing Hub pricing (Free, Starter, Professional, Enterprise, HubSpot AEO $50/mo)", url: "https://www.hubspot.com/pricing/marketing", dateAccessed: "2026-12-10" },
    { name: "HubSpot Agent Hub (AI agents)", url: "https://www.hubspot.com/products/artificial-intelligence", dateAccessed: "2026-12-10" },
    { name: "HubSpot Customer Agent (Starter, Professional or Enterprise; $0.50 per resolution)", url: "https://www.hubspot.com/products/artificial-intelligence/ai-customer-service-agent", dateAccessed: "2026-12-10" },
    { name: "HubSpot Product and Services Catalog (credit rates, $0.010 per credit)", url: "https://legal.hubspot.com/hubspot-product-and-services-catalog", dateAccessed: "2026-12-10" },
    { name: "HubSpot Knowledge Base: Create and set up inbound agent (published 2026-12-01)", url: "https://knowledge.hubspot.com/ai/create-and-set-up-inbound-agent", dateAccessed: "2026-12-10" },
    { name: "HubSpot Knowledge Base: Understand the customer agent (updated 2026-12-02)", url: "https://knowledge.hubspot.com/customer-agent/understand-the-customer-agent", dateAccessed: "2026-12-10" },
    { name: "HubSpot Community: HubSpot Product Updates for November 2026 (2026-12-01)", url: "https://community.hubspot.com/t/hubspot-product-updates-for-november-2026/166292", dateAccessed: "2026-12-10" },
    { name: "HubSpot Community: HubSpot Product Updates for October 2026 (2026-11-02)", url: "https://community.hubspot.com/t/hubspot-product-updates-for-october-2026/163704", dateAccessed: "2026-12-10" },
    { name: "HubSpot newsroom: HubSpot is headless. Here's how we'll price it (2026-11-18)", url: "https://www.hubspot.com/company-news/pricing-headless", dateAccessed: "2026-12-10" },
    { name: "HubSpot newsroom: Leadership transition (2026-11-12)", url: "https://www.hubspot.com/company-news/leadership-transition", dateAccessed: "2026-12-10" },
    { name: "HubSpot Starter (promo $7/seat annual or $10/seat monthly, normally $20)", url: "https://www.hubspot.com/products/crm/starter", dateAccessed: "2026-12-10" },
    { name: "HubSpot AEO", url: "https://www.hubspot.com/products/aeo", dateAccessed: "2026-12-10" },
    { name: "What's New in HubSpot", url: "https://www.hubspot.com/new", dateAccessed: "2026-12-24" },
    { name: "HubSpot official site", url: "https://hubspot.com", dateAccessed: "2026-12-10" },
    { name: "MarTech: HubSpot moves to outcome-based Breeze pricing", url: "https://martech.org/hubspot-moves-to-outcome-based-pricing-for-some-breeze-ai-agents/", dateAccessed: "2026-04-17" },
    { name: "G2 Reviews", dateAccessed: "2026-04-17" },
    { name: "Reddit r/hubspot", dateAccessed: "2026-04-17" },
  ],
  affiliateUrl: "https://hubspot.com",
  status: "active",
  metaTitle: "HubSpot AI Review 2026: Agent Hub, Credits and Prices",
  metaDescription:
    "HubSpot AI review: Agent Hub, credit-priced AI agents and lead scoring in HubSpot CRM. Starter $20/seat/mo; Customer Agent $0.50 per resolution. December 2026.",
};
