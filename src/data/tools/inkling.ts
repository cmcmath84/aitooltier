import { ToolReview } from "@/lib/types";

export const inkling: ToolReview = {
  slug: "inkling",
  name: "Inkling (Thinking Machines Lab)",
  tagline: "**Since 2026-12-09, Thinking Machines can run Inkling 2 Small and Inkling 2 Mini for you in production through Tinker Serving, a public beta with no waitlist.** Both models are also free Apache 2.0 downloads, and Inkling 2 Mini runs on a Mac with 32GB of memory. Thinking Machines Lab builds open models for teams to customize on its Tinker service.",
  category: "ai-local-models",
  url: "https://thinkingmachines.ai/inkling/",

  scores: {
    easeOfUse: 6,
    outputQuality: 8,
    value: 8.5,
    features: 8.5,
    overall: 8.0,
  },

  hasFreeTier: true,
  pricing: [
    {
      plan: "Self-hosted (Free)",
      price: "$0",
      features: [
        "Full weights on Hugging Face -- original checkpoint plus an NVFP4 checkpoint for efficient inference on NVIDIA Blackwell",
        "Inkling, Inkling 2 Small and Inkling 2 Mini are all Apache 2.0 on their Hugging Face model cards",
        "Inkling 2 Mini (2026-11-20): one checkpoint of about 20GB, 1M context, runs on Apple silicon with 32GB or more memory",
        "Inkling 2 Small (weights 2026-11-12): needs a GPU cluster with at least 500GB of combined VRAM",
        "Inkling-Small (276B total / 12B active) released as open weights on 2026-07-30 -- same native audio and image reasoning, variable thinking effort and 1M context as Inkling",
        "Tinker sampling prices listed on 2026-12-10: Inkling $1.87 input / $4.68 output per 1M tokens, Inkling-Small $0.58 / $1.44",
      ],
    },
    {
      plan: "Tinker -- Inkling 2 Mini (from 2026-11-20)",
      price: "$0.15 / $0.50",
      period: "per 1M input / output tokens (cached input $0.015)",
      features: [
        "Free tier: training and sampling at 64K context, with rate limits",
        "Paid training: $0.75 per 1M tokens at 64K context, $1.50 at 256K",
        "Same $0.15 / $0.50 price on Tinker Serving, the production API in public beta since 2026-12-09",
      ],
    },
    {
      plan: "Tinker -- Inkling 2 Small (from 2026-11-05)",
      price: "$0.30 / $1.00",
      period: "per 1M input / output tokens (Tinker Serving public beta; cached input $0.03)",
      features: [
        "Fine-tuning on Tinker: $1.50 per 1M training tokens at 64K context, $3.00 at 256K; sampling $1.00, prefill $0.30",
        "Apache 2.0 weights have been on Hugging Face since 2026-11-12",
        "Tinker Serving opened to all Tinker customers with no waitlist on 2026-12-09. Its price table lists Inkling 2 Small and Inkling 2 Mini, but not the original Inkling or Inkling-Small",
        "Also served by NVIDIA, Fireworks, Together, Baseten, Nebius, Modal and Cloudflare",
      ],
    },
    {
      plan: "Tinker (fine-tuning platform)",
      price: "From $0.75",
      period: "per 1M training tokens (Inkling 2 Mini, 64K context)",
      features: [
        "The original Inkling retires from Tinker on 2026-12-14, at both 64K and 256K context",
        "Fine-tuning with cookbook support, incl. three recipes for Inkling's audio capabilities",
        "This is the business model: Inkling is the starting point, Tinker is how Thinking Machines makes money",
      ],
    },
    {
      plan: "Hosted APIs (partners)",
      price: "varies",
      features: ["Served by TogetherAI, Fireworks, Modal, Databricks (day-zero partner), and Baseten", "Thinking Machines now has its own production API too: Tinker Serving, a public beta since 2026-12-09"],
    },
  ],

  pros: [
    "Inkling 2 Mini runs offline on a 32GB Mac and is free under Apache 2.0. The lab reports 48.2% on DeepSWE v1.1, which it says leads every open model under 100B total parameters",
    "Inkling 2 Small costs $0.30 / $1.00 per 1M on Tinker Serving, and its Apache 2.0 weights are public. You can fine-tune it and serve the result from the same service",
    "First US frontier-adjacent open-weights release at this scale in 2026 -- 975B total / 41B active MoE (256 routed + 2 shared experts, 6 active per token, DeepSeek-V3-style routing), pretrained on 45T tokens",
    "Natively multimodal INPUT across text, images, and audio (dMel spectrograms for audio, 40x40 pixel patches for vision) with a context window up to 1M tokens",
    "Refreshingly honest positioning -- the launch post says outright it is 'not the strongest overall model available today, open or closed'; the pitch is calibration, an adjustable 'thinking effort' dial, and customizability",
    "Designed for fine-tuning from day one: Tinker integration, cookbooks, and NVFP4 checkpoints lower the barrier to making it YOUR model rather than consuming it as-is",
    "Credible team: Thinking Machines Lab is ex-OpenAI CTO Mira Murati's ~200-person lab, and this is its first public proof point after 18 months of infrastructure work",
  ],
  cons: [
    "Inkling 2 Mini is not the best small model for long chats or very detailed instructions. The lab says Qwen3.8-27B beats it on MultiChallenge (50.0%) and ComplexConstraints v1.1 (33.4%)",
    "Text-only outputs for now -- it reasons over images and audio but does not generate them",
    "Not a benchmark leader by its own admission -- if you want maximum raw capability, frontier closed models (or Kimi K3 on the open side) outscore it",
    "Only Inkling 2 Mini fits a laptop. Inkling 2 Small needs at least 500GB of combined VRAM, and the original Inkling also needs a multi-GPU server",
    "Tinker Serving is still a beta. It has default concurrency limits and targets 99.9% uptime, so many teams will still use hosts such as Together, Fireworks, Modal or Baseten",
  ],
  knownIssues: [
    {
      description: "Tinker Serving opens as a public beta (2026-12-09). Tinker users can now put a custom model into production without exporting weights or managing servers. There is no waitlist, and your existing API key works. The beta covers Inkling 2 Small, Inkling 2 Mini and five models from other labs, including Qwen4-35B-A3B, which joined Tinker on 12/08. Prices match regular Tinker sampling: $0.30 / $1.00 per 1M tokens for Inkling 2 Small and $0.15 / $0.50 for Inkling 2 Mini. It works with OpenAI-compatible and Anthropic-compatible APIs. The lab targets at least 99.9% uptime and sets default concurrency limits. The original Inkling is not on Tinker Serving. Tinker now lists it as retiring on December 14 at both 64K and 256K context.",
      source: "Thinking Machines Lab (thinkingmachines.ai/news/tinker-serving/, news index date Dec 9, 2026); Tinker docs: Models and Pricing, with models.json and serverless.json (retirement_date 2026-12-14 for both Inkling entries) -- fetched 2026-12-10",
      date: "2026-12-09",
    },
    {
      description: "Inkling 2 Mini: a free open model that fits on a laptop (2026-11-20). Thinking Machines released Inkling 2 Mini under Apache 2.0. It has 26.4B total and 3.4B active parameters, and it runs its middle layers three times for every token. The checkpoint is about 20GB, so it runs on a Mac with at least 32GB of memory or one NVIDIA DGX Spark. The lab reports 48.2% on DeepSWE v1.1 and 46.5% on Vals Index v2.2. It also says the model is not the strongest small model for multi-turn chat. Tinker has a free tier at 64K context with rate limits. The paid price is $0.15 input and $0.50 output per 1M tokens.",
      source: "Thinking Machines Lab (thinkingmachines.ai/news/inkling-2-mini/, dated 2026-11-20); Hugging Face model card thinkingmachines/Inkling-2-Mini ('Date of release: November 20, 2026'); Tinker pricing page -- fetched 2026-12-03",
      date: "2026-11-20",
    },
    {
      description: "Inkling 2 Small weights are now a public download (2026-11-12). The lab kept the promise it made on November 5. Its launch post now says: 'Nov 12, 2026 update: Inkling 2 Small's weights are now available for download on HuggingFace.' The model card lists Apache 2.0. The main NVFP4 version needs at least 500GB of combined VRAM, and the MXFP8 version needs at least 800GB. It is also available by API at NVIDIA, Fireworks, Together and Baseten, among others. Separately, Tinker marks the original Inkling at 64K context as 'Retiring Dec 14, 2026'.",
      source: "Thinking Machines Lab (thinkingmachines.ai/news/inkling-2-small/, 'Nov 12, 2026 update'); Hugging Face model card thinkingmachines/Inkling-2-Small; Tinker pricing page -- fetched 2026-12-03",
      date: "2026-11-12",
    },
    {
      description: "INKLING 2 SMALL -- SECOND GENERATION, CLOSED WEIGHTS FIRST, APACHE 2.0 PROMISED NEXT WEEK (2026-11-05, vendor-primary): Thinking Machines: 'Today we are introducing our second model generation with Inkling 2 Small. It is a Mixture-of-Experts model with 594B total parameters, 17B active, and supports image inputs and variable effort.' The lab says it 'far surpasses our previous models' scores on the Artificial Analysis Intelligence Index with a score of 31'. **Availability:** 'Inkling 2 Small will initially be available through Tinker, with closed weights... We intend to make the full weights available under an Apache 2.0 license next week after the completion of external safety testing and red-teaming.' It can be tried in Tinker Playground and fine-tuned or sampled on Tinker, and 'will be available on additional platforms in the coming weeks'. **Price (Tinker pricing page, checked 2026-11-05):** serverless inference **$0.30 input / $0.03 cached / $1.00 output per 1M** at 256K context -- below Inkling-Small's $0.30 / $1.20 -- and training $1.50 (64K) or $3.00 (256K) per 1M tokens. **Vendor benchmarks worth noting:** on its PMPP-Hard kernel-optimization eval it solved 54.25 tasks at 10 hours, behind GPT-6 Astra (63), Kimi K3.1 Pro (60.5) and Claude Opus 5.5 (60) but ahead of GLM 5.3 and Mistral Large 4; the lab says that, pending the weights, it 'is set to be the top open-weights model on DesignArena', and concedes it 'still trails closed-weights models, such as GPT-6.1 Sol on our alignment evaluations'. Early checkpoints were tested publicly on OpenCode as 'Fledge-Alpha'. **Update:** the weights were published on 2026-11-12. See the entry above.",
      source: "Thinking Machines Lab (thinkingmachines.ai/news/inkling-2-small/, dateModified 2026-11-05; thinkingmachines.ai/tinker/pricing/; thinkingmachines.ai/tinker/) -- fetched 2026-11-05",
      date: "2026-11-05",
    },
    {
      description: "INKLING-SMALL LEFT PREVIEW ON 2026-07-30, AND A DOWNSTREAM CODING MODEL NOW BUILDS ON IT (2026-07-30 and 2026-11-04, vendor-primary; this page still said 'preview' until 2026-11-05): Thinking Machines: 'Today, we are releasing Inkling-Small, an efficient open-weights model that achieves comparable performance to Inkling at a quarter of its size.' It is a 276B-total / 12B-active MoE trained on NVIDIA GB300 NVL72 systems, with Inkling's native audio and image reasoning, variable thinking effort and up to 1M context; the lab prices output at '$4.05 / 1M tokens' for Inkling and '$1.20 / 1M tokens' for Inkling-Small. **Downstream (11/04):** Cognition's SWE-2 Flash, now in Devin Desktop and CLI, is Inkling-Small with a large mid-training stage and reinforcement learning on top -- Cognition reports it lifted Terminal-Bench 4.0 from 0.9% (Inkling-Small) to 20.0%, which also tells you base Inkling-Small is not a strong agentic coder out of the box.",
      source: "Thinking Machines Lab (thinkingmachines.ai/news/inkling-small/, on-page 'Jul 30, 2026'); Cognition (cognition.ai/blog/swe-2-flash, JSON-LD 2026-11-04) -- fetched 2026-11-05",
      date: "2026-07-30",
    },
    {
      description: "LAUNCH (2026-07-15): Inkling is Thinking Machines Lab's first-ever model release -- open weights on Hugging Face (original + NVFP4 checkpoints), 975B total / 41B active MoE, native text+image+audio input, up to 1M context, pretrained on 45T tokens. **Inkling-Small** (276B total / 12B active) shipped alongside in preview, 'matching or exceeding its larger sibling on many benchmarks' per the vendor. Available on Tinker at launch (64K/256K context options, 50% launch discount) and via TogetherAI, Fireworks, Modal, Databricks, and Baseten. Strategy note: the company explicitly frames Inkling as a customization substrate monetized through Tinker fine-tuning, not a chatbot -- TechCrunch: revenue depends on the platform, not model distribution. Funding context: a reported ~$50B round was said to be coming together last November but had stalled by January (company declined comment)",
      source: "Thinking Machines Lab (thinkingmachines.ai/news/introducing-inkling/), TechCrunch (2026-07-15), Reuters, Axios",
      date: "2026-07-15",
    },
    {
      description: "Vendor benchmark tables were not published as a simple comparative suite at launch, and the company itself disclaims SOTA -- treat any specific Inkling benchmark numbers circulating on aggregators as unverified until third-party evals (Artificial Analysis, LMArena) publish",
      source: "thinkingmachines.ai launch post (no comparative benchmark table), TechCrunch",
      date: "2026-07-15",
    },
  ],
  bestFor: "Teams that want to fine-tune a serious multimodal open-weights model into a domain specialist -- Tinker plus the cookbook ecosystem makes Inkling the most customization-oriented large release of 2026. Also researchers who want audio-native reasoning in an open model.",
  notFor: "Anyone who just wants the smartest chat model out of the box (use Claude, GPT-6.2, or Kimi K3.1 Pro). Solo self-hosters without a GPU cluster should use Inkling 2 Mini and skip the larger models.",
  verdict: "Inkling has grown from one huge model into a family you can actually run. Inkling 2 Mini fits on a 32GB Mac. Inkling 2 Small and the original Inkling are for GPU clusters or hosted APIs. All three are Apache 2.0. Tinker lets you fine-tune the two Inkling 2 models and, since December 9, serve them in production in a public beta. The original Inkling leaves Tinker on December 14. Pick Inkling if you want to build your own model from open weights. If you only want a ready-made assistant, a closed model such as Claude or GPT is still the easier choice.",

  lastReviewedDate: "2026-12-10",
  dataSources: [
    { name: "Thinking Machines Lab: Tinker Serving public beta (2026-12-09)", url: "https://thinkingmachines.ai/news/tinker-serving/", dateAccessed: "2026-12-10" },
    { name: "Thinking Machines Lab: News index (no other post after 2026-11-24)", url: "https://thinkingmachines.ai/news/", dateAccessed: "2026-12-10" },
    { name: "Tinker docs: Models and Pricing (Tinker Serving table; Inkling retiring 2026-12-14 at 64K and 256K)", url: "https://tinker-docs.thinkingmachines.ai/tinker/models/models_and_pricing/", dateAccessed: "2026-12-10" },
    { name: "Tinker docs: serverless.json (Tinker Serving prices)", url: "https://tinker-docs.thinkingmachines.ai/tinker/serverless.json", dateAccessed: "2026-12-10" },
    { name: "Tinker docs: models.json (training and sampling prices, retirement dates)", url: "https://tinker-docs.thinkingmachines.ai/tinker/models.json", dateAccessed: "2026-12-10" },
    { name: "Thinking Machines Lab: Inkling 2 Mini (2026-11-20)", url: "https://thinkingmachines.ai/news/inkling-2-mini/", dateAccessed: "2026-12-03" },
    { name: "Hugging Face: thinkingmachines/Inkling-2-Mini model card (Apache 2.0)", url: "https://huggingface.co/thinkingmachines/Inkling-2-Mini", dateAccessed: "2026-12-03" },
    { name: "Hugging Face: thinkingmachines/Inkling-2-Small model card (Apache 2.0)", url: "https://huggingface.co/thinkingmachines/Inkling-2-Small", dateAccessed: "2026-12-03" },
    { name: "Thinking Machines Lab: Inkling 2 Small (2026-11-05, updated 2026-11-12 with public weights)", url: "https://thinkingmachines.ai/news/inkling-2-small/", dateAccessed: "2026-12-03" },
    { name: "Tinker pricing (Inkling 2 Mini, Inkling 2 Small, Inkling retirement date)", url: "https://thinkingmachines.ai/tinker/pricing/", dateAccessed: "2026-12-03" },
    { name: "Thinking Machines Lab: Introducing Inkling 2 Small (2026-11-05)", url: "https://thinkingmachines.ai/news/inkling-2-small/", dateAccessed: "2026-11-05" },
    { name: "Tinker pricing (Inkling 2 Small serverless inference and training)", url: "https://thinkingmachines.ai/tinker/pricing/", dateAccessed: "2026-11-05" },
    { name: "Thinking Machines Lab: Introducing Inkling-Small (2026-07-30)", url: "https://thinkingmachines.ai/news/inkling-small/", dateAccessed: "2026-11-05" },
    { name: "Cognition: Introducing SWE-2 Flash -- post-trained from Inkling-Small (2026-11-04)", url: "https://cognition.ai/blog/swe-2-flash", dateAccessed: "2026-11-05" },
    { name: "Thinking Machines Lab: Introducing Inkling (2026-07-15)", url: "https://thinkingmachines.ai/news/introducing-inkling/", dateAccessed: "2026-07-18" },
    { name: "Thinking Machines Lab: Inkling product page", url: "https://thinkingmachines.ai/inkling/", dateAccessed: "2026-07-18" },
    { name: "TechCrunch: Thinking Machines amps up its bet against one-size-fits-all AI (2026-07-15)", url: "https://techcrunch.com/2026/07/15/thinking-machines-amps-up-its-bet-against-one-size-fits-all-ai-with-its-first-open-model-inkling/", dateAccessed: "2026-07-18" },
  ],
  affiliateUrl: "https://thinkingmachines.ai/inkling/",
  status: "active",
  systemRequirements: [
    {
      variant: "Inkling 2 Mini (26.4B total / 3.4B active)",
      min: "Apple silicon Mac with 32GB memory",
      max: "One NVIDIA DGX Spark, or another GPU with 32GB or more VRAM",
      notes: "Single checkpoint of about 20GB. Apache 2.0. Runs through Ollama on Mac.",
    },
    {
      variant: "Inkling 2 Small (594B total / 17B active)",
      min: "GPU cluster with at least 500GB combined VRAM (NVFP4)",
      max: "GPU cluster with at least 800GB combined VRAM (MXFP8)",
      notes: "Apache 2.0 weights since 2026-11-12. Also available from hosted APIs.",
    },
    {
      variant: "Inkling (975B total / 41B active MoE)",
      min: "Multi-GPU server class -- 41B active parameters plus expert weights; NVFP4 checkpoint targets NVIDIA Blackwell systems",
      max: "Production-grade multi-node inference or hosted via Together/Fireworks/Modal/Databricks/Baseten",
      notes: "In practice this model is for a cluster or a hosted API. Inkling 2 Mini is the realistic choice for a single machine.",
    },
  ],
  metaTitle: "Inkling Review 2026: Inkling 2 Mini Runs on a 32GB Mac",
  metaDescription: "Inkling review: Inkling 2 Mini (Nov 20, 2026) is a free Apache 2.0 model for a 32GB Mac. Inkling 2 Small weights are public too. Tinker prices included.",
};
