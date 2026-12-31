import { ToolReview } from "@/lib/types";

export const codestral: ToolReview = {
  slug: "codestral",
  name: "Codestral (Mistral)",
  tagline: "**Mistral is retiring Codestral, its code-completion model: the API removal date is December 31, 2026, and no replacement is listed.** Until then codestral-2508 costs $0.30 in / $0.90 out per 1M tokens. Two older Codestral models from 2024 can still be downloaded from Hugging Face.",
  category: "ai-code-assistants",
  url: "https://docs.mistral.ai/models/codestral-25-08",

  scores: {
    easeOfUse: 6,
    outputQuality: 8,
    value: 7,
    features: 7,
    overall: 7.0,
  },

  hasFreeTier: true,
  pricing: [
    {
      plan: "Codestral 25.08 API (codestral-2508) -- until December 31, 2026",
      price: "$0.30 / $0.90",
      period: "per 1M tokens (input/output)",
      features: [
        "Mistral lists a retirement date of 2026-12-31 and no replacement model",
        "Cached input $0.03 per 1M tokens (OpenRouter listing, with Mistral as the host)",
        "128k context window",
        "Built for fill-in-the-middle (FIM) and code generation; function calling and structured outputs supported",
        "Mistral labels it Premier (proprietary model, no downloadable weights)",
      ],
    },
    {
      plan: "Enterprise self-deployment",
      price: "Contact sales",
      features: [
        "Mistral's coding page still offers Codestral on-prem, in a VPC, or in a dedicated cloud (checked 2026-12-14)",
        "The API retirement notice does not say what happens to private deployments, so ask Mistral before you sign",
      ],
    },
    {
      plan: "Open weights: Codestral Mamba 7B (2024, Apache 2.0)",
      price: "$0",
      features: [
        "7B model on Hugging Face (mistralai/Mamba-Codestral-7B-v0.1)",
        "Apache 2.0 license, so commercial use is allowed",
        "Uses the Mamba2 design instead of a Transformer",
        "Old: released 2024-07-16, and its API version was retired 2025-06-06",
      ],
    },
    {
      plan: "Open weights: Codestral-22B-v0.1 (2024, MNPL)",
      price: "$0",
      features: [
        "22B model on Hugging Face (mistralai/Codestral-22B-v0.1)",
        "Mistral AI Non-Production License -- testing, research, personal, or evaluation use in non-production environments only",
        "No commercial or hosted-service use under MNPL",
        "Older than Codestral 25.08; the API version of it (codestral-2405) was retired 2025-06-16",
      ],
    },
    {
      plan: "Self-hosted hardware (22B v0.1 weights)",
      price: "Hardware only",
      features: [
        "Min: 48 GB VRAM (1x RTX 6000 Ada or 2x RTX 3090 with tensor parallelism)",
        "Mid: 1x H100 80GB for throughput",
        "Max: 2x H100 for batched serving + low latency",
        "Quantized (GGUF Q4_K_M) runs on a 24GB card for experimentation",
      ],
    },
  ],

  pros: [
    "Purpose-built for IDE autocomplete -- Mistral positions Codestral for 'low-latency, high-frequency tasks such as fill-in-the-middle (FIM) and code generation', which general-purpose chat models are not tuned for",
    "Codestral 25.08 brought measurable upgrades over prior versions per Mistral: +30% accepted completions, +10% more retained code after suggestion, and 50% fewer runaway generations in live IDE usage",
    "Cheap while it lasts -- $0.30 input / $0.90 output per 1M tokens, with cached input at $0.03, until the API removal date of 2026-12-31",
    "Mistral still markets Codestral for private deployment -- on-prem, in a VPC, or in a dedicated cloud -- which suits regulated teams that want an EU vendor",
  ],
  cons: [
    "The API model goes away on 2026-12-31 and Mistral names no replacement. No other current model on Mistral's models page lists fill-in-the-middle support, so autocomplete tools built on Codestral will need a different vendor or an older open model",
    "Codestral 25.08 is proprietary, so you cannot keep a copy. The downloadable Codestral models both date from 2024: the 22B v0.1 bars commercial production use, while Codestral Mamba 7B allows it under Apache 2.0",
    "A completion model, not a frontier coding agent -- it trails frontier closed models from Anthropic, OpenAI, and Google on complex multi-file reasoning and agentic coding",
    "No multimodal or tool-execution workflow baked in -- if your workflow needs screenshot-to-code or terminal tool execution, Claude Code, Cursor, or Devin cover that ground better",
    "Benchmark transparency could be stronger -- Mistral reports its own completion metrics, but third-party SWE-bench or LiveCodeBench verification is thinner than for DeepSeek, Qwen Coder, or the frontier models",
    "Short notice -- Mistral's policy page lists six months' notice for generally available models, but Codestral's two dates are one month apart. Earlier versions went the same way: codestral-2405 was retired on 2025-06-16 and codestral-2501 on 2025-11-30",
  ],
  knownIssues: [
    {
      description: "The Codestral retirement date has arrived. Mistral's model catalogue lists Codestral 25.08 with a retirement time of 12:00 UTC on December 31, 2026 and no replacement. When we checked later that day, the model page still said 'This model is deprecated since November 30, 2026', and the catalogue had not yet relabelled it as retired. We could not test the API ourselves. If your editor still calls codestral-latest or codestral-2508, expect those calls to fail from now on and move to another completion model. Codestral Embed is a separate model and is still listed as generally available.",
      source: "Mistral docs: Models overview (catalogue entry codestral-25-08: status deprecated, retiredAt 2026-12-31T12:00:00Z, replacedBy null; codestral-embed-25-05: ga) and the Codestral model page -- fetched 2026-12-31",
      date: "2026-12-31",
    },
    {
      description: "Mistral 5 is not a drop-in replacement for Codestral (2026-12-17). Mistral released two cheap new models, Mistral 5 Nano and Mistral 5 Flash, two weeks before the Codestral API ends. Both can write code, and Nano costs less than Codestral at $0.105 / $0.30 per 1M tokens. But their docs pages do not list fill-in-the-middle, the feature that lets an editor complete code in the middle of a line. We checked the retirement table again on December 21. It still gives December 31, 2026 as the last day and still names no replacement.",
      source: "Mistral docs: Mistral 5 Nano and Mistral 5 Flash model pages (feature lists), Models page (deprecated and retired models table), API pricing; Mistral (mistral.ai/news/mistral-5/, 2026-12-17) -- fetched 2026-12-21",
      date: "2026-12-17",
    },
    {
      description: "Mistral has set a retirement date for Codestral (2026-11-30). Its models page marks Codestral 25.08 as deprecated since November 30, 2026, and says it will be retired on December 31, 2026. That covers both codestral-2508 and codestral-latest. The page lists no alternative. Under Mistral's policy, calls to a retired model either go to the listed alternative or fail with an error, so plan for errors in January. The Mistral pricing page suggests Mistral Large 4 for most coding, but that is a general model without fill-in-the-middle support. Codestral Embed, the code search model, is not affected.",
      source: "Mistral docs: Models (Deprecated & retired models table), Codestral model page, Model lifecycle policy; mistral.ai/pricing -- fetched 2026-12-14",
      date: "2026-11-30",
    },
    {
      description: "Correction (2026-12-14): this page said the 22B v0.1 model was the only Codestral you can download. Mistral also published Codestral Mamba 7B on 2024-07-16. Its weights are still on Hugging Face under Apache 2.0, which allows commercial use. It is an old 7B model, so test it before you rely on it.",
      source: "Hugging Face: mistralai/Mamba-Codestral-7B-v0.1 model card; Mistral Legal Center (release and retirement dates)",
      date: "2026-12-14",
    },
    {
      description: "Correction (2026-11-02): from 2026-04-18 this page described a 'Codestral 2' released under Apache 2.0. That claim came from aggregator sites. No Mistral source shows a Codestral 2: not the news feed, the models page, the pricing page, or the Hugging Face account. We checked again on 2026-12-14 and still found none. The value score was lowered from 9 to 7 on 2026-11-02 because of this error.",
      source: "Mistral news RSS, docs.mistral.ai/models, docs.mistral.ai/inference/pricing, huggingface.co/mistralai",
      date: "2026-11-02",
    },
    {
      description: "Retired API versions: Mistral deprecated codestral-2501 on 2025-11-06 and retired it on 2025-11-30; codestral-2405 was deprecated on 2024-12-02 and retired on 2025-06-16. The docs list Codestral (25.08) as the alternative for both",
      source: "Mistral docs: Deprecated & retired models",
      date: "2025-11-30",
    },
    {
      description: "Codestral-22B-v0.1 weights on Hugging Face remain under the Mistral AI Non-Production License (license_name: mnpl), which limits use to testing, research, personal, or evaluation purposes in non-production environments and forbids supplying the model in a commercial activity, including hosted services. For Mistral coding weights you can use commercially, look at Devstral Small 2 (24B, Apache 2.0) or the older Codestral Mamba 7B",
      source: "Hugging Face model cards: mistralai/Codestral-22B-v0.1, mistralai/Devstral-Small-2-24B-Instruct-2512; mistral.ai MNPL-0.1",
      date: "2026-11-02",
    },
    {
      description: "EU-hosted API infrastructure can have higher latency than US-based DeepSeek or GitHub Copilot backends for North American developers",
      source: "Developer reports on Mistral Discord",
      date: "2026-04",
    },
  ],
  bestFor: "Teams already calling codestral-2508 that need to know how long they have: until December 31, 2026. Also companies that want to ask Mistral about a private Codestral deployment, and hobbyists who want to run one of the two older open models.",
  notFor: "New projects. The API model has an end date and no named successor, so do not build autocomplete on it now. It is also not for complex multi-file work, where coding agents such as Claude Code, Cursor, or Devin do better.",
  verdict: "Codestral was a good, cheap autocomplete model: fast, tuned for fill-in-the-middle, and $0.30 / $0.90 per 1M tokens. But Mistral has given the API a retirement date of December 31, 2026 and lists no replacement, so we no longer suggest starting with it. If you use it today, pick a new completion model before the new year. The new Mistral 5 Nano is cheaper, but its docs do not list fill-in-the-middle, so test it before you count on it for autocomplete. If you need a private deployment, ask Mistral what support looks like after that date. If you want Mistral coding weights you can keep, Devstral Small 2 (24B, Apache 2.0) is newer than either open Codestral model.",

  lastReviewedDate: "2026-12-31",
  dataSources: [
    { name: "Mistral docs: Models overview (Codestral 25.08 retiredAt 2026-12-31 12:00 UTC, no replacement)", url: "https://docs.mistral.ai/getting-started/models/models_overview/", dateAccessed: "2026-12-31" },
    { name: "Mistral docs: Codestral model page (still reads deprecated since November 30, 2026 on the retirement date)", url: "https://docs.mistral.ai/models/codestral-25-08", dateAccessed: "2026-12-31" },
    { name: "Mistral: Mistral 5. Nano and Flash (2026-12-17)", url: "https://mistral.ai/news/mistral-5/", dateAccessed: "2026-12-21" },
    { name: "Mistral docs: API pricing (Mistral 5 Nano $0.105 / $0.30)", url: "https://docs.mistral.ai/inference/pricing", dateAccessed: "2026-12-21" },
    { name: "Mistral docs: Models overview, re-checked (retires Dec 31, 2026, no alternative)", url: "https://docs.mistral.ai/models", dateAccessed: "2026-12-21" },
    { name: "Mistral docs: Codestral 25.08 model page, re-checked", url: "https://docs.mistral.ai/models/codestral-25-08", dateAccessed: "2026-12-21" },
    { name: "Mistral docs: Mistral 5 Nano model page (no fill-in-the-middle listed)", url: "https://docs.mistral.ai/models/mistral-5-nano", dateAccessed: "2026-12-21" },
    { name: "Mistral docs: Mistral 5 Flash model page (no fill-in-the-middle listed)", url: "https://docs.mistral.ai/models/mistral-5-flash", dateAccessed: "2026-12-21" },
    { name: "Mistral docs: Codestral 25.08 model page (deprecation notice)", url: "https://docs.mistral.ai/models/codestral-25-08", dateAccessed: "2026-12-14" },
    { name: "Mistral docs: Models overview (incl. deprecated & retired models table)", url: "https://docs.mistral.ai/models", dateAccessed: "2026-12-14" },
    { name: "Mistral docs: Model lifecycle policy", url: "https://docs.mistral.ai/inference/model-lifecycle", dateAccessed: "2026-12-14" },
    { name: "Mistral docs: API pricing (Codestral no longer listed)", url: "https://docs.mistral.ai/inference/pricing", dateAccessed: "2026-12-14" },
    { name: "Mistral pricing page (FAQ: which model to use)", url: "https://mistral.ai/pricing", dateAccessed: "2026-12-14" },
    { name: "Mistral: enterprise coding page", url: "https://mistral.ai/solutions/coding", dateAccessed: "2026-12-14" },
    { name: "Mistral Legal Center: Codestral family release and retirement dates", url: "https://legal.mistral.ai/ai-governance/models/codestral", dateAccessed: "2026-12-14" },
    { name: "OpenRouter API: codestral-2508 endpoints (cached input price)", url: "https://openrouter.ai/api/v1/models/mistralai/codestral-2508/endpoints", dateAccessed: "2026-12-14" },
    { name: "Mistral: Announcing Codestral 25.08 (2025-07-30)", url: "https://mistral.ai/news/codestral-25-08/", dateAccessed: "2026-12-14" },
    { name: "Mistral news RSS", url: "https://mistral.ai/news/rss", dateAccessed: "2026-12-14" },
    { name: "Hugging Face: mistralai/Mamba-Codestral-7B-v0.1 model card", url: "https://huggingface.co/mistralai/Mamba-Codestral-7B-v0.1/raw/main/README.md", dateAccessed: "2026-12-14" },
    { name: "Hugging Face: mistralai/Codestral-22B-v0.1 model card", url: "https://huggingface.co/mistralai/Codestral-22B-v0.1/raw/main/README.md", dateAccessed: "2026-12-14" },
    { name: "Hugging Face: mistralai/Devstral-Small-2-24B-Instruct-2512 model card", url: "https://huggingface.co/mistralai/Devstral-Small-2-24B-Instruct-2512/raw/main/README.md", dateAccessed: "2026-12-14" },
    { name: "Mistral AI Non-Production License (MNPL-0.1)", url: "https://mistral.ai/licences/MNPL-0.1.md", dateAccessed: "2026-12-14" },
  ],
  affiliateUrl: "https://mistral.ai",
  status: "active",
  systemRequirements: [
    {
      variant: "Codestral-22B-v0.1 (2024 open weights, Mistral Non-Production License)",
      min: "48 GB VRAM -- 1x RTX 6000 Ada or 2x RTX 3090 tensor parallel (or quantized GGUF Q4_K_M on a 24GB card)",
      max: "1x H100 80GB for FP16 throughput; 2x H100 for batched serving",
      notes: "Non-production license: testing, research, personal, or evaluation use only. Codestral 25.08 has no downloadable weights (API or enterprise deployment only).",
    },
  ],
  metaTitle: "Codestral Review 2026: API Ends December 31",
  metaDescription: "Mistral is retiring Codestral 25.08 on December 31, 2026, with no replacement listed. Current price: $0.30/$0.90 per 1M tokens. What to do next.",
};
