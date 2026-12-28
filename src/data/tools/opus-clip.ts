import { ToolReview } from "@/lib/types";

export const opusClip: ToolReview = {
  slug: "opus-clip",
  name: "Opus Clip",
  tagline: "AI tool that turns long videos into short clips for TikTok, Reels and Shorts. **OpusClip 4.0, launched November 2, 2026, also edits raw talking-head footage into finished videos.**",
  category: "ai-video-generators",
  url: "https://www.opus.pro",

  scores: {
    easeOfUse: 9,
    outputQuality: 8,
    value: 7,
    features: 8,
    overall: 8.0,
  },

  hasFreeTier: true,
  pricing: [
    {
      plan: "Free",
      price: "$0",
      features: [
        "60 credits/month",
        "Watermarked exports",
        "Up to 1080p rendered clips",
        "No editing; clips stop being exportable after 3 days",
      ],
    },
    {
      plan: "Starter",
      price: "$15",
      period: "month (monthly billing only)",
      features: [
        "150 credits/month",
        "No watermark",
        "AI clipping with Virality Score",
        "AI captions in 20+ languages",
        "Auto-post to YouTube Shorts, TikTok and IG Reels",
        "Filler and silence removal",
      ],
    },
    {
      plan: "Pro",
      price: "$14.50",
      period: "month (billed yearly, $174/year; $29 monthly)",
      features: [
        "300 credits/month per pack (3,600 a year), up to 15 packs",
        "Team workspace with 2 seats and 2 brand kits",
        "AI B-roll, Viral Hook and Motion Graphics",
        "Export to Premiere Pro and DaVinci Resolve",
        "Social scheduler, video dubbing and limited API access",
      ],
    },
    {
      plan: "Business",
      price: "Custom",
      features: [
        "Custom credits, seats and social connections",
        "API and custom integrations",
        "Priority processing and a dedicated Slack channel",
      ],
    },
  ],

  pros: [
    "Genuinely saves hours -- it picks out the best moments from long videos with surprising accuracy",
    "Auto-generated captions and speaker tracking work well out of the box",
    "Virality score helps you prioritize which clips to post first",
    "One-click reframing from landscape to vertical is smooth and handles speaker tracking well",
    "Version 4.0 also edits raw takes, with speech cleanup, captions and B-roll in one pass",
    "Official Claude connector, so you can clip and edit by prompting inside Claude",
  ],
  cons: [
    "Free tier watermark makes clips unusable for professional content",
    "Starter is sold monthly only, so the 50% yearly discount applies to Pro alone",
    "Doesn't work great with multi-person panels or roundtable discussions -- it loses track of speakers",
    "The 'virality score' is a black box and sometimes ranks boring clips highly",
    "Processing time can be slow during peak hours, especially for longer videos",
  ],
  knownIssues: [
    {
      description: "Brand Kit now stores brand colors and fonts (2026-12-28, OpusClip changelog). You save your colors and fonts once and apply them in one click. They show up when you style captions, headlines, text, lower thirds, backgrounds, motion graphics and AI viral hooks. You can upload a custom font or choose one from the OpusClip library. The pricing page now lists 'Up to 5 fonts' beside 'Upload custom font'. Prices are unchanged from December 9. Free gives 60 credits a month. Starter is $15 a month for 150 credits. Pro is $29 a month, or $14.50 a month billed yearly at $174.",
      source: "opusclip.canny.io/changelog (entry dated December 28, 2026) and opus.pro/pricing (curl, compared with our 2026-12-09 copy) -- fetched 2026-12-28",
      date: "2026-12-28",
    },
    {
      description: "Prices checked on December 9, 2026, and our plan details were wrong. OpusClip sells credits, not processing minutes. Free gives 60 credits a month, with watermarked clips up to 1080p. Starter is $15 a month for 150 credits, and it is sold monthly only. Pro is $29 a month, or $14.50 a month billed yearly at $174 a year. One Pro pack gives 300 credits a month, or 3,600 over 12 months, and you can stack up to 15 packs. Unused yearly Pro credits roll over for 2 months.",
      source: "opus.pro/pricing (curl and Firecrawl, fetched 2026-12-09)",
      date: "2026-12-09",
    },
    {
      description: "OpusClip 4.0 launched on November 2, 2026, and it moves the product from clipping to full editing. You drop in a raw take or a link, then turn on speech cleanup, captions and B-roll. One edit can become 60 to 90 second highlights, a 3 to 5 minute cut, or a quick update. Recipes save your setup so the next video gets the same edit. New Viral Hook and Motion Graphics tools add hook styles and animated icons, numbers and charts. You can also edit from ChatGPT or Claude with OpusClip's plugin.",
      source: "opus.pro/blog/opusclip-4-0 (byline November 2, 2026; JSON-LD datePublished Nov 01, 2026)",
      date: "2026-11-02",
    },
    {
      description: "Fall 2026 updates from the OpusClip changelog. OpusClip became an official Claude connector on September 11, 2026. Motion Studio, which turns your assets and plain language into a finished clip, arrived on September 18 for all users. Pro users could publish to Pinterest, Threads and Bluesky from September 28. On October 21, Auto Headline got new styles and stronger opening lines on all plans.",
      source: "opusclip.canny.io/changelog (fetched 2026-12-09)",
      date: "2026-10-21",
    },
    {
      description: "Captions sometimes fall out of sync on clips with fast dialogue or multiple speakers",
      source: "Reddit r/NewTubers",
      date: "2026-03",
    },
    {
      description: "Speaker tracking occasionally crops out the wrong person in two-person interview formats",
      source: "YouTube creator forums",
      date: "2026-02",
    },
    {
      description: "Some users report clips getting stuck in 'processing' state and needing to be re-submitted",
      source: "Trustpilot",
      date: "2026-01",
    },
  ],
  bestFor: "YouTubers and podcasters who want to repurpose long-form content into short clips for TikTok, Instagram Reels, and YouTube Shorts without manual editing.",
  notFor: "Creators who want full manual control of every cut. OpusClip has a text and timeline editor, but its strength is letting the AI pick moments. Pro editors may still finish in Premiere Pro or DaVinci Resolve.",
  verdict: "Opus Clip is the best long-to-short video tool on the market right now. It genuinely delivers on the promise of turning a 30-minute video into 10 usable short clips with minimal effort. The AI clipping is surprisingly good at finding engaging moments. Version 4.0 widens the pitch, because it now edits raw talking-head takes into finished videos too. It is still a starting point, so review and tweak clips before posting. At $15 a month for Starter, or $14.50 to $29 a month for Pro, it pays for itself if you repurpose content often.",

  lastReviewedDate: "2026-12-28",
  dataSources: [
    { name: "OpusClip pricing (Free 60 credits; Starter $15 monthly; Pro $29 monthly or $174/year; unchanged)", url: "https://www.opus.pro/pricing", dateAccessed: "2026-12-28" },
    { name: "OpusClip changelog (Brand Kit colors and fonts, December 28, 2026)", url: "https://opusclip.canny.io/changelog", dateAccessed: "2026-12-28" },
    { name: "OpusClip blog index (no new posts since 2026-12-09)", url: "https://www.opus.pro/blog", dateAccessed: "2026-12-28" },
    { name: "OpusClip homepage (title and plans unchanged)", url: "https://www.opus.pro/", dateAccessed: "2026-12-28" },
    { name: "OpusClip pricing (Starter $15 monthly; Pro $29 monthly or $174/year)", url: "https://www.opus.pro/pricing", dateAccessed: "2026-12-09" },
    { name: "OpusClip blog: Introducing OpusClip 4.0 (November 2, 2026)", url: "https://www.opus.pro/blog/opusclip-4-0", dateAccessed: "2026-12-09" },
    { name: "OpusClip changelog", url: "https://opusclip.canny.io/changelog", dateAccessed: "2026-12-09" },
    { name: "Opus Clip official site", dateAccessed: "2026-04-02" },
    { name: "Reddit r/NewTubers", dateAccessed: "2026-04-02" },
    { name: "Trustpilot reviews", dateAccessed: "2026-04-02" },
    { name: "YouTube creator community feedback", dateAccessed: "2026-04-02" },
  ],
  affiliateUrl: "https://www.opus.pro",
  status: "active",
  metaTitle: "Opus Clip Review 2026: Best AI Video Clipper for Creators?",
  metaDescription: "Opus Clip review: OpusClip 4.0 adds raw-footage editing to its AI clipper. Free 60 credits, Starter $15/mo, Pro from $14.50/mo billed yearly.",
};
