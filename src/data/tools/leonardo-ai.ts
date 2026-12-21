import { ToolReview } from "@/lib/types";

export const leonardoAi: ToolReview = {
  slug: "leonardo-ai",
  name: "Leonardo AI",
  tagline: "A Canva-owned AI image and video studio with more than 80 models and a free daily allowance. In December 2026 it added Gemini Nano Banana 3, which can edit one part of a picture and make cut-outs. The remove.bg API is also moving to Leonardo.",
  category: "ai-image-generators",
  url: "https://leonardo.ai",

  scores: {
    easeOfUse: 8,
    outputQuality: 8,
    value: 9,
    features: 8,
    overall: 8.3,
  },

  hasFreeTier: true,
  pricing: [
    {
      plan: "Free",
      price: "$0",
      features: ["150 fast tokens per day", "Auto model choice only", "Images are public by default, but you can switch on Private Mode"],
    },
    {
      plan: "Essential",
      price: "$12",
      period: "month",
      features: ["8,500 fast tokens per month", "80+ models", "Private generations", "Leo Agent"],
    },
    {
      plan: "Premium",
      price: "$30",
      period: "month",
      features: ["25,000 fast tokens per month", "Unlimited relaxed image generation on select models", "20 personal AI models"],
    },
    {
      plan: "Ultimate",
      price: "$60",
      period: "month",
      features: ["60,000 fast tokens per month", "Unlimited relaxed image and video generation on select models", "50 personal AI models"],
    },
    {
      plan: "Team",
      price: "$72",
      period: "month for Starter ($24 per seat)",
      features: ["75,000 shared tokens on Starter", "Growth is $144 a month ($48 per seat) with 180,000 shared tokens", "Unlimited relaxed images and video on select models"],
    },
    {
      plan: "API",
      price: "Pay as you go",
      period: "billed in US dollars, separate from web plans",
      features: ["Up to 10 concurrent generations", "remove.bg background removal", "API credit does not expire"],
    },
  ],

  pros: [
    "Useful free tier. 150 fast tokens a day is enough to experiment, though you cannot pick the model",
    "Great web UI with real-time canvas, image-to-image, and inpainting",
    "Fine-tuned models for specific styles (photorealism, anime, game assets)",
    "Training your own models on custom datasets is straightforward",
  ],
  cons: [
    "Token system is confusing -- different features burn tokens at different rates",
    "Leonardo owns the images you make with only free tokens. You get a permanent licence to use them, including for commercial work, but check the terms before client projects",
    "Quality doesn't quite reach Midjourney for artistic compositions",
    "Some fine-tuned community models produce inconsistent results",
    "The UI can feel overwhelming with all the options",
  ],
  knownIssues: [
    {
      description: "Gemini Nano Banana 3 arrived on Leonardo on December 9, 2026. It can change one part of an image and leave the rest alone. It can also make images with a transparent background. You can give it up to 14 reference images and get results up to 4K. It can look things up in Google Search while it works, which costs extra tokens. It is in the web app and the API. We checked every plan price again on December 21, 2026, and none had changed.",
      source: "Leonardo.Ai news (2026-12-09), Leonardo.Ai pricing page (checked 2026-12-21)",
      date: "2026-12-09",
    },
    {
      description: "Leonardo added several outside models this autumn. MAI Image 2.7 from Microsoft arrived on November 18, 2026, and it can make cut-outs with no background. Recraft V4.1 came on November 12 and GPT Image 2.6 on November 9. Nano Banana 2.1 and FLUX 3 Image came in October, and GPT Image 2.5 in September. Third-party models need a paid plan. They always cost tokens, because unlimited relaxed generation covers only a short list of models.",
      source: "Leonardo.Ai news (2026-09-09 to 2026-11-18), Leonardo.Ai pricing page",
      date: "2026-11-18",
    },
    {
      description: "The remove.bg background removal API is moving to Leonardo, announced August 28, 2026. Both belong to Canva. If you use that API, you need a new Leonardo account and a new key, because your old ones do not carry over. Leonardo bills its API in US dollars, separately from web plans. The standard limit is 100 images a minute, down from 500 on remove.bg. Background removal is not part of the unlimited web plans.",
      source: "Leonardo.Ai news (2026-08-28)",
      date: "2026-08-28",
    },
    {
      description: "Leonardo renamed its plans, and the old Apprentice and Artisan names are gone. Today's plans are Free, Essential $12, Premium $30 and Ultimate $60 a month before tax. Paying yearly saves up to 20%. They include 8,500, 25,000 and 60,000 fast tokens a month. Unused tokens roll over up to 25,500, 75,000 and 180,000. Premium and Ultimate add unlimited relaxed images on select models. Ultimate and team plans add unlimited relaxed video. In August the page said Essential came with Canva Business, but that line is gone today. Check with Canva before you count on it.",
      source: "Leonardo AI pricing page (leonardo.ai/pricing), first checked 2026-08-03, re-checked 2026-12-21",
      date: "2026-08-03",
    },
    {
      description: "Token consumption rates changed without clear notice, some users reported using tokens faster than expected",
      source: "Reddit r/leonardoai",
      date: "2026-02",
    },
  ],
  bestFor: "Anyone who wants a capable image generator without paying upfront. The free tier is real, not a 3-image trial. Great for game devs and content creators who need specific styles.",
  notFor: "If you only care about the absolute best image quality and don't mind paying, Midjourney still edges it out.",
  verdict: "Leonardo AI hits a sweet spot that most competitors miss. The free tier is genuinely useful, the web interface is polished, and the fine-tuned models give you more control than DALL-E. It's not quite Midjourney quality, but it's close -- and you can actually try it before paying.",

  lastReviewedDate: "2026-12-21",
  dataSources: [
    { name: "Leonardo.Ai news: Gemini Nano Banana 3 (2026-12-09)", url: "https://leonardo.ai/news/gemini-nano-banana-3-now-on-leonardo", dateAccessed: "2026-12-21" },
    { name: "Leonardo.Ai pricing (solo, team and API plans re-checked)", url: "https://leonardo.ai/pricing", dateAccessed: "2026-12-21" },
    { name: "Leonardo.Ai news: MAI Image 2.7 (2026-11-18)", url: "https://leonardo.ai/news/mai-image-2-7-now-on-leonardo", dateAccessed: "2026-12-03" },
    { name: "Leonardo.Ai news index", url: "https://leonardo.ai/news", dateAccessed: "2026-12-21" },
    { name: "Leonardo.Ai news: remove.bg API moving to Leonardo (2026-08-28)", url: "https://leonardo.ai/news/removebg-api-leonardo", dateAccessed: "2026-12-03" },
    { name: "Leonardo AI official site", dateAccessed: "2026-03-26" },
    { name: "G2 Reviews", dateAccessed: "2026-03-26" },
    { name: "Reddit r/leonardoai", dateAccessed: "2026-03-26" },
    { name: "Hands-on testing", dateAccessed: "2026-03-26" },
  ],
  affiliateUrl: "https://leonardo.ai",
  status: "active",
  metaTitle: "Leonardo AI Review 2026: Best Free AI Image Generator?",
  metaDescription: "Leonardo AI review: Canva-owned image and video studio with 80+ models. Free daily tokens, then $12 to $60 a month. Scores, pros and cons.",
};
