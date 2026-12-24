import { ToolReview } from "@/lib/types";

export const invideoAi: ToolReview = {
  slug: "invideo-ai",
  name: "InVideo AI",
  tagline: "**InVideo now sells itself as an agentic video editor with a real timeline, and AI agents such as Claude, ChatGPT and Codex can drive it through invideo MCP or its CLI.** It still turns text prompts into edited videos, with generative models such as Seedance and Nano Banana paid for in credits. A Christmas sale seen on December 24, 2026 cuts Max to $450 for the first year on annual billing, then $1,800 a year.",
  category: "ai-video-generators",
  url: "https://invideo.io",

  scores: {
    easeOfUse: 9,
    outputQuality: 6,
    value: 7,
    features: 7,
    overall: 7.3,
  },

  hasFreeTier: true,
  pricing: [
    {
      plan: "Starter",
      price: "$20",
      period: "seat/month monthly; $10 billed annually",
      features: ["400 credits per seat/mo (about 125 Nano Banana Pro images or 15 Seedance 2 fast videos)", "Agent Two Lite only; Seedance 2.0 Fast and 2.0 Mini", "Timeline editor, multiplayer editing up to 5 seats, no guest seats", "200 GB storage, 100 premium stock clips"],
    },
    {
      plan: "Plus",
      price: "$60",
      period: "seat/month monthly; $30 billed annually ($360 a year), as shown on 2026-12-24",
      features: ["2,000 credits per seat/mo (about 625 Nano Banana Pro images or 52 Seedance 2 videos)", "Agent Two Lite, Pro and Ultra; all models including Seedance 2.5 and 2.0 at 4K", "Up to 10 seats plus 10 free guest seats with 190 credits each", "600 GB storage, 200 premium stock clips, early access features"],
    },
    {
      plan: "Max",
      price: "$150",
      period: "seat/month monthly; $37 billed annually in the Christmas sale ($450 for the first year, then $1,800 a year), as shown on 2026-12-24",
      features: ["5,000 credits per seat/mo (8,000 and 10,000 options)", "Everything in Plus", "Up to 20 seats plus 20 free guest seats with 190 credits each", "2,000 GB storage, 500 premium stock clips, lowest cost per credit"],
    },
  ],

  pros: [
    "Fastest way to go from an idea to a complete video -- type a prompt, get a video in minutes",
    "Automatic stock footage selection is better than expected and usually relevant",
    "AI voiceover sounds decent and supports multiple languages",
    "Good template library for YouTube, TikTok, ads, and explainer formats",
    "AI agents can now work in InVideo directly. Claude Code, Codex and Cursor use its CLI, and chat apps such as ChatGPT and Claude connect through a plugin or invideo MCP, with no API keys to manage",
  ],
  cons: [
    "Output looks like a stock footage slideshow -- it won't pass for custom-produced content",
    "AI voiceover is clearly synthetic and lacks the natural cadence of real narration",
    "Limited control over individual clips and transitions without manual editing",
    "At $20-150 per seat per month and credit-metered generation, it's expensive for what is often automated stock footage assembly. Annual billing was $10-37 a seat per month in the December 2026 Christmas sale, but Max renews at $1,800 a year",
  ],
  knownIssues: [
    {
      description: "Christmas sale changes the annual prices (seen on December 24, 2026). The pricing page shows a Christmas sale banner with up to 75% off annual plans. Monthly prices are unchanged at $20, $60 and $150 per seat. On annual billing, Starter is $10 a seat per month, or $120 a year. Plus is $30, or $360 a year, up from the $24 we saw on December 7. Max is $37, billed as $450 for the first year and then $1,800 a year. The page gives no end date for the sale. Separately, the help page says the unlimited image offer has ended. Plans that already include it keep it until December 31, 2026, and after that image generation uses credits. Extra credits can be bought and last 12 months.",
      source: "InVideo pricing page (invideo.io/pricing, title 'Pricing | invideo AI') and help page 'How Do Credits Work?' (invideo.io/help/billing/how-do-credits-work/) -- fetched 2026-12-24 via curl",
      date: "2026-12-24",
    },
    {
      description: "Prices re-checked on December 7, 2026. Monthly prices are unchanged at $20, $60 and $150 per seat. Annual billing got cheaper for the two top plans. Plus is now $24 a seat per month billed annually, or $288 a year, down from $30. Max is $60 billed annually, or $720 a year, down from $75. Starter stays at $10. Max now comes in 5,000, 8,000 or 10,000 credit sizes. Plus includes 10 free guest seats and Max includes 20, each with 190 credits. The pricing FAQ says a cancelled plan drops to the Free plan, so a free tier still exists. Unused credits still do not roll over.",
      source: "InVideo pricing page (invideo.io/pricing, title 'Pricing | invideo AI') and help page 'How Do Credits Work?' (invideo.io/help/billing/how-do-credits-work/) -- fetched 2026-12-07 via curl",
      date: "2026-12-07",
    },
    {
      description: "InVideo has repositioned itself. Its homepage, now titled 'invideo Editor', calls it 'the agentic video editor for serious creatives'. The pitch is a multitrack timeline where InVideo's editing agent cuts, grades and mixes footage you upload. Outside agents can also do the work. Claude Code, Codex, Cursor and Antigravity use the invideo CLI. Chat apps such as ChatGPT and Claude connect through a plugin or invideo MCP. The docs say there are no invideo API keys, by design. Timelines can be exported to Premiere Pro, DaVinci Resolve or Final Cut Pro. We found no dated announcement for this change, so this entry is dated to our check.",
      source: "InVideo home (invideo.io, title 'invideo Editor - Create videos without limits'); invideo docs (docs.invideo.io and docs.invideo.io/llms.txt) -- fetched 2026-12-07",
      date: "2026-12-07",
    },
    {
      description: "PRICE CHECK -- NOW CREDIT-BASED: STARTER $20, PLUS $60, MAX $150 PER SEAT MONTHLY (verified 2026-10-15 on the live pricing page): InVideo has moved from minutes of AI video to **credits** that pay for its agents and for third-party generative models ('All models are available at their original API pricing'; unused credits do not roll over). Plans: **Starter 400 credits, $20/seat monthly or $10 annually**; **Plus 2,000 credits, $60 or $30**; **Max 5,000 credits (10,000/15,000 options), $150 or $75** -- the page labels annual billing '50% off'. Seedance 2.5 and 2.0 and the Agent Two Pro/Ultra agents are Plus and up. This page had shown Plus $25 (50 min) and Max $60 (200 min) since April. **A Free plan was not shown on the 10/15 pricing page** (hasFreeTier left unchanged pending a check of the signup flow).",
      source: "InVideo pricing page (invideo.io/pricing, title 'Pricing | invideo AI') -- fetched 2026-10-15 via curl",
      date: "2026-10-15",
    },
    {
      description: "AI sometimes selects completely irrelevant stock footage that contradicts the narration",
      source: "Reddit r/VideoEditing",
      date: "2026-03",
    },
    {
      description: "Rendering queue can take 15+ minutes during peak hours even for short videos",
      source: "G2 Reviews",
      date: "2026-02",
    },
    {
      description: "Exported videos occasionally have audio sync issues where voiceover drifts from the visuals",
      source: "Trustpilot",
      date: "2026-01",
    },
  ],
  bestFor: "Marketers and small business owners who need quick social media or explainer videos and don't have a video editing background.",
  notFor: "Anyone who needs polished, professional-looking video content. The output screams 'AI-generated stock footage compilation.'",
  verdict: "InVideo AI is impressive as a concept -- type a prompt, get a video. But the reality is that the output looks like what it is: AI-assembled stock footage with a synthetic voiceover. It's useful for quick social media content where production quality isn't critical, but don't expect to fool anyone into thinking these are professionally produced. For the price, tools like CapCut or even Canva's video editor give you more control. InVideo is now pushing a full timeline editor that AI agents can drive, which answers some of the control complaints, but we have not re-tested its output since that shift.",

  lastReviewedDate: "2026-12-24",
  dataSources: [
    { name: "InVideo AI pricing -- Starter $20/$10, Plus $60/$30, Max $150/$37 per seat (monthly/annual), Christmas sale, Max $450 first year then $1,800 a year (checked 2026-12-24)", url: "https://invideo.io/pricing", dateAccessed: "2026-12-24" },
    { name: "InVideo help: How Do Credits Work? (unlimited image offer ended; existing plans keep it until 2026-12-31)", url: "https://invideo.io/help/billing/how-do-credits-work/", dateAccessed: "2026-12-24" },
    { name: "invideo docs -- agents, MCP, CLI, exports", url: "https://docs.invideo.io/", dateAccessed: "2026-12-07" },
    { name: "InVideo official site (title: invideo Editor)", url: "https://invideo.io/", dateAccessed: "2026-12-24" },
    { name: "G2 Reviews", dateAccessed: "2026-04-02" },
    { name: "Reddit r/VideoEditing", dateAccessed: "2026-04-02" },
    { name: "Trustpilot reviews", dateAccessed: "2026-04-02" },
  ],
  affiliateUrl: "https://invideo.io",
  status: "active",
  metaTitle: "InVideo AI Review 2026: Text-to-Video Worth the Price?",
  metaDescription: "InVideo AI review: now an agentic video editor. Checked December 2026: Starter $20, Plus $60, Max $150 per seat monthly, from $10 billed annually.",
};
