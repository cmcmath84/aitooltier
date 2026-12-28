import { ToolReview } from "@/lib/types";

export const nightcafe: ToolReview = {
  slug: "nightcafe",
  name: "NightCafe",
  tagline: "Community-driven AI art generator with 50+ PRO image models, daily free credits, and a social gallery. **Every paid plan includes unlimited base images on a set of models, and December 2026 added Muse Image 2, Kling 4.5 Preview and optional two-factor sign-in.**",
  category: "ai-image-generators",
  url: "https://creator.nightcafe.studio",

  scores: {
    easeOfUse: 8,
    outputQuality: 7,
    value: 8,
    features: 7,
    overall: 7.5,
  },

  hasFreeTier: true,
  pricing: [
    {
      plan: "Free",
      price: "$0",
      features: [
        "5 free credits daily",
        "Earn 3 more via daily challenges",
        "Bonus credits from streaks and badges",
        "Unlimited base Stable Diffusion creations",
        "PRO models need a paid plan",
      ],
    },
    {
      plan: "AI Hobbyist",
      price: "$7.49",
      period: "month (billed yearly, $89.91/year; $12.49 monthly)",
      features: ["200 fast credits/month", "Unlimited base images on light models like Flux 2 Klein and Z-Image Turbo", "Basic AI video models only", "Earn 600+ relax credits/month", "First creation each day free", "Additional fast credits $0.05 each"],
    },
    {
      plan: "AI Enthusiast",
      price: "$14.99",
      period: "month (billed yearly, $179.91/year; $24.99 monthly)",
      features: ["500 fast credits/month", "All AI video models", "Unlimited base images on HiDream, fine-tuned Flux and more", "Additional fast credits $0.04 each"],
    },
    {
      plan: "AI Creator",
      price: "$23.99",
      period: "month (billed yearly, $287.93/year; $39.99 monthly)",
      features: ["850 fast credits/month", "All AI video models", "Unlimited base images on GPT Image 2 Low, Muse and more", "Additional fast credits $0.038 each"],
    },
    {
      plan: "AI Artist",
      price: "$37.49",
      period: "month (billed yearly, $449.91/year; $62.49 monthly)",
      features: ["1,400 fast credits/month", "Unlimited base images on Seedream 4, Flux 2 Pro and more", "50 consistent characters", "Additional fast credits $0.036 each"],
    },
  ],

  pros: [
    "Genuinely usable free tier -- 5 daily credits plus challenge and streak bonuses add up",
    "50+ PRO image models in one place, including Nano Banana Pro, GPT Image and Seedream, plus AI video models",
    "Paid fast credits roll over month to month and do not expire, so you don't lose what you pay for",
    "Every paid plan includes unlimited base images on a set of models, which cuts the cost of heavy use",
    "Strong community with daily challenges, voting, and a social gallery that makes it fun to use",
  ],
  cons: [
    "The best tools, like prompt-to-edit and 4K to 8K output, sit on PRO models that free users cannot pick",
    "Older models can vanish fast: Style Transfer, Artistic and Coherent were pulled early in November 2026",
    "Recent policy changes cut daily free credits and retroactively expired earned credits, angering loyal users",
    "Site reliability is inconsistent, with users reporting frequent downtime throughout 2025",
    "Less control over generation parameters compared to running models locally via ComfyUI",
  ],
  knownIssues: [
    {
      description: "More models and a security option arrived in the second half of December 2026. Kling 4.5 Preview, PixVerse V7, FLUX 3.1 Video and HappyWan arrived on December 16 as video models for Enthusiast plans and above. Optional two-factor authentication launched the same day and works with standard authenticator apps. Muse Image 2 and Muse Video 2 from Meta followed on December 18, and Muse Image 2 costs 1 credit. P-Image-2 came on December 19, and its Low mode is open to everyone. Prompt Magic got a new look and a Personalised option on December 21. Prices were unchanged on December 28, on both monthly and yearly billing.",
      source: "creator.nightcafe.studio/whats-new (entries dated 2026-12-15 to 2026-12-21) and creator.nightcafe.studio/pricing, monthly and yearly toggles -- Firecrawl, fetched 2026-12-28",
      date: "2026-12-21",
    },
    {
      description: "Prices checked on December 9, 2026, with small corrections. Monthly billing now shows $12.49, $24.99, $39.99 and $62.49 for AI Hobbyist, AI Enthusiast, AI Creator and AI Artist. We had listed $12.50, $25, $40 and $62.50. Yearly billing is unchanged at $7.49, $14.99, $23.99 and $37.49 a month. Each paid plan card now lists a set of unlimited models. Base generations on those models cost no credits. They run in fast mode up to a monthly quota, then keep going in relax mode. Free users still get 5 credits a day and unlimited base Stable Diffusion images.",
      source: "creator.nightcafe.studio/pricing via Firecrawl, monthly and yearly toggles (fetched 2026-12-09)",
      date: "2026-12-09",
    },
    {
      description: "NightCafe keeps adding new paid models at a fast pace. Nano Banana 3 arrived on December 9, 2026, with output up to 8K. Flux 3.1 arrived on December 3. Ideogram 4.6, Krea 3 and Kling Image 4.0 arrived on November 24. Qwen Image 2.1 and MiniMax H3 Image arrived on November 23. Seedream 5.5 gained 4K output on November 27. Video grew too, with Kling 4.0 on October 29 and Seedance 2.5 Flash on November 16. All of these are NightCafe PRO models, so free users cannot pick them.",
      source: "creator.nightcafe.studio/whats-new (Firecrawl, fetched 2026-12-09) and the dated entries in that page's own script",
      date: "2026-12-09",
    },
    {
      description: "Community tools grew in November 2026. Direct messages arrived on November 21, one to one or in groups of up to 10. You can turn off requests from people you do not follow. On November 27 the daily challenge changed. Five-star ratings now turn into likes when a challenge ends. Entries also get a feed boost the next day, based on their top ratings. NightCafe says the goal is to spread exposure beyond the top few entries.",
      source: "creator.nightcafe.studio/whats-new (fetched 2026-12-09)",
      date: "2026-11-27",
    },
    {
      description: "Three legacy image models were retired early on November 18, 2026. NightCafe says its GPU provider cut off access to Style Transfer, Artistic and Coherent sooner than expected. Old creations made with them are unchanged. The Selfie Generator was retired on November 10, and NightCafe points users to Consistent Characters instead. GPT Image 1.5 was due to retire on December 1, and Gemini Omni Flash 1.1 on December 3. Neither retirement is confirmed on the vendor page as of 2026-12-28.",
      source: "creator.nightcafe.studio/whats-new (entries dated 2026-11-10, 2026-11-11 and 2026-11-18; fetched 2026-12-09)",
      date: "2026-11-18",
    },
    {
      description: "PRICING CHECK (2026-10-17): NightCafe PRO now bills monthly, quarterly (save 15%) or yearly (save 40%). Plan cards: AI Hobbyist $12.50/mo or $7.49/mo yearly (200 fast credits), AI Enthusiast $25 or $14.99 (500), new **AI Creator** $40 or $23.99 (850), AI Artist $62.50 or $37.49 (1,400); every tier earns 600+ relax credits a month and the first creation each day is free. The $5.99 AI Beginner tier no longer appears among the plan cards. Free users can still make unlimited base Stable Diffusion creations.",
      source: "creator.nightcafe.studio/pricing",
      date: "2026-10-17",
    },
    {
      description:
        "March 2026 update retroactively expired previously earned credits and cut daily free rewards by 50%",
      source: "NightCafe community, Trustpilot",
      date: "2026-03",
    },
    {
      description:
        "Frequent site downtime reported throughout 2025, with users unable to access the platform for extended periods",
      source: "UpDownRadar, Trustpilot",
      date: "2025-11",
    },
    {
      description:
        "Accounts and all generated artwork can be deleted by moderators without warning or appeal process",
      source: "Trustpilot",
      date: "2026-01",
    },
  ],
  bestFor:
    "Hobbyists and casual creators who want to experiment with multiple AI art models without big upfront costs. The community and daily challenges make it more engaging than pure generators.",
  notFor:
    "Professional designers who need precise editing control or reliable uptime for client work. Use Midjourney or local Stable Diffusion instead.",
  verdict:
    "NightCafe is the most approachable AI art platform for beginners and hobbyists. The free credits, community features, and fast-growing model list give it real staying power. Paid plans got better value in late 2026, because each one now includes unlimited base images on a set of models. But the credit policy changes, early model retirements and reliability issues have shaken trust with longtime users. It's still a solid starting point for AI art, just don't build a production workflow on it.",

  lastReviewedDate: "2026-12-28",
  dataSources: [
    { name: "NightCafe pricing (monthly $12.49 to $62.49; yearly $7.49 to $37.49 a month; unchanged)", url: "https://creator.nightcafe.studio/pricing", dateAccessed: "2026-12-28" },
    { name: "NightCafe What's New (entries through 2026-12-21)", url: "https://creator.nightcafe.studio/whats-new", dateAccessed: "2026-12-28" },
    { name: "NightCafe pricing (monthly $12.49 to $62.49; yearly $7.49 to $37.49 a month)", url: "https://creator.nightcafe.studio/pricing", dateAccessed: "2026-12-09" },
    { name: "NightCafe What's New", url: "https://creator.nightcafe.studio/whats-new", dateAccessed: "2026-12-09" },
    { name: "NightCafe official site", dateAccessed: "2026-04-02" },
    { name: "Capterra reviews", dateAccessed: "2026-04-02" },
    { name: "Trustpilot reviews", dateAccessed: "2026-04-02" },
    { name: "G2 reviews", dateAccessed: "2026-04-02" },
  ],
  affiliateUrl: "https://creator.nightcafe.studio",
  status: "active",
  metaTitle: "NightCafe Review 2026: Best Free AI Art Generator?",
  metaDescription:
    "Honest NightCafe review. Free daily credits, multiple AI models, community features. But reliability issues and credit policy changes. Full verdict inside.",
};
