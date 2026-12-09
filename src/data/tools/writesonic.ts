import { ToolReview } from "@/lib/types";

export const writesonic: ToolReview = {
  slug: "writesonic",
  name: "Writesonic",
  tagline: "**On 2026-11-04 Writesonic added Fact Check, which shows what AI engines get wrong about your brand and which page they learned it from, plus an Outreach Agent add-on.** It is an AI search visibility (GEO) platform that tracks your brand in ChatGPT, Gemini and AI Overviews, with AI articles and SEO audits bundled in.",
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
    { plan: "Starter (verified 2026-12-09)", price: "$79", period: "month (billed yearly; save $240/yr vs monthly; self-serve from $99/mo)", features: ["Tracks ChatGPT, Gemini and Google AI Overviews: 50 prompts, 150 answers daily", "Ads monitoring", "15 AI articles/month, 10 site audits (100 pages each)", "1 user, 1 project; 10 agentic-workflow trial runs"] },
    { plan: "Basic (verified 2026-12-09)", price: "$199", period: "month (billed yearly; save $600/yr)", features: ["100 prompts, 300 answers tracked daily", "25 AI articles/month, 20 site audits (1,200 pages each)", "2 users, 1 project; 50 workflow trial runs", "Up to 3 extra users at $50/user/month"] },
    { plan: "Growth (verified 2026-12-09)", price: "$399", period: "month (billed yearly; save $1,200/yr)", features: ["200 prompts, 600 answers tracked daily", "Sentiment analysis + Action Center trial (5 off-page + 5 on-page actions/month)", "50 AI articles/month (20 more for $100/month), 50 site audits (2,500 pages each)", "3 users, 2 projects; 100 workflow trial runs; up to 2 extra users at $50/user/month"] },
    { plan: "Enterprise (verified 2026-12-09)", price: "Custom", features: ["All 10 AI platforms tracked: adds Google AI Mode, Perplexity, Claude, Grok, Muse Spark, Bing and Meta AI", "Full Action Center, agentic workflows and the Outreach Agent", "Fact Check, Citation Decay and social citations", "SSO/SAML, SOC 2 Type II, HIPAA, GDPR; dedicated AI search strategist"] },
  ],

  pros: [
    "Fact Check (2026-11-04) lists wrong claims AI engines make about your brand and traces each one to the page the AI cited",
    "WordPress integration lets you publish directly from the dashboard, which saves real time",
    "AI search visibility tracking is a unique angle that most writing tools don't offer",
    "7-day free trial plus a 7-day, no-questions-asked refund, so you can see your own AI-visibility numbers before committing",
  ],
  cons: [
    "Plans cap prompts, tracked answers, articles and site audits, so a busy team can hit a limit mid-month. On Growth, 20 extra articles cost $100 a month",
    "The free trial needs a card. Writesonic says it is not charged if you cancel before day 7, but your bank may show a temporary $1 hold",
    "Much pricier than it was: the entry plan is now $79/mo billed yearly (was $39), sentiment analysis needs the $399 Growth plan, and the full Action Center is Enterprise-only",
    "Output quality for long-form content is inconsistent and often needs heavy editing",
    "History of breaking promises to lifetime deal buyers, which doesn't inspire confidence in the company",
  ],
  knownIssues: [
    { description: "Fact Check, rebuilt Sentiment and a first agent (vendor-primary): On 2026-11-04 Writesonic shipped Fact Check, which lists wrong claims AI engines make about your brand and traces each one to the page the AI cited. It also rebuilt Sentiment, made Citation Decay public and added social citations from YouTube, LinkedIn and Reddit. Shopping visibility now goes down to the SKU. Its first agent, Outreach, finds the author of a cited page, drafts an email and sends it from the platform. Outreach is an add-on you request in the app. Muse Spark tracking arrived on 2026-10-14, so Enterprise now tracks 10 AI platforms. The pricing page also says the 7-day trial now needs a card.", source: "Writesonic blog (writesonic.com/blog/whats-new-in-writesonic, JSON-LD 2026-11-04; writesonic.com/blog/muse-spark-tracking, JSON-LD 2026-10-14); writesonic.com/pricing FAQ -- fetched 2026-12-09", date: "2026-11-04" },
    { description: "REPOSITIONED AS A GEO PLATFORM, PRICES ROUGHLY DOUBLED (pricing check 2026-10-19): writesonic.com now titles itself an **AI Search Visibility Platform**, and its plans are built around tracking how ChatGPT, Gemini and Google AI Overviews mention your brand, with AI articles and site audits as allowances. The Lite $39 / Standard $79 / Professional $159 lineup and the free plan this page showed since April are gone. Current plans, billed yearly: **Starter $79/mo, Basic $199/mo, Growth $399/mo, Enterprise custom** (monthly billing costs more -- the cards say save $240 / $600 / $1,200 a year). There is a free trial with no credit card but no free plan on the pricing page. Extra users are $50/user/month.", source: "writesonic.com/pricing", date: "2026-10-19" },
    { description: "Multiple users report being charged after cancelling subscriptions, with slow or absent customer support responses", source: "Trustpilot", date: "2025-12" },
    { description: "AppSumo lifetime deal holders lost access to features they were promised, causing significant backlash", source: "Reddit", date: "2025-06" },
    { description: "Credit consumption rates feel unpredictable -- users run out mid-month without clear tracking of what used their credits", source: "G2 Reviews", date: "2026-01" },
  ],
  bestFor: "Marketing and SEO teams whose real question is 'what do ChatGPT and AI Overviews say about us?' -- Writesonic now bundles AI-visibility tracking with articles and site audits, which suits teams that want GEO and SEO content in one bill.",
  notFor: "Anyone who just wants an AI writer. At $79+/mo billed yearly, you are paying mostly for visibility tracking; for drafting copy, Claude or ChatGPT directly costs a fraction of that.",
  verdict: "Writesonic has picked a lane: it is now an AI search visibility (GEO) platform first and a writing tool second, with article generation and SEO audits included as allowances. That focus makes more sense than the old do-everything pitch, but the price of entry has roughly doubled to $79/mo billed yearly, the most useful pieces (sentiment, Action Center) sit on the $399 and Enterprise tiers, and there is no longer a free plan. Judge it against dedicated AI-visibility trackers, not against ChatGPT -- as a pure writing tool it is now hard to justify.",

  lastReviewedDate: "2026-12-09",
  dataSources: [
    { name: "Writesonic pricing -- Starter $79, Basic $199, Growth $399 billed yearly (self-serve from $99/mo), Enterprise custom; trial needs a card", url: "https://writesonic.com/pricing", dateAccessed: "2026-12-09" },
    { name: "Writesonic blog: What's new in Writesonic -- Fact Check, Sentiment, Citation Decay, social citations, Outreach Agent (2026-11-04)", url: "https://writesonic.com/blog/whats-new-in-writesonic", dateAccessed: "2026-12-09" },
    { name: "Writesonic blog: Introducing Muse Spark tracking (2026-10-14)", url: "https://writesonic.com/blog/muse-spark-tracking", dateAccessed: "2026-12-09" },
    { name: "Writesonic official site (Writesonic, Inc.; 'AI Search Visibility Platform for GEO & AEO')", url: "https://writesonic.com/", dateAccessed: "2026-12-09" },
    { name: "Writesonic pricing", url: "https://writesonic.com/pricing", dateAccessed: "2026-10-19" },
    { name: "Writesonic official site", dateAccessed: "2026-04-02" },
    { name: "G2 Reviews", dateAccessed: "2026-04-02" },
    { name: "Trustpilot reviews", dateAccessed: "2026-04-02" },
    { name: "Self Made Millennials review", dateAccessed: "2026-04-02" },
  ],
  affiliateUrl: "https://writesonic.com",
  status: "active",
  metaTitle: "Writesonic Review 2026: AI Search Visibility From $79",
  metaDescription: "Writesonic review, December 2026: a GEO platform with Fact Check and AI articles. Starter $79, Basic $199, Growth $399 a month billed yearly. 7-day trial.",
};
