import { ToolReview } from "@/lib/types";

export const jamba: ToolReview = {
  slug: "jamba",
  name: "AI21 Jamba2",
  tagline: "AI21 Labs' hybrid SSM-Transformer open-weight family. Jamba2 (2026-01-08) comes in a 3B dense size and a Mini MoE with 12B active / 52B total parameters, under Apache 2.0 with 256K context. AI21's API serves Jamba2 Mini as jamba-mini at $0.20 / $0.40 per 1M tokens, while AI21 itself now sells post-training services and launched its AI21 Platform for that work on 2026-12-16.",
  category: "ai-local-models",
  url: "https://www.ai21.com/blog/introducing-jamba2/",

  scores: {
    easeOfUse: 6.5,
    outputQuality: 8,
    value: 9,
    features: 8.5,
    overall: 8.0,
  },

  hasFreeTier: true,
  pricing: [
    {
      plan: "Self-hosted (Apache 2.0)",
      price: "$0",
      features: [
        "Apache 2.0 license, unrestricted commercial use",
        "Weights on Hugging Face (ai21labs/AI21-Jamba2-Mini)",
        "Two sizes: Jamba2 3B dense + Jamba2 Mini MoE (12B active / 52B total)",
        "256K context natively supported",
      ],
    },
    {
      plan: "AI21 API",
      price: "$0.20 / $0.40",
      period: "per 1M tokens (Jamba Mini input / output)",
      features: [
        "Jamba Mini: $0.20 input / $0.40 output per 1M tokens",
        "Jamba Large: $2 input / $8 output per 1M tokens",
        "Free trial: $10 credits for 7 days, no credit card needed",
        "Custom plan: volume discounts, premium rate limits, private cloud hosting",
        "AI21 docs: jamba-mini points to Jamba2 Mini (jamba-mini-2-2026-01)",
        "AI21 docs: jamba-large points to Jamba Large 1.7 (398B, 94B active); Jamba2 3B has no API endpoint",
      ],
    },
  ],

  pros: [
    "Hybrid SSM-Transformer (Mamba-style) architecture is one of only two serious open-weight hybrid families in 2026, alongside IBM Granite 4. The memory-per-token efficiency at 256K context is materially better than pure transformers at similar scale -- critical for long-document / codebase / RAG workflows",
    "Jamba2 3B dense runs realistically on iPhone / Android / Apple Silicon laptops -- genuine edge-deployable reasoning without the quality collapse that smaller dense transformers often show. Pairs well with on-device RAG pipelines",
    "Jamba2 Mini MoE (52B total, 12B active) delivers competitive quality at consumer-GPU (24GB VRAM) deployment costs. A strong mid-tier option for teams that don't have H100 infrastructure",
    "AI21 Labs is an established Israeli research lab, and Jamba2 is the second generation of the family rather than a one-off release. AI21's paid API serves Jamba2 Mini as jamba-mini, next to Jamba Large 1.7",
  ],
  cons: [
    "AI21's focus has moved to post-training services: its homepage sells lab-as-a-service model training and does not mention Jamba, and the newest ai21labs Hugging Face repos date to 2026-01-06, so future Jamba releases are uncertain",
    "AI21 ecosystem is smaller than Qwen, Llama, or DeepSeek -- fewer third-party fine-tunes, Ollama/llama.cpp support is improving but lags. If your tooling is rigidly locked to pure-transformer pipelines, Jamba's hybrid SSM layers will require runtime work",
    "Absolute quality is not frontier-tier -- Jamba2 Mini at 52B total does not match DeepSeek V3.2, GLM-5.1, or Qwen 3.6 on mainstream reasoning benchmarks. Its win is efficiency and edge-deployability, not peak scores",
    "Mid-trained on 500B tokens (vs trillions for top open-weight models) -- this is reflected in general-knowledge breadth and multilingual coverage. English is strong; some other languages are thinner",
    "AI21's brand recognition in the open-weight community is weaker than major competitors -- a lot of developers haven't tried Jamba because they haven't heard of AI21. That's a marketing gap, not a quality gap, but it affects adoption velocity",
  ],
  knownIssues: [
    {
      description: "AI21 Platform launched, and still no Jamba news (2026-12-16). AI21 introduced the AI21 Platform, which it calls 'the frontier platform for post-training'. AI21 researchers train a custom model with your team inside it, and your team keeps the weights, datasets, eval suite and training recipe. The post does not mention Jamba. Neither do the three later posts, two on AI21's Harness Optimizer (December 17) and one on a training fix called Frozen Dither (December 22). Jamba prices were unchanged on 2026-12-28 at $0.2 / $0.4 per 1M tokens for Jamba Mini and $2 / $8 for Jamba Large. The docs still point jamba-mini to Jamba2 Mini and jamba-large to Jamba Large 1.7. No new ai21labs weights have appeared since 2026-01-06.",
      source: "ai21.com/blog/ai21-post-training-platform (datePublished 2026-12-16) + ai21.com/blog (posts dated 2026-12-17 and 2026-12-22) + ai21.com/pricing + docs.ai21.com/docs/jamba-foundation-models.md + huggingface.co/api/models?author=ai21labs -- fetched 2026-12-28",
      date: "2026-12-16",
    },
    {
      description: "Still no Jamba news, and the API version question is answered (checked 2026-12-10). AI21's docs say the jamba-mini endpoint points to jamba-mini-2-2026-01, which is Jamba2 Mini. The jamba-large endpoint still points to Jamba Large 1.7 from July 2025, a 398B model with 94B active parameters. Jamba2 3B has no API endpoint. Prices are unchanged at $0.2 / $0.4 per 1M tokens for Jamba Mini and $2 / $8 for Jamba Large. AI21's four blog posts from 2026-11-02 to 2026-12-01 cover post-training on NVIDIA Nemotron and a Python agent library called Teel. None mention Jamba. No new ai21labs weights have appeared since 2026-01-06.",
      source: "docs.ai21.com/docs/jamba-foundation-models (Model Details and API Versioning) + ai21.com/pricing + ai21.com/blog (posts dated 2026-11-02, 11-04, 11-05, 12-01) + huggingface.co/api/models?author=ai21labs -- fetched 2026-12-10",
      date: "2026-12-10",
    },
    {
      description: "AI21 pivot to post-training: the ai21.com homepage, now titled Post-training for specialized intelligence, leads with lab-as-a-service model training and does not mention Jamba. On 2026-10-15 AI21 announced post-training specialized models on NVIDIA Nemotron 3.5 Super VL with Gong, Deel and Alice. Jamba Mini and Jamba Large are still priced on ai21.com/pricing, and no Jamba weights newer than 2026-01-06 are on Hugging Face",
      source: "ai21.com homepage and blog (2026-10-15), ai21.com/pricing, Hugging Face ai21labs",
      date: "2026-10-15",
    },
    {
      description: "API model version unclear: AI21's pricing page lists Jamba Mini at $0.20 / $0.40 and Jamba Large at $2 / $8 per 1M tokens without stating whether these are Jamba2 or earlier Jamba models. Answered on 2026-12-10 from AI21's docs: Jamba Mini is Jamba2, and Jamba Large is still version 1.7",
      source: "ai21.com/pricing",
      date: "2026-10-29",
    },
    {
      description: "SSM / Mamba-hybrid layers need compatible runtimes. Ollama support was added post-launch but has had intermittent issues with the hybrid attention-SSM attention switching -- check the latest Ollama release notes before deploying",
      source: "Hugging Face discussions, Ollama release notes",
      date: "2026-01",
    },
    {
      description: "Jamba2 3B is genuinely small and appropriate for edge, but users coming from 7B-14B dense models often report needing different prompting patterns (more explicit instructions, shorter CoT) to match their previous quality expectations",
      source: "Reddit r/LocalLLaMA",
      date: "2026-02",
    },
  ],
  bestFor: "Developers building long-context RAG systems (256K context with manageable memory is the sweet spot), mobile/edge deployments where Jamba2 3B's hybrid efficiency shines, and teams that want to experiment with non-transformer architectures while staying in Apache-2.0 territory. Also good for Israeli + EU enterprise procurement where AI21's geography / GDPR posture matters.",
  notFor: "Absolute peak-quality use cases where DeepSeek, GLM, or Qwen score higher. Also not for teams unwilling to deal with hybrid SSM-Transformer runtime quirks in their inference stack. And not ideal for heavy multilingual use cases -- Jamba is English-first.",
  verdict: "AI21 Jamba2 (January 2026) is the strongest pure-play hybrid SSM-Transformer open-weight release in 2026 outside of IBM Granite 4, and one of the few open-weight options where the 3B-dense variant is genuinely deployable on phones and laptops without major quality compromise. The architectural efficiency at 256K context is real and matters for long-document workflows. Absolute benchmarks lag the top Chinese models at comparable sizes, so pick Jamba for its architecture and edge story, not for peak score chasing. Factor in AI21's 2026 shift toward post-training services, which leaves Jamba's roadmap uncertain.",

  lastReviewedDate: "2026-12-28",
  dataSources: [
    { name: "AI21 blog: Announcing the AI21 Platform for frontier-level specialized intelligence (2026-12-16; no Jamba mention)", url: "https://www.ai21.com/blog/ai21-post-training-platform/", dateAccessed: "2026-12-28" },
    { name: "Hugging Face API: ai21labs models by creation date (newest repos 2026-01-06)", url: "https://huggingface.co/api/models?author=ai21labs&sort=createdAt&direction=-1&limit=10", dateAccessed: "2026-12-28" },
    { name: "AI21 docs: Jamba models (jamba-mini points to jamba-mini-2-2026-01; jamba-large to 1.7)", url: "https://docs.ai21.com/docs/jamba-foundation-models.md", dateAccessed: "2026-12-28" },
    { name: "AI21 docs: Model availability by platform", url: "https://docs.ai21.com/docs/model-availability-across-platforms.md", dateAccessed: "2026-12-10" },
    { name: "AI21 blog index (newest post Dec 22, 2026)", url: "https://www.ai21.com/blog/", dateAccessed: "2026-12-28" },
    { name: "AI21 homepage (post-training focus)", url: "https://www.ai21.com/", dateAccessed: "2026-12-28" },
    { name: "AI21 pricing (Jamba Mini $0.2 / $0.4, Jamba Large $2 / $8 per 1M tokens)", url: "https://www.ai21.com/pricing/", dateAccessed: "2026-12-28" },
    { name: "AI21 blog: Partners with Gong, Deel and Alice to post-train on Nemotron 3.5 Super VL (2026-10-15)", url: "https://www.ai21.com/blog/ai21-post-trains-nvidia-nemotron-35-super-vl/", dateAccessed: "2026-10-29" },
    { name: "Hugging Face: ai21labs", url: "https://huggingface.co/ai21labs", dateAccessed: "2026-10-29" },
    { name: "AI21: Introducing Jamba2", url: "https://www.ai21.com/blog/introducing-jamba2/", dateAccessed: "2026-12-28" },
    { name: "Hugging Face: AI21-Jamba2-Mini", url: "https://huggingface.co/ai21labs/AI21-Jamba2-Mini", dateAccessed: "2026-04-17" },
  ],
  affiliateUrl: "https://www.ai21.com/blog/introducing-jamba2/",
  status: "active",
  systemRequirements: [
    {
      variant: "Jamba2 3B dense",
      min: "2-4 GB VRAM Q4 (phones, laptops, Apple Silicon)",
      max: "12 GB VRAM FP16",
      notes: "Apache 2.0. Edge-deployable",
    },
    {
      variant: "Jamba2 Mini MoE (52B total / 12B active)",
      min: "16 GB VRAM Q4 (RTX 4080 / 4090)",
      max: "1× A100 80 GB FP16",
      notes: "Hybrid SSM-Transformer. Memory-efficient at 256K context",
    },
  ],
  metaTitle: "AI21 Jamba2 Review 2026: Hybrid SSM-Transformer, 3B Edge + 52B MoE",
  metaDescription: "AI21 Jamba2 review (Jan 2026). Hybrid SSM-Transformer open-weight family. 3B dense runs on phones, Mini MoE 12B/52B on consumer GPUs. Apache 2.0, 256K context.",
};
