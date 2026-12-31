import { ToolReview } from "@/lib/types";

export const copyAi: ToolReview = {
  slug: "copy-ai",
  name: "Copy.ai",
  tagline: "**Fullcast bought Copy.ai in October 2025, and Copy.ai now sells itself as GTM AI, a go-to-market workflow platform priced per team.** There is no free plan: the entry plan is Chat at $29 a month ($24 billed yearly) for 5 seats, and workflow credits only start at Growth, $1,000 a month billed annually. Short-form copy is still what the templates do best.",
  category: "ai-writing-tools",
  url: "https://copy.ai",

  scores: {
    easeOfUse: 9,
    outputQuality: 7,
    value: 8,
    features: 7,
    overall: 7.8,
  },

  hasFreeTier: false,
  pricing: [
    {
      plan: "Chat (verified 2026-12-31)",
      price: "$29",
      period: "month ($24/month billed $288/year, 20% saving)",
      features: ["5 seats", "Unlimited words in Chat", "Unlimited Chat Projects", "Access to OpenAI, Anthropic and Gemini models", "No workflow credits -- Workflows start at Growth"],
    },
    {
      plan: "Growth (verified 2026-12-31)",
      price: "$1,000",
      period: "month, billed $12,000/year",
      features: ["75 seats", "Unlimited words in Chat", "20K Workflow Credits/month"],
    },
    {
      plan: "Expansion (verified 2026-12-31)",
      price: "$2,000",
      period: "month, billed $24,000/year -- via the accounts team",
      features: ["150 seats", "Unlimited words in Chat", "45K Workflow Credits/month"],
    },
    {
      plan: "Scale (verified 2026-12-31)",
      price: "$3,000",
      period: "month, billed $36,000/year -- via the accounts team",
      features: ["200 seats", "Unlimited words in Chat", "75K Workflow Credits/month"],
    },
    {
      plan: "Enterprise",
      price: "Custom",
      features: ["Guided Jumpstart implementation", "API access and bulk workflow runs", "20+ tech integrations", "Unlimited customizable Workflows", "Designated account and support team", "Enterprise-grade security"],
    },
  ],

  pros: [
    "Chat at $29/month gives a five-person team unlimited words across OpenAI, Anthropic and Gemini models in one place",
    "Great for short-form copy: headlines, product descriptions, ad copy, social posts",
    "Workflows let you chain multiple AI steps into a repeatable go-to-market process (account plans, SEO briefs, outreach sequences)",
    "Clean interface that is easy to pick up without a tutorial",
  ],
  cons: [
    "The pricing page no longer lists a free plan -- the only way in is a trial CTA or the $29/month Chat plan, so the old 2,000-free-words tier is gone",
    "Workflow credits do not exist below Growth at $1,000/month billed annually ($12,000 up front) -- the automation that made Copy.ai interesting is now priced for sales and marketing teams, not individuals",
    "Long-form content (blog posts, articles) quality is mediocre",
    "The GTM AI positioning means the product is drifting away from the simple copywriting templates most people arrive for, and its owner Fullcast sells it as one piece of a revenue-operations suite",
    "The public changelog has not had a new entry since June 2025, so it is hard to tell what has changed in the product",
  ],
  knownIssues: [
    {
      description: "Status check, December 31, 2026: nothing has changed. The pricing page still lists Chat at $29 a month, or $24 a month billed $288 a year, for 5 seats. Growth is $1,000, Expansion $2,000 and Scale $3,000 a month, all billed annually, plus custom Enterprise. There is still no free plan, only a 'Try for free' button. The site still uses the Copy.ai name, and its support email is at fullcast.com. The Fullcast newsroom has no post newer than the $34 million funding release. The changelog's newest entry is still June 16, 2025, although the site itself was republished on December 16, 2026.",
      source: "copy.ai/prices, copy.ai home page and copy.ai/changelog (page source stamp 'Last Published: Wed Dec 16 2026'); Fullcast newsroom (fullcast.com/content-type/newsroom/) -- fetched 2026-12-31",
      date: "2026-12-16",
    },
    {
      description: "Copy.ai's owner Fullcast raised $34 million (2026-12-15, vendor-primary). Fullcast said the money will pay for product work and more acquisitions. The release announces nothing new for the Copy.ai product, its plans or its prices. It does say Fullcast has used the Copy.ai engineering team to build its wider revenue platform. That platform covers sales forecasting, territory and quota planning, commissions and price quotes. Fullcast also bought the pricing software company Zilliant. It says customers of acquired companies can stay on their existing software or move to the Fullcast platform when it suits them. If you only want a copywriting tool, note that the owner's stated focus is software for sales leaders.",
      source: "Fullcast press release (fullcast.ai/content/fullcast-raises-34m-to-accelerate-ai-native-revenue-platform-strategy-and-strategic-acquisitions/, dateline 'Dec 15, 2026', JSON-LD datePublished 2026-12-15) -- fetched 2026-12-17",
      date: "2026-12-15",
    },
    {
      description: "Fullcast owns Copy.ai, and the price list has not moved (vendor-primary): Fullcast bought Copy.ai in October 2025. Its press release, dated October 15, 2025, calls Copy.ai the 'AI execution layer' of a suite that also includes Ebsta, Atrium and Commissionly. The Copy.ai help center now lives on support.fullcast.com. The copy.ai site still uses the Copy.ai name and says it has '17 million users'. The old pricing address now redirects to copy.ai/prices. On 2026-12-07 that page showed the same ladder as in October: Chat at $29 a month or $24 billed yearly for 5 seats, then Growth $1,000, Expansion $2,000 and Scale $3,000 a month billed annually, plus custom Enterprise. The public changelog's newest entry is still from June 2025.",
      source: "Fullcast press release (fullcast.ai/content/fullcast-announces-the-acquisition-of-copy-ai/, dateline and JSON-LD 2025-10-15); Fullcast newsroom; support.fullcast.com/copy-ai; copy.ai/prices and copy.ai/changelog -- fetched 2026-12-07",
      date: "2025-10-15",
    },
    {
      description: "PRICING RESET TO A TEAM-FIRST GTM AI LADDER -- NO FREE PLAN, NO STARTER OR ADVANCED TIERS ON THE PRICING PAGE (verified 2026-10-05, vendor-primary): copy.ai/pricing now lists Chat ($29/month, or $24/month billed $288/year; 5 seats, unlimited words and projects in Chat, OpenAI/Anthropic/Gemini models), Growth ($1,000/month billed $12,000/year; 75 seats, 20K workflow credits/month), Expansion ($2,000/month billed $24,000/year; 150 seats, 45K credits) and Scale ($3,000/month billed $36,000/year; 200 seats, 75K credits), plus a custom Enterprise plan with guided implementation, API access and bulk workflow runs. The free plan (2,000 words/month), Starter ($36) and Advanced ($186) tiers this page carried from the March 2026 review are not on the vendor page; the site still shows a 'Try for free' CTA but no free plan is described. The site brands the platform as 'GTM AI' and cites '17 million users'. Hands-on quality notes from March were not re-tested.",
      source: "Copy.ai pricing page (copy.ai/pricing) -- fetched 2026-10-05 via WebFetch and curl with browser UA",
      date: "2026-10-05",
    },
    {
      description: "Workflow automations occasionally timeout on complex multi-step chains",
      source: "Copy.ai community",
      date: "2026-03",
    },
  ],
  bestFor: "Sales and marketing teams who want shared AI chat plus repeatable go-to-market workflows -- product descriptions, email sequences, ad variations, account research -- and can justify a per-team subscription.",
  notFor: "Solo writers looking for a free or cheap copywriting tool (there is no free plan now and workflows start at $12,000/year), and long-form writers, who should use Claude or ChatGPT.",
  verdict: "Copy.ai, owned by revenue-operations company Fullcast since October 2025, has repriced itself out of the hobbyist market. The $29/month Chat plan is a reasonable multi-model chat workspace for a small team, but the Workflows that made it distinctive now begin at $1,000/month billed annually. If you are a GTM team that will actually run thousands of workflow credits a month, the ladder makes sense; if you came for quick marketing copy, a general-purpose chatbot does the same job for a fifth of the price.",

  lastReviewedDate: "2026-12-31",
  dataSources: [
    { name: "Copy.ai pricing page (read 2026-12-31) -- Chat $29/$24, Growth $1,000, Expansion $2,000, Scale $3,000, Enterprise custom; no free plan", url: "https://www.copy.ai/prices", dateAccessed: "2026-12-31" },
    { name: "Copy.ai home page (read 2026-12-31; GTM AI, 17 million users, support email at fullcast.com)", url: "https://www.copy.ai/", dateAccessed: "2026-12-31" },
    { name: "Copy.ai changelog (read 2026-12-31; newest entry still June 16, 2025)", url: "https://www.copy.ai/changelog", dateAccessed: "2026-12-31" },
    { name: "Fullcast newsroom (read 2026-12-31; nothing newer than the $34M release)", url: "https://www.fullcast.com/content-type/newsroom/", dateAccessed: "2026-12-31" },
    { name: "Fullcast: Fullcast Raises $34M (re-read 2026-12-31; still the newest Fullcast release)", url: "https://www.fullcast.ai/content/fullcast-raises-34m-to-accelerate-ai-native-revenue-platform-strategy-and-strategic-acquisitions/", dateAccessed: "2026-12-31" },
    { name: "Fullcast: Fullcast Raises $34M to Accelerate AI-Native Revenue Platform Strategy and Strategic Acquisitions (2026-12-15)", url: "https://www.fullcast.ai/content/fullcast-raises-34m-to-accelerate-ai-native-revenue-platform-strategy-and-strategic-acquisitions/", dateAccessed: "2026-12-17" },
    { name: "Fullcast: Fullcast Announces the Acquisition of Copy.ai (2025-10-15)", url: "https://www.fullcast.ai/content/fullcast-announces-the-acquisition-of-copy-ai/", dateAccessed: "2026-12-07" },
    { name: "Fullcast newsroom (lists the Copy.ai acquisition)", url: "https://www.fullcast.com/content-type/newsroom/", dateAccessed: "2026-12-07" },
    { name: "Copy.ai knowledge base, hosted by Fullcast", url: "https://support.fullcast.com/copy-ai", dateAccessed: "2026-12-07" },
    { name: "Copy.ai pricing page (copy.ai/pricing now redirects here) -- Chat $29/$24, Growth $1,000, Expansion $2,000, Scale $3,000, Enterprise custom; unchanged since October", url: "https://www.copy.ai/prices", dateAccessed: "2026-12-07" },
    { name: "Copy.ai changelog (newest entry June 16, 2025)", url: "https://www.copy.ai/changelog", dateAccessed: "2026-12-07" },
    { name: "Copy.ai pricing page -- Chat $29/$24, Growth $1,000, Expansion $2,000, Scale $3,000, Enterprise custom; no free plan listed", url: "https://www.copy.ai/pricing", dateAccessed: "2026-10-05" },
    { name: "Copy.ai official site", dateAccessed: "2026-03-26" },
    { name: "G2 Reviews", dateAccessed: "2026-03-26" },
    { name: "Hands-on testing", dateAccessed: "2026-03-26" },
  ],
  affiliateUrl: "https://copy.ai",
  status: "active",
  metaTitle: "Copy.ai Review 2026: Fullcast-Owned GTM AI, Chat From $29",
  metaDescription: "Copy.ai review, December 2026. Owned by Fullcast since 2025. Chat is $29 a month for 5 seats; workflow credits start at $1,000 a month. No free plan.",
};
