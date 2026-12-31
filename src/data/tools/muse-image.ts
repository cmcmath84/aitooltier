import { ToolReview } from "@/lib/types";

export const museImage: ToolReview = {
  slug: "muse-image",
  name: "Meta Muse (Image + Video)",
  tagline: "**Meta launched Muse Image 2 and Muse Video 2 on December 16, 2026.** Muse Image 2 costs developers $0.01 per image, the same as the first model. Muse Video 2 is the first Muse video model with an API price: $0.08 per second for clips of 4 to 30 seconds with sound. Both also run in the Muse app and Meta AI.",
  category: "ai-image-generators",
  url: "https://ai.meta.com/blog/introducing-muse-image-muse-video-msl/",

  scores: {
    easeOfUse: 9,
    outputQuality: 8.5,
    value: 9,
    features: 8,
    overall: 8.5,
  },

  hasFreeTier: true,
  pricing: [
    {
      plan: "Free (in Meta apps)",
      price: "$0",
      features: [
        "Muse Image 2 (2026-12-16) powers image making and editing in the Muse app and in Meta AI chats on WhatsApp, Messenger and Instagram Direct",
        "Muse Video 2 (2026-12-16) makes clips up to 30 seconds with synced sound in the Muse app, and powers new video effects in Instagram Stories and Edits",
        "Developer API available since 2026-08-25 (see Meta Model API row)",
        "Meta AI app usage limits apply",
      ],
    },
    {
      plan: "Meta Model API",
      price: "$0.01",
      period: "image",
      features: ["Muse Image 2 (muse-image-2.0, from 2026-12-16) is billed per image returned, at the same rate as Muse Image 1", "Muse Image 2 takes text plus up to 10 input images, returns 1 to 10 images per request, any aspect ratio from 1:4 to 4:1, up to about 4.6 million pixels", "Muse Image 1 (muse-image-1.0): flat per generated image regardless of prompt length, reasoning_strength or tools used; built-in web and image search included", "n images returned = n billed; failed or safety-filtered images not counted", "Rate limit: 150 requests per minute per team for each Muse Image model (read 2026-12-31)"],
    },
    {
      plan: "Meta Model API: Muse Video 2 (from 2026-12-16)",
      price: "$0.08",
      period: "second of video",
      features: ["muse-video-2.0: one clip per request, 4 to 30 seconds, with sound; 720p only, MP4 at 24 fps", "Input video is also billed at $0.08 per second when you edit or continue a clip; the audio track and reference images are included", "Up to 20 reference images, 5 reference videos and 5 audio clips per request", "A render usually takes one to four minutes; finished videos are kept for 30 days", "Rate limit: 20 requests per minute per team (read 2026-12-31)"],
    },
    {
      plan: "Meta One Core / Premium",
      price: "$7.99 / $19.99",
      period: "month",
      features: ["More image and video generation with Meta AI, powered by Muse models", "Core also bundles Instagram Plus, WhatsApp Plus and Facebook Plus", "Premium adds the most room to create with Meta AI (launched 2026-09-15)"],
    },
  ],

  pros: [
    "Frontier-lab quality on day one: Muse Image ranks #2 on Arena for text-to-image, single-image editing, AND multi-image editing (as of 2026-07-05) -- a strong debut for Meta's first media model",
    "Instruction-faithful editing + multi-reference composition: it follows edit instructions precisely and composes from multiple reference images, the practical features that matter for campaign/brand consistency",
    "Genuinely free and where people already are -- built into the Meta AI app, Instagram Stories, and WhatsApp rather than a separate paid product to learn",
    "Provenance built in: images carry a hidden Content Seal watermark (a step ahead of most consumer image tools on AI-content transparency)",
  ],
  cons: [
    "Muse Video 2 on the API outputs 720p only, and each clip tops out at 30 seconds. Longer videos mean chaining clips together",
    "Meta's own docs say character identity and voices can drift between Muse Video 2 clips, and music may not carry over cleanly when you continue a clip",
    "Meta published no benchmark or Arena numbers for Muse Image 2 or Muse Video 2 at launch. The first Muse Image ranked #2 on Arena as of 2026-07-05, behind the leader",
    "Rollout is uneven and region-gated (Instagram Stories US-only, WhatsApp 'limited countries,' Facebook 'coming soon') -- availability depends heavily on where you are",
  ],
  knownIssues: [
    {
      description: "Status check, December 31, 2026: prices and limits are unchanged since launch. Meta's pricing page still lists Muse Image 2 and Muse Image 1 at $0.01 per image. Muse Video 2 is still $0.08 per second for both generated and input video. The same page caps each team at 150 requests per minute for Muse Image and 20 for Muse Video 2. API video is still 720p only, in clips of 4 to 30 seconds. Meta has posted nothing new about Muse Image or Muse Video since the launch. Its newest posts are Muse Glimmer 1.5 on December 18 and Muse Network on December 21. Meta has still published no benchmark numbers for either model.",
      source: "Meta Model API docs (dev.meta.ai/docs/pricing-rate-limits, /docs/muse-image, /docs/muse-video, /docs/models); research.meta.ai/blog; dev.meta.ai/resources/blog; about.fb.com newsroom post list -- fetched 2026-12-31",
      date: "2026-12-21",
    },
    {
      description: "Meta launched Muse Image 2 and Muse Video 2 on December 16, 2026. Muse Video 2 makes clips of 4 to 30 seconds with sound that matches the picture. It can continue a clip from its last frame, edit a clip, and use reference images, videos and audio. On the API it costs $0.08 per second of video made, and input video is billed at the same rate. Output is 720p only. Muse Image 2 costs $0.01 per image, the same as Muse Image 1. It accepts up to 10 input images and draws clean lettering. Both models are in the Muse app, Meta AI, Muse Code and the Meta Model API. Meta gave no benchmark scores.",
      source: "Meta AI Research 'Introducing Muse Video 2 and Muse Image 2' (research.meta.ai/blog/muse-video2-and-image2); Meta newsroom 'Tell Your Story With New Muse Image and Video Features' (about.fb.com, December 16, 2026); Meta Model API docs (dev.meta.ai/docs/pricing-rate-limits, /docs/muse-image, /docs/muse-video) -- fetched 2026-12-17",
      date: "2026-12-16",
    },
    {
      description: "API + SUBSCRIPTIONS (2026-08-25 and 2026-09-15): **Muse Image is on the Meta Model API at $0.01 per image** (2026-08-25) -- a reasoning model that plans layout before drawing, with anchored composition (a small set of reference images keeps character, style and setting consistent across a series) and multi-part reasoning edits; its built-in web and image search is part of the per-image price, and images that fail or are removed by safety filtering are not billed. On 2026-09-15 Meta launched **Meta One** subscriptions: Core ($7.99/mo) and Premium ($19.99/mo) bundles include more image and video generation with Meta AI powered by Muse models; Meta AI stays free for everyday use.",
      source: "dev.meta.ai/resources/blog/build-with-muse-Image, dev.meta.ai/docs/pricing-rate-limits, about.fb.com/news/2026/09/introducing-meta-one-subscription-service-more-features-ai/",
      date: "2026-09-15",
    },
    {
      description: "FEATURE PULLED AFTER BACKLASH (~2026-07-10): Meta discontinued the Instagram feature that let users **generate AI images using photos from other people's public Instagram accounts**, days after it launched with the Muse rollout. The default was automatic opt-in, which drew immediate criticism from entertainment-industry figures and SAG-AFTRA ('Anything other than a clear and conspicuous opt-in for these types of uses of Instagram users' images is unacceptable'). Meta's statement: 'We've heard the feedback that this feature missed the mark, so it's no longer available.' IMPORTANT SCOPE: this kills only the public-photos remix feature -- **the Muse Image model itself remains live** in the Meta AI app, Instagram Stories, and WhatsApp. Worth knowing as a consent/provenance signal when evaluating Meta's media tools",
      source: "Reuters (2026-07-10), Meta statement, SAG-AFTRA statement, Benzinga, Medianama",
      date: "2026-07-10",
    },
    {
      description: "LAUNCH (2026-07-07): Meta Superintelligence Labs (led by Alexandr Wang) launched its first media-generation models. **Muse Image is generally available** across the Meta AI app, meta.ai, Instagram Stories (US), and WhatsApp (limited countries), coming soon to Facebook -- capabilities include instruction-faithful editing, multi-reference composition, tool use (coding + web search), self-refinement, and test-time compute scaling. It ranks #2 on Arena for text-to-image, single-image editing, and multi-image editing (as of 2026-07-05). **Muse Video is in preview** ('exceptional visual fidelity with native audio support,' Arena #3 for text-to-video), coming soon to creators and Meta AI. Images carry a hidden Content Seal provenance watermark. No pricing, benchmarks beyond Arena placement, or public API were disclosed at launch",
      source: "Meta AI blog (ai.meta.com/blog/introducing-muse-image-muse-video-msl/), Meta newsroom (about.fb.com), Reuters, CNBC",
      date: "2026-07-07",
    },
  ],
  bestFor: "Anyone already in Meta's apps (Instagram, WhatsApp, Meta AI, Muse) who wants free, high-quality image generation and editing with strong instruction-following. Developers who want a flat-priced image API ($0.01 per image) or a video API with sound ($0.08 per second) also fit.",
  notFor: "Teams that need video above 720p or single clips longer than 30 seconds, and anyone who needs published benchmark numbers before choosing a model. For top-of-Arena image fidelity, compare Nano Banana 2 or a dedicated provider.",
  verdict: "Meta Muse started as a strong in-app image tool and is now a full media stack. Muse Image 2 and Muse Video 2 arrived on December 16, 2026, in the Muse app, Meta AI and the Meta Model API. The pricing is simple: $0.01 per image and $0.08 per second of video with sound. Video clips can be continued shot by shot and keep characters from reference images, which suits short films and ads. The limits are real. API video is 720p only, clips stop at 30 seconds, and Meta's docs admit that faces and voices can drift between clips. Meta also published no benchmark numbers for the new models. If you live in Instagram or WhatsApp, it is an easy default. If you need the highest resolution or proven rankings, compare other tools first.",

  lastReviewedDate: "2026-12-31",
  dataSources: [
    { name: "Meta Model API: Pricing and rate limits (read 2026-12-31: $0.01 per image, $0.08 per second, 150 and 20 requests per minute)", url: "https://dev.meta.ai/docs/pricing-rate-limits", dateAccessed: "2026-12-31" },
    { name: "Meta Model API docs: Image generation with Muse Image (read 2026-12-31)", url: "https://dev.meta.ai/docs/muse-image", dateAccessed: "2026-12-31" },
    { name: "Meta Model API docs: Video generation with Muse Video 2 (read 2026-12-31; 720p only, 4 to 30 seconds)", url: "https://dev.meta.ai/docs/muse-video", dateAccessed: "2026-12-31" },
    { name: "Meta Model API: Models (read 2026-12-31)", url: "https://dev.meta.ai/docs/models", dateAccessed: "2026-12-31" },
    { name: "Meta AI Research: Introducing Muse Video 2 and Muse Image 2 (re-read 2026-12-31; no benchmark numbers)", url: "https://research.meta.ai/blog/muse-video2-and-image2", dateAccessed: "2026-12-31" },
    { name: "Meta AI Research blog (read 2026-12-31; newest post December 18, 2026)", url: "https://research.meta.ai/blog", dateAccessed: "2026-12-31" },
    { name: "Meta AI Developer blog index (read 2026-12-31; no media post after the Muse Image 2 and Muse Video 2 launch)", url: "https://dev.meta.ai/resources/blog", dateAccessed: "2026-12-31" },
    { name: "Meta AI Developers: Start creating with Muse Image 2 and Muse Video 2", url: "https://dev.meta.ai/resources/blog/build-with-muse-image-2-and-muse-video-2", dateAccessed: "2026-12-31" },
    { name: "Meta Newsroom: recent posts API (newest post 2026-12-21, Muse Network)", url: "https://about.fb.com/wp-json/wp/v2/posts?per_page=30&_fields=date,link,title", dateAccessed: "2026-12-31" },
    { name: "Meta Newsroom: Introducing Meta One (re-read 2026-12-31; Core $7.99 and Premium $19.99 a month)", url: "https://about.fb.com/news/2026/09/introducing-meta-one-subscription-service-more-features-ai/", dateAccessed: "2026-12-31" },
    { name: "Meta AI Research: Introducing Muse Video 2 and Muse Image 2 (2026-12-16)", url: "https://research.meta.ai/blog/muse-video2-and-image2", dateAccessed: "2026-12-17" },
    { name: "Meta newsroom: Tell Your Story With New Muse Image and Video Features (2026-12-16)", url: "https://about.fb.com/news/2026/12/introducing-muse-image-2-muse-video-2-new-ai-features/", dateAccessed: "2026-12-17" },
    { name: "Meta Model API: Pricing and rate limits (Muse Image 2 $0.01 per image; Muse Video 2 $0.08 per second)", url: "https://dev.meta.ai/docs/pricing-rate-limits", dateAccessed: "2026-12-17" },
    { name: "Meta Model API docs: Image generation with Muse Image", url: "https://dev.meta.ai/docs/muse-image", dateAccessed: "2026-12-17" },
    { name: "Meta Model API docs: Video generation with Muse Video 2", url: "https://dev.meta.ai/docs/muse-video", dateAccessed: "2026-12-17" },
    { name: "Meta Model API: Pricing and rate limits (Muse Image $0.01 per image confirmed unchanged; no Muse Video price)", url: "https://dev.meta.ai/docs/pricing-rate-limits", dateAccessed: "2026-12-03" },
    { name: "Meta AI Developers: Build with Muse Image on Meta Model API (2026-08-25)", url: "https://dev.meta.ai/resources/blog/build-with-muse-Image", dateAccessed: "2026-10-17" },
    { name: "Meta Model API: Pricing and rate limits", url: "https://dev.meta.ai/docs/pricing-rate-limits", dateAccessed: "2026-10-17" },
    { name: "Meta Newsroom: Introducing Meta One (2026-09-15)", url: "https://about.fb.com/news/2026/09/introducing-meta-one-subscription-service-more-features-ai/", dateAccessed: "2026-10-17" },
    { name: "Reuters (via AOL): Meta discontinues AI image feature days after launch (2026-07-10)", url: "https://www.aol.com/articles/meta-discontinues-ai-image-feature-233135000.html", dateAccessed: "2026-07-18" },
    { name: "Meta AI blog: Introducing Muse Image + Muse Video (2026-07-07)", url: "https://ai.meta.com/blog/introducing-muse-image-muse-video-msl/", dateAccessed: "2026-07-07" },
    { name: "Meta newsroom: Introducing Muse Image", url: "https://about.fb.com/news/2026/07/introducing-muse-image-meta-ai/", dateAccessed: "2026-07-07" },
    { name: "Reuters: Meta expands generative AI tools with Muse Image rollout", url: "https://www.reuters.com/technology/meta-expands-generative-ai-tools-with-muse-image-rollout-2026-07-07/", dateAccessed: "2026-07-07" },
    { name: "CNBC: Meta AI Muse Image", url: "https://www.cnbc.com/2026/07/07/meta-ai-muse-image.html", dateAccessed: "2026-07-07" },
  ],
  affiliateUrl: "https://ai.meta.com/",
  status: "active",
  metaTitle: "Meta Muse Review (2026): Muse Image 2 + Muse Video 2",
  metaDescription: "Meta Muse review: Muse Image 2 costs $0.01 per image and Muse Video 2 costs $0.08 per second on the API. Both launched December 16, 2026.",
};
