import { ToolReview } from "@/lib/types";

export const magnificAi: ToolReview = {
  slug: "magnific-ai",
  name: "Magnific (formerly Magnific AI / Freepik)",
  tagline: "AI image upscaler that invents new detail in low-res images instead of just enlarging them. It is now one tool inside Magnific, the creative suite that used to be called Freepik. Paid plans start at $20 a month, and there is a small free plan for trying it out.",
  category: "ai-photo-editing",
  url: "https://www.magnific.com",

  scores: {
    easeOfUse: 7,
    outputQuality: 8,
    value: 4,
    features: 6,
    overall: 6.3,
  },

  hasFreeTier: true,
  pricing: [
    {
      plan: "Free",
      price: "$0",
      features: [
        "Up to 20 AI images per day with Magnific's in-house model",
        "10 stock downloads per day",
        "Personal use only, and you must credit Magnific",
        "No credit balance; other AI tools are off or heavily limited",
      ],
    },
    {
      plan: "Premium",
      price: "$20",
      period: "month",
      features: [
        "20K credits/month billed monthly; or $14.50/month billed annually with 240K credits/year",
        "Magnific image and video upscalers included",
        "Image, video, and audio models plus Spaces canvas",
        "Commercial AI license and 250M+ stock assets",
        "No Relax mode and no extra credit packs",
      ],
    },
    {
      plan: "Plus (was Premium+)",
      price: "$45",
      period: "month",
      features: [
        "45K credits/month billed monthly; or $33.75/month billed annually with 600K credits/year",
        "Relax mode: selected models run without using credits (upscaling still uses credits)",
        "Magnific and Topaz upscalers",
        "Commercial AI license; extra credit packs available",
      ],
    },
    {
      plan: "Pro",
      price: "$110",
      period: "month",
      features: [
        "112.5K credits/month billed monthly; or $82.50/month billed annually with 1.5M credits/year",
        "Larger tier: $280/month for 300K credits, or $2,520/year for 4M credits",
        "Relax mode on more image models than Plus",
        "Merchandise License and priority access to new models",
        "Annual credits valid for 1 year, no monthly resets",
      ],
    },
    {
      plan: "Business",
      price: "$69",
      period: "seat/month",
      features: [
        "$55/seat/month billed annually; 2 to 100 people",
        "45K credits per seat per month, shared across the team",
        "Relax mode, single sign-on, usage reports, and central billing",
      ],
    },
    {
      plan: "Enterprise",
      price: "Custom",
      features: [
        "Unlimited seats and a custom credit pool",
        "Custom SSO, audit logs, credit limits per member, and a dedicated success manager",
      ],
    },
    {
      plan: "Legacy magnific.ai",
      price: "Existing subscribers only",
      features: [
        "magnific.ai still operates for existing accounts (gallery, tokens, subscription)",
        "No new sign-ups -- new registrations only on magnific.com",
        "magnific.ai root now 301-redirects to www.magnific.com",
        "The old standalone upscaler tiers are no longer offered to new users (see Known Issues)",
      ],
    },
  ],

  pros: [
    "The upscaling quality is genuinely impressive -- it adds realistic detail that didn't exist in the original image",
    "Best tool available for making AI-generated images look higher resolution and more detailed",
    "Web-based, no GPU required -- runs in your browser, which keeps the barrier to entry low",
    "Multiple creativity sliders let you control how much the AI invents vs. preserves",
    "Goes very large: up to 16x and 400 megapixels, and a separate Precision mode stays closer to the original photo",
    "Now bundled with a full creative suite -- every paid Magnific plan includes the Magnific image and video upscalers plus image, video, and audio models and 250M+ stock assets, starting at $20/month ($14.50/month billed annually)",
  ],
  cons: [
    "The free plan is only a taster, with no credit balance and personal use only. For real upscaling work you need Premium at $20/month ($14.50/month billed annually), and you pay for a whole creative suite even if you only want the upscaler",
    "On paid plans, upscaling always costs credits, even if you have Relax mode. Magnific says Creative and Precision upscales at higher resolutions can cost 200 to 1,000+ credits each",
    "Unused credits on monthly plans expire at the next refresh. Credits on annual plans stay valid for 1 year",
    "Results on photorealistic portraits can look overcooked -- faces get weird artifacts",
    "Processing is slow during peak hours, even on paid plans",
    "Requires trial and error to dial in settings, which burns through credits fast",
  ],
  knownIssues: [
    {
      description: "Three small API updates arrived from December 21 to 23, 2026. They matter only to developers on version 2 of the API. You can now search folders by name inside a project. You can heart any creation in a project you can access, not only your own. Each creation now reports whether you have downloaded it. That downloaded flag is returned only when you use a personal token, not an API key.",
      source: "Magnific API changelog (docs.magnific.com/changelog/2026, entries dated December 21, 22 and 23, 2026) -- fetched 2026-12-24",
      date: "2026-12-23",
    },
    {
      description: "Magnific's API can now build whole designs and edit videos (2026-12-15 to 2026-12-21). These tools are for developers who use version 2 of the API. Since Dec 15 it can create, resize and export editable designs, including layered Photoshop files. On Dec 16 it added Google's Nano Banana 3 image model at up to 8K, a background replacement tool, and Magic cut, which joins up to 11 videos. A key frames tool shows up to three frames of a video idea before you pay for the clip. Enterprise teams can connect their own model accounts since Dec 17. Plan prices have not changed. Kling Image 4.0 cost no credits in Relax mode on Plus, Pro and Business until December 25, the end date Magnific gave on its pricing page.",
      source: "Magnific API changelog (docs.magnific.com/changelog/2026, entries dated December 15, 16, 17 and 21, 2026); magnific.com/pricing -- fetched 2026-12-21",
      date: "2026-12-16",
    },
    {
      description: "Magnific has renamed two things. The Premium+ plan is now Plus. Unlimited is now called Relax mode, which lets you use selected models without spending credits. Magnific says prices, credits and benefits stay the same. Separately, the pricing page says Nano Banana Pro and five other image models or settings are moving from Relax mode to credits on Plus and Business. Current subscribers keep them free until their next renewal. New subscribers pay credits from day one. Pro keeps Nano Banana Pro free. The upscaler is not part of Relax mode on any plan. Magnific gives no date for these changes.",
      source: "Magnific Docs: Plans and pricing; magnific.com/pricing",
      date: "2026-12",
    },
    {
      description: "HappyWan, a video model from Alibaba, arrived in Magnific on 2026-12-07. It makes clips up to 45 seconds long in one go, with sound. You can guide it with up to 70 reference files. It uses credits, starting at 280 credits for 2 seconds at 720p on the pricing page.",
      source: "Magnific blog: HappyWan; magnific.com/pricing",
      date: "2026-12-07",
    },
    {
      description: "Magnific opened version 2 of its API to people on the Premium, Premium+ (now Plus) and Pro plans on 2026-12-03. Before that, the beta was only for Business and Enterprise. Calls use the credits in your plan. The Crystal upscaler, which enlarges images by 2x to 20x, joined the API the same day, but only for some accounts so far.",
      source: "Magnific API changelog (docs.magnific.com/changelog/2026)",
      date: "2026-12-03",
    },
    {
      description: "Magnific launched Magnific Move on 2026-10-28. You describe a motion graphic and an AI agent builds it, with text, music and voiceover. You then ask for changes in plain words. It exports MP4 files in 1080p or 4K, up to 180 seconds long.",
      source: "Magnific blog: Meet Magnific Move",
      date: "2026-10-28",
    },
    {
      description: "The old magnific.ai site is closed to new users. Its address now leads to www.magnific.com. Magnific says the old service 'is still fully operational for all existing users'. People who already have an account can log in at magnific.ai/legacy. The old upscaler-only plans (Pro $39, Premium $99, Business $299) are not sold to new users. New users choose from the Magnific plans listed above. We checked again on 2026-12-14 and this had not changed.",
      source: "magnific.ai/legacy, magnific.com/pricing",
      date: "2026-11-02",
    },
    {
      description: "Freepik rebranded to Magnific on 2026-04-28, consolidating image generation, video, upscaling, audio, and collaboration into a single AI creative platform. Launch metrics per the press release: $230M ARR, 1M+ paid subscribers, more than 290 enterprise teams, more than 15 image generation models and over 12 video models. The pricing page now reads 'Magnific (formerly Freepik)' and freepik.com/pricing lands on magnific.com/pricing",
      source: "PRNewswire (Freepik becomes Magnific), magnific.com/pricing",
      date: "2026-04-28",
    },
    {
      description: "Legacy magnific.ai plans: unused tokens expired monthly with no rollover -- users reported feeling pressured to use credits they don't need",
      source: "Product Hunt Reviews",
      date: "2026-01",
    },
    {
      description: "Faces and small details in complex scenes get over-enhanced, producing uncanny artifacts that require manual cleanup",
      source: "Reddit r/StableDiffusion",
      date: "2025-12",
    },
    {
      description: "Slow processing at peak times -- users on the legacy magnific.ai Premium plan ($99/mo) reported waiting several minutes per upscale",
      source: "Trustpilot",
      date: "2026-02",
    },
  ],
  bestFor: "AI artists and designers who need to upscale AI-generated images to print resolution with added detail. If you're making art with Midjourney or Stable Diffusion, Magnific is the finishing step -- and it now makes most sense if you also want Magnific's image, video, and stock tools in the same subscription.",
  notFor: "Photographers looking for clean, faithful upscaling of real photos. Topaz gives you more accurate results (Topaz upscalers are also bundled in Magnific Plus and Pro). Also not worth it if you only upscale a few images a month.",
  verdict: "Magnific does something no other tool does as well: it invents plausible detail when upscaling, making low-res AI art look stunning at high resolution. The quality ceiling is high. Since the Freepik rebrand the upscaler is no longer sold on its own to new users. It comes bundled in Magnific plans that start at $20 a month. There is a free plan, but it is only big enough for a quick look. If you're an AI artist producing work regularly, or you want the wider creative suite anyway, it's worth it. If you only want occasional upscaling, paying for the whole suite is hard to justify.",

  lastReviewedDate: "2026-12-28",
  dataSources: [
    { name: "Magnific pricing (Kling Image 4.0 Relax offer labelled 'Ends Friday, Dec 25'; rechecked 2026-12-28)", url: "https://www.magnific.com/pricing", dateAccessed: "2026-12-28" },
    { name: "Magnific API changelog (entries to December 23, 2026)", url: "https://docs.magnific.com/changelog/2026", dateAccessed: "2026-12-24" },
    { name: "Magnific API changelog (entries to December 21, 2026)", url: "https://docs.magnific.com/changelog/2026", dateAccessed: "2026-12-21" },
    { name: "Magnific pricing (unchanged; Kling Image 4.0 in Relax mode until Dec 25)", url: "https://www.magnific.com/pricing", dateAccessed: "2026-12-21" },
    { name: "Magnific pricing (magnific.com, formerly Freepik)", url: "https://www.magnific.com/pricing", dateAccessed: "2026-12-14" },
    { name: "Magnific Docs: Plans and pricing", url: "https://www.magnific.com/ai/docs/plans-and-pricing", dateAccessed: "2026-12-14" },
    { name: "Magnific Docs: AI credits and limits", url: "https://www.magnific.com/ai/docs/ai-credits-and-limits", dateAccessed: "2026-12-14" },
    { name: "Magnific Docs: Image Upscaler", url: "https://www.magnific.com/ai/docs/image-upscaler", dateAccessed: "2026-12-14" },
    { name: "Magnific Docs: Freepik is now Magnific", url: "https://www.magnific.com/ai/docs/freepik-is-now-magnific", dateAccessed: "2026-12-14" },
    { name: "Magnific blog: HappyWan (2026-12-07)", url: "https://www.magnific.com/blog/happywan/", dateAccessed: "2026-12-14" },
    { name: "Magnific blog: Meet Magnific Move (2026-10-28)", url: "https://www.magnific.com/blog/meet-magnific-move/", dateAccessed: "2026-12-14" },
    { name: "Magnific API changelog 2026", url: "https://docs.magnific.com/changelog/2026", dateAccessed: "2026-12-14" },
    { name: "Magnific.ai legacy service notice", url: "https://magnific.ai/legacy/", dateAccessed: "2026-12-14" },
    { name: "PRNewswire: Freepik becomes Magnific (2026-04-28)", url: "https://www.prnewswire.com/news-releases/freepik-becomes-magnific-hits-230m-arr-and-introduces-the-no-collar-creative-economy-302755376.html", dateAccessed: "2026-11-02" },
    { name: "Product Hunt Reviews", dateAccessed: "2026-04-02" },
    { name: "Reddit r/StableDiffusion", dateAccessed: "2026-04-02" },
    { name: "Trustpilot", dateAccessed: "2026-04-02" },
  ],
  affiliateUrl: "https://www.magnific.com",
  status: "active",
  metaTitle: "Magnific Review 2026: AI Upscaler, Formerly Freepik",
  metaDescription: "Magnific review after the Freepik rebrand. The AI upscaler that invents detail now comes with plans from $20 a month, plus a small free plan. Prices and limits.",
};
