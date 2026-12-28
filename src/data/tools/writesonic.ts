import { ToolReview } from "@/lib/types";

export const writesonic: ToolReview = {
  slug: "writesonic",
  name: "Writesonic",
  tagline: "**Writesonic renamed its plans in December 2026: Essentials is $79, Pro $199 and Scale $399 a month billed yearly, and each tracks any 3 AI platforms you choose.** It is an AI search visibility (GEO) platform that tracks how ChatGPT, Gemini, Google AI Overviews and other AI engines talk about your brand. The pricing page no longer lists AI article allowances.",
  category: "ai-writing-tools",
  url: "https://writesonic.com",

  scores: {
    easeOfUse: 8,
    outputQuality: 7,
    value: 6,
    features: 7,
    overall: 7.0,
  },

  hasFreeTier: false,
  pricing: [
    { plan: "Essentials (verified 2026-12-28)", price: "$79", period: "month (billed yearly; save $240/yr vs monthly; self-serve from $99/mo)", features: ["Any 3 AI platforms of your choice, checked daily: 50 prompts, 4,500 AI answers a month", "1 project, 1 country; unlimited team members", "Action Center: top 10 ranked actions, refreshed every 2 weeks", "5 Prompt Explorer lookups a month, 5 SEO technical audits; AI Search Console"] },
    { plan: "Pro (verified 2026-12-28)", price: "$199", period: "month (billed yearly; save $600/yr)", features: ["Any 3 AI platforms: 150 prompts, 13,500 AI answers a month", "2 projects, 3 countries; unlimited team members", "Action Center: top 25 ranked actions, refreshed weekly", "10 Prompt Explorer lookups a month, 10 SEO technical audits"] },
    { plan: "Scale (verified 2026-12-28)", price: "$399", period: "month (billed yearly; save $1,200/yr)", features: ["Any 3 AI platforms: 350 prompts, 31,500 AI answers a month", "5 projects, unlimited countries; prompt targets and hyperlocal tracking", "Shopping, ads and social tracking; Fact-check on 20% of prompts (500 facts)", "Top 50 ranked actions weekly; Looker Studio; 15 SEO technical audits; 1:1 onboarding call"] },
    { plan: "Enterprise (verified 2026-12-28)", price: "Custom", features: ["Billed yearly; a 90-day pilot is available", "All 13 AI platforms, with Claude as an add-on", "Every ranked action with custom priorities; competitor gap analysis and impersonation monitoring", "SSO, custom roles and a security review; Slack support with a named CSM and solutions engineer"] },
  ],

  pros: [
    "Fact Check (2026-11-04) lists wrong claims AI engines make about your brand and traces each one to the page the AI cited. It is on the Scale and Enterprise plans",
    "WordPress integration lets you publish directly from the dashboard, which saves real time",
    "AI search visibility tracking is a unique angle that most writing tools don't offer",
    "Every plan now includes unlimited team members and the AI Search Console added on 2026-12-10",
    "7-day free trial plus a 7-day, no-questions-asked refund, so you can see your own AI-visibility numbers before committing",
  ],
  cons: [
    "Plans cap prompts, tracked answers, Prompt Explorer lookups and SEO audits, and each self-serve plan tracks only 3 AI platforms. Extra prompts cost $85 a month per 50",
    "The free trial needs a card. Writesonic says it is not charged if you cancel before day 7, but your bank may show a temporary $1 hold",
    "Much pricier than it was: the entry plan is now $79/mo billed yearly (was $39). Fact Check, shopping and ads tracking need the $399 Scale plan, and tracking all 13 AI platforms is Enterprise-only",
    "Output quality for long-form content is inconsistent and often needs heavy editing",
    "History of breaking promises to lifetime deal buyers, which doesn't inspire confidence in the company",
  ],
  knownIssues: [
    {
      description: "Plans renamed and rebuilt around 3 platforms of your choice: Between December 9 and December 28, 2026, Writesonic replaced its Starter, Basic and Growth plans with Essentials, Pro and Scale. Prices did not move: $79, $199 and $399 a month billed yearly. Each plan now tracks any 3 AI platforms you pick from a list of seven, with 50, 150 or 350 prompts. Every plan includes unlimited team members, so there is no longer a fee for extra users. Extra prompts cost $85 a month per 50. The page no longer lists AI article allowances. Fact Check, shopping and ads tracking need Scale. Enterprise tracks all 13 platforms, with Claude as an add-on. Writesonic did not date the change.",
      source: "writesonic.com/pricing (plan cards and FAQ, rendered via Firecrawl and curl) and writesonic.com, compared with our saved copies from 2026-12-09 -- fetched 2026-12-28",
      date: "2026-12-28",
    },
    {
      description: "AI Search Console is on every plan (vendor-primary): On 2026-12-10 Writesonic launched AI Search Console. It puts your tracked AI visibility next to ChatGPT Business Hub data and GA4 data. That lets you follow the path from AI visibility to ChatGPT mentions, clicks, visits and the GA4 conversions you choose. Writesonic says it is included on every plan at no extra cost.",
      source: "Writesonic blog (writesonic.com/blog/introducing-ai-search-console, JSON-LD 2026-12-10) -- fetched 2026-12-28",
      date: "2026-12-10",
    },
    { description: "Fact Check, rebuilt Sentiment and a first agent (vendor-primary): On 2026-11-04 Writesonic shipped Fact Check, which lists wrong claims AI engines make about your brand and traces each one to the page the AI cited. It also rebuilt Sentiment, made Citation Decay public and added social citations from YouTube, LinkedIn and Reddit. Shopping visibility now goes down to the SKU. Its first agent, Outreach, finds the author of a cited page, drafts an email and sends it from the platform. Outreach is an add-on you request in the app. Muse Spark tracking arrived on 2026-10-14, so Enterprise now tracks 10 AI platforms. The pricing page also says the 7-day trial now needs a card.", source: "Writesonic blog (writesonic.com/blog/whats-new-in-writesonic, JSON-LD 2026-11-04; writesonic.com/blog/muse-spark-tracking, JSON-LD 2026-10-14); writesonic.com/pricing FAQ -- fetched 2026-12-09", date: "2026-11-04" },
    { description: "REPOSITIONED AS A GEO PLATFORM, PRICES ROUGHLY DOUBLED (pricing check 2026-10-19): writesonic.com now titles itself an **AI Search Visibility Platform**, and its plans are built around tracking how ChatGPT, Gemini and Google AI Overviews mention your brand, with AI articles and site audits as allowances. The Lite $39 / Standard $79 / Professional $159 lineup and the free plan this page showed since April are gone. Current plans, billed yearly: **Starter $79/mo, Basic $199/mo, Growth $399/mo, Enterprise custom** (monthly billing costs more -- the cards say save $240 / $600 / $1,200 a year). There is a free trial with no credit card but no free plan on the pricing page. Extra users are $50/user/month.", source: "writesonic.com/pricing", date: "2026-10-19" },
    { description: "Multiple users report being charged after cancelling subscriptions, with slow or absent customer support responses", source: "Trustpilot", date: "2025-12" },
    { description: "AppSumo lifetime deal holders lost access to features they were promised, causing significant backlash", source: "Reddit", date: "2025-06" },
    { description: "Credit consumption rates feel unpredictable -- users run out mid-month without clear tracking of what used their credits", source: "G2 Reviews", date: "2026-01" },
  ],
  bestFor: "Marketing and SEO teams whose real question is 'what do ChatGPT and AI Overviews say about us?' -- Writesonic now bundles AI-visibility tracking with a ranked list of fixes and SEO technical audits, which suits teams that want GEO tracking and a to-do list in one bill.",
  notFor: "Anyone who just wants an AI writer. At $79+/mo billed yearly, you are paying mostly for visibility tracking; for drafting copy, Claude or ChatGPT directly costs a fraction of that.",
  verdict: "Writesonic has picked a lane: it is now an AI search visibility (GEO) platform first and a writing tool second. The December 2026 pricing page drops article allowances and sells tracked prompts, a ranked Action Center and SEO technical audits. That focus makes more sense than the old do-everything pitch, but the price of entry has roughly doubled to $79/mo billed yearly, each self-serve plan tracks only 3 AI platforms, Fact Check and shopping tracking sit on the $399 Scale plan, and there is no longer a free plan. Judge it against dedicated AI-visibility trackers, not against ChatGPT -- as a pure writing tool it is now hard to justify.",

  lastReviewedDate: "2026-12-28",
  dataSources: [
    { name: "Writesonic blog: Introducing AI Search Console (2026-12-10)", url: "https://writesonic.com/blog/introducing-ai-search-console", dateAccessed: "2026-12-28" },
    { name: "Writesonic blog: Product posts (newest: AI Search Console, 2026-12-10)", url: "https://writesonic.com/blog/category/product", dateAccessed: "2026-12-28" },
    { name: "Writesonic pricing -- Essentials $79, Pro $199, Scale $399 billed yearly (self-serve from $99/mo), Enterprise custom; trial needs a card", url: "https://writesonic.com/pricing", dateAccessed: "2026-12-28" },
    { name: "Writesonic blog: What's new in Writesonic -- Fact Check, Sentiment, Citation Decay, social citations, Outreach Agent (2026-11-04)", url: "https://writesonic.com/blog/whats-new-in-writesonic", dateAccessed: "2026-12-28" },
    { name: "Writesonic blog: Introducing Muse Spark tracking (2026-10-14)", url: "https://writesonic.com/blog/muse-spark-tracking", dateAccessed: "2026-12-09" },
    { name: "Writesonic official site (Writesonic, Inc.; 'AI Search Visibility Platform for GEO & AEO'; 13 AI search platforms)", url: "https://writesonic.com/", dateAccessed: "2026-12-28" },
    { name: "Writesonic pricing", url: "https://writesonic.com/pricing", dateAccessed: "2026-10-19" },
    { name: "Writesonic official site", dateAccessed: "2026-04-02" },
    { name: "G2 Reviews", dateAccessed: "2026-04-02" },
    { name: "Trustpilot reviews", dateAccessed: "2026-04-02" },
    { name: "Self Made Millennials review", dateAccessed: "2026-04-02" },
  ],
  affiliateUrl: "https://writesonic.com",
  status: "active",
  metaTitle: "Writesonic Review 2026: AI Search Visibility From $79",
  metaDescription: "Writesonic review, December 2026: a GEO platform that tracks your brand in AI answers. Essentials $79, Pro $199, Scale $399 a month billed yearly. 7-day trial.",
};
