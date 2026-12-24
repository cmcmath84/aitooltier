import { ToolReview } from "@/lib/types";

export const captionsAi: ToolReview = {
  slug: "captions-ai",
  name: "Captions",
  tagline: "**Captions now gives new users up to 200 free credits with no card, but exporting a video needs a paid plan.** The AI video editor from Mirage now sells itself as a personal agent for creative work. Max costs $29.99 a month on iOS with 500 credits and two seats.",
  category: "ai-video-generators",
  url: "https://captions.ai",

  scores: {
    easeOfUse: 8,
    outputQuality: 6,
    value: 5,
    features: 7,
    overall: 6.5,
  },

  hasFreeTier: true,
  pricing: [
    {
      plan: "Free",
      price: "$0",
      features: ["Up to 200 free credits to start, with no card needed", "The free credits do not renew", "Exporting your work needs a subscription"],
    },
    {
      plan: "Max",
      price: "$29.99",
      period: "month (iOS price)",
      features: ["500 credits every month, 2 seats (the count includes the account owner)", "Export everything you make", "Extra credits cost 7 cents each", "Unused credits roll over, up to two months' worth"],
    },
    {
      plan: "Frontier",
      price: "$69.99 / $139.99 / $279.99",
      period: "month (1x / 2x / 4x usage, iOS prices)",
      features: ["1,400 / 2,800 / 5,600 credits every month", "3 / 4 / 5 seats", "Everything in Max"],
    },
    {
      plan: "Business (Tesseract)",
      price: "Custom",
      features: ["The pricing page sends teams making videos at scale to sales for Tesseract for business", "Tesseract is Mirage's editing engine for AI agents; it powers Captions and shares your Captions plan"],
    },
  ],

  pros: [
    "Caption styling is best-in-class -- over 100 templates that actually look good on Reels, TikTok, and Shorts",
    "Eye contact correction works surprisingly well for creators who read from scripts off-camera",
    "AI dubbing into 29+ languages with lip sync is a standout feature for reaching international audiences",
    "The editing workflow is streamlined for talking-head videos specifically, which is what most creators need",
  ],
  cons: [
    "Audio sync issues after export are a dealbreaker -- multiple users report audio drifting out of sync on final renders",
    "Credit system makes costs unpredictable; generative features like dubbing and AI Twin eat through credits fast",
    "App crashes and lost projects are reported frequently, especially on longer videos",
    "There is no cheap middle tier any more: you need the $29.99/mo Max plan just to export a video, and more credits or seats mean Frontier at $69.99/mo or more",
    "1.6 out of 5 on Trustpilot -- customer support is widely described as unresponsive",
  ],
  knownIssues: [
    {
      description: "Captions rebuilt its site around an AI agent, and the free plan changed (seen 2026-12-24). The homepage now calls Captions a personal agent for creative work. On December 7 it still called it AI that edits like a professional editor. The Free plan now gives up to 200 free credits with no card. Those credits do not renew, and exporting needs a subscription. Paid prices are the same: Max is $29.99 a month with 500 credits and two seats, and Frontier is $69.99, $139.99 or $279.99. Subscribers can buy extra credits for 7 cents each. Unused credits roll over, up to two months' worth. A link to a new AI motion graphics page appeared in the site menu between December 21 and December 24. The new homepage does not mention AI twins, dubbing or eye contact correction, and we could not confirm what happened to them.",
      source: "Captions pricing page (captions.ai/pricing, title 'Plans and pricing | Captions'); captions.ai home (title 'Captions: your personal agent for creative work', footer 'NOCAP, Inc. d/b/a Captions. Captions is a Mirage company.'); captions.ai/tools/ai-motion-graphics; Captions blog index (newest post still August 17, 2026) -- fetched 2026-12-24, compared with our saved copies from 2026-12-07 and 2026-12-21",
      date: "2026-12-24",
    },
    {
      description: "Prices re-checked on December 7, 2026. Max now costs $29.99 a month on iOS, up from $24.99 in October. It still includes 500 credits and now lists two seats. Frontier is unchanged at $69.99, $139.99 or $279.99 a month, with 1,400, 2,800 or 5,600 credits and three to five seats. The page still says its prices reflect iOS plans only. Teams that make video at scale are now sent to sales for Tesseract. Tesseract comes from Mirage, the company behind Captions, and lets AI agents such as ChatGPT and Claude edit video. A Captions account can sign in to it, and the plan is shared. The Captions blog has no posts after August 17, 2026.",
      source: "Captions pricing page (captions.ai/pricing, title 'Captions AI Pricing and Subscription Plans | Captions'); captions.ai home (JSON-LD organization 'Mirage', legal name NOCAP, Inc.); Captions blog index; Mirage Tesseract page (mirage.app/tesseract) -- fetched 2026-12-07 via curl",
      date: "2026-12-07",
    },
    {
      description: "PRICE CHECK -- PRO TIER REMOVED, SCALE RENAMED FRONTIER WITH 2x AND 4x LEVELS (verified 2026-10-15 on the live pricing page): Captions now lists Free, **Max $24.99/mo (500 credits)**, **Frontier $69.99 / $139.99 / $279.99 per month (1,400 / 2,800 / 5,600 credits)** and Enterprise. The **$9.99 Pro plan (200 credits) this page listed since April is gone**, and the old 'Scale' tier at $69.99 is now Frontier 1x. The page notes 'Features and prices reflect iOS plans only' -- web or Android prices can differ.",
      source: "Captions pricing page (captions.ai/pricing, title 'Captions AI Pricing and Subscription Plans') -- fetched 2026-10-15 via curl",
      date: "2026-10-15",
    },
    { description: "Audio goes out of sync after export, making final videos unusable -- reported consistently across multiple review platforms", source: "Trustpilot", date: "2026-01" },
    { description: "App crashes during export and randomly deletes projects, causing users to lose work", source: "App Store reviews", date: "2025-12" },
    { description: "Company removed 90% of available avatars mid-subscription after ending community creator contracts", source: "Trustpilot", date: "2025-10" },
    { description: "Support tickets go unanswered for weeks; multiple users report zero response to billing and technical complaints", source: "Trustpilot", date: "2026-02" },
  ],
  bestFor: "Short-form content creators who mostly do talking-head videos and need polished captions fast. If you stick to the caption features, it does that job well.",
  notFor: "Anyone doing serious video production or longer content. The export bugs, credit limits, and poor support make it unreliable for professional workflows.",
  verdict: "Captions nails the core caption experience -- the templates look great and the auto-captioning is accurate. But everything beyond that is rough. The audio sync bugs are a fundamental problem for a video tool, the credit system makes advanced features expensive, and the Trustpilot score of 1.6 tells you everything about the support situation. Use it for quick caption styling on short clips. For anything more, CapCut or Descript are safer bets.",

  lastReviewedDate: "2026-12-24",
  dataSources: [
    { name: "Captions pricing -- Free (up to 200 credits, no export), Max $29.99, Frontier $69.99/$139.99/$279.99; extra credits 7 cents each (iOS prices; checked 2026-12-24)", url: "https://www.captions.ai/pricing", dateAccessed: "2026-12-24" },
    { name: "Captions official site (title: Captions: your personal agent for creative work)", url: "https://www.captions.ai/", dateAccessed: "2026-12-24" },
    { name: "Captions: AI Motion Graphics Generator tool page", url: "https://www.captions.ai/tools/ai-motion-graphics", dateAccessed: "2026-12-24" },
    { name: "Captions blog index (latest post still 2026-08-17)", url: "https://www.captions.ai/blog", dateAccessed: "2026-12-24" },
    { name: "Captions pricing -- Free, Max $29.99, Frontier $69.99/$139.99/$279.99 (iOS prices; checked 2026-12-07)", url: "https://www.captions.ai/pricing", dateAccessed: "2026-12-07" },
    { name: "Captions AI official site", url: "https://www.captions.ai/", dateAccessed: "2026-12-07" },
    { name: "Captions blog index (latest post 2026-08-17)", url: "https://www.captions.ai/blog", dateAccessed: "2026-12-07" },
    { name: "Mirage: Tesseract, the creative suite for AI agents", url: "https://mirage.app/tesseract", dateAccessed: "2026-12-07" },
    { name: "Trustpilot reviews", dateAccessed: "2026-04-02" },
    { name: "eesel AI review", dateAccessed: "2026-04-02" },
    { name: "sendshort.ai review", dateAccessed: "2026-04-02" },
  ],
  affiliateUrl: "https://captions.ai",
  status: "active",
  metaTitle: "Captions AI Review 2026: Great Captions, But Watch the Bugs",
  metaDescription: "Captions AI review: great caption styling, but audio sync bugs and weak support. Dec 2026: 200 free credits, export needs Max at $29.99/mo or Frontier $69.99.",
};
