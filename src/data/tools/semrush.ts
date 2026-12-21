import { ToolReview } from "@/lib/types";

export const semrush: ToolReview = {
  slug: "semrush",
  name: "Semrush",
  tagline: "An all-in-one SEO toolkit, owned by Adobe since April 2026, that also tracks how often AI assistants mention your brand. A new Topics view groups Google keywords and AI prompts together. Plans run from $139 to $549 a month.",
  category: "ai-seo-tools",
  url: "https://www.semrush.com",

  scores: {
    easeOfUse: 7,
    outputQuality: 8,
    value: 7,
    features: 10,
    overall: 8,
  },

  hasFreeTier: true,
  pricing: [
    {
      plan: "Free",
      price: "$0",
      features: ["1 demo project", "10 reports/day across tools", "Basic AI visibility features"],
    },
    {
      plan: "SEO",
      price: "$139",
      period: "month ($117.33/mo billed annually)",
      features: ["5 websites monitored", "500 keywords tracked daily", "Includes AI search tracking"],
    },
    {
      plan: "Starter",
      price: "$199",
      period: "month ($165.17/mo billed annually)",
      features: ["5 websites monitored", "500 keywords tracked daily", "50 prompts tracked daily across multiple LLMs", "300 AI visibility reports per day", "MCP access"],
    },
    {
      plan: "Pro+",
      price: "$299",
      period: "month ($248.17/mo billed annually)",
      features: ["15 websites monitored", "1,500 keywords tracked daily", "100 prompts tracked daily for AI visibility"],
    },
    {
      plan: "Advanced",
      price: "$549",
      period: "month ($455.67/mo billed annually)",
      features: ["40 websites monitored", "5,000 keywords tracked daily", "200 prompts tracked daily for AI search monitoring", "API data integration"],
    },
  ],

  pros: [
    "Feature count is unmatched -- keyword research, site audit, rank tracking, PPC analysis, content tools, all in one platform",
    "Keyword Magic Tool is genuinely excellent for discovering long-tail keywords and content topics at scale",
    "Position tracking is more detailed than Ahrefs, with local tracking, device splits, and featured snippet monitoring",
    "The content writing assistant with AI suggestions actually helps optimize articles for target keywords",
  ],
  cons: [
    "The interface is overwhelming -- there are so many tools and reports that new users get lost fast",
    "Pricing is expensive and adds up quickly when you need extra users (additional seats start at $45/month each and cost more on higher plans)",
    "Backlink data is noticeably less comprehensive than Ahrefs -- if link building is your focus, you'll feel the gap",
    "Many features feel like they exist to fill a checklist rather than being best-in-class at any single thing",
  ],
  knownIssues: [
    {
      description: "Semrush published its AI Visibility Data Standard on December 14, 2026. This is a method, not a new plan. It explains how Semrush picks the AI prompts it tracks. Prompts are tied to real search demand and grouped by topic, and Semrush checks them against real AI answers. Semrush says it draws on more than 2.43 billion AI responses and 28.9 billion keywords. Those are its own figures. In a December 17 recap, Semrush also listed connectors for ChatGPT, Perplexity, Claude and Lovable. Plan prices had not changed on December 21.",
      source: "Semrush newsroom (2026-12-14 and 2026-12-17), Semrush pricing page (checked 2026-12-21)",
      date: "2026-12-14",
    },
    {
      description: "Semrush opened a new API platform on November 30, 2026. Each app or AI agent can now have its own key and its own permissions. Access to the SEO API comes with the SEO Toolkit Business, Semrush Advanced and SEO Enterprise plans. The Traffic & Market API is sold as a separate plan. Semrush also launched an official connector for Claude on August 26, 2026, so you can query its data inside a chat.",
      source: "Semrush newsroom (2026-11-30 and 2026-08-26)",
      date: "2026-11-30",
    },
    {
      description: "Semrush announced its Topics layer on November 23, 2026. It puts more than 29 billion keywords and 317 million AI prompts into one view. You can see how much of a whole subject your brand owns, not just one keyword. It starts in Organic Rankings 2.0 and Keyword Magic Tool 2.0, and it reaches the US and UK first. Semrush also added an estimate of traffic influenced by AI answers. Its organic traffic estimates use a new click-rate model, so numbers may differ from older reports.",
      source: "Semrush newsroom (2026-11-23)",
      date: "2026-11-23",
    },
    {
      description: "The Traffic & Market toolkit switched to a new traffic model on November 9, 2026. Semrush recalculated its past numbers back to January 2023. Do not compare a report you saved before that date with a new one. The change may look like growth or a drop that never happened.",
      source: "Semrush newsroom (2026-11-16)",
      date: "2026-11-09",
    },
    {
      description: "Adobe completed its purchase of Semrush on April 28, 2026. Semrush keeps its own name, plans and website, and it now signs its announcements as an Adobe company. The four paid plans and their prices were unchanged when we checked on December 21, 2026. The old Pro, Guru and Business plan names are gone from the main pricing page. Today's plans are SEO at $139, Starter at $199, Pro+ at $299 and Advanced at $549 a month.",
      source: "Semrush newsroom (2026-04-28), Semrush pricing page",
      date: "2026-04-28",
    },
    {
      description: "Traffic estimates for smaller sites can be wildly inaccurate -- sometimes showing 10x actual traffic",
      source: "Reddit r/SEO",
      date: "2026-03",
    },
    {
      description: "Site audit crawler sometimes flags false positives on redirect chains that resolve correctly",
      source: "SEMrush Community Forum",
      date: "2026-02",
    },
  ],
  bestFor: "Marketing teams and agencies who need one platform for SEO, PPC, and content marketing research.",
  notFor: "Solo operators who only need backlink analysis -- you'd pay for a lot of features you'll never touch.",
  verdict: "Semrush is the most complete digital marketing toolkit available. If you need keyword research, rank tracking, site auditing, PPC intelligence, and content optimization all in one place, nothing else comes close to the breadth of features. The AI additions are practical rather than flashy. The main downsides are a cluttered interface that takes time to learn and pricing that escalates fast with extra users. For agencies managing multiple clients, the all-in-one value is hard to beat. For solo SEOs focused mainly on link building, Ahrefs is probably the better pick.",

  lastReviewedDate: "2026-12-21",
  dataSources: [
    { name: "Semrush newsroom: AI Visibility Data Standard (2026-12-14)", url: "https://www.semrush.com/news/482604-semrush-introduces-the-ai-visibility-data-standard-to-connect-ai-scale-with-real-customer-discovery/", dateAccessed: "2026-12-21" },
    { name: "Semrush newsroom: 2026 recap (2026-12-17)", url: "https://www.semrush.com/news/482799-semrush-2026-building-the-future-of-brand-visibility/", dateAccessed: "2026-12-21" },
    { name: "Semrush Knowledge Base: Subscriptions and Toolkits (extra users from $45 a month)", url: "https://www.semrush.com/knowledge-base/en/articles/18180311-subscriptions-and-toolkits", dateAccessed: "2026-12-21" },
    { name: "Semrush pricing page (SEO/Starter/Pro+/Advanced, all prices re-checked)", url: "https://www.semrush.com/pricing/", dateAccessed: "2026-12-21" },
    { name: "Semrush newsroom: API platform upgrade (2026-11-30)", url: "https://www.semrush.com/news/479510-semrush-upgrades-api-platform-empowering-teams-and-ai-agents-with-secure-data/", dateAccessed: "2026-12-03" },
    { name: "Semrush newsroom: Topics layer (2026-11-23)", url: "https://www.semrush.com/news/478832-semrushs-new-topics-layer-helps-marketers-measure-brand-visibility-across-google-and-ai-search-in-one-view/", dateAccessed: "2026-12-03" },
    { name: "Semrush newsroom: Traffic & Market algorithm update (2026-11-16)", url: "https://www.semrush.com/news/477955-semrushs-algorithm-update-sharpens-traffic-market-data/", dateAccessed: "2026-12-03" },
    { name: "Semrush newsroom index, page 2 (Claude connector, 2026-08-26)", url: "https://www.semrush.com/news/?page=2", dateAccessed: "2026-12-03" },
    { name: "Semrush newsroom: Adobe completes Semrush acquisition (2026-04-28)", url: "https://www.semrush.com/news/455953-adobe-completes-semrush-acquisition-strengthening-cx-enterprise-with-enhanced-brand-visibility-capabilities/", dateAccessed: "2026-12-03" },
    { name: "Semrush official site", dateAccessed: "2026-03-27" },
    { name: "G2 Reviews", dateAccessed: "2026-03-27" },
    { name: "Reddit r/SEO", dateAccessed: "2026-03-27" },
  ],
  affiliateUrl: "https://www.semrush.com",
  status: "active",
  metaTitle: "Semrush Review 2026: All-in-One SEO, Worth the Price?",
  metaDescription: "Semrush review: SEO, ads and AI visibility in one toolkit, now owned by Adobe. Plans from $139 to $549 a month. Scores, pros and cons.",
};
