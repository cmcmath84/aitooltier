import { ToolReview } from "@/lib/types";

export const gemma: ToolReview = {
  slug: "gemma",
  name: "Gemma 4 (Google)",
  tagline: "Google DeepMind's free, open AI models that you can run on your own phone, laptop or server. Gemma 4 comes in five sizes and handles text and images, and three of the sizes handle audio too. **On December 17 Google released EmbeddingGemma for Biomedicine, a small search model for medical images and notes. Like MedGemma 2, it uses a gated health licence instead of Apache 2.0.**",
  category: "ai-local-models",
  url: "https://deepmind.google/models/gemma/gemma-4/",

  scores: {
    easeOfUse: 7,
    outputQuality: 8,
    value: 10,
    features: 8,
    overall: 8.3,
  },

  hasFreeTier: true,
  pricing: [
    { plan: "Self-hosted", price: "$0", features: ["Apache 2.0 license", "Free download from Hugging Face/Kaggle/Ollama", "Run on your own hardware"] },
    { plan: "API (OpenRouter, Gemma 4 31B)", price: "$0.20 / $0.40", period: "per 1M tokens (input/output)", features: ["Hosted inference, price checked 2026-12-03", "Gemma 4 26B costs $0.09 / $0.30", "OpenRouter also lists free versions of both"] },
    { plan: "Gemini API and Google AI Studio", price: "$0", features: ["Free tier only for Gemma 4", "Web playground access"] },
  ],

  pros: [
    "Apache 2.0 license -- truly permissive, you can use it commercially without strings attached",
    "Handles text and image input, plus audio on E2B, E4B and 12B, and replies in text",
    "256K token context window on the 12B, 26B and 31B models (128K on E2B and E4B)",
    "140+ language support -- one of the strongest multilingual open models available",
    "Five sizes (E2B, E4B, 12B, 26B MoE, 31B Dense) cover phones to data centers",
    "31B Dense scores 89% on AIME 2026 and 84% on GPQA Diamond -- competitive with frontier closed models",
    "31B Dense ranked #3 among open models on the LMArena text leaderboard as of April 2026 (26B MoE ranked #6)",
    "26B MoE activates only 3.8B params during inference for fast tokens-per-second",
  ],
  cons: [
    "Requires technical setup unless you use a hosted API provider",
    "Quality still trails the very best closed models (such as Claude Opus 5.5 and Gemini 4 Carbon) on the hardest reasoning tasks",
    "No native chat UI from Google -- you're either coding against an API or using a third-party frontend",
    "Smaller community than Llama -- fewer fine-tunes and tooling integrations exist",
    "Not every Gemma spin-off is Apache 2.0. MedGemma 2 and EmbeddingGemma for Biomedicine are gated behind Google's Health AI Developer Foundations terms",
  ],
  knownIssues: [
    {
      description: "EmbeddingGemma for Biomedicine (December 17, 2026) is a small open model for medical search. It does not chat. It turns medical images, clinical notes and single-cell data into numbers that a computer can compare, so an app can find similar cases or the right guideline. It is built on the Gemma 4 design. Text only needs 270M parameters, and text plus images needs 440M. Google says it can run inside a hospital network or on a phone, so patient data stays private. Google says it beat the baselines on 32 of 33 main biomedical tests (vendor-reported). The licence is not Apache 2.0. Hugging Face downloads are gated behind Google's Health AI Developer Foundations terms.",
      source: "Google blog: 'Introducing EmbeddingGemma for Biomedicine' (blog.google/innovation-and-ai/technology/health/embeddinggemma-biomed/, JSON-LD datePublished 2026-12-17); Hugging Face API for google/embeddinggemma-biomed (gated, license_name health-ai-developer-foundations) -- read 2026-12-21",
      date: "2026-12-17",
    },
    {
      description: "MedGemma 2, a Gemma 4 model for health apps (2026-12-03). Google calls MedGemma 2 its most advanced open model for health AI developers. It is built on Gemma 4 and comes in two sizes. The 26B mixture-of-experts model uses only 4B parameters at a time. The E4B model is made to run offline on phones, tablets and laptops. Apps built on it can read patient records in the FHIR format, write code to work out clinical scores, and cite guidelines. The licence is not Apache 2.0. Hugging Face downloads are gated behind Google's Health AI Developer Foundations terms. Both repos were created on December 1.",
      source: "Google (blog.google MedGemma 2 post, RSS pubDate and JSON-LD 2026-12-03 17:00 UTC); Hugging Face API for google/medgemma-2-26B-A4B-it and google/medgemma-2-E4B-it (createdAt 2026-12-01, gated, license health-ai-developer-foundations) -- fetched 2026-12-07",
      date: "2026-12-03",
    },
    {
      description: "CellGemma, plus catch-up fixes to this page (2026-12-01): Google released **CellGemma**, an open model built on Gemma 4 E4B. It predicts how human cells react to medicines and is meant for lab research, not chat. The license is Apache 2.0. **Catch-up:** Gemma 4 has five sizes, not four. Google's Gemma page dates the 12B model to June 2026, along with DiffusionGemma, which writes text with a faster method. The 12B model also accepts audio. The E2B and E4B models have a 128K context window, not 256K. Google published the EmbeddingGemma 2 technical report on November 17. OpenRouter's price for Gemma 4 31B is now $0.20 / $0.40 per 1M tokens. We had $0.14 / $0.40.",
      source: "Google (blog.google CellGemma post, RSS pubDate 2026-12-01; EmbeddingGemma 2 technical report post, RSS pubDate 2026-11-17); Hugging Face google/cellgemma-e4b; gemma.ai Gemma 4 model card; deepmind.google/models/gemma; openrouter.ai/api/v1/models -- fetched 2026-12-03",
      date: "2026-12-01",
    },
    {
      description: "EMBEDDINGGEMMA 2 -- A 740M OPEN MULTIMODAL EMBEDDING MODEL ON THE GEMMA 4 ARCHITECTURE (2026-10-06 blog; Hugging Face repo created 2026-09-14; vendor-primary): Google announced **EmbeddingGemma 2**, 'the most capable model for on-device multimodal embeddings', which maps 'text (incl. code), images, video, and audio inputs -- and combinations thereof -- into a single, unified 768-dimensional vector space'. **Specs (model card):** 740M total parameters = a 270M text model (130M transformer + 140M embedder) plus selectively loadable vision (170M) and audio (300M) encoders; **Apache 2.0** (the card states Apache 2.0 while linking Google's Gemma 4 license page); 100+ languages; **8K token context** ('4x larger than EmbeddingGemma 1', enough for about 5.5 minutes of audio, 29 images or 58 video frames); **Matryoshka Representation Learning** lets you truncate 768-d vectors to 512, 256 or 128 for up to 6x storage reduction; task-steered instruction prefixes. **On-device footprint:** with quantization on a Pixel 11 Pro, about 191 MB of active RAM for text-only weights and about 567 MB for the full multimodal model. **Vendor benchmarks:** MTEB Code 78.68 (from 68.76 for EmbeddingGemma 1, a 9.92-point gain), 'leading scores among sub-1B multimodal embedders' on MTEB Code and MAEB, 'matching or outperforming many larger models'. Because it 'shares its text tokenizer and audio encoder' with Gemma 4, Google pitches a combined on-device RAG stack with a lower total memory footprint. Context: the first EmbeddingGemma passed 20 million downloads. **Timing note:** the Hugging Face repo google/embeddinggemma-2 was created 2026-09-14, three weeks before the blog post -- weights before write-up, the pattern this site has seen with Qwen. Not a Gemma 4 LLM revision; recorded here because this is the Gemma family page and the model is the retrieval half of Google's on-device open stack.",
      source: "Google (blog.google/innovation-and-ai/technology/developers-tools/embeddinggemma-2/, root RSS pubDate Tue, 06 Oct 2026, on-page 'Oct 06, 2026'); Hugging Face model card (huggingface.co/google/embeddinggemma-2/raw/main/README.md -- 'license: apache-2.0', 740M, 768-d, 8K; API createdAt 2026-09-14) -- both fetched 2026-10-06 via curl",
      date: "2026-10-06",
    },
    {
      description: "2026-04-18 BF16 stability refresh -- Google re-released Gemma 4 multimodal checkpoints in BF16 format focused on truthfulness, JSON / tool-call formatting, long-context extraction reliability, and loop resistance. Not a new model version; a quality refresh that fixes specific failure modes developers were hitting in production. If you pulled weights before 2026-04-18, consider re-downloading for the new checkpoints",
      source: "Google DeepMind Gemma page, Hugging Face",
      date: "2026-04",
    },
    {
      description: "Gemma 4 launched April 2, 2026 with improved licensing -- earlier Gemma versions had restrictive use clauses that confused developers",
      source: "The Register, Hugging Face",
      date: "2026-04",
    },
    {
      description: "Function calling support is new -- some users report inconsistent tool-use behavior compared to Llama 3 or Mistral",
      source: "Hugging Face discussions",
      date: "2026-04",
    },
  ],
  bestFor: "Developers and businesses who need a permissively licensed multimodal LLM they can self-host or fine-tune. Especially good for multilingual use cases and on-device deployment.",
  notFor: "Non-technical users who just want to chat with an AI -- there's no consumer-facing app. Use Gemini if you want a polished chat experience.",
  verdict: "Gemma 4 is Google's answer to the open-weights race against Meta's Llama and the wave of strong Chinese open models. The Apache 2.0 license is a big deal -- it removes the legal friction that made earlier Gemma adoption awkward. The 31B Dense model is genuinely competitive with frontier closed models on benchmarks while costing $0.20 per 1M input tokens on OpenRouter. If you're building a product on open-weights LLMs and you need multimodal + multilingual + permissive licensing, Gemma 4 is now a top choice.",

  lastReviewedDate: "2026-12-21",
  dataSources: [
    { name: "Google: Introducing EmbeddingGemma for Biomedicine (2026-12-17)", url: "https://blog.google/innovation-and-ai/technology/health/embeddinggemma-biomed/", dateAccessed: "2026-12-21" },
    { name: "Hugging Face API: google/embeddinggemma-biomed (gated, Health AI Developer Foundations terms)", url: "https://huggingface.co/api/models/google/embeddinggemma-biomed", dateAccessed: "2026-12-21" },
    { name: "Google: Introducing MedGemma 2, our most advanced open model for healthcare (2026-12-03)", url: "https://blog.google/innovation-and-ai/technology/health/medgemma-2/", dateAccessed: "2026-12-07" },
    { name: "Hugging Face API: google/medgemma-2-26B-A4B-it (created 2026-12-01, gated, Health AI Developer Foundations terms)", url: "https://huggingface.co/api/models/google/medgemma-2-26B-A4B-it", dateAccessed: "2026-12-07" },
    { name: "Hugging Face API: google/medgemma-2-E4B-it (created 2026-12-01, gated, Health AI Developer Foundations terms)", url: "https://huggingface.co/api/models/google/medgemma-2-E4B-it", dateAccessed: "2026-12-07" },
    { name: "Google: CellGemma (2026-12-01)", url: "https://blog.google/innovation-and-ai/models-and-research/google-deepmind/cellgemma/", dateAccessed: "2026-12-03" },
    { name: "Hugging Face: google/cellgemma-e4b model card -- Apache 2.0", url: "https://huggingface.co/google/cellgemma-e4b", dateAccessed: "2026-12-03" },
    { name: "Google: Read the EmbeddingGemma 2 technical report (2026-11-17)", url: "https://blog.google/innovation-and-ai/technology/developers-tools/embeddinggemma-2-technical-report/", dateAccessed: "2026-12-03" },
    { name: "Gemma 4 model card: five sizes, context windows, audio support", url: "https://gemma.ai/models/gemma-4/model-card/", dateAccessed: "2026-12-03" },
    { name: "Google DeepMind: Gemma page", url: "https://deepmind.google/models/gemma/", dateAccessed: "2026-12-03" },
    { name: "OpenRouter models API: Gemma 4 prices (read 2026-12-03)", url: "https://openrouter.ai/api/v1/models", dateAccessed: "2026-12-03" },
    { name: "Gemini API pricing: Gemma 4 is free tier only (read 2026-12-03)", url: "https://aistudio.google.com/docs/pricing", dateAccessed: "2026-12-03" },
    { name: "Google: EmbeddingGemma 2 -- an open, lightweight multimodal embedding model (2026-10-06)", url: "https://blog.google/innovation-and-ai/technology/developers-tools/embeddinggemma-2/", dateAccessed: "2026-10-06" },
    { name: "Hugging Face: google/embeddinggemma-2 model card -- Apache 2.0, 740M, 768-d, 8K context (repo created 2026-09-14)", url: "https://huggingface.co/google/embeddinggemma-2", dateAccessed: "2026-10-06" },
    { name: "Google DeepMind Gemma 4 page", dateAccessed: "2026-04-08" },
    { name: "Google blog: Gemma 4 launch", dateAccessed: "2026-04-08" },
    { name: "Artificial Analysis benchmarks", dateAccessed: "2026-04-08" },
    { name: "OpenRouter pricing", dateAccessed: "2026-04-08" },
    { name: "The Register coverage", dateAccessed: "2026-04-08" },
  ],
  affiliateUrl: "https://deepmind.google/models/gemma/gemma-4/",
  status: "active",
  benchmarks: {
    modelName: "Gemma 4 31B",
    scores: [
      { name: "MMLU", score: 83.0, maxScore: 100, unit: "%" },
      { name: "GPQA Diamond", score: 84.3, maxScore: 100, unit: "%" },
      { name: "AIME 2026", score: 89.2, maxScore: 100, unit: "%" },
      { name: "HumanEval", score: 85.0, maxScore: 100, unit: "%" },
    ],
    lastUpdated: "2026-04-13",
  },
  systemRequirements: [
    {
      variant: "Gemma 4 E2B / E4B (edge-class)",
      min: "2-3 GB VRAM Q4 (runs on phones and laptops)",
      max: "8-12 GB VRAM FP16",
    },
    {
      variant: "Gemma 4 26B MoE",
      min: "8 GB VRAM (Q4)",
      max: "32 GB VRAM FP16",
    },
    {
      variant: "Gemma 4 31B Dense (flagship)",
      min: "12 GB VRAM Q4 (RTX 4070)",
      max: "1× A100 40 GB FP16",
    },
  ],

  personality: {
    oneLiner: "The compact Google cousin",
    tone: "Similar corporate-Google tone as Gemini but smaller and less polished. Gemma's chat replies are short, cautious, and structured -- closer to a careful intern than a peer.",
    quirks: "Inherits a Gemini-like safety bias, so refusals appear on prompts Mistral or DeepSeek would answer. Best used as a cheap local fallback or on-device model, not as a personality play.",
  },
  metaTitle: "Gemma 4 Review 2026: Google's Open-Weights Multimodal LLM",
  metaDescription: "Gemma 4 review. Google DeepMind's free open models come in five sizes, read text and images, and run on phones, laptops or servers. Prices, scores and limits.",
};
