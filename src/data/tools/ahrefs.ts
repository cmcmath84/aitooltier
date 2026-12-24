import { ToolReview } from "@/lib/types";

export const ahrefs: ToolReview = {
  slug: "ahrefs",
  name: "Ahrefs",
  tagline: "The SEO toolset that backlink experts swear by, with huge data and a clean interface. **New in December 2026: Agent Desk, a workspace where the Agent A assistant answers questions, runs scheduled checks and builds reports on paid plans.** Traffic Explorer, added in November, estimates where any site gets its visitors. A new version of Domain Rating is still delayed, with no new date as of December 21, 2026.",
  category: "ai-seo-tools",
  url: "https://ahrefs.com",

  scores: {
    easeOfUse: 7,
    outputQuality: 9,
    value: 6,
    features: 9,
    overall: 7.8,
  },

  hasFreeTier: true,
  pricing: [
    {
      plan: "Free",
      price: "$0",
      features: ["For your own website", "Limited Site Explorer and Site Audit", "Traffic Explorer for sites you own"],
    },
    {
      plan: "Starter",
      price: "$29",
      period: "month",
      features: ["Entry-level keyword and competitor research"],
    },
    {
      plan: "Lite",
      price: "$129",
      period: "month",
      features: ["1,000 credits per user/mo", "1 user (add 2 more at $40/mo each)", "Site Explorer and Keywords Explorer", "API and MCP access", "750 tracked keywords"],
    },
    {
      plan: "Standard",
      price: "$249",
      period: "month",
      features: ["Unlimited credits per user", "1 user (add 5 more at $60/mo each)", "Content Explorer", "2 years of history", "2,000 tracked keywords"],
    },
    {
      plan: "Advanced",
      price: "$449",
      period: "month",
      features: ["Everything in Standard", "1 user (add 10 more at $80/mo each)", "Data Studio integration", "5 years of history", "5,000 tracked keywords"],
    },
    {
      plan: "Enterprise",
      price: "Custom",
      period: "talk to sales",
      features: ["Everything in Advanced", "Uncapped API access", "SSO and audit log", "Unlimited history"],
    },
  ],

  pros: [
    "Backlink database is the largest and most accurate in the industry -- this is where Ahrefs truly dominates",
    "Site Explorer gives you a complete picture of any domain's organic traffic, top pages, and link profile in one view",
    "Content Explorer helps you find content gaps and link-building opportunities that other tools miss",
    "The UI is clean and fast -- compared to Semrush's cluttered interface, Ahrefs feels like a breath of fresh air",
  ],
  cons: [
    "Pricing is steep. Lite is $129 a month and caps each user at 1,000 credits, so heavy users burn through it fast",
    "Useful extras cost more on top of your plan. Content Kit, Report Builder, Brand Radar and Traffic Explorer are each sold separately",
    "AI content features feel tacked on and can't compete with dedicated AI writing tools",
    "Rank tracking is competent but not as feature-rich as dedicated rank trackers or even Semrush's offering",
  ],
  knownIssues: [
    {
      description: "Ahrefs launched Agent Desk, a workspace for AI marketing work (announced 2026-12-22 in its November and December update). Ask Ahrefs is now called Agent A and sits at the core of it. Agent A answers questions about your sites, competitors and keywords. It also sends marketing suggestions each morning, creates reports and briefs that teammates can comment on, runs scheduled checks, and works with Notion and Slack. Customers on paid plans below Enterprise have it now, with usage limits set by plan. Enterprise customers must ask their account manager. The same update adds a Paths report in Web Analytics, keyword lists in Site Explorer, Bot Analytics in API v3 and MCP, and write actions in the Ahrefs MCP server.",
      source: "Ahrefs blog: Agent Desk, Paths report, and more, November-December 2026 (ahrefs.com/blog/new-features-november-december-2026/, JSON-LD datePublished 2026-12-22) -- fetched 2026-12-24",
      date: "2026-12-22",
    },
    {
      description: "Ahrefs explained its AI Prompt Index in a post on December 8, 2026. The index is part of Brand Radar. You type in a brand and see how often AI answers mention it, with no setup. Ahrefs says it holds more than 600 million prompts, with answers from Google AI Overviews, Google AI Mode, Gemini, ChatGPT and Perplexity. It builds the prompts from its own keyword data and Google questions, so they are not copied from real chats. Answers are refreshed once a month. One AI index costs $199 a month. All five cost $699 a month.",
      source: "Ahrefs blog: AI Prompt Visibility Index (2026-12-08)",
      date: "2026-12-08",
    },
    {
      description: "Ahrefs delayed DR4, the next version of its Domain Rating score. It planned to switch on December 1, 2026. On that date it said it needs more time for final adjustments. Its post still gives no new date as of December 21. For now the app still uses the current model, DR3. Under DR4 about half as many sites will have a score, and subdomains will get their own. Your number may change even if your links do not. Ahrefs says a lower DR is not a judgment on your site.",
      source: "Ahrefs blog: preview of DR4 (2026-11-05, updated 2026-12-01)",
      date: "2026-12-01",
    },
    {
      description: "Ahrefs launched Traffic Explorer in beta on November 5, 2026. It estimates where any website gets its visitors, including search, social, messaging apps and AI assistants. It costs $99 a month or $990 a year, and it is free for sites you have verified as your own. You can buy it without a main plan. The numbers are estimates, so trust the trends more than exact counts. A bigger Traffic & Market report at $299 a month is marked as coming soon.",
      source: "Ahrefs blog: Traffic Explorer (2026-11-05), Ahrefs pricing page",
      date: "2026-11-05",
    },
    {
      description: "Ahrefs added an Adaptive traffic model in its July and August 2026 update. It gives each type of Google result its own click rate, including AI Overviews. You turn it on in settings, and Ahrefs plans to make it the default after testing. Traffic estimates may shift when you switch. Brand Radar's set of prompts also grew from around 14 million to 30 million.",
      source: "Ahrefs blog: new features, July and August 2026",
      date: "2026-09-29",
    },
    {
      description: "Ahrefs prices, last checked December 21, 2026: Free, Starter $29, Lite $129, Standard $249 and Advanced $449 a month. Paying annually saves up to 17%. Enterprise showed $1,499 in August and now says talk to sales. Credits are capped only on Lite, at 1,000 per user. API and MCP access now start on Lite. Brand Radar starts at $199 a month, or $699 for every AI index. Custom prompt packages cost $50, $100 or $250 for 2,500, 7,000 or 25,000 checks. Extra checks cost $0.020, $0.015 or $0.010 each. Content Kit starts at $99, Report Builder is $99, and Project Boost is $20 or $200 per project. Ahrefs also sells Letaido, a separate AI agent workspace for marketing teams, at $99 a month.",
      source: "Ahrefs pricing page (ahrefs.com/pricing)",
      date: "2026-08-03",
    },
    {
      description: "Credit usage on Lite plan is opaque -- users report running out of credits mid-month without clear tracking",
      source: "Reddit r/SEO",
      date: "2026-03",
    },
    {
      description: "Keyword difficulty scores sometimes disagree significantly with actual ranking difficulty for long-tail terms",
      source: "Reddit r/bigseo",
      date: "2026-02",
    },
  ],
  bestFor: "SEO professionals and agencies who need the best backlink data and competitive analysis available.",
  notFor: "Small businesses or bloggers on a budget -- the pricing is hard to justify unless SEO is your primary growth channel.",
  verdict: "Ahrefs is the gold standard for backlink analysis and competitive research. The data quality is genuinely best-in-class, and the interface makes complex SEO data approachable. But the pricing is a real barrier. The $29 Starter plan is limited, Lite costs $129 a month with a credit cap, and unlimited credits start at $249. The newer AI features are fine but nothing special. If backlinks and competitive analysis are central to your work, Ahrefs is worth the investment. If you mostly need keyword research and on-page tools, Semrush might give you more for less.",

  lastReviewedDate: "2026-12-24",
  dataSources: [
    { name: "Ahrefs blog: Agent Desk, Paths report, and more (2026-12-22)", url: "https://ahrefs.com/blog/new-features-november-december-2026/", dateAccessed: "2026-12-24" },
    { name: "Ahrefs blog: AI Prompt Visibility Index (2026-12-08)", url: "https://ahrefs.com/blog/ai-prompt-index/", dateAccessed: "2026-12-21" },
    { name: "Ahrefs blog: Brand Radar and its prices (2026-12-08)", url: "https://ahrefs.com/blog/brand-radar/", dateAccessed: "2026-12-21" },
    { name: "Letaido by Ahrefs ($99 a month)", url: "https://letaido.com/", dateAccessed: "2026-12-21" },
    { name: "Ahrefs pricing page (all plans and add-ons re-checked)", url: "https://ahrefs.com/pricing", dateAccessed: "2026-12-21" },
    { name: "Ahrefs blog: preview of DR4 (2026-11-05, rollout update 2026-12-01)", url: "https://ahrefs.com/blog/domain-rating-dr4/", dateAccessed: "2026-12-21" },
    { name: "Ahrefs blog: Traffic Explorer (2026-11-05)", url: "https://ahrefs.com/blog/traffic-explorer/", dateAccessed: "2026-12-21" },
    { name: "Ahrefs blog: new features in July and August 2026", url: "https://ahrefs.com/blog/new-features-july-august-2026/", dateAccessed: "2026-12-03" },
    { name: "Ahrefs official site", dateAccessed: "2026-03-27" },
    { name: "G2 Reviews", dateAccessed: "2026-03-27" },
    { name: "Reddit r/SEO", dateAccessed: "2026-03-27" },
  ],
  affiliateUrl: "https://ahrefs.com",
  status: "active",
  metaTitle: "Ahrefs Review 2026: Best Backlink Tool, Worth the Price?",
  metaDescription: "Ahrefs review: top backlink data, Traffic Explorer and AI visibility tools. Plans from $29 to $449 a month. Scores, pros and cons.",
};
