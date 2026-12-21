import { ToolReview } from "@/lib/types";

export const olmo: ToolReview = {
  slug: "olmo",
  name: "Olmo 3 / 3.1 (Ai2)",
  tagline: "**Researchers can now apply for early access to the next Olmo, a 72.6B mixture-of-experts model. Ai2 expects to release it to everyone around February 15, 2027.** For now, Olmo 3 and 3.1 (7B and 32B) remain the main release. They are fully open: the weights use Apache 2.0, and the training data, checkpoints, and code are public too.",
  category: "ai-local-models",
  url: "https://allenai.org/olmo",

  scores: {
    easeOfUse: 6,
    outputQuality: 8,
    value: 9.5,
    features: 8,
    overall: 7.9,
  },

  hasFreeTier: true,
  pricing: [
    {
      plan: "Self-hosted (Apache 2.0 + fully open data)",
      price: "$0",
      features: [
        "Apache 2.0 license on weights (Olmo 3, Olmo 3.1, Olmo Hybrid, Olmicro)",
        "Training data fully open -- Dolma 3 (~9.3T-token pool; 5.9T-token Dolma 3 Mix used for pretraining)",
        "Checkpoints published for each major training stage (base, mid-training, long-context, post-training)",
        "Training code, logs, and technical report published",
        "Variants: Base, Think (reasoning), Instruct (chat), plus RL Zero 7B checkpoints (RL directly from the base model)",
        "Olmicro (2026-11-30): five small base models from 275M to 2.7B for research on modest hardware",
      ],
    },
    {
      plan: "API via Ai2 inference partner",
      price: "Usage-based",
      period: "per 1M tokens",
      features: [
        "Ai2 links Cirrascale's Ai2 Model Endpoints from allenai.org/olmo (account sign-in required to see pricing)",
        "OpenRouter has no active host for any Olmo 3 / 3.1 model (checked 2026-12-14)",
        "Primary distribution is self-hosted via Hugging Face; Ai2 Playground for chat",
      ],
    },
  ],

  pros: [
    "FULLY OPEN is a different category than 'open weights.' Olmo 3 publishes not just weights but the complete training data (Dolma 3), checkpoints from each major training stage, training code and logs, and research papers. That level of openness is irreproducible by Llama / Qwen / DeepSeek / Granite / Gemma, none of which publish the training corpus",
    "Olmo 3-Think 32B narrows the gap to Qwen 3 32B on Ai2's reasoning suite while training on roughly 6x fewer tokens, and the Olmo 3.1 Think 32B refresh (an extra 21 days of RL on 224 GPUs) adds 5+ points on AIME and 20+ points on IFBench per Ai2 -- evidence that AI2's data curation is genuinely competitive at a fraction of the compute budget",
    "Four-path release (Base, Think, Instruct, RL Zero) means AI2 ships matched models for pretraining research, reasoning, chat, and RL-from-base experimentation -- the RL Zero checkpoints (math, code, instruction following, general chat; refreshed in 3.1 for code and math) are rare and valuable for RLVR research",
    "Olmo Hybrid 7B (2026-03-05) mixes transformer attention with Gated DeltaNet linear-RNN layers and, per Ai2, reaches the same MMLU accuracy as Olmo 3 using 49% fewer tokens -- a fully open, controlled comparison of hybrid versus pure-transformer scaling",
    "Olmicro (2026-11-30) brings the same openness to small hardware -- five base models from 275M to 2.7B parameters with a 64K context and 1,707 saved training checkpoints. Ai2 says the 2.7B model is practical for long documents on laptops and consumer GPUs",
    "Non-profit research institution (AI2 = Allen Institute for AI, founded by Paul Allen) publishing at frontier scale is a durable check against the 'only for-profit labs can reach frontier' narrative. Real ecosystem importance beyond any individual model's scores",
  ],
  cons: [
    "Absolute quality is not frontier-competitive for its size -- Olmo 3-Think 32B is strong but DeepSeek, Qwen 3.6, GLM-5.1, and Llama 4 all outscore it at comparable sizes on mainstream benchmarks. The value is in openness + research utility, not in beating the leaderboards",
    "Research audience primarily -- AI2 is optimizing for reproducibility and science, not for consumer or production ergonomics. Fine-tuning toolkits and deployment recipes are less polished than what you get with Qwen or Llama",
    "Hosted API access is thin -- OpenRouter had no active host for Olmo 3 / 3.1 on 2026-12-14, and Ai2's linked Cirrascale endpoints require an account. Plan on self-hosting",
    "The main models are about a year old. Olmo 3 and 3.1 date from November and December 2025, and Ai2 expects to release the next Olmo around February 15, 2027",
  ],
  knownIssues: [
    {
      description: "Researchers can apply to test the next Olmo early (2026-12-15). Ai2 created a Hugging Face page for Olmo-Research-Preview-72B-A4B-Base on December 15. The files are locked. You fill in a form at allenai.org, and Ai2 reviews each request by hand. The terms allow only non-commercial research, such as testing and safety work. You may not share the model, its outputs or your results until the public release. Ai2 expects that release on or around February 15, 2027, but it says the date could move. This is a raw base model, not a chatbot. The preview does not use the Apache 2.0 license that Olmo 3 has.",
      source: "Hugging Face API for allenai/Olmo-Research-Preview-72B-A4B-Base (createdAt 2026-12-15, manual gating, license olmo-research-preview, terms of access text) -- fetched 2026-12-21",
      date: "2026-12-15",
    },
    {
      description: "Ai2 gave a first look at the next Olmo (2026-12-10). It is a mixture-of-experts model with 72.6 billion total parameters, but only 4.1 billion work on each token. Ai2 and Google Cloud trained it on 14 trillion tokens in 17.8 days. Ai2 says early tests put it level with or ahead of Olmo 3 32B, using roughly 70% less training compute. You cannot download it yet. Training is still being finished, and Ai2 is targeting an early 2027 release. Researchers can ask for early access to checkpoints for noncommercial work.",
      source: "Ai2: Training the next Olmo with Google Cloud TPUs (allenai.org/blog/google-cloud-neurips, dated December 10, 2026)",
      date: "2026-12-10",
    },
    {
      description: "Ai2 released Olmicro, a set of five small base models (2026-11-30). They run from 275 million to 2.7 billion parameters, handle up to 64K tokens, and use Apache 2.0. The training data, code, and 1,707 checkpoints are public. Ai2 says the 2.7B model scores 56.5 on its OlmoBaseEval test, close to SmolLM3 3B at 56.7, with less than half the training tokens. These are research models. They have no chat or safety training, so do not use them as a ready-made assistant.",
      source: "Ai2: Introducing Olmicro (allenai.org/blog/olmicro, dated November 30, 2026); huggingface.co/allenai/olmicro-2.7b-base",
      date: "2026-11-30",
    },
    {
      description: "Olmo 3's value proposition is research transparency, not peak benchmark performance. If you are choosing an open-weight model purely on MMLU / GPQA / SWE-Bench scores, Olmo will not top the list -- DeepSeek / GLM / Qwen are stronger there. Olmo earns its place when reproducibility, training-corpus transparency, or RL Zero research matters",
      source: "AI2 Olmo 3 technical report, Interconnects analysis",
      date: "2025-11",
    },
    {
      description: "Dolma 3 is large -- Ai2 describes a ~9.3-trillion-token pool, a 5.9-trillion-token pretraining mix (Dolma 3 Mix), a 100B-token mid-training mix (Dolmino, sampled from a ~2.2T-token pool) and a ~50B-token long-context mix (Longmino). Serious reproducibility work requires significant storage + compute; most downstream users will fine-tune from Olmo's published checkpoints rather than re-train from raw data",
      source: "Ai2: Olmo 3 announcement (allenai.org/blog/olmo3)",
      date: "2025-11",
    },
    {
      description: "Wording correction (2026-11-02): earlier versions of this page said Olmo 3-Think 32B 'matches' Qwen3-32B-Thinking, that checkpoints are published 'at every training step', and that the Dolma corpus is '~3TB'. Ai2's own wording is 'narrowing the gap to ... Qwen 3 32B ... while training on roughly 6x fewer tokens' and 'checkpoints from each major training milestone', and it sizes Dolma 3 in tokens (~9.3T pool, 5.9T mix)",
      source: "Ai2: Olmo 3 announcement (allenai.org/blog/olmo3)",
      date: "2026-11-02",
    },
    {
      description: "You cannot call Olmo 3 or 3.1 through OpenRouter right now. It has pages for four Olmo models, but none had an active host on 2026-11-02 or on 2026-12-14. Ai2's Olmo page links to Cirrascale's Ai2 Model Endpoints instead, which need an account",
      source: "OpenRouter API (models/{id}/endpoints), allenai.org/olmo",
      date: "2026-12-14",
    },
  ],
  bestFor: "AI researchers doing reproducibility work, training-data studies, instruction-tuning research, or RL Zero (RL straight from the base model) experimentation. Also valuable for academic institutions and non-profits that want to use an open-weight model whose provenance is fully auditable. Good as a teaching / learning model where inspecting checkpoints matters.",
  notFor: "Production deployments chasing absolute quality -- DeepSeek V3.2, GLM-5.1, Qwen 3.6, or Llama 4 score higher on mainstream benchmarks. Also not ideal for teams that need a rich community ecosystem, many third-party fine-tunes, or a ready hosted API.",
  verdict: "Olmo 3 (November 2025, refreshed as Olmo 3.1 in December 2025) remains the reference fully-open release for the research community, even though it does not top the mainstream benchmarks. AI2's commitment to publishing weights + data + stage checkpoints + logs is irreproducible by for-profit labs, and the fact that a non-profit research institution can ship 32B-scale reasoning models at all is a structurally important counterweight to Big Lab concentration. Olmo Hybrid 7B adds a fully open testbed for hybrid architectures, and Olmicro does the same for small models. For research and educational use, Olmo is the default. For production use, pick based on quality tier -- Olmo is competitive but not leading at its size, and hosted access is limited. If you can wait, Ai2 expects to release the next Olmo around February 15, 2027.",

  lastReviewedDate: "2026-12-21",
  dataSources: [
    { name: "Hugging Face API: allenai/Olmo-Research-Preview-72B-A4B-Base (access terms, license, dates)", url: "https://huggingface.co/api/models/allenai/Olmo-Research-Preview-72B-A4B-Base", dateAccessed: "2026-12-21" },
    { name: "Ai2: Training the next Olmo with Google Cloud TPUs (2026-12-10)", url: "https://allenai.org/blog/google-cloud-neurips", dateAccessed: "2026-12-14" },
    { name: "Ai2: Introducing Olmicro (2026-11-30)", url: "https://allenai.org/blog/olmicro", dateAccessed: "2026-12-14" },
    { name: "Hugging Face: allenai/olmicro-2.7b-base model card", url: "https://huggingface.co/allenai/olmicro-2.7b-base/raw/main/README.md", dateAccessed: "2026-12-14" },
    { name: "Allen Institute for AI: Olmo 3 announcement (incl. 12/12 Olmo 3.1 update)", url: "https://allenai.org/blog/olmo3", dateAccessed: "2026-12-14" },
    { name: "Ai2: Olmo hub", url: "https://allenai.org/olmo", dateAccessed: "2026-12-14" },
    { name: "Ai2: Introducing Olmo Hybrid (2026-03-05)", url: "https://allenai.org/blog/olmohybrid", dateAccessed: "2026-12-14" },
    { name: "Ai2: Introducing Olmo-core 3 (2026-10-01)", url: "https://allenai.org/blog/olmocore3", dateAccessed: "2026-12-14" },
    { name: "Ai2 research feed (Olmo tag)", url: "https://allenai.org/research?tags=olmo", dateAccessed: "2026-12-14" },
    { name: "Hugging Face: allenai/Olmo-3.1-32B-Think model card", url: "https://huggingface.co/allenai/Olmo-3.1-32B-Think/raw/main/README.md", dateAccessed: "2026-12-14" },
    { name: "OpenRouter API: allenai/olmo-3.1-32b-think endpoints", url: "https://openrouter.ai/api/v1/models/allenai/olmo-3.1-32b-think/endpoints", dateAccessed: "2026-12-14" },
    { name: "Interconnects: Olmo 3, America's truly open reasoning model", url: "https://www.interconnects.ai/p/olmo-3-americas-truly-open-reasoning", dateAccessed: "2026-04-17" },
    { name: "HPCwire: AI2 announces Olmo 3 family", url: "https://www.hpcwire.com/aiwire/2025/11/20/ai2-announces-olmo-3-family-of-open-frontier-language-models/", dateAccessed: "2026-04-17" },
  ],
  affiliateUrl: "https://allenai.org/blog/olmo3",
  status: "active",
  systemRequirements: [
    {
      variant: "Olmo 3-7B (Base / Think / Instruct / RL Zero)",
      min: "6 GB VRAM Q4 (RTX 3060 / 3070)",
      max: "24 GB VRAM FP16",
      notes: "Apache 2.0 + Dolma 3 training data fully open",
    },
    {
      variant: "Olmo 3-32B / Olmo 3.1-32B (Base / Think / Instruct)",
      min: "24 GB VRAM Q4 (RTX 4090) -- the 4-bit weights alone take about 16 GB",
      max: "1× H100 80 GB FP16",
      notes: "Olmo 3-Think 32B narrows the gap to Qwen 3 32B at ~6x fewer training tokens; Olmo 3.1 32B Think / Instruct (2025-12-12) share the same footprint",
    },
    {
      variant: "Olmicro (275M to 2.7B, base models only)",
      min: "Laptop or consumer GPU",
      max: "2.7B at 16-bit: about 5.4 GB of weights (our math) plus 1.55 GiB of context memory at 64K tokens (Ai2 estimate)",
      notes: "Apache 2.0. Research base models with no chat or safety training",
    },
  ],
  metaTitle: "Olmo 3.1 Review 2026: Ai2's Fully Open AI Models",
  metaDescription: "Olmo review: Ai2's fully open 7B and 32B models with public data, code and checkpoints. The next Olmo is due around February 15, 2027.",
};
