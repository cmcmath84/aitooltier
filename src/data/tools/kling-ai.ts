import { ToolReview } from "@/lib/types";

export const klingAi: ToolReview = {
  slug: "kling-ai",
  name: "Kling AI",
  tagline: "Kuaishou's AI video generator at kling.ai, with a free plan and paid plans from $10 a month. **Kling 4.5 Preview opened to paying subscribers on 2026-12-14 and makes clips up to 45 seconds in one pass.** Everyone else gets Kling 4.0, which makes clips of 3 to 30 seconds.",
  category: "ai-video-generators",
  url: "https://kling.ai",

  scores: {
    easeOfUse: 7.5,
    outputQuality: 7.5,
    value: 9,
    features: 7,
    overall: 7.8,
  },

  hasFreeTier: true,
  pricing: [
    {
      plan: "Basic (Free)",
      price: "$0",
      features: [
        "Monthly free credits for non-subscribers (claimed on login, valid 31 days)",
        "Daily bonus credits are a subscriber-only perk",
        "1 video per generation (paid plans get 4)",
        "No Kling 4.5 Preview, 1080p or 4K video",
        "Watermark removal and commercial use require a paid plan",
      ],
    },
    {
      plan: "Standard",
      price: "$10",
      period: "month",
      features: [
        "$6.99 first month (30% off), then $8.80/month on the current monthly promo",
        "660 credits/month ($1.06 per 100 credits)",
        "Yearly: $79.20/year (list $120)",
        "Kling 4.5 Preview, 1080p/4K video generation, watermark removal, commercial use",
      ],
    },
    {
      plan: "Pro",
      price: "$37",
      period: "month",
      features: [
        "$25.99 first month, then $32.56/month on the current monthly promo",
        "3,000 credits/month ($0.87 per 100 credits)",
        "Yearly: $293.04/year (list $444)",
        "Priority access to new features",
      ],
    },
    {
      plan: "Premier",
      price: "$207",
      period: "month",
      features: [
        "$144.99 first month, then $181.99/month on the current monthly promo",
        "18,000 credits/month ($0.81 per 100 credits); 8K / 18K / 28K / 38K credit options",
        "Yearly: $1,639.99/year (list $2,484)",
        "Early access to Dolby Vision for Kling 4.0 4K videos",
        "Priority access to new features",
      ],
    },
    {
      plan: "Ultra+",
      price: "$619",
      period: "month",
      features: [
        "$432.99 first month, then $544.99/month on the current monthly promo",
        "57,000 credits/month ($0.76 per 100 credits)",
        "Yearly: $4,902.99/year (list $7,428)",
        "Early access to Dolby Vision for Kling 4.0 4K videos",
        "Beta test invites (if applicable)",
      ],
    },
    {
      plan: "API (prepaid packages)",
      price: "From $500",
      features: [
        "Video: $500 buys 3,250 units, valid for 180 days",
        "Kling 4.0 without input video: 1.0 unit/second at 720p, 1.5 at 1080p, 3.5 at 4K",
        "Images: from $300 for 78,216 units; Kling Image 4.0 costs 16 units at 2K, 24 at 4K, 40 at 8K",
        "Kling 4.5 Preview is not on the API price list yet (select enterprise customers and developers only)",
      ],
    },
  ],

  pros: [
    "The free tier remains usable -- non-subscribers get a monthly free-credit allotment on login, enough to experiment with short clips before paying, which is rare in the 2026 video-gen landscape",
    "Long clips without stitching. Kling 4.0 makes 3 to 30 seconds in one go, and Kling 4.5 Preview stretches that to 45 seconds for subscribers. That keeps Kling alongside Veo and Seedance as a top choice",
    "Multimodal I/O (text / image / audio / video inputs all supported) is unusually flexible -- image-to-video mode in particular produces believable motion with decent physics",
    "High-end output options: 4K video, Dolby Vision on the top two plans, and 8K still images from Kling Image 4.0",
    "Credit-based pricing starts low -- Standard is $10/month list ($6.99 first month, then $8.80/month on the current promo) and yearly billing cuts it to $79.20/year",
  ],
  cons: [
    "Free tier watermark is prominent and distracting -- watermark removal and commercial use are paid-plan benefits",
    "Quality varies wildly depending on the style you're going for -- photorealistic is decent but anime/cartoon outputs can look rough",
    "Generation queue times on free tier can stretch to several minutes during peak hours",
    "Text inside videos has been a weak spot. Kling says 4.0 now makes it legible in several languages, even as the camera moves, but check every frame before you rely on it",
    "The newest model is for paying users only -- the free plan does not include Kling 4.5 Preview, and Kling had not given a date for the full release as of 2026-12-21",
    "Pricing is promo-heavy -- list prices ($10 / $37 / $207 / $619 per month) sit well above the first-month and promo rates, so check what the plan renews at",
  ],
  knownIssues: [
    {
      description: "The Kling 4.5 Preview launch discount is over. It gave subscribers 50% off 480p drafts and 33% off 1080p videos, and it was set to end on December 21, 2026. Kling's plan page no longer lists it as of December 24. The page still shows other limited-time offers. These are 30% off the first month, up to 67% off Kling Image 4.0, and Dolby Vision at 62% off on the Premier and Ultra+ plans. Kling's release notes show nothing newer than the December 14 launch. There is still no date for a full Kling 4.5 release.",
      source: "Kling AI membership plans (kling.ai/app/membership/membership-plan) and release history (kling.ai/release-note/release-history) -- fetched 2026-12-24",
      date: "2026-12-21",
    },
    {
      description: "Kling 4.5 Preview opened to paying subscribers on 2026-12-14. It can make clips up to 45 seconds in one pass, up from 30 seconds on Kling 4.0. Prompts can be as long as 16,000 tokens. A new Draft Mode makes a cheaper 480p draft before you pay for the 1080p video. Kling says it adds 18 languages for dialogue. The free Basic plan does not have it yet. API access is limited to selected enterprise customers and developers. The launch discount for subscribers, 50% off 480p drafts and 33% off 1080p videos, was set to end on Dec 21 2026. The plan page still showed it that day. Kling had not given a full release date by then.",
      source: "Kling AI blog: Kling 4.5 Preview is Now Live; Kling AI membership page",
      date: "2026-12-14",
    },
    {
      description: "Kling added Dolby Vision on 2026-12-01. It gives 4K videos brighter highlights, deeper blacks and richer color. It works with Kling 4.0 at 4K, and only on the web version. The membership page lists it as early access on the Premier and Ultra+ plans, with 62% off until Feb 28 2027. Kling says availability also depends on your region. You need a screen and a player that support Dolby Vision to see the difference.",
      source: "Kling AI release notes: Dolby Vision; Kling AI membership page",
      date: "2026-12-01",
    },
    {
      description: "Kling Image 4.0 is out for all users. It makes still images in native 8K. Kling says it can put up to 2,000 characters of text in one image and make up to 10 matching images from a single prompt. Paid plans get up to 67% off image credits until Dec 31 2026. Pro, Premier and Ultra+ subscribers also get unlimited 2K images for 7, 14 or 30 days.",
      source: "Kling AI blog: Kling Image 4.0; Kling AI membership page",
      date: "2026-11-18",
    },
    {
      description: "Outside investors put about US$2.9 billion (RMB19.8 billion) into Beijing Kling, the Kuaishou company behind Kling AI. The deal was signed on 2026-07-02 and completed on 2026-10-30. Investors now own part of Beijing Kling. They can ask it to buy back their shares if certain events happen. Kuaishou still counts Kling in its own results.",
      source: "Kuaishou third quarter 2026 results (ir.kuaishou.com)",
      date: "2026-10-30",
    },
    {
      description: "Kling 4.0 became available to everyone on 2026-10-15. It makes clips of 3 to 30 seconds at 720p, 1080p or 4K. You can guide it with up to 15 reference files in one generation and up to 10 keyframe images. The 1080p and 4K settings need a paid plan.",
      source: "Kuaishou IR: Kling 4.0 launch; Kling AI release notes",
      date: "2026-10-15",
    },
    {
      description: "Earlier Kling releases in 2026: Kling 3.0 launched on 2026-02-05 with 15-second clips, native audio in several languages and multi-shot storyboards. Native 4K video followed on 2026-04-23.",
      source: "Kuaishou IR: Kling 3.0 launch; Kling AI release history",
      date: "2026-04-23",
    },
    {
      description: "Kling's plans changed in late 2026. The site now lists Basic (free), Standard ($10 a month), Pro ($37), Premier ($207) and Ultra+ ($619). A promotion takes 30% off the first month, then 12% off each month, or 34% off a year. The old Standard $5.99 and Pro $29.99 prices and the Ultra plan are gone. Daily bonus credits are now only for subscribers. Free users claim monthly credits when they log in, and those last 31 days. We checked again on 2026-12-21 and every price was the same.",
      source: "Kling AI membership page (kling.ai/app/membership/membership-plan)",
      date: "2026-11-02",
    },
    {
      description: "Domain change: klingai.com now redirects to kling.ai; the app, membership page and release history all live under kling.ai",
      source: "kling.ai",
      date: "2026-11-02",
    },
    {
      description: "Kuaishou's Terms of Service grant the company rights to use user-generated content for training future Kling models. Not unique to Kling (Runway, Pika, Suno have similar clauses) but worth knowing before uploading client work. The US / China jurisdictional angle adds an extra compliance consideration for enterprise buyers vs Veo or Runway",
      source: "Kling AI Terms of Service, comparison reviews",
      date: "2026-04",
    },
    {
      description: "Content moderation can be overly aggressive, rejecting prompts that seem innocuous to Western users",
      source: "Reddit r/aivideo",
      date: "2026-02",
    },
    {
      description: "Exported videos occasionally have audio sync issues, particularly on longer clips over 10 seconds",
      source: "YouTube creator reviews",
      date: "2026-03",
    },
  ],
  bestFor: "Content creators and social media marketers who need quick video clips without a big budget. The free tier makes it perfect for experimentation, and the entry paid plans are affordable enough for regular use.",
  notFor: "Professional video producers who need consistent, high-end quality across different styles. If you're doing client work where every frame matters, Veo or Runway are safer bets.",
  verdict: "Kling AI has carved out a smart niche as the 'good enough for most people' AI video tool. The free tier still lets you experiment, and output quality has improved with each model version. Kling 4.0 (October 2026) makes 30-second clips with keyframe control, native audio and 4K. Kling 4.5 Preview (December 2026) goes up to 45 seconds, but only for subscribers so far. It won't win any awards for photorealism against Veo, but for the price it's hard to complain. The inconsistency across styles, the watermark on free output, and promo-heavy list pricing are the main pain points. If you're a creator on a budget who needs video content regularly, Kling is an easy recommendation.",

  lastReviewedDate: "2026-12-24",
  dataSources: [
    { name: "Kling AI membership plans (Kling 4.5 Preview launch discount no longer listed)", url: "https://kling.ai/app/membership/membership-plan", dateAccessed: "2026-12-24" },
    { name: "Kling AI release history (newest entry still 2026-12-14)", url: "https://kling.ai/release-note/release-history", dateAccessed: "2026-12-24" },
    { name: "Kling AI official site", url: "https://kling.ai", dateAccessed: "2026-12-14" },
    { name: "Kling AI release history", url: "https://kling.ai/release-note/release-history", dateAccessed: "2026-12-21" },
    { name: "Kling AI membership plans", url: "https://kling.ai/app/membership/membership-plan", dateAccessed: "2026-12-21" },
    { name: "Kling AI blog: Kling 4.5 Preview is Now Live (2026-12-14)", url: "https://kling.ai/blog/kling45preview-is-now-live-subscribers-get-early-access", dateAccessed: "2026-12-21" },
    { name: "Kling AI release notes: Dolby Vision (2026-12-01)", url: "https://kling.ai/release-note/release-notes/Dolby_Vision", dateAccessed: "2026-12-14" },
    { name: "Kling AI blog: Kling Image 4.0 (2026-11-18)", url: "https://kling.ai/blog/kling-image-4-stunningly-realistic-sharp-precise", dateAccessed: "2026-12-14" },
    { name: "Kling AI API pricing", url: "https://kling.ai/dev/pricing", dateAccessed: "2026-12-14" },
    { name: "Kuaishou third quarter 2026 results (Beijing Kling investment)", url: "https://ir.kuaishou.com/static-files/e82439cf-ae56-4261-bf0d-23ac328b71ae", dateAccessed: "2026-12-14" },
    { name: "Kuaishou IR: Kling 4.0 launch (2026-10-15)", url: "https://ir.kuaishou.com/news-releases/news-release-details/kling-ai-officially-launches-next-generation-kling-40-raising", dateAccessed: "2026-12-14" },
    { name: "Kling AI blog: Kling 4.0 at Work", url: "https://kling.ai/blog/kling4-work-creative-vision-production", dateAccessed: "2026-11-02" },
    { name: "Kuaishou IR: Kling 3.0 launch", url: "https://ir.kuaishou.com/news-releases/news-release-details/kling-ai-launches-30-model-ushering-era-where-everyone-can-be", dateAccessed: "2026-11-02" },
    { name: "Reddit r/aivideo", dateAccessed: "2026-04-16" },
  ],
  affiliateUrl: "https://kling.ai",
  status: "active",
  metaTitle: "Kling AI Review 2026: Kling 4.5 Preview, Plans from $10/mo",
  metaDescription: "Kling AI review. Kling 4.5 Preview makes 45-second clips for subscribers. Free plan, Standard $10, Pro $37, Premier $207, Ultra+ $619 a month. Scores, limits.",
};
