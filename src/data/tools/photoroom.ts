import { ToolReview } from "@/lib/types";

export const photoroom: ToolReview = {
  slug: "photoroom",
  name: "PhotoRoom",
  tagline: "AI background removal and product photo editor -- built for e-commerce sellers who need clean listings fast. **Video Ad Maker turns product photos into short video ads on the Max and Ultra plans, and since December 22, 2026 it is rolling out the Muse 2 video model from Meta.**",
  category: "ai-photo-editing",
  url: "https://www.photoroom.com",

  scores: {
    easeOfUse: 9,
    outputQuality: 8,
    value: 7,
    features: 7,
    overall: 7.8,
  },

  hasFreeTier: true,
  pricing: [
    {
      plan: "Free",
      price: "$0",
      features: ["100 exports/month", "Background removal", "Personal, non-commercial use only"],
    },
    {
      plan: "Pro",
      price: "$7.50",
      period: "month (billed yearly)",
      features: ["8,000 AI credits/month", "1,000 exports/month", "Core tools (background remover, retouch, AI fill, expand, enhancer) with no credit cost", "Plan credits work in the Photoroom MCP server and ChatGPT app", "No API allowance; the API has its own plans"],
    },
    {
      plan: "Max",
      price: "$20.99",
      period: "month (billed yearly)",
      features: ["25,000 AI credits/month", "3,000 exports/month", "Video Ad Maker and product videos (up to 50 generations)", "Shopify integration"],
    },
    {
      plan: "Ultra",
      price: "$82.50",
      period: "month (billed yearly)",
      features: ["75,000 AI credits/month", "10,000 exports/month", "Up to 150 video generations", "4K AI fashion model shots"],
    },
  ],

  pros: [
    "Background removal is fast and accurate -- handles hair, transparent objects, and complex edges better than most competitors",
    "Batch editing is a real time-saver for e-commerce sellers with hundreds of product photos",
    "Mobile app works surprisingly well -- you can shoot and edit product photos from your phone",
    "Free tier gives you 100 exports a month, which is enough to try it before paying",
    "Video Ad Maker turns product photos into video ads with AI actors and a voice-over, on Max and Ultra",
  ],
  cons: [
    "Free accounts are for personal, non-commercial use only, so any business seller has to pay",
    "App plans include no API allowance, so automating Photoroom needs a separate API plan",
    "Pricing has crept up and features have been restricted -- pre-paid users got burned in late 2025 when plans were restructured",
    "AI-generated backgrounds can look artificial on close inspection, especially for lifestyle product shots",
    "Customer support relies heavily on bots and is slow to respond with actual human help",
  ],
  knownIssues: [
    {
      description: "Muse 2 comes to Video Ad Maker (2026-12-22, vendor post). Photoroom added Muse 2, which it calls Meta's newest AI video model. Photoroom says people, hands and movement look real, so UGC-style ads gain the most. The model works from your product photos and makes voice, dialogue and sound effects in the same pass as the video. Photoroom cites a number 1 rank among 52 models on Arena's text-to-video leaderboard as of December 16, 2026. The rollout started on web on December 22 with some users and will reach everyone over the coming weeks. iOS and Android are coming soon. Prices were unchanged on December 28: Pro $7.50, Max $20.99 and Ultra $82.50 a month, billed yearly. The MCP page now also lists Grok and Meta Muse as supported assistants.",
      source: "photoroom.com/inside-photoroom/muse-2-video-ad-maker (JSON-LD datePublished 2026-12-22); photoroom.com/pricing, photoroom.com/mcp and help.photoroom.com articles 15284788 and 12523455 -- fetched 2026-12-28",
      date: "2026-12-22",
    },
    {
      description: "Prices checked on December 9, 2026. Pro is still $7.50, Max $20.99 and Ultra $82.50 a month, billed yearly. They include 8,000, 25,000 and 75,000 AI credits and 1,000, 3,000 and 10,000 exports a month. One thing changed since October. The pricing page now says Pro, Max and Ultra include no API allowance, and the API has its own plans. In October it offered an API and MCP credit wallet with each plan. Edits through Photoroom's MCP server still use your plan credits. Free accounts get 100 exports a month, for personal use only.",
      source: "photoroom.com/pricing (curl and Firecrawl); photoroom.com/mcp; help.photoroom.com articles 15284788 (export limit) and 12523455 (free accounts) -- fetched 2026-12-09",
      date: "2026-12-09",
    },
    {
      description: "Photoroom's November 2026 recap lists several new tools. Photoroom is now an official app in ChatGPT, and it spends credits from a Pro, Max or Ultra plan. AI Shot List suggests a full product gallery from one photo, and previews are free. You can now manage listings without connecting a store. Batch saves as you go and exports up to 250 images at once in 4K on paid plans. A product page rater scores any product page in 30 seconds.",
      source: "photoroom.com/inside-photoroom/what-s-new-in-product-november-2026 (JSON-LD datePublished 2026-12-01)",
      date: "2026-12-01",
    },
    {
      description: "Photoroom launched Video Ad Maker on October 21, 2026. It turns product photos into 5, 8 or 10 second video ads for Meta, TikTok, Instagram and YouTube. You answer a few questions in a chat, and an AI director plans the video and writes the script. You can pick one of 17 AI characters or show the product alone, and add a voice-over in your customers' language. It is on the Max and Ultra plans, on web, iOS and Android, and it uses plan credits.",
      source: "photoroom.com/inside-photoroom/video-ad-maker-launch (JSON-LD datePublished 2026-10-21); photoroom.com/pricing",
      date: "2026-10-21",
    },
    {
      description: "PRICING CHECK (2026-10-17): photoroom.com/pricing now shows three paid plans plus Enterprise -- **Pro $7.50, Max $20.99 and a new Ultra tier at $82.50 per month, billed yearly** -- with monthly AI-credit pools (8,000 / 25,000 / 75,000) and export allowances (1,000 / 3,000 / 10,000). Core tools are uncapped on every paid plan; credit tools draw from the pool. Each paid plan includes an API/MCP credit wallet worth the plan's price, usable through the REST API or Photoroom's MCP server in tools like Claude. The free tier is not shown on the pricing page itself.",
      source: "photoroom.com/pricing",
      date: "2026-10-17",
    },
    {
      description: "In November 2025, PhotoRoom changed terms for pre-paid customers, adding monthly image limits to plans that were sold as unlimited -- sparking backlash",
      source: "Medium",
      date: "2025-11",
    },
    {
      description: "Batch processing has been reported to downsize images significantly when using certain background templates",
      source: "App Store Reviews",
      date: "2026-01",
    },
    {
      description: "Customer support mostly automated -- users report difficulty reaching a human agent for billing and account issues",
      source: "Trustpilot",
      date: "2026-02",
    },
  ],
  bestFor: "E-commerce sellers, Etsy/Amazon/eBay resellers, and small business owners who need clean product photos at scale. The batch editing alone can save hours per week.",
  notFor: "Photographers who need full creative editing control. PhotoRoom is a product photo factory, not a creative tool. Use Photoshop or Lightroom for actual photo editing.",
  verdict: "PhotoRoom is the best tool for high-volume product photo editing, period. Background removal is nearly flawless, batch mode is a genuine differentiator, and the mobile app means you can shoot and edit from anywhere. The free tier lets you kick the tires, though it is for personal use only. Max and Ultra now add Video Ad Maker, which makes short product video ads from your photos. Just be aware that the company has a track record of changing plan terms on existing customers, so read the fine print on what you're actually getting.",

  lastReviewedDate: "2026-12-28",
  dataSources: [
    { name: "Photoroom pricing (Pro $7.50 / Max $20.99 / Ultra $82.50 a month, billed yearly; unchanged)", url: "https://www.photoroom.com/pricing", dateAccessed: "2026-12-28" },
    { name: "Photoroom: Muse 2 is now in Video Ad Maker (December 22, 2026)", url: "https://www.photoroom.com/inside-photoroom/muse-2-video-ad-maker", dateAccessed: "2026-12-28" },
    { name: "Inside Photoroom (post index)", url: "https://www.photoroom.com/inside-photoroom", dateAccessed: "2026-12-28" },
    { name: "Photoroom MCP server page (now lists Grok and Meta Muse)", url: "https://www.photoroom.com/mcp", dateAccessed: "2026-12-28" },
    { name: "Photoroom Help Center: Export limit (unchanged)", url: "https://help.photoroom.com/en/articles/15284788-export-limit", dateAccessed: "2026-12-28" },
    { name: "Photoroom Help Center: Free accounts and commercial use (unchanged)", url: "https://help.photoroom.com/en/articles/12523455-free-accounts-and-commercial-use", dateAccessed: "2026-12-28" },
    { name: "Photoroom homepage (title and owner unchanged)", url: "https://www.photoroom.com/", dateAccessed: "2026-12-28" },
    { name: "Photoroom pricing (Pro $7.50 / Max $20.99 / Ultra $82.50 a month, billed yearly)", url: "https://www.photoroom.com/pricing", dateAccessed: "2026-12-09" },
    { name: "Photoroom: Introducing Video Ad Maker (October 21, 2026)", url: "https://www.photoroom.com/inside-photoroom/video-ad-maker-launch", dateAccessed: "2026-12-09" },
    { name: "Photoroom: What's new in product, November 2026", url: "https://www.photoroom.com/inside-photoroom/what-s-new-in-product-november-2026", dateAccessed: "2026-12-09" },
    { name: "Photoroom MCP server page", url: "https://www.photoroom.com/mcp", dateAccessed: "2026-12-09" },
    { name: "Photoroom Help Center: Export limit", url: "https://help.photoroom.com/en/articles/15284788-export-limit", dateAccessed: "2026-12-09" },
    { name: "Photoroom Help Center: Free accounts and commercial use", url: "https://help.photoroom.com/en/articles/12523455-free-accounts-and-commercial-use", dateAccessed: "2026-12-09" },
    { name: "PhotoRoom official site", dateAccessed: "2026-04-02" },
    { name: "Trustpilot reviews", dateAccessed: "2026-04-02" },
    { name: "Medium article on TOS changes", dateAccessed: "2026-04-02" },
    { name: "App Store reviews", dateAccessed: "2026-04-02" },
  ],
  affiliateUrl: "https://www.photoroom.com",
  status: "active",
  metaTitle: "PhotoRoom Review 2026: Best AI Product Photo Editor?",
  metaDescription: "PhotoRoom review: top background removal and batch editing for e-commerce, now with video ads. Pro from $7.50/mo billed yearly. Watch the plan terms.",
};
