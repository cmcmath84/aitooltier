import { ToolReview } from "@/lib/types";

export const topazAi: ToolReview = {
  slug: "topaz-ai",
  name: "Topaz Labs",
  tagline: "**Topaz shipped Starlight 2.7 video upscaling and put its video models on iPhone and Android on Dec 15, 2026.** AI suite for photo and video enhancement on desktop, web and mobile. Owned by Adobe since Sept 23, 2026 and still sold as standalone apps.",
  category: "ai-photo-editing",
  url: "https://www.topazlabs.com",

  scores: {
    easeOfUse: 7,
    outputQuality: 9,
    value: 5,
    features: 8,
    overall: 7.3,
  },

  hasFreeTier: false,
  pricing: [
    {
      plan: "Topaz Photo",
      price: "$199",
      period: "year",
      features: ["$39/mo month-to-month, or $25/mo with annual commitment", "Sharpen, denoise, upscale photos", "Unlimited local rendering and unlimited cloud image rendering", "Limited commercial use (orgs under $1M USD annual revenue)"],
    },
    {
      plan: "Topaz Video",
      price: "$299",
      period: "year",
      features: ["$59/mo month-to-month, or $39/mo with annual commitment", "Video upscaling, frame interpolation, stabilization, SDR to HDR", "Unlimited local rendering", "25 monthly video cloud credits"],
    },
    {
      plan: "Topaz Gigapixel",
      price: "$149",
      period: "year",
      features: ["$29/mo month-to-month, or $19/mo with annual commitment", "Single-purpose upscaler", "Local GPU processing"],
    },
    {
      plan: "Topaz Studio (all apps)",
      price: "$499",
      period: "year",
      features: ["$69/mo month-to-month, or $49/mo with annual commitment", "Topaz Video, Topaz Photo, Topaz Gigapixel, Topaz for Mobile, Topaz for Web", "Unlimited local rendering and unlimited cloud image rendering", "300 monthly cloud video credits (expire monthly)", "32MP cloud export limit on Web products"],
    },
    {
      plan: "Topaz Studio Pro",
      price: "$799",
      period: "year",
      features: ["All the apps with Pro licenses and pro-exclusive models", "600 monthly cloud video credits", "256MP cloud export limit", "Full commercial use, seat management", "$79/mo with annual commitment", "Single-app Pro licences: Gigapixel Pro $499/yr ($54/mo), Photo Pro $599/yr ($63/mo), Video Pro $699/yr ($74/mo); the monthly figures need an annual commitment"],
    },
    {
      plan: "Topaz for Web",
      price: "$19",
      period: "month",
      features: ["Browser-based: Image $19/mo, Video $29/mo (200 monthly cloud video credits), Pro $59/mo (400 credits, full commercial use)", "Annual billing: Image $199/yr, Video $299/yr, Pro $599/yr", "Includes Topaz for Mobile"],
    },
    {
      plan: "Enterprise",
      price: "Custom",
      features: ["All the apps with Enterprise licences", "1000 monthly video cloud credits", "Enterprise-wide SSO, offline and air-gapped use", "Custom legal and procurement terms, dedicated priority support"],
    },
  ],

  pros: [
    "Output quality is genuinely best-in-class for photo upscaling and noise reduction -- results speak for themselves",
    "Processes locally on your GPU, so your images never leave your machine -- important for client work",
    "Lightroom and Photoshop plugins integrate into existing photographer workflows seamlessly",
    "Video AI upscaling is one of the few tools that can make old footage look modern",
  ],
  cons: [
    "Switched from one-time purchase to subscription in late 2025 -- $149-499/year for the personal plans is a tough pill for hobbyists, and Pro licences run $499-799/year",
    "Requires a decent GPU to run at reasonable speed -- older machines will struggle badly",
    "Software is notoriously buggy -- regressions reappear across releases and updates frequently break things",
    "Personal plans carry a commercial-use cap (organisations under $1M USD annual revenue) and cloud video credits expire monthly; larger shops are pushed to the Pro tiers",
  ],
  knownIssues: [
    {
      description: "Topaz published UpscaleBench, its own blind test of video upscalers (2026-12-18). Topaz says 30 video professionals made 260 blind comparisons across 20 clips. Ten clips were AI-generated, and ten were live action, archival footage and classic animation. The test covered four AI models and plain bicubic resizing. Starlight 2.6, a Topaz model, got the highest preference score. Read that with care. Topaz ran the study itself, and it says no difference between two upscalers reached statistical significance. In the 80 comparisons against bicubic, the panel preferred the AI upscale 45 times and bicubic 30 times, with five ties. We rechecked prices on December 31. List prices are unchanged, and the pricing page shows no holiday sale.",
      source: "Topaz Labs news: Topaz Labs launches UpscaleBench, a blind test of video upscalers (topazlabs.com/news/topaz-labs-launches-upscalebench-a-blind-test-of-video-upscalers, dated December 18, 2026 on topazlabs.com/news); pricing page (topazlabs.com/pricing) -- fetched 2026-12-31",
      date: "2026-12-18",
    },
    {
      description: "December 2026 video update and end of sale pricing (2026-12-15). Topaz released Starlight 2.7, a cloud-only video upscaler for 4K output with an adjustable sharpness slider, in Topaz Video and Topaz for Web. Hyperion 3 HDR converts SDR video to HDR, and Hyperion 3 Bit Depth turns 8-bit footage into 10-bit and 16-bit formats. Topaz video models now run on iPhone and Android through cloud rendering; Starlight 2.7 and the Hyperion 3 models come to mobile later. A November 2026 update added Wonder 4, a one-click upscale, sharpen and denoise model, plus Image HDR, in Topaz for Web and Topaz for Mobile. The pricing page no longer shows the first-year Black Friday discounts. List prices are unchanged, and an Enterprise tier with custom pricing is now listed",
      source: "Topaz Labs: December 2026 Product Updates (topazlabs.com/updates/dec2026, dated December 15, 2026 on topazlabs.com/news), November 2026 Product Updates (topazlabs.com/updates/nov2026), pricing page (topazlabs.com/pricing), fetched 2026-12-17",
      date: "2026-12-15",
    },
    {
      description: "ADOBE ACQUISITION COMPLETED (2026-09-23): Adobe announced it has completed its acquisition of Topaz Labs. Per Adobe: 'Topaz Labs will continue as a standalone brand', its apps and models 'will continue to be available as standalone products', and Topaz technology is available in Adobe Firefly and Photoshop for upscaling and enhancement. CEO Eric Yang joins Adobe's Digital Video and Audio team. Supersedes the June entry below, which described the deal as pending and predicted consolidation -- Adobe's stated plan is to keep the standalone apps, though pricing after the deal is Adobe's to set",
      source: "Adobe blog (blog.adobe.com/en/publish/2026/09/23/adobe-completes-acquisition-of-topaz-labs)",
      date: "2026-09-23",
    },
    {
      description: "CORRECTION (2026-11-11): pricing re-read from topazlabs.com/pricing. Gigapixel was listed at $99/year; the page shows **$149/yr** ($127 first-year sale). The apps are now named Topaz Photo, Topaz Video and Topaz Gigapixel (no 'AI' suffix); Photo $199/yr, Video $299/yr and Studio $499/yr were confirmed, and a **Topaz Studio Pro** tier ($799/yr) plus browser-based **Topaz for Web** plans ($19-59/mo) and Topaz for Mobile now exist -- so the old 'no mobile or web option' con was removed. Prices marked SALE on the page are first-year Black Friday rates, not list prices",
      source: "Topaz Labs pricing page (topazlabs.com/pricing, fetched 2026-11-11)",
      date: "2026-11-11",
    },
    {
      description: "ACQUISITION ANNOUNCED (2026-06-25; completed 2026-09-23, see above): **Adobe is acquiring Topaz Labs.** Adobe plans to fold Topaz's image/video enhancement tech (upscaling, denoising, sharpening) into Firefly, Photoshop, and Premiere; the deal is expected to close in H2 2026. Near-term the standalone Photo AI / Video AI / Gigapixel apps continue, but buyers weighing a multi-year subscription should factor in probable product consolidation into Adobe's Creative Cloud stack (and Adobe's own pricing/subscription posture) once the deal closes. Watch for roadmap clarity post-close.",
      source: "TechCrunch (techcrunch.com/2026/06/25/adobe-acquires-image-and-video-enhancement-tool-maker-topaz-labs/)",
      date: "2026-06-25",
    },
    {
      description: "Perpetual licenses killed in October 2025 -- longtime users who paid $299 once now face $199-399/year subscriptions, generating massive backlash",
      source: "DPReview Forums",
      date: "2025-10",
    },
    {
      description: "Persistent bugs that get fixed and then reappear in subsequent releases -- quality control is a recurring complaint",
      source: "Topaz Community Forums",
      date: "2026-02",
    },
    {
      description: "Some users report license/renewal confusion after the subscription transition -- unable to renew or access software they paid for",
      source: "Medium",
      date: "2026-01",
    },
  ],
  bestFor: "Professional photographers and videographers who need the absolute best AI enhancement quality and process locally. If you shoot in low light or need to upscale old footage, nothing else comes close.",
  notFor: "Hobbyists who can't justify $150-200+/year for photo enhancement, or anyone without a dedicated GPU. Free alternatives like Upscayl handle basic upscaling fine.",
  verdict: "Topaz still produces the best AI-enhanced images and video on the market -- that hasn't changed. What has changed is the pricing model. The shift from a one-time $299 purchase to a $149-499/year subscription alienated a huge chunk of their user base, and the persistent bug issues don't help. Since September 23, 2026 Topaz is owned by Adobe, which says the standalone apps will continue. If you're a working professional who bills clients, the cost is easy to justify. Everyone else should think hard about whether the quality bump over free alternatives is worth the annual fee.",

  lastReviewedDate: "2026-12-31",
  dataSources: [
    { name: "Topaz Labs news: Topaz Labs launches UpscaleBench, a blind test of video upscalers (2026-12-18)", url: "https://www.topazlabs.com/news/topaz-labs-launches-upscalebench-a-blind-test-of-video-upscalers", dateAccessed: "2026-12-31" },
    { name: "Topaz Labs news index (newest entry December 18, 2026)", url: "https://www.topazlabs.com/news", dateAccessed: "2026-12-31" },
    { name: "Topaz Labs pricing page (list prices unchanged, no holiday sale shown; Pro single-app monthly rates)", url: "https://www.topazlabs.com/pricing", dateAccessed: "2026-12-31" },
    { name: "Topaz Labs homepage (title and footer still Topaz Labs)", url: "https://www.topazlabs.com", dateAccessed: "2026-12-31" },
    { name: "Topaz Labs: December 2026 Product Updates (Starlight 2.7, Hyperion 3, video on mobile)", url: "https://www.topazlabs.com/updates/dec2026", dateAccessed: "2026-12-17" },
    { name: "Topaz Labs: November 2026 Product Updates (Wonder 4, Image HDR)", url: "https://www.topazlabs.com/updates/nov2026", dateAccessed: "2026-12-17" },
    { name: "Topaz Labs news index (dates the December video update to 2026-12-15)", url: "https://www.topazlabs.com/news", dateAccessed: "2026-12-17" },
    { name: "Topaz Labs pricing page", url: "https://www.topazlabs.com/pricing", dateAccessed: "2026-12-17" },
    { name: "Adobe blog: Adobe completes acquisition of Topaz Labs (2026-09-23)", url: "https://blog.adobe.com/en/publish/2026/09/23/adobe-completes-acquisition-of-topaz-labs", dateAccessed: "2026-11-11" },
    { name: "TechCrunch: Adobe acquires Topaz Labs (2026-06-25)", url: "https://techcrunch.com/2026/06/25/adobe-acquires-image-and-video-enhancement-tool-maker-topaz-labs/", dateAccessed: "2026-07-04" },
    { name: "Topaz Labs official site", dateAccessed: "2026-04-02" },
    { name: "DPReview Forums", dateAccessed: "2026-04-02" },
    { name: "Topaz Community Forums", dateAccessed: "2026-04-02" },
    { name: "CG Channel", dateAccessed: "2026-04-02" },
  ],
  affiliateUrl: "https://www.topazlabs.com",
  status: "active",
  metaTitle: "Topaz Labs Review 2026: AI Enhancement, Now Owned by Adobe",
  metaDescription: "Topaz Labs review. Best-in-class AI upscaling and denoising, now an Adobe company (closed Sept 23, 2026). Photo $199/yr, Video $299/yr, Studio $499/yr.",
};
