import { ToolReview } from "@/lib/types";

export const nanoBanana: ToolReview = {
  slug: "nano-banana",
  name: "Nano Banana 3 (Gemini Nano Banana 3)",
  tagline: "Google's image maker, known for clear, correctly spelled text in pictures. **Nano Banana 3 launched on December 8, 2026 with editable layers, object selection and transparent backgrounds.** It costs the same as Nano Banana 2.1 in the API, from $0.0336 per 1K image, and it now runs the Gemini app, Search, Flow and Google Pics.",
  category: "ai-image-generators",
  url: "https://gemini.google.com/",

  scores: {
    easeOfUse: 9.5,
    outputQuality: 9.5,
    value: 8.5,
    features: 8,
    overall: 8.9,
  },

  hasFreeTier: true,
  pricing: [
    {
      plan: "Gemini Free",
      price: "$0",
      features: [
        "Image generation and editing with Nano Banana 3 in the Gemini app (limited; all users 18 and older)",
        "Up to 4 images per prompt, plus the new template gallery and custom styles",
        "Standard usage limits, which refresh every 5 hours up to a weekly limit",
      ],
    },
    {
      plan: "Google AI Plus",
      price: "$4.99",
      period: "month",
      features: [
        "2x the usage limits of Free",
        "More Nano Banana 3 image generation and editing",
      ],
    },
    {
      plan: "Google AI Pro",
      price: "$19.99",
      period: "month",
      features: [
        "4x the usage limits of Free; expanded Nano Banana 3 access",
        "Up to 10 images per prompt in the Gemini app",
        "Nano Banana 3 in the Google Pics app and in Docs, Slides and Drive",
        "Extra Nano Banana 3 tools in Google Flow",
      ],
    },
    {
      plan: "Google AI Ultra",
      price: "From $99.99",
      period: "month ($99.99 for 5x AI Pro limits, $199.99 for 20x)",
      features: [
        "Highest Nano Banana 3 limits; up to 10 images per prompt",
        "Google Pics, Docs, Slides and Drive image tools, plus extra Flow tools",
        "Storage starting at 20 TB and YouTube Premium Family (varies by country)",
      ],
    },
    {
      plan: "API (Nano Banana 3, GA 2026-12-08)",
      price: "$0.0336",
      period: "per 1K image",
      features: [
        "Standard: $0.0336 (1K) / $0.0504 (2K) / $0.113 (4K) / $0.3402 (8K) per image",
        "Batch: $0.0168 (1K) / $0.0252 (2K) / $0.0567 (4K) / $0.1701 (8K)",
        "$1.50/1M input (text, image, video), $7.50/1M text and thinking output, $30/1M image output",
        "Paid tier only, no free API tier; Search grounding 5,000 free requests/month then $14 per 1,000",
      ],
    },
    {
      plan: "API (Nano Banana 2.1, GA 2026-10-06)",
      price: "$0.0336",
      period: "per 1K image",
      features: [
        "Same rates as Nano Banana 3 at 1K, 2K and 4K: $0.0336 / $0.0504 / $0.113 (Batch half)",
        "Still available, with no shutdown date announced",
        "Nano Banana 2 (gemini-3.1-flash-image) was deprecated on 2026-10-06 at $0.067 per 1K image",
      ],
    },
  ],

  pros: [
    "Nano Banana 3 edits like a design tool: tap or describe one object and change it while the rest of the picture stays put, or split a flat image into separate layers",
    "Transparent backgrounds and exact hex-code colors are built in, so logos, stickers, icons and brand assets come out ready to use",
    "Text-in-image rendering is still best-in-class -- signs, posters, book covers and infographics come out readable and correctly spelled, and the API can return layered SVG files with live, editable text",
    "Everywhere you already are: the Gemini app (free for adults), Google Search, Gemini Notebook, Flow, Google Pics, Docs, Slides, Antigravity and the Gemini API, plus partner tools such as Adobe and Figma Weave",
    "Nano Banana 3 costs the same per image as Nano Banana 2.1 in the API, and it adds 8K upscaling",
  ],
  cons: [
    "Many names for one product family: Nano Banana 3, 2.1, 2, 2 Lite and Pro all still appear in Google's docs, and the model IDs do not match the nicknames",
    "Rate limits on the free tier are tight -- iterative prompt design will push you into a paid tier faster than you might expect for a model positioned as 'free'",
    "Loses to Midjourney on purely artistic or stylized generation -- Nano Banana feels clean and literal where Midjourney feels interpretive and atmospheric",
    "No free API tier for Nano Banana 3, and input tokens cost $1.50 per 1M, so reference-heavy edits add up; open-weight FLUX models remain cheaper to self-host",
    "Native output is 1K or 2K; 4K and 8K are upscales, and the 8K image costs $0.3402 in the API",
  ],
  knownIssues: [
    {
      description: "Nano Banana 3 launched on December 8, 2026. Google calls it its best and most precise image model. You can pick out one object by tapping, doodling or describing it, then edit it without changing the rest of the scene. It can split an image into 3 to 6 layers, make transparent backgrounds, recolor objects with exact hex codes and restyle text by font name. Images are made at 1K or 2K and can be upscaled to 4K or 8K. In the Gemini API (`gemini-nano-banana-3`, paid tier only) it costs $0.0336 per 1K image, $0.0504 per 2K, $0.113 per 4K and $0.3402 per 8K. Batch is half price. Those are the same 1K to 4K rates as Nano Banana 2.1, which stays available with no shutdown date. Google published no benchmark numbers.",
      source: "Google blog 'Nano Banana 3 brings precise creative control to your images' (blog.google, RSS dated 2026-12-08); Gemini API changelog 'December 8, 2026', model page and pricing (aistudio.google.com/docs) -- fetched 2026-12-09",
      date: "2026-12-08",
    },
    {
      description: "Where to use Nano Banana 3 (all from Google's 12/08 posts): the Gemini app for every user 18 and older, with limits that depend on the plan. The app also got a template gallery and saved custom styles you can call with an @ tag, and Pro and Ultra users can make up to 10 images per prompt. Nano Banana 3 also runs in Google Search and AI Mode for signed-in adults, Gemini Notebook comics, Google Flow, Antigravity and AI Studio. Flow has a new image editor and eight new Flow Tools, and it takes up to 14 reference images. Google Pics, Docs, Slides and Drive get it on AI Pro, Ultra and some Workspace plans. Google says it is rolling out in Adobe, Figma Weave, Comfy and Unreal Engine. Every image carries a SynthID watermark and C2PA Content Credentials.",
      source: "Google blog posts dated 2026-12-08: Gemini app, Search, Google Flow, Google Pics and Gemini Notebook; Google Antigravity blog (JSON-LD 2026-12-08); gemini.google/subscriptions -- fetched 2026-12-09",
      date: "2026-12-08",
    },
    {
      description: "The first Nano Banana model has an API end date (checked 2026-12-03): Google's deprecations page lists gemini-2.5-flash-image, the original Nano Banana, for removal on **March 15, 2027**. It suggests gemini-3.1-flash-lite-image as the replacement. Nano Banana 2 (gemini-3.1-flash-image) still has no end date, and API prices on this page have not changed. In the Gemini app, Google's help page still says images use Nano Banana 2, with Nano Banana Pro for redoing images on paid plans. It does not mention 2.1. We also fixed the AI Ultra price here. It is $99.99 or $199.99 a month, not $249.99.",
      source: "Gemini API deprecations and pricing (aistudio.google.com/docs); Gemini Apps Help limits page; gemini.google/subscriptions -- fetched 2026-12-03",
      date: "2026-12-03",
    },
    {
      description: "NANO BANANA 2.1 IS GA AND NANO BANANA 2 IS DEPRECATED (2026-10-06, vendor-primary): the Gemini API changelog: 'Released Gemini Nano Banana 2.1 (gemini-nano-banana-2.1), the latest high-efficiency image generation and conversational editing model. An update to Nano Banana 2 (gemini-3.1-flash-image), it maintains Flash-level speed and cost efficiency while delivering significant improvements in visual quality, prompt adherence, multi-turn character consistency, text rendering, and wide and panoramic aspect ratio generation (1:4, 4:1, 1:8, 8:1) across 1K, 2K, and 4K resolutions.' Same day: **'The gemini-3.1-flash-image model is deprecated (no shutdown date announced). Migrate to gemini-nano-banana-2.1.'** **Rate card (ai.google.dev pricing, Standard per 1M tokens): $1.50 input (text/image/video), $7.50 text and thinking output, $30 image output = $0.0336 per 1K image, $0.0504 per 2K, $0.113 per 4K (1,120 / 1,680 / 3,780 tokens per image); Batch half ($0.0168 / $0.0252 / $0.0567).** That puts 2.1's 1K image at the same price as Nano Banana 2 Lite and half of Nano Banana 2's $0.067, though its input rate is three times higher. No free API tier. **Corrections made on this page in the same pass (it was last reviewed 2026-07-04):** Nano Banana 2's input rate on the rate card is $0.50 per 1M, not the $0.25 this page carried; the Lite 1K price is listed as $0.0336 (rounded to $0.034 earlier). Google published no blog post for 2.1 in the blog.google feed for 10/06; the Gemini API changelog and model page are the launch record, and this page does not yet confirm which Gemini app tier uses 2.1.",
      source: "Gemini API changelog (ai.google.dev/gemini-api/docs/changelog, 'October 6, 2026' entry) and Gemini API pricing (ai.google.dev/gemini-api/docs/pricing, 'Gemini Nano Banana 2.1' and 'Gemini 3.1 Flash Image' sections) -- both fetched 2026-10-12 via Firecrawl (maxAge 0)",
      date: "2026-10-06",
    },
    {
      description: "NEW LITE VARIANT (2026-06-30): Google shipped **Nano Banana 2 Lite** (`gemini-3.1-flash-lite-image`) -- its 'fastest, most cost-efficient Gemini Image model,' delivering text-to-image in ~4 seconds at **$0.034 per 1K-resolution image** (roughly half the standard gemini-3.1-flash-image 1K rate of $0.067). Google says it 'retains reliable prompt adherence, strong character consistency and legible in-image text rendering' while prioritizing speed for high-volume workflows. Available in AI Studio, the Gemini API, and the Enterprise Agent Platform, and rolling out to consumer surfaces (AI Mode in Search, Gemini app, NotebookLM, Google Photos). For batch/high-volume production this is the new value pick; the full model still wins on peak fidelity.",
      source: "blog.google (blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-omni-flash-nano-banana-2-lite/)",
      date: "2026-06-30",
    },
    {
      description: "GA + VIDEO-TO-IMAGE (2026-05-28, vendor changelog): **gemini-3.1-flash-image (Nano Banana 2) and gemini-3-pro-image (Nano Banana Pro) hit GA** on the Gemini API. New capability: **video-to-image generation** -- pass a video file (upload or public YouTube URL) as context and generate thumbnails, posters, or infographics from it; works ONLY with gemini-3.1-flash-image, not the Pro model. MIGRATION NOTE (now in effect): the `-preview` model versions (`gemini-3.1-flash-image-preview`, `gemini-3-pro-image-preview`) **shut down 2026-06-25** -- pinned preview ids are now failing; use the GA ids",
      source: "Gemini API changelog (ai.google.dev/gemini-api/docs/changelog -- 2026-05-28 entry) + deprecations",
      date: "2026-05-28",
    },
    {
      description: "Multi-reference mode occasionally blends source images inconsistently when the references are stylistically divergent",
      source: "Reddit r/GeminiAI",
      date: "2026-03",
    },
    {
      description: "Text rendering in non-Latin scripts (Arabic, Chinese, Korean) lags Latin-script quality noticeably, with character shape errors that Latin text rarely shows",
      source: "Google Japan developer forums",
      date: "2026-02",
    },
  ],
  bestFor: "Designers, marketers and content creators who need readable text in images (social posts, ad creative, book covers, infographics, event flyers), clean cutouts and transparent assets, or many on-brand versions of one design. If your commercial design work needs typography and layout to stay exactly right while you edit, Nano Banana 3 is the leader.",
  notFor: "Pure artistic or stylized image generation -- Midjourney's aesthetic wins there. Also not for anyone deeply in the open-weight camp; FLUX 3 Image Klein is an open-weight model you can run yourself, free for commercial use below $5M a year in revenue.",
  verdict: "Nano Banana earned its viral branded search volume honestly, and Nano Banana 3 turns it from an image generator into an image editor. Object selection, layers, transparent backgrounds and editable SVG text fix the old problem of every edit redrawing the whole picture. Google put it in the free Gemini app, Search and Workspace on day one, and kept the API price the same as Nano Banana 2.1. For design and marketing work in 2026 it is the default answer. For artistic exploration, stick with Midjourney.",

  lastReviewedDate: "2026-12-09",
  dataSources: [
    { name: "Google blog: Nano Banana 3 brings precise creative control to your images (2026-12-08)", url: "https://blog.google/innovation-and-ai/models-and-research/gemini-models/nano-banana-3/", dateAccessed: "2026-12-09" },
    { name: "Google blog: Nano Banana 3 and a new image experience in Gemini (2026-12-08)", url: "https://blog.google/innovation-and-ai/products/gemini-app/nano-banana-3-gemini-app/", dateAccessed: "2026-12-09" },
    { name: "Google blog: Bringing Nano Banana 3 to Google Flow (2026-12-08)", url: "https://blog.google/innovation-and-ai/models-and-research/google-labs/google-flow-nano-banana-3/", dateAccessed: "2026-12-09" },
    { name: "Google blog: Nano Banana 3 in Search (2026-12-08)", url: "https://blog.google/products-and-platforms/products/search/nano-banana-3-search/", dateAccessed: "2026-12-09" },
    { name: "Google blog: Nano Banana 3 comes to Google Pics (2026-12-08)", url: "https://blog.google/products-and-platforms/products/workspace/nano-banana-google-pics/", dateAccessed: "2026-12-09" },
    { name: "Gemini API: Nano Banana 3 model page", url: "https://aistudio.google.com/docs/models/gemini-nano-banana-3", dateAccessed: "2026-12-09" },
    { name: "Gemini API pricing: Nano Banana 3 rate card (read 2026-12-09)", url: "https://aistudio.google.com/docs/pricing", dateAccessed: "2026-12-09" },
    { name: "Gemini API changelog: December 8, 2026", url: "https://aistudio.google.com/docs/changelog", dateAccessed: "2026-12-09" },
    { name: "Gemini Apps Help: limits and features by plan (read 2026-12-09)", url: "https://support.google.com/gemini/answer/16275805?hl=en", dateAccessed: "2026-12-09" },
    { name: "Gemini API deprecations: Nano Banana models (read 2026-12-03)", url: "https://aistudio.google.com/docs/deprecations", dateAccessed: "2026-12-03" },
    { name: "Gemini API pricing: Nano Banana rate cards (read 2026-12-03)", url: "https://aistudio.google.com/docs/pricing", dateAccessed: "2026-12-03" },
    { name: "Gemini Apps Help: limits and features by plan", url: "https://support.google.com/gemini/answer/16275805?hl=en", dateAccessed: "2026-12-03" },
    { name: "Google: Gemini subscriptions and plan prices", url: "https://gemini.google/subscriptions/", dateAccessed: "2026-12-03" },
    { name: "Google DeepMind: Nano Banana page", url: "https://deepmind.google/models/gemini-image/", dateAccessed: "2026-12-03" },
    { name: "Gemini API changelog -- Oct 6, 2026: Nano Banana 2.1 GA, gemini-3.1-flash-image deprecated", url: "https://ai.google.dev/gemini-api/docs/changelog", dateAccessed: "2026-10-12" },
    { name: "Gemini API pricing -- Nano Banana 2.1, Nano Banana 2 and Nano Banana 2 Lite rate cards", url: "https://ai.google.dev/gemini-api/docs/pricing", dateAccessed: "2026-10-12" },
    { name: "Google Blog: Nano Banana 2 Lite + Gemini Omni Flash (2026-06-30)", url: "https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-omni-flash-nano-banana-2-lite/", dateAccessed: "2026-07-04" },
    { name: "Google Blog: Nano Banana 2", url: "https://blog.google/innovation-and-ai/technology/ai/nano-banana-2/", dateAccessed: "2026-04-16" },
    { name: "Google Cloud: Nano Banana Pro for enterprise", url: "https://cloud.google.com/blog/products/ai-machine-learning/nano-banana-pro-available-for-enterprise", dateAccessed: "2026-04-16" },
    { name: "Gemini API pricing page", dateAccessed: "2026-04-16" },
    { name: "Reddit r/GeminiAI community reports", dateAccessed: "2026-04-16" },
    { name: "Hands-on testing via Gemini app", dateAccessed: "2026-04-16" },
  ],
  affiliateUrl: "https://gemini.google.com/",
  status: "active",
  metaTitle: "Nano Banana 3 Review 2026: Layers, Price, Limits",
  metaDescription: "Nano Banana 3 review. Google's new image model adds layers, object edits and transparent backgrounds. API from $0.0336 per image; Gemini plans compared.",
};
