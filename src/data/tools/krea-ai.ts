import { ToolReview } from "@/lib/types";

export const kreaAi: ToolReview = {
  slug: "krea-ai",
  name: "Krea AI",
  tagline: "An AI studio for images, video and 3D with a real-time canvas. Its own Krea 3 became the default image model in October 2026. In December it added Krea Bots, AI teammates that make and edit work for you.",
  category: "ai-image-generators",
  url: "https://www.krea.ai",

  scores: {
    easeOfUse: 8,
    outputQuality: 8,
    value: 8,
    features: 7,
    overall: 7.8,
  },

  hasFreeTier: true,
  pricing: [
    {
      plan: "Free",
      price: "$0",
      features: [
        "100 compute units per day",
        "Krea 3 and Krea Agent",
        "Real-time models",
        "Limited upscaling, no commercial license",
      ],
    },
    {
      plan: "Basic",
      price: "$9",
      period: "month ($5.25/mo billed yearly)",
      features: [
        "5,000 compute units per month",
        "Selected models and features",
        "Commercial license",
      ],
    },
    {
      plan: "Pro",
      price: "$35",
      period: "month ($21/mo billed yearly)",
      features: [
        "20,000 compute units per month",
        "Access to all models",
        "Unlimited concurrency",
      ],
    },
    {
      plan: "Max",
      price: "$70",
      period: "month for 40,000 units ($42/mo billed yearly)",
      features: [
        "60,000 units $105, 80,000 units $135, 100,000 units $165 a month",
        "Krea 3 Ultra",
        "Krea Bots",
        "Unlimited model training",
      ],
    },
    {
      plan: "Business",
      price: "$50",
      period: "month for 20,000 units ($40/mo billed yearly)",
      features: [
        "80,000 units is $200 a month, with larger sizes above that",
        "Up to 50 members included",
        "Krea Bots",
        "Usage analytics",
      ],
    },
    {
      plan: "Enterprise",
      price: "Custom",
      period: "contact sales",
      features: ["Custom seats and compute", "SAML single sign-on", "Dedicated support"],
    },
  ],

  pros: [
    "Real-time generation canvas is genuinely innovative -- you see the image form as you draw and type",
    "Free tier gives you 100 compute units a day and includes Krea 3 and Krea Agent, with no credit card needed",
    "One plan covers Krea's own models plus outside ones such as FLUX 3, Kling, Seedance and Nano Banana",
    "Image upscaling and enhancement are strong, especially for improving AI-generated images from other tools",
    "Clean, modern interface that's more intuitive than Midjourney's Discord workflow",
  ],
  cons: [
    "Real-time mode sacrifices quality for speed -- results need refinement for professional use",
    "Older models disappear often. Flux.1 Krea, Flux Realtime, Ray 2, Reve and Veo 3 were all removed between August and November 2026, and Wan 2.1 and the ChatGPT 1.5 image model followed in December",
    "Costs are hard to predict because every model uses compute units at its own rate, and extra unit packs now expire after 90 days",
    "Less community and prompt-sharing ecosystem than established competitors",
  ],
  knownIssues: [
    {
      description: "Krea extended its New Year sale to January 10, 2027. The sale was due to end on December 30, 2026. Krea's pricing file, last updated on December 31, now says the New Year's Sale ends on January 10, 2027 at 11:59 PM Pacific time. Nothing else in the file changed, so the sale prices are the same as before. This is the third time since mid-December that the end date has moved while the prices stayed put, so treat the deadline as soft. The file still gives higher list prices for Pro and Max, so those two plans may cost more once a sale really ends.",
      source: "Krea pricing file (krea.ai/pricing.md: 'Last updated: 2026-12-31', 'New Year's Sale ends 2027-01-10 at 11:59 PM Pacific time'), compared with our 2026-12-28 copy -- fetched 2026-12-31",
      date: "2026-12-31",
    },
    {
      description: "Krea replaced its Christmas Sale with a New Year sale at the same prices. The Christmas Sale was due to end on December 26, 2026. Krea's pricing file, last updated on December 28, now says the New Year's Sale ends on December 30 at midnight Pacific time. With yearly billing it works out to $5.25 a month for Basic, $21 for Pro, $28 for Max and $24 for Business. Monthly billing is $9, $35, $70 and $50. The file still gives list prices of $42 a month for Pro and $94 for Max, so those two plans may cost more after the sale.",
      source: "Krea pricing file (krea.ai/pricing.md: 'Last updated: 2026-12-28', 'New Year's Sale ends 2026-12-30T08:00:00.000Z') -- fetched 2026-12-28",
      date: "2026-12-28",
    },
    {
      description: "Krea moved the end of its Christmas Sale to December 26, 2026 at midnight Pacific time. This page said December 22 before. The new date comes from Krea's pricing file, which was last updated on December 24. With yearly billing, the sale prices work out to $5.25 a month for Basic, $21 for Pro, $28 for Max and $24 for Business. Monthly billing is $9, $35, $70 and $50. The file gives list prices of $42 a month for Pro and $94 for Max, so those two plans may cost more after the sale. Krea's release notes show nothing newer than December 11.",
      source: "Krea pricing file (krea.ai/pricing.md: 'Last updated: 2026-12-24', 'Christmas Sale ends 2026-12-26T08:00:00.000Z'); Krea release notes -- fetched 2026-12-24",
      date: "2026-12-24",
    },
    {
      description: "On December 21, Krea's Christmas Sale was listed to end on December 22, 2026 at midnight Pacific time. Krea later moved the end to December 26. It cuts yearly billing on Max to $28 a month, from the $42 in our table, and on Business to $24, from $40. Basic and Pro show the same yearly prices as our table. Several other things changed in early December. Outputs now carry a watermark and a signed C2PA label that shows they are AI-made. You can cancel your plan inside Krea, but you now have to email Krea to ask for a refund. The Meshy 7 API endpoint stops on January 31, 2027. New models include FLUX 3.1 Image, Ideogram 4.6 and Gemini 4 Neon.",
      source: "Krea pricing file (krea.ai/pricing.md, updated 2026-12-21); Krea release notes (2026-12-04 to 2026-12-11)",
      date: "2026-12-11",
    },
    {
      description: "Krea launched Krea Bots on December 2, 2026, with no waitlist. A bot is a lasting AI teammate with a name, a role and a memory. It can make images, video, audio and 3D, do research and use your connected apps. Bots need a Max, Business or Enterprise plan. They spend your normal compute units, and each bot can use up to 20,000 units a day by default. Set a lower limit if you want to control costs. There is also a Bots API.",
      source: "Krea release notes (2026-12-02)",
      date: "2026-12-02",
    },
    {
      description: "Compute packs bought on Krea now expire after 90 days, a change listed on November 21, 2026. Buy extra units only when you are ready to use them. The same month brought Video Swap, which replaces a person, outfit or object in a video you already have. It needs a paid plan. Krea Motion, a tool for animated graphics, followed on November 27.",
      source: "Krea release notes (2026-11-20 to 2026-11-27)",
      date: "2026-11-21",
    },
    {
      description: "Krea 3 became the default image model in the app on October 16, 2026, and left beta on October 20. It is built for editing: it changes what you ask for and keeps the rest. The API starts at $0.03 for a 1K image and takes up to 8 reference images. Krea 3 Ultra is a slower, higher quality mode for Max plans and above, and it adds $0.20 per image in the API. Every plan includes 9 free Krea 3 images. Krea 2 is still the newest Krea model with open weights.",
      source: "Krea release notes (2026-10-15 to 2026-10-26)",
      date: "2026-10-16",
    },
    {
      description: "Our price table was out of date, and we rebuilt it on December 3, 2026. We listed Pro at $10 and Max at $30. Krea now charges $9 for Basic, $35 for Pro and $70 or more for Max, billed monthly. Yearly billing is up to 40% cheaper. Plans are measured in compute units, not images. The free plan gives 100 units a day, not 50 images. Krea has not said when these prices changed, so the date here is the day we found it.",
      source: "Krea pricing page (krea.ai/pricing), checked 2026-12-03",
      date: "2026-12-03",
    },
    {
      description: "Krea Agent opened to every plan, including Free, on September 10, 2026. You write a brief, and the agent plans the job, picks the models and makes the images, video and audio. An Agent API for developers followed on October 20.",
      source: "Krea release notes (2026-09-10 and 2026-10-20)",
      date: "2026-09-10",
    },
    {
      description: "KREA 2 WENT OPEN WEIGHTS (2026-06-22/23, vendor release notes): 'Krea 2 is now open-weights. We've released Raw and Turbo checkpoints under a permissive license.' Two checkpoints on Hugging Face (huggingface.co/krea/Krea-2-Raw and /Krea-2-Turbo) with inference code on GitHub and a technical report. **Krea 2 Raw** -- the ~13B DiT base model before post-training, aimed at fine-tuning and LoRA rather than direct inference. **Krea 2 Turbo** -- the 12B distilled variant, 8 steps, up to 2048x2048. **READ THE LICENCE BEFORE YOU SHIP IT: it is the 'Krea 2 Community License', NOT Apache or MIT.** It permits creative, commercial, developer and research use, but **deployers must implement content filtering or an equivalent review process or they are in breach**, and there is a separate enterprise licensing path. Strategically this completes the vertical-integration arc -- Krea went from a real-time UI over other people's models, to its own foundation model, to shipping that model's weights, in about five weeks",
      source: "Krea release notes (krea.ai/release-notes, 2026-06-23), krea.ai/krea-2-open-source, Hugging Face model cards krea/Krea-2-Raw and krea/Krea-2-Turbo",
      date: "2026-06-23",
    },
    {
      description: "KREA 2 ERA (May-June 2026, vendor release notes): **Krea 2** -- Krea's first foundation image model built from scratch -- introduced 5/12, Pro users 5/15, **GA for everyone 5/18** (with a week of unlimited generations for subscribers). Follow-on ships: **Krea 2 API** (5/27, Fal + ComfyUI integrations), **LoRA training** (5/21 beta for Max/Business, **GA for all users 6/1** -- train custom styles on your own images), **Ideogram 4.0 available inside Krea** (6/3, 2K native resolution + best-in-class text rendering), and **Krea 2 Turbo** (6/4, high-quality images in ~2 seconds). Krea has moved from 'real-time UI on other people's models' to a vertically integrated model+platform play in under a month",
      source: "Krea release notes (krea.ai/release-notes)",
      date: "2026-06-04",
    },
    {
      description: "Real-time generation canvas occasionally lags or freezes on lower-end hardware and slower connections",
      source: "Reddit r/StableDiffusion",
      date: "2026-03",
    },
    {
      description: "Upscaler sometimes introduces artifacts on faces, particularly with non-photorealistic art styles",
      source: "Reddit r/AIArt",
      date: "2026-02",
    },
    {
      description: "Free tier queue times can spike to several minutes during peak usage hours",
      source: "Product Hunt reviews",
      date: "2026-01",
    },
  ],
  bestFor: "Designers and creators who want fast, interactive image generation with a visual canvas approach, plus solid upscaling for existing images.",
  notFor: "Users who want maximum image quality and don't mind a slower workflow. Midjourney still produces better results for patient users.",
  verdict: "Krea AI stands out with its real-time generation canvas, which makes the creative process feel more hands-on than typing prompts into a box. The free tier is useful, the upscaler is excellent, and Krea 3 makes it a strong image editor too. Paid plans cost more than they used to, with Pro now at $35 a month. It won't match Midjourney on raw output quality, but it's faster, more accessible, and more fun to use. A strong pick if you want something between 'type a prompt and wait' and full manual editing.",

  lastReviewedDate: "2026-12-31",
  dataSources: [
    { name: "Krea pricing file (New Year's Sale now ends 2027-01-10 11:59 PM Pacific; last updated 2026-12-31)", url: "https://www.krea.ai/pricing.md", dateAccessed: "2026-12-31" },
    { name: "Krea pricing file (New Year's Sale ends 2026-12-30 08:00 UTC; last updated 2026-12-28)", url: "https://www.krea.ai/pricing.md", dateAccessed: "2026-12-28" },
    { name: "Krea pricing file (Christmas Sale now ends 2026-12-26 08:00 UTC; last updated 2026-12-24)", url: "https://www.krea.ai/pricing.md", dateAccessed: "2026-12-24" },
    { name: "Krea pricing file (Christmas Sale prices and end date)", url: "https://www.krea.ai/pricing.md", dateAccessed: "2026-12-21" },
    { name: "Krea pricing page (all plans re-checked)", url: "https://www.krea.ai/pricing", dateAccessed: "2026-12-21" },
    { name: "Krea release notes (through 2026-12-11)", url: "https://www.krea.ai/release-notes", dateAccessed: "2026-12-21" },
    { name: "Krea 3 product page", url: "https://www.krea.ai/krea-3", dateAccessed: "2026-12-03" },
    { name: "Krea AI official site", dateAccessed: "2026-04-02" },
    { name: "Reddit r/StableDiffusion", dateAccessed: "2026-04-02" },
    { name: "Reddit r/AIArt", dateAccessed: "2026-04-02" },
    { name: "Product Hunt reviews", dateAccessed: "2026-04-02" },
  ],
  affiliateUrl: "https://www.krea.ai",
  status: "active",
  metaTitle: "Krea AI Review 2026: Real-Time Image Generation Worth It?",
  metaDescription: "Krea AI review: real-time canvas, Krea 3 image editing and Krea Bots. Free plan, then $9 to $165 a month. Scores, pros and cons.",
};
