import { ToolReview } from "@/lib/types";

export const falcon: ToolReview = {
  slug: "falcon",
  name: "Falcon (TII)",
  tagline: "UAE Technology Innovation Institute's open-weights family, led by the hybrid Falcon-H1 line (H1R 7B for reasoning, H1-Arabic, H1-Tiny from 90M parameters) next to Falcon 3, Falcon-E and the small Falcon Perception vision model. Falcon-Emirati (7B, announced 2026-10-06) runs only in TII's Falcon Chat, and it and the Falcon-ASR and Falcon-OCR-Arabic models still had no weights download on 2026-12-28. Most Falcon models use the TII Falcon License, which is based on Apache 2.0 with modifications plus an Acceptable Use Policy.",
  category: "ai-local-models",
  url: "https://falconllm.tii.ae",

  scores: {
    easeOfUse: 7,
    outputQuality: 6.5,
    value: 9,
    features: 6,
    overall: 7.1,
  },

  hasFreeTier: true,
  pricing: [
    {
      plan: "Self-hosted (Free)",
      price: "$0",
      features: ["TII Falcon License (based on Apache 2.0 with modifications, plus an Acceptable Use Policy)", "Royalty-free license to use, modify and redistribute, subject to the Acceptable Use Policy", "Weights on Hugging Face (tiiuae)"],
    },
    {
      plan: "API (Hugging Face Inference, third-party)",
      price: "varies",
      period: "per 1M tokens",
      features: ["Hosted via HF Inference Endpoints", "Together.ai partial support", "Small community of API hosts"],
    },
  ],

  pros: [
    "Falcon-H1R 7B (2026-01-05) brings reasoning to a 7B hybrid Transformer and Mamba model, and TII says it in many cases outperforms larger models such as Phi 4 Reasoning Plus 14B, Qwen3 32B and Nemotron H 47B",
    "Royalty-free TII Falcon License, based on Apache 2.0, though TII adds modifications and an Acceptable Use Policy that every use must follow",
    "Sub-10B sizes run on any consumer GPU or even CPU with acceptable speed",
    "Falcon 3 Mamba variant offers state-space architecture for cheap long-context inference",
    "Backed by UAE government funding -- long-term viability is strong",
    "Strong multilingual performance including Arabic (a gap in most Western open-weights models)",
  ],
  cons: [
    "The October 2026 models still had no weights on Hugging Face on 2026-12-28. Falcon-Emirati runs only in TII's Falcon Chat, and Falcon-ASR and Falcon-OCR-Arabic are web demos",
    "Not frontier quality -- Falcon 3 10B is B/C-tier vs. Qwen3, Gemma 4, Llama 4 in the same size class",
    "Smaller community than Llama, Qwen, Mistral -- fewer fine-tunes and tools",
    "Original Falcon 180B (2023) was hyped but quickly obsoleted -- damaged reputation somewhat",
    "Falcon 3 release cadence has slowed since 2025",
    "No flagship frontier-size model in 2026 -- TII is focused on efficient small models",
  ],
  knownIssues: [
    {
      description: "Checked December 28, 2026: still no weights for the October models. Falcon-Emirati is still offered only through Falcon Chat. Falcon-ASR is still a demo Space on Hugging Face, and neither it nor Falcon-OCR-Arabic is among the newest tiiuae repos. The newest repo is still Falcon3-10B-Base-1.58bit-prequantized from 2026-04-30. TII's newsroom has one newer item, an agreement with the Korea Institute of Science and Technology dated 10 December 2026. It is not about Falcon. Correction: this page had not listed Falcon Perception. It is a vision model for object grounding, image segmentation and document understanding that TII announced on 3 May 2026. Its Falcon-Perception-300M and Falcon-OCR repos on Hugging Face carry an Apache 2.0 licence tag.",
      source: "falconllm.tii.ae/falcon-emirati.html + falconllm.tii.ae/falcon-ocr-asr.html + falconllm.tii.ae/falcon-perception.html + tii.ae/news + huggingface.co/api/models?author=tiiuae + huggingface.co/api/models/tiiuae/Falcon-Perception-300M and /Falcon-OCR -- fetched 2026-12-28",
      date: "2026-12-28",
    },
    {
      description: "Falcon-Emirati is live in Falcon Chat, but there are still no new weights (checked 2026-12-10). TII's Falcon-Emirati page says the model 'is available through Falcon Chat' and links to chat.falconllm.tii.ae. The October press release only said it 'will be available'. Falcon-ASR has a demo Space on Hugging Face, and Falcon-OCR-Arabic has a web demo. TII's page lists Falcon-OCR-Arabic as a 270-million-parameter model. The newest repo on the tiiuae Hugging Face org is still Falcon3-10B-Base-1.58bit-prequantized from 2026-04-30. TII's newsroom has no Falcon news after 2026-10-06, and the Falcon license terms are unchanged.",
      source: "falconllm.tii.ae/falcon-emirati.html + falconllm.tii.ae/falcon-ocr-asr.html + TII press release of 6 October 2026 on falconllm.tii.ae + tii.ae/news + huggingface.co/api/models?author=tiiuae + falconllm.tii.ae/falcon-terms-and-conditions.html -- fetched 2026-12-10",
      date: "2026-12-10",
    },
    {
      description: "THREE NEW MODELS ANNOUNCED (2026-10-06, TII press release): TII announced Falcon-Emirati, a 7B model for Emirati Arabic 'Built on Falcon-H1-Arabic' that scored 84.83% on the Alyah Emirati benchmark (TII's figure) and 'will be available through a Falcon Chat platform'; Falcon-ASR, a 1.6B model that transcribes Standard and Emirati Arabic, English, French, Spanish and Portuguese; and Falcon-OCR-Arabic for extracting Arabic text from images and documents. None of the three was on the tiiuae Hugging Face org on 2026-10-29, where the newest repos were Falcon3-10B-Base-1.58bit-prequantized (2026-04-30) and Falcon-E-3B-Base-prequantized (2026-04-22).",
      source: "TII press release (Abu Dhabi, 6 October 2026) linked from falconllm.tii.ae + huggingface.co/tiiuae model list, fetched 2026-10-29",
      date: "2026-10-06",
    },
    {
      description: "LICENSE CORRECTION (checked 2026-10-29): earlier versions of this page called Falcon 3 Apache 2.0. The Falcon 3 and Falcon-H1R 7B model cards list license_name falcon-llm-license, and TII's terms state 'This license is, in part, based on the Apache License Version 2.0 ..., with a series of modifications', with every use of the model or its derivatives required to comply with TII's Acceptable Use Policy. Treat it as a custom license and read the terms before shipping a product.",
      source: "Hugging Face model cards (tiiuae/Falcon3-10B-Instruct, tiiuae/Falcon-H1R-7B) + falconllm.tii.ae/falcon-terms-and-conditions.html, fetched 2026-10-29",
      date: "2026-10-29",
    },
    {
      description: "Falcon 3 10B trails similarly-sized Qwen3 and Gemma 4 on most benchmarks -- pick it for licensing/multilingual, not peak quality",
      source: "Artificial Analysis, Hugging Face discussions",
      date: "2026-03",
    },
    {
      description: "Falcon 3 Mamba 7B has limited llama.cpp support vs. standard transformer variants",
      source: "GitHub ggerganov/llama.cpp issues",
      date: "2026-02",
    },
  ],
  bestFor: "Developers who want a small open-weights model for on-device or edge deployment under a royalty-free license (the TII Falcon License, based on Apache 2.0 with modifications and an Acceptable Use Policy), or who need strong Arabic/multilingual support.",
  notFor: "Anyone chasing peak benchmark quality -- Qwen3, Gemma 4, Llama 3.3 all beat Falcon 3 in their respective size classes. Also not ideal for agentic or tool-use workflows.",
  verdict: "Falcon is the niche-but-viable choice in 2026. TII has carved out a sensible position: efficient small models, now led by the hybrid Falcon-H1 line (H1R 7B for reasoning, H1-Arabic, H1-Tiny) next to Falcon 3, with strong Arabic support and Emirati, speech and OCR models announced in October 2026. The license is TII's own Falcon License, built on Apache 2.0 but modified and tied to an Acceptable Use Policy, so do not treat it as plain Apache 2.0. TII is not trying to compete with DeepSeek or Qwen at the frontier, and that's fine. If you need a small model for edge deployment and the Arabic or multilingual mix matters, Falcon is a real option. For most other use cases, Qwen3 or Gemma 4 in the same size class outperform Falcon 3.",

  lastReviewedDate: "2026-12-28",
  dataSources: [
    { name: "TII: Falcon Perception page (object grounding, segmentation, document understanding)", url: "https://falconllm.tii.ae/falcon-perception.html", dateAccessed: "2026-12-28" },
    { name: "Hugging Face API: tiiuae/Falcon-Perception-300M (created 2026-04-03, licence apache-2.0)", url: "https://huggingface.co/api/models/tiiuae/Falcon-Perception-300M", dateAccessed: "2026-12-28" },
    { name: "Hugging Face API: tiiuae/Falcon-OCR (created 2026-02-22, licence apache-2.0)", url: "https://huggingface.co/api/models/tiiuae/Falcon-OCR", dateAccessed: "2026-12-28" },
    { name: "TII: Falcon-Emirati page (available through Falcon Chat)", url: "https://falconllm.tii.ae/falcon-emirati.html", dateAccessed: "2026-12-28" },
    { name: "TII: Falcon-ASR and Falcon-OCR-Arabic page (web demos)", url: "https://falconllm.tii.ae/falcon-ocr-asr.html", dateAccessed: "2026-12-28" },
    { name: "TII newsroom (no Falcon news after Oct 6, 2026; newest item 10 Dec 2026)", url: "https://www.tii.ae/news", dateAccessed: "2026-12-28" },
    { name: "Falcon LLM official site (TII): Falcon-H1, Falcon-E and the Falcon-Emirati, ASR and OCR-Arabic announcement", url: "https://falconllm.tii.ae/", dateAccessed: "2026-12-28" },
    { name: "Hugging Face tiiuae models (newest repo 2026-04-30)", url: "https://huggingface.co/api/models?author=tiiuae&sort=createdAt&direction=-1&limit=15", dateAccessed: "2026-12-28" },
    { name: "TII Falcon License terms and Acceptable Use Policy", url: "https://falconllm.tii.ae/falcon-terms-and-conditions.html", dateAccessed: "2026-12-28" },
    { name: "Falcon LLM official site (TII)", dateAccessed: "2026-04-13" },
    { name: "Hugging Face blog: Falcon 3", dateAccessed: "2026-04-13" },
    { name: "Hugging Face tiiuae collection", dateAccessed: "2026-04-13" },
    { name: "Artificial Analysis open-weights leaderboard", dateAccessed: "2026-04-13" },
  ],
  affiliateUrl: "https://falconllm.tii.ae",
  status: "active",
  benchmarks: {
    modelName: "Falcon 3 10B",
    scores: [
      { name: "MMLU", score: 73.1, maxScore: 100, unit: "%" },
      { name: "GPQA Diamond", score: 42.5, maxScore: 100, unit: "%" },
      { name: "HumanEval", score: 73.8, maxScore: 100, unit: "%" },
      { name: "MATH", score: 55.4, maxScore: 100, unit: "%" },
    ],
    lastUpdated: "2026-04-13",
  },
  systemRequirements: [
    {
      variant: "Falcon 3 7B / 10B (dense)",
      min: "4 GB VRAM (Q4)",
      max: "16 GB VRAM FP16",
    },
    {
      variant: "Falcon 3 Mamba 7B (state-space hybrid)",
      min: "4 GB VRAM (Q4)",
      max: "16 GB VRAM FP16",
      notes: "Mamba architecture gives cheap long-context inference",
    },
  ],

  personality: {
    oneLiner: "The TII research release",
    tone: "Workmanlike and neutral. Falcon reads more like an academic reference than a chatbot -- answers are straight, structured, and unremarkable in voice.",
    quirks: "Built as a research artifact from UAE's TII, not a consumer product. Less instruction-tuning polish than Llama 4 or Qwen and a smaller community of fine-tunes, so the base model is effectively what you use.",
  },
  metaTitle: "Falcon Review 2026: TII's Falcon-H1 and Falcon 3 Open-Weights LLMs",
  metaDescription: "Falcon review. UAE Technology Innovation Institute open-weights LLMs: Falcon-H1 hybrids (H1R 7B reasoning, H1-Arabic, H1-Tiny), Falcon 3 7B/10B and the Falcon-Emirati, ASR and OCR-Arabic models announced Oct 6 2026. TII Falcon License, strong Arabic, hardware requirements.",
};
