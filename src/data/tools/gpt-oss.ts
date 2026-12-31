import { ToolReview } from "@/lib/types";

export const gptOss: ToolReview = {
  slug: "gpt-oss",
  name: "gpt-oss (OpenAI)",
  tagline: "OpenAI's free, open-weight reasoning models, and its first open-weight language models since GPT-2. gpt-oss-120b runs within 80GB of memory and comes close to o4-mini on core reasoning tests, while gpt-oss-20b needs only 16GB. Both use the Apache 2.0 license, but they date from August 2025 and had no successor as of December 31, 2026.",
  category: "ai-local-models",
  url: "https://openai.com/open-models/",

  scores: {
    easeOfUse: 7,
    outputQuality: 8.5,
    value: 10,
    features: 7,
    overall: 8.1,
  },

  hasFreeTier: true,
  pricing: [
    {
      plan: "Self-hosted (Free, Apache 2.0)",
      price: "$0",
      features: [
        "Weights on Hugging Face + Ollama + llama.cpp + vLLM",
        "Apache 2.0 license -- commercial use allowed",
        "No telemetry, no phone-home, runs fully offline",
      ],
    },
    {
      plan: "API (OpenRouter and other hosts)",
      price: "$0.09",
      period: "per 1M input tokens (120b tier)",
      features: [
        "gpt-oss-120b: $0.09 in / $0.36 out (OpenRouter list price on 2026-12-31; its hosts range from $0.03 / $0.15 to $0.35 / $0.75)",
        "gpt-oss-20b: $0.03 in / $0.13 out (OpenRouter list price on 2026-12-31)",
        "gpt-oss-safeguard-20b: $0.17 in / $0.36 out (OpenRouter list price on 2026-12-31)",
        "Together AI no longer sells either model per token; it offers them only on dedicated endpoints",
      ],
    },
  ],

  pros: [
    "OpenAI's first open-weight language models since GPT-2 -- a useful baseline for anyone comparing open models, from a lab that keeps its main models closed",
    "gpt-oss-120b achieves near-parity with o4-mini on core reasoning benchmarks while running within 80GB of memory (per OpenAI) -- one of the best single-GPU frontier reasoning options available in the open-weight category",
    "gpt-oss-20b needs only 16GB of memory (runs on consumer RTX 4080 / Apple Silicon / similar) while delivering results similar to o3-mini on common benchmarks per OpenAI -- a uniquely strong edge-deployable reasoning model",
    "Permissive Apache 2.0 license. The only extra is a two-sentence usage policy on Hugging Face that asks you to follow the law, so commercial use is simple",
  ],
  cons: [
    "Released 2025-08-05 and not refreshed since -- by April 2026 DeepSeek V3.2, Qwen 3.5/3.6, GLM-5.1, and Granite 4 had already shipped later iterations. gpt-oss is still excellent but is no longer front-page hot",
    "No multimodal inputs -- text only. For vision or audio, pair with Qwen3.5-Omni, Llama 4 multimodal, or a separate vision model",
    "OpenAI has not published a follow-up chat/reasoning model (no gpt-oss-v2 or similar as of 2026-12-31 -- the newest gpt-oss repos on Hugging Face are the 2025 safeguard pair). Its main later open-weight release is OpenAI Privacy Filter (2026-04-22, Apache 2.0, 1.5B total / 50M active), a PII token classifier rather than a chat model",
    "gpt-oss-safeguard (2025-10-29 research preview, 120b and 20b) is not a general-purpose variant -- it is fine-tuned to classify content against a developer-supplied policy at inference time. For reasoning, chat, or agent work, use the base gpt-oss models",
    "A major host has moved on -- Together AI dropped gpt-oss-20b from its pay-per-token API in September 2026 and gpt-oss-120b on 2026-12-09",
  ],
  knownIssues: [
    {
      description: "Year-end check: nothing new for gpt-oss (2026-12-31). OpenAI's Hugging Face account shows no new open-weight chat or reasoning model. The newest repo there is still Privacy Filter, created in April 2026, and the newest gpt-oss repos are the safeguard pair from 2025. The gpt-oss-120b repo was last changed in August 2025 and still carries the Apache 2.0 license. Prices did not move either. OpenRouter lists gpt-oss-120b at $0.09 in and $0.36 out per million tokens, and gpt-oss-20b at $0.03 and $0.13. OpenRouter showed 19 hosted endpoints for gpt-oss-120b on this date. Together AI still lists both models as removed from its per-token API.",
      source: "Hugging Face API: OpenAI model list and openai/gpt-oss-120b; OpenRouter models API and gpt-oss-120b endpoints; Together AI docs: Deprecations -- all fetched 2026-12-31",
      date: "2026-12-31",
    },
    {
      description: "Together AI dropped gpt-oss-120b from its pay-per-token API (2026-12-09). It had already removed gpt-oss-20b on September 15, 2026. You can still run both on Together, but only on a dedicated endpoint that bills by the minute. If your app calls Together for gpt-oss, switch hosts or models. Other hosts still sell it per token: on December 14, 2026 OpenRouter listed more than a dozen for gpt-oss-120b, including Google, Amazon Bedrock and Groq. You can also run the weights yourself, and that does not depend on any host.",
      source: "Together AI docs: Deprecations (removed models table); OpenRouter API: openai/gpt-oss-120b endpoints -- fetched 2026-12-14",
      date: "2026-12-09",
    },
    {
      description: "Correction (2026-12-14): this page called gpt-oss the first open-weight release OpenAI ever made. That was wrong. OpenAI calls them 'our first open-weight language models since GPT-2', and it had also released Whisper and CLIP openly. The page also said the license comes with no usage policy. The Hugging Face repo does include a short one, which says that by using the model you agree to follow applicable law.",
      source: "OpenAI: Introducing gpt-oss; Hugging Face: openai/gpt-oss-120b USAGE_POLICY",
      date: "2026-12-14",
    },
    {
      description: "Initial community quantizations (Q4 and below) showed degradation on reasoning tasks versus higher-precision builds -- the MoE routing layers are sensitive to quantization. Q5/Q6 is the practical sweet spot for gpt-oss-120b community GGUF builds. Note that OpenAI ships the official weights natively quantized in MXFP4, so this applies to community re-quantizations, not the official release",
      source: "Reddit r/LocalLLaMA, Hugging Face discussions; OpenAI: Introducing gpt-oss (MXFP4)",
      date: "2025-09",
    },
    {
      description: "gpt-oss uses the o200k_harmony tokenizer, which OpenAI describes as a superset of the tokenizer used for o4-mini and GPT-4o and open-sourced alongside the models. Prompts should follow OpenAI's harmony response format (OpenAI publishes a harmony guide on the open-models hub)",
      source: "OpenAI: Introducing gpt-oss; OpenAI open-models hub",
      date: "2025-08",
    },
    {
      description: "Date correction (2026-11-02): earlier versions of this page said gpt-oss-safeguard shipped in 2026. OpenAI released it on 2025-10-29 as a research preview of open-weight reasoning models for safety classification (gpt-oss-safeguard-120b and gpt-oss-safeguard-20b), fine-tuned from gpt-oss and released under the same Apache 2.0 license",
      source: "OpenAI: Introducing gpt-oss-safeguard; OpenAI news RSS",
      date: "2025-10-29",
    },
  ],
  bestFor: "Developers who want OpenAI-brand open-weight reasoning models for self-hosting or fine-tuning. Particularly good for single-GPU deployments (gpt-oss-120b within 80GB) or edge-device reasoning (gpt-oss-20b on 16GB consumer GPUs / Apple Silicon). Also good as a reliable baseline when comparing newer open-weight releases.",
  notFor: "Anyone needing absolute bleeding-edge quality (DeepSeek V3.2 / V4, GLM-5.1, Qwen 3.6 were all stronger on most benchmarks by April 2026). Also not for multimodal use cases -- gpt-oss is text-only.",
  verdict: "gpt-oss is still a solid free baseline: a 120b reasoning model that fits on a single 80GB GPU, and a 20b model that fits in 16GB, both under Apache 2.0. But it is showing its age. OpenAI has not updated the models since August 2025, DeepSeek, GLM, and Qwen have all shipped stronger ones, and Together AI has stopped selling gpt-oss per token. Put it on your shortlist if you want to run a permissively licensed model on one GPU. If you want the best open model you can get today, look at newer releases first.",

  lastReviewedDate: "2026-12-31",
  dataSources: [
    { name: "Together AI docs: Deprecations (gpt-oss-120b removed 2026-12-09)", url: "https://docs.together.ai/docs/deprecations", dateAccessed: "2026-12-31" },
    { name: "Together AI pricing (gpt-oss no longer in the serverless table)", url: "https://www.together.ai/pricing", dateAccessed: "2026-12-31" },
    { name: "OpenRouter API: gpt-oss-120b endpoints (prices by host)", url: "https://openrouter.ai/api/v1/models/openai/gpt-oss-120b/endpoints", dateAccessed: "2026-12-31" },
    { name: "OpenRouter models API (gpt-oss list prices)", url: "https://openrouter.ai/api/v1/models", dateAccessed: "2026-12-31" },
    { name: "Hugging Face: openai/gpt-oss-120b model card", url: "https://huggingface.co/openai/gpt-oss-120b/raw/main/README.md", dateAccessed: "2026-12-31" },
    { name: "Hugging Face: openai/gpt-oss-120b USAGE_POLICY", url: "https://huggingface.co/openai/gpt-oss-120b/raw/main/USAGE_POLICY", dateAccessed: "2026-12-31" },
    { name: "Hugging Face: OpenAI model list (newest repos)", url: "https://huggingface.co/api/models?author=openai&sort=createdAt&direction=-1&limit=200", dateAccessed: "2026-12-31" },
    { name: "OpenAI: Introducing gpt-oss", url: "https://openai.com/index/introducing-gpt-oss/", dateAccessed: "2026-12-31" },
    { name: "OpenAI Open Models hub", url: "https://openai.com/open-models/", dateAccessed: "2026-12-31" },
    { name: "OpenAI: Introducing gpt-oss-safeguard (2025-10-29)", url: "https://openai.com/index/introducing-gpt-oss-safeguard/", dateAccessed: "2026-12-14" },
    { name: "OpenAI news RSS (gpt-oss, gpt-oss-safeguard, Privacy Filter dates)", url: "https://openai.com/news/rss.xml", dateAccessed: "2026-12-31" },
    { name: "Hugging Face: openai/privacy-filter model card", url: "https://huggingface.co/openai/privacy-filter/raw/main/README.md", dateAccessed: "2026-12-14" },
    { name: "Hugging Face: Welcome OpenAI gpt-oss", url: "https://huggingface.co/blog/welcome-openai-gpt-oss", dateAccessed: "2026-11-02" },
  ],
  affiliateUrl: "https://openai.com/open-models/",
  status: "active",
  systemRequirements: [
    {
      variant: "gpt-oss-120b (flagship reasoning)",
      min: "1× 80 GB GPU (H100 / A100) -- weights ship natively in MXFP4",
      max: "2× H100 for production serving",
      notes: "Apache 2.0 -- commercial use allowed. OpenAI: runs within 80GB of memory",
    },
    {
      variant: "gpt-oss-20b (edge reasoning)",
      min: "16 GB VRAM (RTX 4080) or 32 GB Apple Silicon unified memory",
      max: "1× A100 40 GB",
      notes: "OpenAI: requires only 16GB of memory; runs locally on a decent consumer setup",
    },
    {
      variant: "gpt-oss-safeguard (2025-10-29 research preview, 120b / 20b)",
      min: "Same as base (120b or 20b)",
      max: "Same as base",
      notes: "Safety classifier fine-tuned from gpt-oss: reads a developer-supplied policy at inference time and labels content against it. Not a general chat model",
    },
  ],
  metaTitle: "gpt-oss Review 2026: OpenAI's Free Open-Weight Models",
  metaDescription: "gpt-oss review: OpenAI's Apache 2.0 open-weight models. The 120b runs within 80GB, the 20b in 16GB. Host prices, limits, and which host just dropped it.",
};
