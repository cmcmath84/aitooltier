import { ToolReview } from "@/lib/types";

export const stableDiffusion: ToolReview = {
  slug: "stable-diffusion",
  name: "Stable Diffusion",
  tagline: "Open-weight image models you can run on your own computer for free. The newest is still Stable Diffusion 3.5 from 2024. Its maker, Stability AI, raised $76 million in August 2026 and now focuses on tools for brands and music.",
  category: "ai-image-generators",
  url: "https://stability.ai",

  scores: {
    easeOfUse: 4,
    outputQuality: 9,
    value: 10,
    features: 9,
    overall: 8.0,
  },

  hasFreeTier: true,
  pricing: [
    {
      plan: "Local (Free)",
      price: "$0",
      features: ["Unlimited generations", "Full model access", "Requires GPU (6GB+ VRAM)"],
    },
    {
      plan: "Stability AI API",
      price: "$0.025-0.08",
      period: "per image (SDXL 1.0 from $0.009)",
      features: ["Stable Image Ultra $0.08, SD 3.5 Large $0.065", "SD 3.5 Large Turbo $0.04, Medium $0.035, Flash $0.025", "Stable Image Core $0.03", "Upscaling $0.02 to $0.60", "25 free credits to start"],
    },
    {
      plan: "Brand Studio (replaced DreamStudio)",
      price: "Free tier + enterprise",
      period: "contact sales for Brand ID models",
      features: ["DreamStudio is retired, and dreamstudio.ai sends you to brandstudio.com", "Web creative production platform (launched 2026-04-08)", "Enterprise adds Brand Central / Brand ID models, Producer Mode, Curated Model Routing, Precision Inpainting"],
    },
  ],

  pros: [
    "Completely free if you run it locally",
    "Open source -- full control, no restrictions",
    "Massive ecosystem of custom models, LoRAs, and extensions",
    "Best option for developers and technical users",
    "No content filtering (when running locally)",
  ],
  cons: [
    "Steep learning curve for local setup (ComfyUI, Automatic1111)",
    "Needs a decent GPU to run locally -- not laptop-friendly",
    "Official web tooling has pivoted away from hobbyists -- DreamStudio is retired and Brand Studio targets enterprise creative teams",
    "Stability's own image line has been parked on SD 3.5 since late 2024 -- momentum in open image models has moved to FLUX, Qwen-Image and Krea 2",
  ],
  knownIssues: [
    {
      description: "Stability AI raised $76 million on August 25, 2026, which brings its total to $232 million. The new investors include Electronic Arts, Sony Music, Universal Music and Warner Music. That eases the old worry that the company might not survive. It also shows where the company is going. Its latest news is about music, games and tools for brands, and it has not announced a new image model in 2026.",
      source: "Stability AI news (2026-08-25), re-checked 2026-12-03",
      date: "2026-08-25",
    },
    {
      description: "There is still no Stable Diffusion 4, as of December 3, 2026. The name spreads on sites that copy each other. It does not appear in Stability's news or on its licence page, which still lists the Stable Diffusion 3.5 Suite. SD 3.5 came out in October 2024 and is the newest image model from Stability. Treat any SD4 download link or benchmark as fake. The licence is free for people and companies that make under $1 million a year. Above that you need an Enterprise licence.",
      source: "stability.ai/news-updates and stability.ai/license, first checked 2026-08-03, re-checked 2026-12-03",
      date: "2026-08-03",
    },
    {
      description: "DreamStudio is gone, and its address now sends you to Brand Studio. Brand Studio launched on April 8, 2026 for company creative teams. It can train a custom model on a brand's photos, colours and logo. Producer Mode turns a prompt into a step-by-step plan, and Precision Inpainting edits small areas. Hobbyists should use a local app or the API instead.",
      source: "Stability AI news (2026-04-08), dreamstudio.ai redirect re-checked 2026-12-03",
      date: "2026-04-08",
    },
    {
      description: "Stability AI layoffs and leadership changes have raised concerns about long-term support",
      source: "TechCrunch, The Verge",
      date: "2026-01",
    },
    {
      description: "SDXL Turbo can produce lower quality results vs full SDXL pipeline",
      source: "Reddit r/StableDiffusion",
      date: "2026-02",
    },
  ],
  bestFor: "Developers, tinkerers, and power users who want full control and are comfortable with technical setup. Also anyone on a budget -- it's genuinely free.",
  notFor: "Non-technical users who want a simple web app experience. If Terminal scares you, this isn't it.",
  verdict: "Stable Diffusion is the most powerful and flexible AI image generator -- if you're willing to put in the work. The local setup lets you generate unlimited images for free with zero restrictions. But it's not for everyone. If you just want to type a prompt and get an image, use DALL-E or Midjourney instead.",

  lastReviewedDate: "2026-12-03",
  dataSources: [
    { name: "Stability AI API pricing (1 credit = $0.01)", url: "https://docs.stability.ai/pricing", dateAccessed: "2026-12-03" },
    { name: "Stability AI news index (newest item 2026-08-25)", url: "https://stability.ai/news-updates", dateAccessed: "2026-12-03" },
    { name: "Stability AI: Series B announcement, $76M raised and $232M total (2026-08-25)", url: "https://stability.ai/news-updates/stability-ai-latest-funding-backed-by-entertainment-industry-biggest-names", dateAccessed: "2026-12-03" },
    { name: "Stability AI licence page (SD 3.5 Suite, Community License under $1M)", url: "https://stability.ai/license", dateAccessed: "2026-12-03" },
    { name: "Stability AI official site", dateAccessed: "2026-03-26" },
    { name: "Reddit r/StableDiffusion", dateAccessed: "2026-03-26" },
    { name: "GitHub repository", dateAccessed: "2026-03-26" },
    { name: "Hands-on testing", dateAccessed: "2026-03-26" },
  ],
  affiliateUrl: "https://stability.ai",
  status: "active",

  metaTitle: "Stable Diffusion Review 2026: Free Local AI Images",
  metaDescription: "Stable Diffusion review: free to run on your own GPU, or $0.025 to $0.08 an image by API. Is it too technical? Scores, pros and cons.",
};
