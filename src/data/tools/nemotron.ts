import { ToolReview } from "@/lib/types";

export const nemotron: ToolReview = {
  slug: "nemotron",
  name: "Nemotron (Nvidia)",
  tagline: "Nvidia's family of open-weight AI models, built to run fast on Nvidia chips. **On December 22, 2026, Nvidia posted Nemotron-Labs Dory2.0, a 4B research model that reruns its own layers to trade compute for accuracy. Cascade-3, a free 30B model for coding agents, came on December 18.** Nemotron 3.5 Decision makes quick choices for AI agents, Super VL reads text, images and video, and Nemotron 4 is planned for early 2027.",
  category: "ai-local-models",
  url: "https://www.nvidia.com/en-us/ai-data-science/foundation-models/nemotron/",

  scores: {
    easeOfUse: 6.5,
    outputQuality: 8,
    value: 8,
    features: 8.5,
    overall: 7.8,
  },

  hasFreeTier: true,
  pricing: [
    {
      plan: "Self-hosted (Free)",
      price: "$0",
      features: ["Nemotron 3.5 uses the OpenMDW-1.1 license", "Earlier models use the NVIDIA Open Model License", "Commercial use allowed on both", "Weights on Hugging Face"],
    },
    {
      plan: "API (build.nvidia.com)",
      price: "varies",
      period: "per 1M tokens",
      features: ["Free tier for experimentation", "NIM microservices for production", "Pricing via Nvidia Cloud partners"],
    },
  ],

  pros: [
    "Hybrid Mamba-Transformer architecture dramatically reduces memory per token at long context",
    "Nemotron 3 Super activates only 12B of 120B params with a 1M-token context -- hybrid Mamba keeps long-context memory cost unusually low",
    "Nvidia-optimized inference: first-class TensorRT-LLM, vLLM, and NIM deployment",
    "Llama-Nemotron 70B scores MMLU 88.4% -- within a point of GPT-4o on a model you can run locally",
    "Licenses allow commercial use: OpenMDW-1.1 on Nemotron 3.5 and the Nvidia Open Model License on earlier models",
    "Wide range of sizes, from Bolt E4B in a 4GB version to Ultra at 550B",
    "Nemotron 3.5 Decision (Dec 15, 2026) is a small 8B model for fast agent choices such as picking a tool or sorting tickets, so a bigger model handles only the hard steps",
    "Nemotron-Labs Dory2.0 4B (Dec 22, 2026) is a research model that can rerun its layers one to four times per request, trading compute for accuracy",
    "Nemotron-Labs Cascade-3 (Dec 18, 2026) is a small open model tuned for coding agents. It has only about 3B parameters active at a time and works with Claude Code, OpenCode and OpenHands",
  ],
  cons: [
    "Mamba inference ecosystem is still catching up -- Ollama and llama.cpp support is partial",
    "Not the absolute frontier on benchmarks -- DeepSeek, Qwen, Kimi outscore on most leaderboards",
    "Smaller community than Llama/Qwen -- fewer fine-tunes available",
    "Nvidia's own table shows Super VL behind some rivals on coding. It scores 71.10 on SWE-bench Verified, against 79.10 for GLM-5.3-Flash",
    "Names and sizes are confusing, with Ultra, Super VL, Lightning, Bolt and several speech and search models",
  ],
  knownIssues: [
    {
      description: "Nvidia posted Nemotron-Labs Dory2.0 4B, a small research model, on December 22, 2026. It has 4B parameters and reruns one shared block of layers up to four times per request. More loops mean more compute and better answers, with no extra parameters. Nvidia reports that going from one loop to four lifts AIME25 from 74.8 to 94.6 and SWE-bench Verified from 47.1 to 65.5. It supports up to 256K tokens of context and English only. The licence is OpenMDW 1.1. Nvidia recommends two loops as the default. Support in vLLM is still under review, so you need a special build for now. Nvidia calls it a research model, and the scores are its own.",
      source: "NVIDIA model card on Hugging Face (nvidia/NVIDIA-Nemotron-Labs-Dory2.0-4B-BF16, 'Release Date: December 22, 2026', OpenMDW License Agreement 1.1) -- read 2026-12-24",
      date: "2026-12-22",
    },
    {
      description: "Nvidia posted Nemotron-Labs Cascade-3, an open model for coding agents (2026-12-18). It has 30B parameters with about 3B active at a time, and it was further trained from Nemotron 3 Nano. Nvidia says it built nearly 1M practice tasks for it, covering software fixes, terminal work, web pages, security and 3D scenes. It works with Claude Code, OpenCode, OpenHands and mini-swe-agent. Nvidia's example runs it on one GPU. The licence is OpenMDW-1.1, which allows commercial use. Nvidia calls it 'best-in-class', but it shows its scores only as an image, so we do not repeat them. A technical report is promised.",
      source: "NVIDIA model card on Hugging Face (nvidia/Nemotron-Labs-Cascade-3-30B-A3B, repository created 2026-12-18, license openmdw-1.1); NVIDIA research page (research.nvidia.com/labs/nemotron/nemotron-cascade-3/) -- fetched 2026-12-21",
      date: "2026-12-18",
    },
    {
      description: "Mistral 5 was trained with Nvidia through the Nemotron Coalition (2026-12-17). The two companies worked on two open-weight models: Mistral 5 Nano with 95B parameters and Mistral 5 Flash with 422B. The Mistral and Nemotron teams did the first stage of training together, and Mistral did the rest. They are Mistral models, not Nemotron models, and they come with Mistral's own licence, which charges model hosts and very large companies. See the Mistral page for prices and scores.",
      source: "Mistral (mistral.ai/news/mistral-5/, JSON-LD datePublished 2026-12-17); Hugging Face LICENSE.md in mistralai/NemoChonk-Nano-95B-A7B-Preview -- fetched 2026-12-21",
      date: "2026-12-17",
    },
    {
      description: "Nemotron 3.5 Decision was released on December 15, 2026, the date Nvidia promised. It is an 8.49B model that does not chat. It reads the evidence you give it and returns a choice, a yes/no probability or a score. Agents can use it to pick a tool or model, sort tickets, or decide when to hand a job to a bigger model. The full-size weights need about 17 GB of GPU memory. A smaller NVFP4 version is about 7.09 GB and is built for Nvidia Blackwell GPUs. It reads up to 128K tokens at once. The license is OpenMDW-1.1 and allows commercial use. Nvidia's model card reports a score of 66 on the Artificial Analysis Decision Index v2.1. It is also on build.nvidia.com with a free endpoint.",
      source: "NVIDIA model cards on Hugging Face (nvidia/NVIDIA-Nemotron-3.5-Decision-8B-BF16 and -NVFP4: 'Release Date: Hugging Face: December 15, 2026'; 'NVIDIA API Catalog: December 15, 2026'); build.nvidia.com search listing ('Last updated on December 15, 2026'); NVIDIA blog (blogs.nvidia.com/blog/gtc-washington-dc-kari-briski-open-models/, 2026-12-01) -- fetched 2026-12-17",
      date: "2026-12-15",
    },
    {
      description:
        "Nvidia announced Nemotron 4 at its GTC Washington event, in a post dated December 1, 2026. It is meant for long coding jobs and business agents. The first model, Nemotron 4 Super, is planned for early 2027, so you cannot use it yet. Nvidia also announced Nemotron 3.5 Decision, which helps agents make fast choices. Nvidia said it would be available on December 15, 2026, and it was released on that date. See the December 15 entry above.",
      source: "NVIDIA blog: Kari Briski on open models at GTC Washington, D.C. (2026-12-01)",
      date: "2026-12-01",
    },
    {
      description:
        "Nemotron 3.5 Transcribe came out on October 28, 2026. It turns speech into text in 40 languages and handles recordings up to one hour long. Nvidia reports a 4.71% average word error rate across nine English test sets. Two search models also joined the family: Embed 8B on October 20 and Rerank 1B on November 30. All three use the OpenMDW-1.1 license. A separate research model, Nemotron-Labs-Image, is for non-commercial use only.",
      source: "NVIDIA model cards on Hugging Face (Transcribe, Embed, Rerank, Nemotron-Labs-Image)",
      date: "2026-10-28",
    },
    {
      description:
        "Nvidia released Nemotron 3.5 Super VL and Bolt 74B on October 15, 2026. Super VL has 120B parameters, with 12B active at a time. It reads text, images and video and takes up to 1M tokens. Bolt 74B has 9B active, and a 24GB version is made for a local PC with an Nvidia RTX card. Bolt E4B followed on October 23 in a 4GB version for voice and device helpers. It builds on Google's Gemma 4. Nvidia's own table gives Super VL 71.10 on SWE-bench Verified and 51.78 on SWE-bench Pro. These are vendor numbers.",
      source: "NVIDIA blog (2026-10-15), NVIDIA model cards on Hugging Face",
      date: "2026-10-15",
    },
    {
      description:
        "Nemotron 3.5 Lightning was released on August 11, 2026, according to its model card. It has 30B parameters with 3B active, and it handles up to 1M tokens of text. Nvidia aims it at fast, high-volume jobs. It is text only and uses the OpenMDW-1.1 license.",
      source: "NVIDIA model card on Hugging Face (Nemotron 3.5 Lightning 30B-A3B)",
      date: "2026-08-11",
    },
    {
      description:
        "Nvidia agreed to buy Hugging Face for $12,930,300,000, announced September 3, 2026. Nvidia's post gave no closing date. We found no closing notice on that post when we checked on December 3, so treat the deal as agreed, not closed. Nvidia promised that Hugging Face will stay open to all models, clouds and chips, and that Nvidia hardware will not be required. Those promises have no end date and no outside enforcement. Nvidia would own the main site where its own models and rival models are found and downloaded. Nvidia says the site has more than 18 million developers and 3 million models.",
      source: "NVIDIA blog (blogs.nvidia.com/blog/nvidia-to-acquire-hugging-face/, JSON-LD datePublished 2026-09-03, by Jensen Huang); Hugging Face homepage announcement banner (huggingface.co) -- both fetched 2026-09-07",
      date: "2026-09-03",
    },
    {
      description: "NEMOTRON 3 ULTRA SHIPPED (2026-06-04, announced at Computex 6/1): the family flagship is live -- 550B total / 55B active hybrid Mamba-Transformer MoE, NVFP4 precision, Nvidia claims ~5x throughput vs comparable open models and ~30% lower cost on long-running agentic tasks (vendor numbers, third-party verification pending). Available on Hugging Face, NVIDIA NIM, build.nvidia.com, OpenRouter, and Perplexity Pro. Correction to earlier coalition note: Nemotron 3 Super (120B total / 12B active, 1M-token context) had already shipped 2026-03-11 -- the 'Super/Ultra expected H1 2026' framing is obsolete",
      source: "Nvidia developer blog (Ultra + Super launch posts), Nvidia newsroom",
      date: "2026-06",
    },
    {
      description: "Nemotron 3 now has dedicated sub-families for voice, retrieval, and safety beyond the original reasoning family. Published sub-lineup: (1) Nemotron Speech -- open-source ASR models, claimed 10x faster than class competitors at comparable WER; (2) Nemotron RAG -- multimodal embedding + reranker VLMs for enterprise retrieval; (3) Nemotron Safety -- Llama Nemotron Content Safety + Nemotron PII detector; (4) Nemotron 3 VoiceChat -- full-duplex voice agent in early access post-GTC 2026; (5) Nemotron 3 Content Safety guardrail. All released under the permissive Nvidia Open Model License",
      source: "Nvidia developer blog -- agents for reasoning, multimodal RAG, voice, and safety",
      date: "2026-04",
    },
    {
      description: "NEMOTRON COALITION: Announced at GTC March 2026, Nvidia leads an open-frontier coalition with Black Forest Labs, Cursor, LangChain, Mistral, Perplexity, Reflection AI, Sarvam, and Thinking Machines. Nemotron 4 had no release date then; in December 2026 Nvidia said Nemotron 4 Super is planned for early 2027. Nemotron 3 rollout since completed: Nano first, Super 2026-03-11, Ultra 2026-06-04",
      source: "Nvidia press release, Nemotron Coalition announcement",
      date: "2026-03",
    },
    {
      description: "Mamba-hybrid layers require custom CUDA kernels -- non-Nvidia hardware (Apple Silicon, AMD ROCm) has limited support",
      source: "Hugging Face discussions, GitHub issues",
      date: "2026-02",
    },
    {
      description: "Early Nemotron 3 Super quantizations below Q4 showed degraded reasoning quality vs. dense Llama at same bit-width",
      source: "Reddit r/LocalLLaMA",
      date: "2026-03",
    },
  ],
  bestFor: "Teams running on Nvidia hardware (TensorRT-LLM, NIM) who need efficient long-context reasoning. Nemotron 3.5 Super VL suits company servers that need text and image understanding in one model. Bolt 74B suits a PC with a 24GB Nvidia card.",
  notFor: "Apple Silicon / AMD GPU users -- Mamba hybrid kernels are Nvidia-first. Also not ideal if you want maximum community support (use Llama or Qwen).",
  verdict: "Nemotron is Nvidia's bet that architecture innovation (hybrid Mamba-Transformer MoE) beats pure scale. The bet largely pays off: the 3.5 family now runs from a 4GB Bolt model on a PC to Super VL on a server with several GPUs. It is not the top scorer, and Nvidia's own tables show rivals ahead on coding. If you're deployed on Nvidia hardware and need efficient long-context inference, Nemotron is the natural pick. If you're not on Nvidia or need absolute frontier quality, Qwen3 or DeepSeek are stronger options.",

  lastReviewedDate: "2026-12-24",
  dataSources: [
    { name: "Hugging Face model card: nvidia/NVIDIA-Nemotron-Labs-Dory2.0-4B-BF16 (release date 2026-12-22)", url: "https://huggingface.co/nvidia/NVIDIA-Nemotron-Labs-Dory2.0-4B-BF16/raw/main/README.md", dateAccessed: "2026-12-24" },
    { name: "Hugging Face model card: nvidia/Nemotron-Labs-Cascade-3-30B-A3B", url: "https://huggingface.co/nvidia/Nemotron-Labs-Cascade-3-30B-A3B/raw/main/README.md", dateAccessed: "2026-12-21" },
    { name: "NVIDIA research: Nemotron-Labs Cascade-3", url: "https://research.nvidia.com/labs/nemotron/nemotron-cascade-3/", dateAccessed: "2026-12-21" },
    { name: "Mistral: Mistral 5. Nano and Flash, trained with the Nemotron team (2026-12-17)", url: "https://mistral.ai/news/mistral-5/", dateAccessed: "2026-12-21" },
    { name: "NVIDIA blog: Kari Briski at GTC Washington (Decision promised for Dec. 15), re-read", url: "https://blogs.nvidia.com/blog/gtc-washington-dc-kari-briski-open-models/", dateAccessed: "2026-12-17" },
    { name: "build.nvidia.com search: Nemotron 3.5 Decision (free endpoint, last updated December 15, 2026)", url: "https://build.nvidia.com/search?q=nemotron%20decision", dateAccessed: "2026-12-17" },
    { name: "Hugging Face model card: nvidia/NVIDIA-Nemotron-3.5-Decision-8B-NVFP4 (about 7.09 GB)", url: "https://huggingface.co/nvidia/NVIDIA-Nemotron-3.5-Decision-8B-NVFP4", dateAccessed: "2026-12-17" },
    { name: "Hugging Face model card: nvidia/NVIDIA-Nemotron-3.5-Decision-8B-BF16 (released December 15, 2026)", url: "https://huggingface.co/nvidia/NVIDIA-Nemotron-3.5-Decision-8B-BF16", dateAccessed: "2026-12-17" },
    { name: "NVIDIA blog: Kari Briski at GTC Washington, Nemotron 4 and Nemotron 3.5 Decision (2026-12-01)", url: "https://blogs.nvidia.com/blog/gtc-washington-dc-kari-briski-open-models/", dateAccessed: "2026-12-03" },
    { name: "NVIDIA blog: Nemotron 3.5 Super VL and Bolt (2026-10-15)", url: "https://blogs.nvidia.com/blog/nemotron-3-5-super-vl/", dateAccessed: "2026-12-03" },
    { name: "NVIDIA developer blog: Nemotron 3.5 Super VL (2026-10-15)", url: "https://developer.nvidia.com/blog/nvidia-nemotron-3-5-super-vl-powers-specialized-agents-with-multimodal-reasoning/", dateAccessed: "2026-12-03" },
    { name: "Hugging Face model card: Nemotron 3.5 Super VL 120B-A12B", url: "https://huggingface.co/nvidia/NVIDIA-Nemotron-3.5-Super-VL-120B-A12B-BF16", dateAccessed: "2026-12-03" },
    { name: "Hugging Face model card: Nemotron 3.5 Bolt 74B-A9B", url: "https://huggingface.co/nvidia/NVIDIA-Nemotron-3.5-Bolt-74B-A9B-BF16", dateAccessed: "2026-12-03" },
    { name: "Hugging Face model card: Nemotron 3.5 Bolt E4B", url: "https://huggingface.co/nvidia/NVIDIA-Nemotron-3.5-Bolt-E4B-BF16", dateAccessed: "2026-12-03" },
    { name: "Hugging Face model card: Nemotron 3.5 Transcribe 30B-A4B", url: "https://huggingface.co/nvidia/NVIDIA-Nemotron-3.5-Transcribe-30B-A4B", dateAccessed: "2026-12-03" },
    { name: "Hugging Face model card: Nemotron 3.5 Embed 8B", url: "https://huggingface.co/nvidia/Nemotron-3.5-Embed-8B-BF16", dateAccessed: "2026-12-03" },
    { name: "Hugging Face model card: Nemotron 3.5 Rerank 1B", url: "https://huggingface.co/nvidia/Nemotron-3.5-Rerank-1B-BF16", dateAccessed: "2026-12-03" },
    { name: "Hugging Face model card: Nemotron 3.5 Lightning 30B-A3B (2026-08-11)", url: "https://huggingface.co/nvidia/NVIDIA-Nemotron-3.5-Lightning-30B-A3B-BF16", dateAccessed: "2026-12-03" },
    { name: "NVIDIA blog: NVIDIA to Acquire Hugging Face, re-checked for closing news", url: "https://blogs.nvidia.com/blog/nvidia-to-acquire-hugging-face/", dateAccessed: "2026-12-03" },
    { name: "Hugging Face homepage -- announcement banner confirming intention to join forces with NVIDIA", url: "https://huggingface.co/", dateAccessed: "2026-09-07" },
    { name: "Nvidia developer blog: Nemotron 3 Ultra launch", url: "https://developer.nvidia.com/blog/nvidia-nemotron-3-ultra-powers-faster-more-efficient-reasoning-for-long-running-agents/", dateAccessed: "2026-07-05" },
    { name: "Nvidia developer blog: Introducing Nemotron 3 Super", url: "https://developer.nvidia.com/blog/introducing-nemotron-3-super-an-open-hybrid-mamba-transformer-moe-for-agentic-reasoning/", dateAccessed: "2026-07-05" },
    { name: "Nvidia press release: Nemotron Coalition", url: "https://nvidianews.nvidia.com/news/nvidia-launches-nemotron-coalition-of-leading-global-ai-labs-to-advance-open-frontier-models", dateAccessed: "2026-04-17" },
    { name: "Nvidia press release: Nemotron 3 family of open models", url: "https://nvidianews.nvidia.com/news/nvidia-debuts-nemotron-3-family-of-open-models", dateAccessed: "2026-04-17" },
    { name: "Nvidia blog: Nemotron 3 Super agentic AI", url: "https://blogs.nvidia.com/blog/nemotron-3-super-agentic-ai/", dateAccessed: "2026-04-17" },
    { name: "Artificial Analysis Nemotron Ultra 253B", dateAccessed: "2026-04-17" },
    { name: "Hugging Face nvidia collection", dateAccessed: "2026-04-17" },
    { name: "Reddit r/LocalLLaMA Nemotron 3 discussion", dateAccessed: "2026-04-17" },
  ],
  affiliateUrl: "https://www.nvidia.com/en-us/ai-data-science/foundation-models/nemotron/",
  status: "active",
  benchmarks: {
    modelName: "Llama-Nemotron Ultra 253B (prior gen -- Nemotron 3 Ultra 550B third-party scores pending)",
    scores: [
      { name: "MMLU-Pro", score: 79.8, maxScore: 100, unit: "%" },
      { name: "GPQA Diamond", score: 70.5, maxScore: 100, unit: "%" },
      { name: "AIME 2025", score: 84.5, maxScore: 100, unit: "%" },
      { name: "HumanEval", score: 89.6, maxScore: 100, unit: "%" },
      { name: "MMLU (Llama-Nemotron 70B)", score: 88.4, maxScore: 100, unit: "%" },
    ],
    lastUpdated: "2026-04-13",
  },
  systemRequirements: [
    {
      variant: "Nemotron 3.5 Super VL (120B total, 12B active, text, image and video)",
      min: "Multi-GPU Nvidia server",
      max: "4x H100 for up to 1M context",
      notes: "The 4x H100 setup is the one listed on Nvidia's model card",
    },
    {
      variant: "Nemotron 3.5 Bolt 74B-A9B (9B active, up to 256K context)",
      min: "24GB version with native 2-bit quantization",
      max: "Full-precision weights on larger Nvidia GPUs",
      notes: "The 24GB version is made for Nvidia RTX and DGX Spark",
    },
    {
      variant: "Nemotron 3.5 Bolt E4B (8B total, 4B effective, up to 64K context)",
      min: "4GB version",
      max: "Full-precision weights",
      notes: "Made for GeForce RTX, Jetson and DGX Spark",
    },
    {
      variant: "Nemotron 3 Super (120B total, 12B active Mamba-MoE, 1M context)",
      min: "Multi-GPU or high-memory workstation (Q4)",
      max: "1× H100/H200 node",
      notes: "Mamba hybrid gives unusually low memory per token at long context; corrected 2026-07 -- earlier copy listed wrong (31.6B/3.6B) param counts",
    },
    {
      variant: "Nemotron 3 Ultra (550B MoE, 55B active)",
      min: "Multi-GPU Nvidia node (NVFP4-optimized)",
      max: "Blackwell NVFP4 deployment via NIM",
      notes: "Sized for datacenter inference; most users will consume via API (NIM, OpenRouter)",
    },
    {
      variant: "Llama-Nemotron Ultra 253B (prior gen)",
      min: "128 GB RAM + 24 GB GPU (Q3)",
      max: "4× H100 FP8",
    },
    {
      variant: "Llama-Nemotron 70B",
      min: "24 GB VRAM Q4 (RTX 3090/4090)",
      max: "1× H100 80 GB FP16",
    },
  ],

  personality: {
    oneLiner: "Nvidia's enterprise-tuned model",
    tone: "Polished, safe, and aimed at business use. Nemotron responses feel engineered -- consistent length, clear structure, little snark -- like it was optimized for predictability rather than personality.",
    quirks: "Heavy RLHF for workplace-friendly outputs. Great for enterprise deployment; less interesting for open-ended chat. Runs best on Nvidia stacks, which is the whole point -- you pay (or don't) for that optimization.",
  },
  metaTitle: "Nvidia Nemotron Review 2026: Super VL, Bolt and Ultra",
  metaDescription: "Nvidia Nemotron review: open models from Bolt E4B to Ultra 550B, with Nemotron 3.5 Super VL for text and images. Scores, hardware, pros and cons.",
};
