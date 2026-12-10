import { ToolReview } from "@/lib/types";

export const seedance: ToolReview = {
  slug: "seedance",
  name: "Seedance 2.5 (ByteDance)",
  tagline: "**In November 2026 ByteDance added Seedance 2.5 Flash, a cheaper 480p and 720p version, and 10-bit 4K output for Seedance 2.5 to its BytePlus API.** Seedance 2.5 makes 30-second clips with synchronized audio in one pass, at $1.156 per 5-second 720p clip or $4.568 at 4K, while 2.5 Flash costs $0.76 at 720p. Dreamina (from $15 a month) and CapCut Pro ($19.99 a month) both sell it to US users",
  category: "ai-video-generators",
  url: "https://dreamina.capcut.com/",

  scores: {
    easeOfUse: 9,
    outputQuality: 9,
    value: 8.5,
    features: 9,
    overall: 8.8,
  },

  hasFreeTier: true,
  pricing: [
    {
      plan: "Dreamina Free Tier",
      price: "$0",
      features: [
        "Free daily credits for images and video, per Dreamina's FAQ",
        "Free allowances and model access vary by region; Dreamina does not publish the daily amount (225 a day at our April 2026 check)",
        "Note: CapCut's free plan lists only templates and basic editing, not Seedance",
      ],
    },
    {
      plan: "CapCut Pro",
      price: "$19.99",
      period: "month",
      features: [
        "1,200 monthly AI credits; $179.99 a year",
        "Seedance 2.5 from $0.12 per second in the first month; Seedance 2.0 Mini at 480p from $0.007 per second",
        "Up to 240 seconds at 720p or 600 seconds at 480p with Seedance 2.0 Mini, per CapCut",
        "Native CapCut timeline integration; 7-day free trial for new users",
        "CapCut Ultra is $79 a month with 8,645 credits; Team is $12.49 per seat a month",
        "US reference prices checked 2026-12-10; this row said $9.99 at our April check",
      ],
    },
    {
      plan: "Dreamina Basic",
      price: "$15",
      period: "month",
      features: [
        "1,575 monthly credits (US reference price, reviewed by Dreamina on 2026-11-17)",
        "First month $0.29 for eligible accounts",
        "Monthly Basic does not include Dreamina Unlimited's Seedance windows",
        "Dedicated Seedance web interface",
      ],
    },
    {
      plan: "Dreamina Standard / Advanced / Ultra",
      price: "$36-$520",
      period: "month",
      features: [
        "Standard $36 (3,885 credits), Advanced $79 (8,645) or $159 (17,600), Ultra $520 (59,000)",
        "Dreamina Unlimited (November 2026): eligible plans get 7 to 30 days of unlimited Seedance generations, depending on plan and billing cycle",
        "In that offer, Seedance 2.5 runs at 480p and 720p, with 1080p only on Ultra quarterly or annual",
        "Local prices, credit tiers and taxes differ by region",
      ],
    },
    {
      plan: "BytePlus ModelArk API",
      price: "$1.156",
      period: "per 5s 720p clip (Seedance 2.5)",
      features: [
        "Seedance 2.5: about $0.103/s at 480p, $0.231/s at 720p, $0.569/s at 1080p and $0.914/s at 4K ($4.568 per 5s 4K clip)",
        "Seedance 2.5 Flash (November 2026): $0.34 per 5s 480p clip and $0.76 at 720p; no 1080p or 4K",
        "Seedance 2.0: $0.76 per 5s 720p clip, $3.89 per 5s 4K clip; 2.0 Fast and 2.0 Mini cost less",
        "Video inputs cost more; videos made with the copyrighted IPs ModelArk offers add a copyright fee per IP per second",
        "Token-based billing; per-clip prices are BytePlus examples",
      ],
    },
  ],

  pros: [
    "Seedance 2.5 takes up to 30 images, 10 video clips and 10 audio clips as references in one pass and adds timestamp-level editing of audio and video",
    "Audio and video are generated in a single unified model -- dialogue lip-sync, background music, and ambient SFX all match the scene without post-hoc stitching, which is the first time any AI video tool has truly pulled this off in 2026",
    "Identity Lock keeps characters consistent across shots and across generations -- the missing piece every AI video tool failed at through 2025, now solved well enough to carry a multi-shot short-form narrative",
    "Native CapCut integration means if you already edit video on your phone, Seedance clips drop into your timeline with zero friction -- no export, no file transfer, no separate app. CapCut's US pricing page now sells Seedance 2.5 on Pro, Ultra and Team",
    "Seedance 2.5 generates 30-second clips in a single pass and extends them over multiple rounds, so short-form content (TikTok, Reels, Shorts) rarely needs stitched generations; on the API it now also renders 10-bit 4K",
    "Seedance 2.5 Flash (November 2026) brings the 2.5 feature set to 480p and 720p at $0.76 per 5-second 720p clip on BytePlus, about a third less than full Seedance 2.5",
  ],
  cons: [
    "On the BytePlus API, Seedance 2.5 costs about $0.231 per second at 720p versus $0.15 for Seedance 2.0, and 4K costs about $0.914 per second. Seedance 2.5 Flash matches the $0.15 rate but stops at 720p",
    "Access still varies by country. CapCut and Dreamina now sell Seedance 2.5 to US users, but we found no ByteDance statement formally ending its March 2026 pause on the international rollout, and both services say model access varies by region",
    "ByteDance ownership and data-practice concerns remain real for many Western users -- if Seedance usage triggers the same regulatory scrutiny TikTok did, access policies could change fast and unpredictably",
    "Generation quality is noticeably better with Chinese-language prompts -- English prompts work but the model was trained on a Chinese-dominant corpus, and the gap is visible in detail and coherence",
    "Style diversity is narrower than Veo 3.1 -- Seedance has a recognizable 'look' and fighting it in prompts is difficult, which limits its range for anything outside social-content aesthetics",
    "Character consistency via Identity Lock occasionally produces uncanny effects at shot seams -- the face is the same, but micro-expressions between shots can read as slightly off",
  ],
  knownIssues: [
    {
      description: "Dreamina and CapCut prices corrected, plus Dreamina Unlimited (November 2026). Dreamina's pricing page, reviewed by Dreamina on November 17, lists US reference prices of $15 (Basic), $36 (Standard), $79 or $159 (Advanced) and $520 (Ultra) a month. This page still had $18 and $41-$167 from April. On November 20 Dreamina explained Dreamina Unlimited. Eligible quarterly, annual and higher plans get 7 to 30 days of unlimited Seedance generations, and monthly Basic gets none. CapCut's US pricing page lists Pro at $19.99 a month with 1,200 AI credits and Seedance 2.5 from $0.12 per second in the first month. We had $9.99.",
      source: "Dreamina pricing page (dreamina.capcut.com/pricing/dreamina-price, 'Reviewed November 17, 2026'); Dreamina: Dreamina Unlimited explainer (JSON-LD 2026-11-20); CapCut pricing page (US) -- fetched 2026-12-10",
      date: "2026-11-20",
    },
    {
      description: "Seedance 2.5 Flash and 4K for Seedance 2.5 on the API (November 2026). BytePlus ModelArk's November release notes add dreamina-seedance-2-5-flash, a cheaper 480p and 720p version of Seedance 2.5. It handles text-to-video, first-frame and first-and-last-frame video, reference-to-video, video editing and extension, but not Draft mode. BytePlus prices it at $0.34 per 5-second 480p clip and $0.76 at 720p. The same notes say full Seedance 2.5 now makes 10-bit 4K video, at about $4.568 per 5-second clip. That replaces the no-4K note on this page. The input video limit for both models rose to 8.84736M pixels.",
      source: "BytePlus ModelArk: Model releases (202611), Product updates (Release note 202611), Model pricing -- fetched 2026-12-10",
      date: "2026-11",
    },
    {
      description: "API PRICE CORRECTION AND DREAMINA PROMO (checked 2026-10-29): our earlier API row said $0.15 per 5-second clip and projected about $150 a month for 1,000 clips. $0.15 is BytePlus's per-second rate for Seedance 2.0 at 720p ($0.76 per 5-second clip). BytePlus ModelArk now says 'Official Dreamina Seedance 2.5 API is now live' and gives 5-second examples for 2.5 of $0.514 at 480p, $1.156 at 720p and $2.843 at 1080p, with 4K not supported; Seedance 2.0 is $3.89 per 5-second 4K clip, and 2.0 Fast and 2.0 Mini cost less. Billing is token-based, so these are estimates. Dreamina's US site showed an early Black Friday offer: 'Upgrade from just $0.29 and get up to 500 free Seedance 2.5 videos' with 2.5 at 720p 'from $0.01/sec' (promotional). Its pricing page did not render, so the Dreamina Basic, Pro/Max and CapCut Pro prices on this page were last verified 2026-04-16.",
      source: "BytePlus ModelArk model pricing (docs.byteplus.com/en/docs/modelark/model-pricing) + dreamina.capcut.com (US fetch), fetched 2026-10-29",
      date: "2026-10-29",
    },
    {
      description: "SEEDANCE 2.5 LAUNCH (2026-07-31, ByteDance Seed): 'Today, we are officially launching Seedance 2.5.' It 'can generate high-quality, 30-second audio-video clips in a single pass and supports multiple rounds of extension' (Seedance 2.0 topped out at 15 seconds), takes 'up to 30 images, 10 video clips, and 10 audio clips' as references, and adds timestamp-level editing. It rolled out first on Jimeng AI and Doubao Pro, with API access via BytePlus ModelArk following.",
      source: "ByteDance Seed blog (seed.bytedance.com/en/blog/one-take-creation-flexible-referencing-introducing-seedance-2-5, dated 2026-07-31), fetched 2026-10-29",
      date: "2026-07-31",
    },
    {
      description: "GLOBAL ROLLOUT PAUSED: ByteDance paused Seedance 2.0's international rollout on 2026-03-15 after the Disney cease-and-desist (2026-02) and a formal US Senate letter (Senators Blackburn + Welch, 2026-03-17) demanding an outright shutdown over copyright-infringement claims. China + existing CapCut-integrated markets (Indonesia, Philippines, Thailand, Vietnam, Malaysia, Brazil, Mexico) still have access. Standalone Dreamina Western-market rollout is now indefinite. Update 2026-10-29: Dreamina's site now advertises Seedance 2.5 to US visitors; we found no ByteDance statement formally ending the pause. Update 2026-12-10: CapCut's US pricing page now sells Seedance 2.5 and Seedance 2.0 Mini on its Pro, Ultra and Team plans",
      source: "TechCrunch, Senator Blackburn press release",
      date: "2026-03",
    },
    {
      description: "English-voice audio dubbing occasionally has an artificial cadence or mispronounced words that Veo 3.1's native English audio does not exhibit",
      source: "Reddit r/aivideo",
      date: "2026-03",
    },
  ],
  bestFor: "Short-form content creators already using CapCut (TikTok, Instagram Reels, YouTube Shorts). If you're producing high-volume social video where character consistency matters and you need audio synced to the shot, Seedance 2.5 inside CapCut or on Dreamina is friction-free and the output quality is a real jump over everything that came before in 2025.",
  notFor: "Professional film or TV production where the 'AI video look' is a liability. Also not for anyone who won't use ByteDance apps on principle, or whose workflow is already committed to Adobe Premiere / Final Cut / DaVinci (Seedance's main advantage is the native CapCut integration that assumes you're editing inside it already).",
  verdict: "Seedance is the first AI video tool where the audio and video feel like one thing instead of two stapled together. The unified multimodal architecture actually produces synchronized dialogue, music, and SFX that land in the same scene, not a silent clip with music pasted on top. Shipping inside CapCut is the move that could make this category-defining for short-form social content: no export, no stitching, no separate app, no learning curve. Seedance 2.5 (2026-07-31) doubles single-pass length to 30 seconds and adds multi-round extension, and in November 2026 it gained 4K output and a cheaper Flash version on the API. The honest read: for TikTok and Reels creators in 2026, Seedance beats every alternative on pure workflow friction. For creators uncomfortable with ByteDance or working in professional pipelines, Veo 3.1 remains the quality leader and the more flexible tool.",

  lastReviewedDate: "2026-12-10",
  dataSources: [
    { name: "BytePlus ModelArk model pricing (Seedance 2.5, 2.5 Flash, 2.0 series; 4K)", url: "https://docs.byteplus.com/en/docs/modelark/model-pricing", dateAccessed: "2026-12-10" },
    { name: "BytePlus ModelArk: Model releases (Seedance 2.5 Flash, November 2026)", url: "https://docs.byteplus.com/en/docs/modelark/model-release-announcement", dateAccessed: "2026-12-10" },
    { name: "BytePlus ModelArk: Product updates (10-bit 4K for Seedance 2.5, November 2026)", url: "https://docs.byteplus.com/en/docs/modelark/product-update-announcements", dateAccessed: "2026-12-10" },
    { name: "Dreamina pricing (US reference prices, reviewed 2026-11-17)", url: "https://dreamina.capcut.com/pricing/dreamina-price", dateAccessed: "2026-12-10" },
    { name: "Dreamina: Dreamina Unlimited explainer (2026-11-20)", url: "https://dreamina.capcut.com/resource/dreamina-unlimited", dateAccessed: "2026-12-10" },
    { name: "CapCut pricing (US)", url: "https://www.capcut.com/pricing", dateAccessed: "2026-12-10" },
    { name: "ByteDance Seed home page (blog list; no Seedance post after 2026-07-31)", url: "https://seed.bytedance.com/en/", dateAccessed: "2026-12-10" },
    { name: "ByteDance Seed: Introducing Seedance 2.5 (2026-07-31)", url: "https://seed.bytedance.com/en/blog/one-take-creation-flexible-referencing-introducing-seedance-2-5", dateAccessed: "2026-10-29" },
    { name: "Dreamina home page (US fetch, Seedance 2.5 promotion)", url: "https://dreamina.capcut.com/", dateAccessed: "2026-10-29" },
    { name: "TechCrunch: Seedance 2.0 comes to CapCut", url: "https://techcrunch.com/2026/03/26/bytedances-new-ai-video-generation-model-dreamina-seedance-2-0-comes-to-capcut/", dateAccessed: "2026-04-16" },
    { name: "ByteDance Seed: Official launch of Seedance 2.0", url: "https://seed.bytedance.com/en/blog/official-launch-of-seedance-2-0", dateAccessed: "2026-04-16" },
    { name: "Dreamina product page", url: "https://dreamina.capcut.com/", dateAccessed: "2026-04-16" },
    { name: "Reddit r/aivideo community reports", dateAccessed: "2026-04-16" },
    { name: "Hands-on testing via CapCut mobile", dateAccessed: "2026-04-16" },
  ],
  affiliateUrl: "https://dreamina.capcut.com/",
  status: "active",
  metaTitle: "Seedance 2.5 Review 2026: ByteDance's Unified AI Video + Audio Generator",
  metaDescription: "Seedance 2.5 review: ByteDance's audio and video generator. 30-second clips, 4K on the API, 2.5 Flash from $0.76 per 5s 720p clip, CapCut and Dreamina plans.",
};
