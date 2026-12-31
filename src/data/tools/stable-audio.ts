import { ToolReview } from "@/lib/types";

export const stableAudio: ToolReview = {
  slug: "stable-audio",
  name: "Stable Audio",
  tagline: "Stability AI's music and sound-effects maker, trained on licensed music. **Signature Models (December 17, 2026) train Stable Audio 3 on your own tracks, and since December 10 the Stability API serves audio only.** Plans run from free to $199 a month, and the smaller models have open weights.",
  category: "ai-music-generators",
  url: "https://stableaudio.com",

  scores: {
    easeOfUse: 6.5,
    outputQuality: 7.5,
    value: 8,
    features: 7.5,
    overall: 7.4,
  },

  hasFreeTier: true,
  pricing: [
    {
      plan: "Free (StableAudio.com)",
      price: "$0",
      features: [
        "50 credits a month, about 12 full mixes or 8 multi-track pieces",
        "Web app and DAW plugin",
        "Commercial license",
      ],
    },
    {
      plan: "Solo",
      price: "$12",
      period: "month",
      features: ["660 credits a month, about 165 full mixes or 110 multi-track pieces", "Unlimited downloads", "Commercial license"],
    },
    {
      plan: "Session",
      price: "$30",
      period: "month",
      features: ["1,800 credits a month, about 450 full mixes or 300 multi-track pieces", "Commercial license"],
    },
    {
      plan: "Producer",
      price: "$90",
      period: "month",
      features: ["6,000 credits a month, about 1,500 full mixes or 1,000 multi-track pieces", "Commercial license"],
    },
    {
      plan: "Studio",
      price: "$199",
      period: "month",
      features: ["14,000 credits a month, about 3,500 full mixes or 2,333 multi-track pieces", "Commercial license"],
    },
    {
      plan: "Open Weights (Small SFX, Small Music, Medium)",
      price: "$0",
      features: [
        "Small SFX, Small Music (433M each) and Medium (1.4B) have open weights",
        "Small variants generate up to ~2 minutes and are light enough for on-device use",
        "Self-host and fine-tune; commercial use is subject to Stability's licensing terms",
      ],
    },
    {
      plan: "API / Large (2.7B)",
      price: "$0.08",
      period: "per generation (8 credits)",
      features: [
        "Stable Audio 3.0 on the Stability AI API, with 25 free credits to start",
        "Stable Audio 2.5 is also on the API at 8 credits, for audio up to three minutes",
        "Since 2026-12-10 the Stability API is audio only; its image and 3D endpoints are retired",
        "Signature Models (beta, 2026-12-17): training costs 300 credits ($3) for up to 50 tracks, 400 for up to 100 and 600 for up to 250; each one used adds 2 credits per generation",
        "Large is offered through the API, or by enterprise license",
        "Generates full compositions up to 6 min 20 sec",
      ],
    },
    {
      plan: "Enterprise License",
      price: "Custom",
      features: [
        "Required for companies exceeding $1M in annual revenue",
        "Commercial self-hosting + enterprise terms",
        "Contact Stability AI",
      ],
    },
  ],

  pros: [
    "Trained on FULLY LICENSED data (Warner Music + Universal Music partnerships) -- the cleanest copyright story in AI music while Suno and Udio fight UMG/Sony litigation",
    "Open weights on the Small + Medium tiers means you can self-host and fine-tune -- rare in AI music, where Suno, Udio, and ElevenMusic are all closed",
    "Medium and Large generate full ~6:20 compositions that maintain structure and melodic tone, not just short loops",
    "Small models (433M) can run on a CPU without a graphics card, so you can make sounds offline",
    "Signature Models (2026-12-17) let you train Stable Audio 3 on your own tracks with no model-training experience, and blend up to 14 custom models in one generation",
    "Every plan includes a commercial license, even the free one",
  ],
  cons: [
    "The best model (Large 2.7B) is API-only -- the open-weight story doesn't extend to the flagship",
    "No vocal/lyric generation like Suno or Udio -- this is instrumental music plus sound effects, not 'type lyrics, get a sung song'",
    "Unused credits do not roll over, and the free plan only covers about 12 full mixes a month",
    "Companies over $1M in revenue need a paid enterprise license even for the open-weight models -- 'open' comes with commercial strings",
  ],
  knownIssues: [
    {
      description: "The Stability API has been audio only since December 10, 2026. Stability's release notes say that at 11:59 PM EST that day it retired its image, 3D and legacy APIs. That covers Stable Image (Ultra, Core and Stable Diffusion 3.5), Stable Fast 3D, Stable Point Aware 3D and the old v1 endpoints. Requests to them no longer succeed. The notes say the API 'now focuses on audio': Stable Audio 3.0, Stable Audio 2.5 and Signature Models. API keys and credits are unchanged. Stable Audio 3.0 and 2.5 each cost 8 credits, or $0.08, per generation. This page had not recorded the change. We rechecked on December 31 and found no newer Stability post or model release. Plan prices are unchanged.",
      source: "Stability AI API release notes (docs.stability.ai/release-notes, entries 'December 10, 2026' and 'December 16, 2026'), API pricing (docs.stability.ai/pricing), stableaudio.com/pricing and stability.ai/news-updates (both via Firecrawl), Hugging Face stabilityai model list -- fetched 2026-12-31",
      date: "2026-12-10",
    },
    {
      description: "Signature Models let you train Stable Audio on your own sound (2026-12-17). You upload audio you have the rights to use, and Stability trains a custom version of Stable Audio 3 in that style. Stability suggests at least 5 to 10 files. Training takes from a few minutes to several hours, and you pick the checkpoint you like best. You can blend up to 14 Signature Models in one generation. Stability says your audio is not used to train its own models unless you give express permission. It works on StableAudio.com and through a new API endpoint, which the API pricing page marks as beta. On the API, training costs 300 credits ($3) for up to 50 tracks, 400 for up to 100 and 600 for up to 250. Each Signature Model used adds 2 credits to the 8-credit generation price. The post gives no cost for training in the web app.",
      source: "Stability AI (stability.ai/news-updates/introducing-stable-audio-signature-models, JSON-LD datePublished 2026-12-17) + Stability AI API pricing (docs.stability.ai/pricing, Signature Models Beta table; 1 credit = $0.01) -- fetched 2026-12-17",
      date: "2026-12-17",
    },
    {
      description: "Stability published a guide to choosing a Stable Audio 3.0 model on November 24, 2026. Large is the best for detailed music and custom training, and the guide lists it as API only. Medium has open weights, makes both music and sound effects, and runs on consumer hardware. Small Music and Small SFX make clips up to two minutes and do not need a graphics card. Stability says Stable Audio 3 is the top independent open-weights model on Music Arena's instrumental ranking. That ranking covers instrumental music only.",
      source: "Stability AI: Stable Audio 3.0 Model Comparison Guide (2026-11-24)",
      date: "2026-11-24",
    },
    {
      description: "Stable Audio got a new workspace on November 4, 2026. Your apps, projects and sounds now sit in one window. Generate is a new place to make a track or sound effect, then trim, extend or replace parts of it. Sampler makes packs of short samples and has a step sequencer. Sessions, the multi-track editor, moved to a new area called Labs. It is still in beta, so its features may change.",
      source: "Stability AI: What's new in Stable Audio, November 2026 release notes",
      date: "2026-11-04",
    },
    {
      description: "Stable Audio has published prices that our page was missing. We found them on December 3, 2026, and Stability does not say when they began. The plans are Free, Solo $12, Session $30, Producer $90 and Studio $199 a month. All include the web app, the DAW plugin and a commercial license. On the API, one Stable Audio 3.0 generation costs 8 credits, which is $0.08. Companies that make over $1 million a year need an enterprise license to run the models themselves.",
      source: "stableaudio.com/pricing and docs.stability.ai/pricing, checked 2026-12-03",
      date: "2026-12-03",
    },
    {
      description: "STABILITY AI CLOSES A $76M SERIES B -- EA, SONY MUSIC, UMG AND WARNER MUSIC ALL INVEST, TOTAL FUNDING $232M (2026-08-25, vendor-primary; unrecorded until 2026-09-17): Stability announced 'a Series B fundraise of $76M in new capital', bringing total funding under CEO Prem Akkaraju to **$232M** 'inclusive of two equity rounds and convertible notes'. **New investors: Electronic Arts, Sony Music Group, Universal Music Group, Warner Music Group, AMD Ventures and Pacific Alliance Ventures**; Coatue, Greycroft, Kadmos, Sean Parker and Eric Schmidt re-up. Coatue co-founder Thomas Laffont joins a board that already includes James Cameron and Sean Parker. **What it means for Stable Audio:** all three majors now hold equity in the vendor whose music model is trained on licensed Warner and Universal catalogues -- the licensing relationship recorded on this page is now also an ownership relationship, which cuts both ways (deeper catalogue access; less likelihood of an adversarial rights posture, but also less independence). Stability describes itself in the release as 'the leader in purpose-built AI products for professional creatives across music, gaming, and entertainment' -- the image-model-first identity of the SD3.5 era is gone from the positioning.",
      source: "Stability AI (stability.ai/news-updates/stability-ai-latest-funding-backed-by-entertainment-industry-biggest-names, JSON-LD datePublished 2026-08-25, on-page 'August 25, 2026', by Louisa Marshall) -- rendered via Firecrawl 2026-09-17",
      date: "2026-08-25",
    },
    {
      description: "STABLE AUDIO DAW PLUGIN AND MULTI-TRACK WEB EDITOR SHIP IN BETA -- MACOS AU/VST3 FOR LOGIC AND ABLETON, TEMPO SYNC, SIX-MINUTE GENERATIONS (2026-08-18, vendor-primary; unrecorded until 2026-09-17): Stability released two ways to work with Stable Audio 3.0. **The Stable Audio plugin** loads as an instrument in a DAW (Logic's Instrument slot, Ableton's Instrument-track PlugIns), syncs to session BPM, generates 'from a short section to a full six-minute song', and keeps multiple takes in a playlist; **macOS AU and VST3 only, Apple Silicon and Intel** -- no Windows build stated. **The web app on StableAudio.com** adds iterative direction in plain language, audio-to-audio variation, per-track level/pan/mute/solo plus per-track and master effects, and bouncing individual parts or the mix. Both run on Stability's 'commercially-safe models' with the standing promise that 'you own your outputs, and can distribute outputs freely'. **Explicitly 'an early beta, so some features are experimental'.** This is the first time Stable Audio has been positioned as a production tool inside the musician's existing session rather than a prompt box, and it is the surface the Series B (8/25) release points to.",
      source: "Stability AI (stability.ai/news-updates/sharing-a-new-way-to-work-with-stable-audio, JSON-LD datePublished 2026-08-18, on-page 'August 18, 2026', by Louisa Marshall) -- rendered via Firecrawl 2026-09-17",
      date: "2026-08-18",
    },
    {
      description:
        "Stable Audio 3.0 launched 2026-05-20 as a family of four models: Small SFX and Small Music (433M each, per Stability's November 2026 guide), Medium (1.4B), and Large (2.7B). Medium and Large produce full compositions up to 6 minutes 20 seconds; the small models target up to ~2 minutes and on-device use. Small SFX, Small, and Medium ship with open weights; Large is restricted to API access, paid self-hosting, and enterprise licensing. Stability states the models are built on fully licensed data, backed by previously announced Warner Music Group and Universal Music Group partnerships. No public pricing was disclosed at launch",
      source: "TechCrunch (2026-05-20), The Decoder",
      date: "2026-05-20",
    },
  ],
  bestFor:
    "Developers and music/SFX creators who want a copyright-clean, license-backed AI audio model -- especially anyone who needs to self-host or fine-tune (Small/Medium open weights), or who is wary of the UMG/Sony litigation hanging over Suno and Udio.",
  notFor:
    "Anyone who wants to type lyrics and get a finished vocal song -- Suno and Udio are built for that. Also not for users who need the top-quality model open-weight (Large is API-only) or a plan whose unused credits carry over.",
  verdict:
    "Stable Audio 3.0 is the most interesting AI music release of the moment for one reason: it's built on fully licensed data and ships open weights on three of its four models -- the opposite of the closed, litigation-shadowed approach of Suno and Udio. Medium and Large generating coherent 6-minute compositions is a real step up from loop-length generation, and on-device-capable small models open up local workflows. The catches are that the flagship Large model stays API-only and there's no vocal-song generation. Since November 2026 the web app is a proper workspace, and paid plans start at $12 a month. If copyright cleanliness, self-hosting, or fine-tuning matter to you, it's an immediate A-list option; if you want one-click vocal songs, stick with Suno.",

  lastReviewedDate: "2026-12-31",
  dataSources: [
    { name: "Stability AI API release notes (2026-12-10 image, 3D and legacy API retirement; 2026-12-16 Signature Models beta)", url: "https://docs.stability.ai/release-notes", dateAccessed: "2026-12-31" },
    { name: "Stability AI API pricing (Stable Audio 3.0 and 2.5 at 8 credits; 25 free credits; Signature Models beta)", url: "https://docs.stability.ai/pricing", dateAccessed: "2026-12-31" },
    { name: "Stable Audio pricing (Free, Solo $12, Session $30, Producer $90, Studio $199; full-mix and multi-track counts)", url: "https://stableaudio.com/pricing", dateAccessed: "2026-12-31" },
    { name: "Stability AI news index (newest post: Signature Models, 2026-12-17)", url: "https://stability.ai/news-updates", dateAccessed: "2026-12-31" },
    { name: "Hugging Face: stabilityai models, newest first (no new audio model since May 2026)", url: "https://huggingface.co/api/models?author=stabilityai&sort=createdAt&direction=-1&limit=10", dateAccessed: "2026-12-31" },
    { name: "Stability AI: Introducing Stable Audio Signature Models (2026-12-17)", url: "https://stability.ai/news-updates/introducing-stable-audio-signature-models", dateAccessed: "2026-12-17" },
    { name: "Stability AI API pricing: Signature Models beta (training 300 / 400 / 600 credits; plus 2 credits per model used)", url: "https://docs.stability.ai/pricing", dateAccessed: "2026-12-17" },
    { name: "Stable Audio pricing (Free, Solo, Session, Producer, Studio)", url: "https://stableaudio.com/pricing", dateAccessed: "2026-12-03" },
    { name: "Stability AI API pricing (Stable Audio 3.0 at 8 credits)", url: "https://docs.stability.ai/pricing", dateAccessed: "2026-12-03" },
    { name: "Stability AI: Stable Audio November 2026 release notes (2026-11-04)", url: "https://stability.ai/guides/whats-new-in-stable-audio-november-2026-release-notes", dateAccessed: "2026-12-03" },
    { name: "Stability AI: Stable Audio 3.0 Model Comparison Guide (2026-11-24)", url: "https://stability.ai/guides/stable-audio-3-model-comparison-guide", dateAccessed: "2026-12-03" },
    { name: "Stability AI: The Entertainment Industry's Biggest Names Back Stability AI in Latest Funding Round -- $76M Series B, $232M total, EA/Sony/UMG/WMG (2026-08-25)", url: "https://stability.ai/news-updates/stability-ai-latest-funding-backed-by-entertainment-industry-biggest-names", dateAccessed: "2026-09-17" },
    { name: "Stability AI: Sharing a new way to work with Stable Audio -- DAW plugin (macOS AU/VST3) and multi-track web editor, beta (2026-08-18)", url: "https://stability.ai/news-updates/sharing-a-new-way-to-work-with-stable-audio", dateAccessed: "2026-09-17" },
    { name: "TechCrunch: Stability AI releases a new audio model that can create six-minute songs (2026-05-20)", url: "https://techcrunch.com/2026/05/20/stability-ai-release-a-new-audio-model-that-can-create-six-minute-songs/", dateAccessed: "2026-05-26" },
    { name: "The Decoder: Stability AI launches Stable Audio 3.0", url: "https://the-decoder.com/stability-ai-launches-stable-audio-3-0-with-up-to-six-minute-tracks-and-open-weights/", dateAccessed: "2026-05-26" },
    { name: "Stability AI official site", url: "https://stability.ai", dateAccessed: "2026-05-26" },
  ],
  affiliateUrl: "https://stableaudio.com",
  status: "active",
  metaTitle: "Stable Audio 3.0 Review 2026: Plans, Plugin and Limits",
  metaDescription:
    "Stable Audio 3.0 review: licensed AI music, six-minute tracks, open weights on the smaller models. Free to $199 a month. Scores, pros and cons.",
};
