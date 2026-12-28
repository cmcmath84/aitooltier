import { ToolReview } from "@/lib/types";

export const pictory: ToolReview = {
  slug: "pictory",
  name: "Pictory",
  tagline: "**Pictory 3, launched October 22, 2026, adds an AI video agent that drafts the script and scenes for you.** You describe the video or hand it a script, web page, document, slide deck or audio file, then refine the preview by chat or in the editor. Plans start at $25 a month billed yearly ($29 monthly), with a 14-day free trial.",
  category: "ai-video-generators",
  url: "https://pictory.ai",

  scores: {
    easeOfUse: 7,
    outputQuality: 6,
    value: 6,
    features: 7,
    overall: 6.5,
  },

  hasFreeTier: false,
  pricing: [
    {
      plan: "Starter",
      price: "$25",
      period: "month (billed yearly; $29 monthly)",
      features: ["24,000 AI credits/yr on yearly (2,000/month on monthly), up to 360 mins of video/yr", "1 user, 1 brand kit, stock avatars, 7 languages", "ElevenLabs AI voices; Getty and Storyblocks stock", "14-day free trial: 300 credits, 3 projects, 720p, watermarked"],
    },
    {
      plan: "Professional",
      price: "$35",
      period: "month (billed yearly; $59 monthly)",
      features: ["72,000 AI credits/yr on yearly (6,000/month on monthly), up to 1,080 mins/yr", "Voice clones and 2 custom avatars", "5 brand kits, 29 languages"],
    },
    {
      plan: "Teams",
      price: "$119",
      period: "month (billed yearly; $199 monthly)",
      features: ["216,000 AI credits/yr on yearly (18,000/month on monthly), up to 3,600 mins/yr", "3+ users, shared brand assets, 10 brand kits", "Priority support"],
    },
    {
      plan: "Enterprise",
      price: "Custom",
      features: ["Custom AI credits", "SSO, SCORM export and a dedicated account manager"],
    },
  ],

  pros: [
    "Script-to-video workflow is genuinely fast -- paste an article and get a watchable video in minutes",
    "Auto-captioning and transcription save hours of manual subtitle work",
    "Good template library for social media formats (YouTube Shorts, Reels, TikTok)",
    "Pictory 3's AI video agent turns a brief, web page, document or slide deck into a first draft you can refine by chat",
    "Works from Claude, ChatGPT and other AI assistants through Pictory's MCP server, on every plan including the free trial",
  ],
  cons: [
    "AI-selected visuals are often hilariously wrong -- literal interpretations of metaphorical language",
    "Rendering glitches are common, with random blank screens appearing in downloaded videos",
    "Monthly billing costs 16-69% more than yearly ($29 vs $25 on Starter, $59 vs $35 on Professional), so annual is the real price",
    "AI voice options are limited and you can't adjust tone, pacing, or emphasis",
    "Pictory does not offer refunds on paid subscriptions, and users report support is hard to reach",
  ],
  knownIssues: [
    {
      description: "Prices and credits re-checked, and nothing has changed: On December 28, 2026, pictory.ai/pricing showed the same plans as on December 9. Starter is $25 a month billed yearly or $29 monthly. Professional is $35 or $59. Teams is $119 or $199. The yearly credit grants are still 24,000, 72,000 and 216,000. The site runs a banner for a limited offer of 40% off Professional yearly. The Professional yearly price on the page is the same $35 a month it showed on December 9, and the banner gives no end date. The terms of service page now carries a publication date of December 15, 2026. It still names Pictory, Corp. as the company. The blog has carried only how-to posts since December 9.",
      source: "pictory.ai/pricing (JSON-LD dateModified 2026-12-22); pictory.ai/terms-of-service (JSON-LD datePublished 2026-12-15); pictory.ai/feed -- fetched 2026-12-28",
      date: "2026-12-28",
    },
    {
      description: "Pictory 3 adds an AI video agent: Pictory launched Pictory 3 on October 22, 2026. You describe the video you want, add sources if you have them, and answer five setup questions about voiceover, visuals, aspect ratio, layout and brand kit. The agent then writes a script, builds scenes and makes a preview. You refine it by chat or in the editor before you generate the final file. You can start from an idea, a script, a web page, documents, a PowerPoint deck or an audio recording. Older projects stay in Projects and are not converted. New users start in Pictory 3 as it rolls out.",
      source: "Pictory blog, 'Announcement: What's new in Pictory 3' (pictory.ai/blog/introducing-pictory-3, dated October 22, 2026); pictory.ai/pictory-3 -- fetched 2026-12-09",
      date: "2026-10-22",
    },
    {
      description: "Pictory now works inside AI assistants: Pictory published its MCP server page on November 18, 2026. The server connects Claude, ChatGPT, Perplexity, Cursor or VS Code to your Pictory account. You ask the assistant for a video, and it sends you links to review and watch the result. You sign in with your Pictory account, and no API key is needed. Pictory says it works on any plan, including the free trial. The Pictory API for developers is separate and is not included in Starter, Professional or Teams.",
      source: "pictory.ai/pictory-mcp (JSON-LD datePublished 2026-11-18); pictory.ai/pricing -- fetched 2026-12-09",
      date: "2026-11-18",
    },
    {
      description: "Credit allowances changed and Team is now Teams: Pictory republished its pricing page on October 22, 2026, the day Pictory 3 launched. Prices did not move: Starter is $25 a month billed yearly or $29 monthly, Professional $35 or $59, and Teams $119 or $199. The credit numbers did change. Starter now gets 24,000 credits a year (2,000 a month on monthly billing), Professional 72,000 (6,000) and Teams 216,000 (18,000). Pictory says that covers up to 360, 1,080 and 3,600 minutes of video a year. Annual plans get all credits upfront. The 14-day free trial gives 300 credits and 3 projects, with 720p export and a watermark. Pictory does not offer refunds.",
      source: "pictory.ai/pricing (JSON-LD datePublished 2026-10-22, dateModified 2026-12-08) -- fetched 2026-12-09",
      date: "2026-10-22",
    },
    {
      description: "PRICING CHECK (2026-10-17): Pictory moved to AI-credit plans. Yearly: Starter $25/mo (1,200 credits/yr), Professional $35/mo (12,000/yr), Team $119/mo (28,800/yr); monthly: $29 (100/month), $59 (500/month), $199 (2,400/month); Enterprise custom. Yearly plans include a consultation with a video-creation expert (billed as a $210 value). The old per-video caps (30/60/90 videos a month) are no longer how plans are sold.",
      source: "pictory.ai/pricing",
      date: "2026-10-17",
    },
    {
      description:
        "Downloaded videos frequently contain random blank screen segments, requiring re-rendering or manual editing",
      source: "Trustpilot, Capterra",
      date: "2026-02",
    },
    {
      description:
        "AI visual matching takes text literally -- 'open rates' shows people opening mail, 'deliverability' shows delivery trucks",
      source: "Wyzowl review, Zebracat review",
      date: "2026-01",
    },
    {
      description:
        "AppSumo lifetime deal holders locked out of newer features like realistic AI voices and Getty images",
      source: "AppSumo reviews",
      date: "2025-12",
    },
  ],
  bestFor:
    "Content marketers and small business owners who need to repurpose blog posts and articles into social video quickly without video editing skills.",
  notFor:
    "Anyone who needs polished, brand-quality video. The auto-selected visuals and rendering bugs mean you'll still spend time fixing things manually.",
  verdict:
    "Pictory solves a real problem -- turning text content into video is tedious, and the script-to-video pipeline genuinely works for basic social content. But the output needs babysitting. The AI picks wrong visuals constantly, rendering glitches waste time, and the voice options are stiff. Pictory 3 adds an AI video agent that drafts the script and scenes from your brief, which speeds up the first version, but it's still a draft generator, not a finished-video machine. Worth the Starter plan if you're churning out social clips from blog posts.",

  lastReviewedDate: "2026-12-28",
  dataSources: [
    { name: "Pictory pricing", url: "https://pictory.ai/pricing/", dateAccessed: "2026-12-28" },
    { name: "Pictory blog: What's new in Pictory 3", url: "https://pictory.ai/blog/introducing-pictory-3", dateAccessed: "2026-12-09" },
    { name: "Pictory 3 overview", url: "https://pictory.ai/pictory-3", dateAccessed: "2026-12-09" },
    { name: "Pictory MCP server", url: "https://pictory.ai/pictory-mcp", dateAccessed: "2026-12-09" },
    { name: "Pictory homepage", url: "https://pictory.ai/", dateAccessed: "2026-12-28" },
    { name: "Pictory blog RSS feed", url: "https://pictory.ai/feed", dateAccessed: "2026-12-28" },
    { name: "Pictory terms of service (Pictory, Corp.; republished 2026-12-15)", url: "https://pictory.ai/terms-of-service", dateAccessed: "2026-12-28" },
    { name: "Pictory official site", dateAccessed: "2026-04-02" },
    { name: "Trustpilot reviews", dateAccessed: "2026-04-02" },
    { name: "Capterra reviews", dateAccessed: "2026-04-02" },
    { name: "Wyzowl review", dateAccessed: "2026-04-02" },
  ],
  affiliateUrl: "https://pictory.ai",
  status: "active",
  metaTitle: "Pictory Review 2026: Script-to-Video AI Worth It?",
  metaDescription: "Pictory review: Pictory 3 adds an AI video agent. From $25/mo billed yearly ($29 monthly), 14-day free trial. Fast drafts, but visuals still need fixing.",
};
