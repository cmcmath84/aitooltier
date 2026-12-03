import { ToolReview } from "@/lib/types";

export const glm: ToolReview = {
  slug: "glm",
  name: "GLM / Z.ai (Zhipu AI)",
  tagline: "**GLM-5.4 launched on 2026-11-23 as the new flagship from Z.ai, at the same API price as GLM-5.3.** Z.ai says it plans to release the weights, but they are not public yet. The newest GLM weights you can download are GLM-5.3 (custom licence) and GLM-5.3-Flash (MIT).",
  category: "ai-local-models",
  url: "https://z.ai",

  scores: {
    easeOfUse: 6.5,
    outputQuality: 8.5,
    value: 9,
    features: 8,
    overall: 8.0,
  },

  hasFreeTier: true,
  pricing: [
    {
      plan: "Self-hosted (Free)",
      price: "$0",
      features: ["Licence now depends on the model: GLM-5.2 and GLM-5.3-Flash are MIT (no MAU clauses); the GLM-5.3 flagship ships under a custom 'glm-5.3' licence -- read it before commercial deployment", "Full weights on Hugging Face", "Commercial use fully permitted on the MIT models"],
    },
    {
      plan: "API (Z.ai, GLM-5.4)",
      price: "$1.40 / $4.40",
      period: "per 1M input / output tokens (cached input $0.26)",
      features: [
        "GLM-5.4: 1M context, 128K output, accepts text, images, video and files",
        "GLM-5.3 and GLM-5.2: same $1.40 / $4.40 price",
        "GLM-5.3-Flash: $0.15 / $0.50 (cached $0.03). GLM-5.3-FlashX: $0.37 / $1.25",
        "Older models: GLM-5.1 $1.40 / $4.40, GLM-4.6 $0.60 / $2.20, GLM-4.6V (vision) $0.30 / $0.90",
        "Mistral Cloud also hosts GLM-5.4 at $1.40 / $4.40 (cached $0.14)",
      ],
    },
    {
      plan: "GLM Coding Plan (Lite / Pro / Max)",
      price: "$18 / $80 / $168",
      period: "month ($12.60 / $56 / $117.60 per month on the yearly plan)",
      features: [
        "Lite includes 10,000 credits a week. Pro is 6x Lite and Max is 14x Lite",
        "Every plan supports GLM-5.4, GLM-5.3 and GLM-5.3-Flash",
        "Weekly quota goes 1.5 times as far on GLM-5.4 as on GLM-5.3. Off-peak use counts at half the standard rate",
        "GLM-5.3-Flash counts at half quota from 2026-11-24 to 2026-12-24",
        "Team plans: Standard $88 per seat, Premium $188 per seat",
      ],
    },
  ],

  pros: [
    "Proven in a real product: Perplexity said on 2026-09-21 that Perplexity Computer sessions ran on a version of GLM 5.2 it trained further. In November 2026 Perplexity moved its default Light setting to GPT-6.2 Sol",
    "GLM-5.1 (2026-04-07) topped SWE-Bench Pro at 58.4 -- beating GPT-5.4, Claude Opus 4.6, and every other open-weight model on that benchmark. The result is externally verified and is the strongest agentic-coding signal from any Chinese open-weight model in 2026",
    "First frontier model trained entirely on 100,000 Huawei Ascend 910B chips with zero Nvidia in the training stack -- a genuine proof point that non-Nvidia training pipelines can reach frontier quality, with big implications for US-China compute strategy",
    "GLM-5.2 and the new GLM-5.3-Flash are true MIT -- among the few frontier-tier open weights with zero commercial restrictions (note the GLM-5.3 flagship moved to a custom licence on 2026-08-25)",
    "GLM-5.1 is SOTA among open models for agentic tool-use and function calling; GLM-4.6V is #1 open-source on MMBench, MathVista, OCRBench among multimodal models",
    "GLM-5.4 takes up to 1M tokens of context and accepts text, images, video and files. GLM models are strong in both Chinese and English",
  ],
  cons: [
    "GLM-5.4 weights are not public yet. Z.ai also says the model can get stuck in very long thinking loops, and you cannot turn its thinking off",
    "Smaller Western community than Qwen or DeepSeek -- fewer tutorials, quants, fine-tunes",
    "English tone is noticeably more stilted than Claude or Mistral for creative writing",
    "PRC content filters apply to politically sensitive topics",
    "Ollama support lags behind Qwen/Llama/Mistral release cycles",
  ],
  knownIssues: [
    {
      description: "GLM-5.4 is the new flagship, but its weights are not out yet (2026-11-23). Z.ai calls it its first loop transformer. It reuses 28 layers of the GLM-5 base for two passes, at about 750B parameters. It takes video, image, text and file input, with 1M context and 128K output. It launched in the GLM Coding Plan, ZCode and Z.ai Chat. The API followed at $1.40 input and $4.40 output per 1M tokens. Z.ai says it plans to open the weights 'after completing necessary safety hardening' and gives no date. It also admits the model can fall into 'marathon thinking' loops. On December 2, Mistral added GLM-5.4 to Mistral Cloud.",
      source: "Z.ai (z.ai/blog/glm-5.4, dated 2026-11-23; docs.z.ai/guides/llm/glm-5.4; docs.z.ai pricing page); Mistral (mistral.ai news, RSS 2026-12-02); Hugging Face zai-org list checked 2026-12-03, newest repos dated 2026-08-25 -- fetched 2026-12-03",
      date: "2026-11-23",
    },
    {
      description: "NAMED PRODUCTION DEPLOYMENT -- PERPLEXITY COMPUTER RUNS ON GLM 5.2, POST-TRAINED BY PERPLEXITY (disclosed 2026-09-21, third-party vendor-primary; recorded here 2026-09-28): Perplexity's research post 'Learning from real-world experience' describes post-training 'a Perplexity Computer model' with rejection-sampling fine-tuning plus hint-guided self-distillation on real sessions, and discloses that Computer sessions are served by **GLM 5.2** with the trained checkpoint offered as a model option in Computer; in live use the later checkpoint reduced tool-call failures by 21.2% relative (2.24% to 1.77%, statistically significant) with no significant change in user dissatisfaction. Why it matters for this page: it is the first time a major Western consumer AI product has publicly named a Z.ai model as the engine behind a flagship agent, and it validates the MIT-licensed 5.2 base (not the custom-licensed 5.3) as the version enterprises can post-train and ship. Perplexity's Portable Computer, by contrast, runs Qwen 3.8 27B or Perplexity's own PPLX 27B locally (9/24), not GLM.",
      source: "Perplexity (perplexity.ai/hub/blog/learning-from-real-world-experience, hub index date 'Sep 21, 2026') -- fetched 2026-09-28 via curl with browser UA; see perplexity.ts and perplexity-computer.ts",
      date: "2026-09-21",
    },
    {
      description: "**Date correction (2026-12-03):** Z.ai release notes date GLM-5.3 to 2026-08-18 and GLM-5.3-Flash to 2026-08-26. The Hugging Face weights for both were posted on 2026-08-25. STALENESS CATCH-UP -- GLM-5.3 AND GLM-5.3-FLASH WEIGHTS SHIPPED 2026-08-25, AND THE FLAGSHIP'S LICENCE CHANGED FROM MIT TO A CUSTOM ONE (vendor-primary via Z.ai's Hugging Face model cards and API pricing page; this page was last reviewed 2026-07-09 and still describes GLM-5.2 as current): **(1) GLM-5.3** -- 'uses the same base model as GLM-5.2 -- every gain comes from post-training.' Z.ai's claims: 'the most capable open-weights model for coding, with a 50% improvement over GLM-5.2 on our in-house Z.ai Code Bench', open-source SOTA on Terminal Bench 3.0 and Agents' Last Exam, and -- stated unusually plainly -- '**Emergent Cyber Capability**: As we scaled post-training, cyber capability developed faster than we expected. GLM-5.3 is state of the art on CyberGym for vulnerability discovery, and its gains are largest further up the exploitation chain, where it more than doubles GLM-5.2 on exploitation benchmarks.' **Vendor benchmark table (GLM-5.3 / GLM-5.2 / Kimi K3 / DeepSeek-V4-Pro-0813 / Qwen3.8-Max / Opus 4.8 / Fable 5 / GPT-5.6 Sol):** Terminal Bench 2.1 **88.2** / 81.0 / 88.3 / 87.9 / 86.6 / 85.0 / 88.0 / 88.8; Terminal Bench 3.0 **28.3** / 4.6 / 17.4 / - / - / 21.1 / 33.7 / 34.6; DeepSWE v1.1 **66.9** / 46.2 / 67.5 / 62.7 / 56.6 / 58.0 / 69.7 / 72.7; CyberGym **84.5** (highest in the table) / 77.2 / 80.0 / 83.3 / 78.5 / 78.1 / 83.8 / 83.6; ExploitBench 54.4 / 24.4 / 32.2 / - / 28.8 / 40.0 / 78.0 / 76.5; Toolathlon Verified 73.0; AutomationBench **48.2** (highest); HLE w/ tools 62.5; GDPval-AA v2 **1769** (highest, evaluated by Artificial Analysis). So on Z.ai's own numbers 5.3 is at parity with Kimi K3 and DeepSeek V4-Pro among open weights and still 3-6 points behind Fable 5 / Sol on the hardest agentic suites, while leading everyone on CyberGym and GDPval. **LICENCE: GLM-5.3 ships under a custom 'glm-5.3' licence, not MIT** -- a change from GLM-5.2's MIT and the reason the 'MIT licensed' claim in this page's tagline no longer applies to the flagship. **API price $1.40 input / $4.40 output per 1M, cache read $0.26**, same as 5.2 (limited-time free cache write). **(2) GLM-5.3-Flash** -- 'the first natively multimodal model in the GLM-5 series', **320B total / 18B active**, a newly trained base with a **hybrid sparse + linear attention** architecture and Manifold-Constrained Hyper-Connections, 30T-token multimodal corpus; Z.ai says it 'outperforms GLM-5.2 across benchmarks and real-world workloads at one-tenth the price, while approaching Claude Opus 4.8 on coding and agentic benchmarks.' **MIT licensed. API $0.15 / $0.50 per 1M, cache read $0.03.** `reasoning_effort` low/high/max (defaults to max). **THE CYBER DISCLOSURE DESERVES A SECOND LOOK:** Z.ai is openly publishing exploitation-chain benchmark gains on a downloadable model, three weeks after OpenAI's 'Defender's Window' post warned of an open-weight cyber model 'a few months behind the frontier' -- GLM-5.3's ExploitBench 54.4 is well below Fable 5's 78.0 and Sol's 76.5, so it is not frontier-level, but it is the strongest open-weight cyber result any vendor has published. **Also 8/25:** BF16 builds of both. **Why this was missed:** z.ai/blog now 404s to plain fetches; the Hugging Face zai-org index by createdAt is the reliable enumeration path.",
      source: "Hugging Face model cards zai-org/GLM-5.3 (created 2026-08-25, license glm-5.3, full benchmark table) and zai-org/GLM-5.3-Flash (created 2026-08-25, license mit); Z.ai API pricing (docs.z.ai/guides/overview/pricing: GLM-5.3 $1.4 / $0.26 cache / $4.4; GLM-5.3-Flash $0.15 / $0.03 / $0.50) -- all fetched 2026-09-14",
      date: "2026-08-25",
    },
    {
      description: "ZCODE HARNESS LAUNCHED (2026-07-02, press-verified): Zhipu released **ZCode**, an agentic-coding harness for GLM-5.2 that lets developers build autonomous coding assistants on the model -- an explicit shot at Anthropic's Claude Code, leaning on developer frustration with Anthropic's recent access restrictions and Zhipu's open-weights positioning. Launch incentives: **5 million free tokens for new ZCode users** and a 50% data-quota boost for existing subscribers. Open-source status implied but not explicitly confirmed -- verify the repo/license before building on it. Strategically this completes the GLM-5.2 story: MIT-licensed frontier weights + a first-party harness = a full Claude Code substitute stack from one Chinese lab",
      source: "SCMP (scmp.com/tech/tech-trends/article/3359170, 2026-07-02)",
      date: "2026-07-02",
    },
    {
      description: "INDEPENDENT BENCHMARK PUBLISHED (verified 2026-07-04): Artificial Analysis now has a citable independent eval for GLM-5.2 -- **Intelligence Index = 51, ranked #1 of 93 open-weight models** (artificialanalysis.ai/models/glm-5-2), corroborating the vendor's 'tops the open-weights index' claim with a third-party number. Keep the Zhipu-reported figures (SWE-Bench Pro 62.1%, Terminal-Bench 2.1 81.0%) labeled as vendor benchmarks -- the AA-51 is the independently-measured one to lead with.",
      source: "Artificial Analysis (artificialanalysis.ai/models/glm-5-2), Crypto Briefing",
      date: "2026-07-04",
    },
    {
      description: "MODEL LAUNCH (2026-06-13): **GLM-5.2** -- Z.ai's new open-weights flagship 'for long-horizon tasks', a substantial leap over GLM-5.1. ~753B-parameter MoE, MIT licensed, with a 1M-token context that sustains long-horizon work and the new **IndexShare** sparse-attention architecture that cuts per-token FLOPs ~2.9x at 1M-token context. Vendor-published benchmarks (third-party verification still settling): SWE-Bench Pro 62.1, GPQA-Diamond ~91.2, AIME 2026 ~99.2, HLE reasoning ~40.5. It tops the Artificial Analysis open-weights Intelligence Index, and VentureBeat reports it beats GPT-5.5 on several long-horizon coding benchmarks at roughly 1/6 the cost. MIT weights shipped to Hugging Face (zai-org/GLM-5.2) and ModelScope; works as a drop-in coding backend for Claude Code, Cline, and OpenCode. Note: exact active-parameter count for 5.2 was not published in the model card -- treat the MoE-active figure as unconfirmed pending a vendor spec sheet.",
      source: "Hugging Face zai-org/GLM-5.2 model card, VentureBeat (z-ais-open-weights-glm-5-2-beats-gpt-5-5...), z.ai/blog/glm-5.2",
      date: "2026-06-13",
    },
    {
      description: "GLM-4.6 requires specific tokenizer and chat template -- several community llama.cpp quants initially had broken tool-use until fixes landed",
      source: "Hugging Face discussions, GitHub issues",
      date: "2026-03",
    },
    {
      description: "Refuses discussion of Tiananmen, Taiwan, Xi Jinping -- same PRC content filters as DeepSeek and Qwen",
      source: "Reddit r/LocalLLaMA",
      date: "2026-02",
    },
  ],
  bestFor: "Coding teams that want a strong model at a low price. Use GLM-5.4 through the API or the GLM Coding Plan. Use GLM-5.3-Flash (MIT) or GLM-5.3 (custom licence) if you need to run the weights yourself.",
  notFor: "Consumer-facing English content generation (Mistral or Claude write better), or ultra-low-resource deployment (use Gemma 4 or Phi-4 instead).",
  verdict: "GLM is one of the best value coding families. GLM-5.4 (November 23, 2026) is the new flagship and costs the same as GLM-5.3. Its weights are not public, so for now it is a hosted model. If you need to self-host, GLM-5.3 is the stronger download but has a custom licence. GLM-5.3-Flash is MIT and costs only $0.15 / $0.50 per 1M on the API. The main weakness is the ecosystem: there are fewer Western fine-tunes and tutorials than for Qwen or DeepSeek.",

  lastReviewedDate: "2026-12-03",
  dataSources: [
    { name: "Z.ai: GLM-5.4: Toward Generalized Coding with Our First Loop Transformer (2026-11-23)", url: "https://z.ai/blog/glm-5.4", dateAccessed: "2026-12-03" },
    { name: "Z.ai docs: GLM-5.4 model guide", url: "https://docs.z.ai/guides/llm/glm-5.4", dateAccessed: "2026-12-03" },
    { name: "Z.ai API pricing (GLM-5.4 $1.40 / $0.26 / $4.40)", url: "https://docs.z.ai/guides/overview/pricing", dateAccessed: "2026-12-03" },
    { name: "Z.ai release notes (GLM-5.3 2026-08-18, GLM-5.3-Flash 2026-08-26)", url: "https://docs.z.ai/release-notes/new-released", dateAccessed: "2026-12-03" },
    { name: "Z.ai: GLM Coding Plan prices", url: "https://z.ai/subscribe", dateAccessed: "2026-12-03" },
    { name: "Mistral: GLM-5.4 on Mistral Cloud (2026-12-02)", url: "https://mistral.ai/news/glm-5-4/", dateAccessed: "2026-12-03" },
    { name: "Perplexity: Learning from real-world experience (2026-09-21) -- Computer sessions served by GLM 5.2, post-trained checkpoint, 21.2% fewer tool-call failures", url: "https://www.perplexity.ai/hub/blog/learning-from-real-world-experience", dateAccessed: "2026-09-28" },
    { name: "Hugging Face: zai-org/GLM-5.3 model card -- post-training upgrade of the 5.2 base, benchmark table, custom GLM-5.3 licence (created 2026-08-25)", url: "https://huggingface.co/zai-org/GLM-5.3", dateAccessed: "2026-09-14" },
    { name: "Hugging Face: zai-org/GLM-5.3-Flash model card -- 320B/18B active, natively multimodal, MIT (created 2026-08-25)", url: "https://huggingface.co/zai-org/GLM-5.3-Flash", dateAccessed: "2026-09-14" },
    { name: "Z.ai API pricing -- GLM-5.3 $1.40/$4.40, GLM-5.3-Flash $0.15/$0.50 per 1M (verified 2026-09-14)", url: "https://docs.z.ai/guides/overview/pricing", dateAccessed: "2026-09-14" },
    { name: "Artificial Analysis: GLM-5.2 (Intelligence Index 51, #1 open-weight)", url: "https://artificialanalysis.ai/models/glm-5-2", dateAccessed: "2026-07-04" },
    { name: "Hugging Face: zai-org/GLM-5.2 model card (specs, license, benchmarks)", url: "https://huggingface.co/zai-org/GLM-5.2", dateAccessed: "2026-06-18" },
    { name: "VentureBeat: Z.ai's open-weights GLM-5.2 beats GPT-5.5 on long-horizon coding for ~1/6 the cost", url: "https://venturebeat.com/technology/z-ais-open-weights-glm-5-2-beats-gpt-5-5-on-multiple-long-horizon-coding-benchmarks-for-1-6th-the-cost", dateAccessed: "2026-06-18" },
    { name: "Winbuzzer: Z.ai releases GLM-5.1 754B tops SWE-Bench Pro", url: "https://winbuzzer.com/2026/04/09/z-ai-releases-glm-5-1-754b-model-tops-swe-bench-pro-xcxwbn/", dateAccessed: "2026-04-17" },
    { name: "TestingCatalog: Zhipu AI launches GLM-5.1 open-source model for coding", url: "https://www.testingcatalog.com/zhipu-ai-launches-open-source-glm-5-1-model-for-coding-tasks/", dateAccessed: "2026-04-17" },
    { name: "Z.ai blog: GLM-4.6 and GLM-4.6V", url: "https://z.ai", dateAccessed: "2026-04-17" },
    { name: "Hugging Face THUDM collection", dateAccessed: "2026-04-17" },
    { name: "Artificial Analysis open-weights leaderboard", dateAccessed: "2026-04-17" },
    { name: "OpenRouter pricing", dateAccessed: "2026-04-17" },
  ],
  affiliateUrl: "https://z.ai",
  status: "active",
  benchmarks: {
    modelName: "GLM-5.2 (~753B MoE, launched 2026-06-13) -- vendor-published; third-party verification still settling",
    scores: [
      { name: "SWE-Bench Pro", score: 62.1, maxScore: 100, unit: "%" },
      { name: "GPQA Diamond", score: 91.2, maxScore: 100, unit: "%" },
      { name: "AIME 2026", score: 99.2, maxScore: 100, unit: "%" },
      { name: "Humanity's Last Exam (reasoning)", score: 40.5, maxScore: 100, unit: "%" },
      { name: "MMLU-Pro", score: 81.2, maxScore: 100, unit: "%" },
      { name: "HumanEval", score: 89.1, maxScore: 100, unit: "%" },
    ],
    lastUpdated: "2026-06-18",
  },
  systemRequirements: [
    {
      variant: "GLM-5.2 (~753B MoE, launched 2026-06-13, 1M context)",
      min: "256 GB RAM + 48 GB GPU (Q2 offload; community quants landing post-launch)",
      max: "8x H100 FP8 or 4x H200",
      notes: "MIT license. IndexShare sparse attention lowers per-token FLOPs ~2.9x at 1M context. Active-parameter count not published in the model card",
    },
    {
      variant: "GLM-5.1 (744B MoE / 40B active, launched 2026-04-07)",
      min: "256 GB RAM + 48 GB GPU (Q2 offload, production builds still landing)",
      max: "8× H100 FP8 or 4× H200",
      notes: "MIT license. Trained entirely on Huawei Ascend 910B, not Nvidia",
    },
    {
      variant: "GLM-4.6 (355B MoE, legacy)",
      min: "128 GB RAM + 24 GB GPU (Q3 offload)",
      max: "4× H100 FP8",
      notes: "MIT license -- zero commercial restrictions",
    },
    {
      variant: "GLM-4.6V (multimodal)",
      min: "128 GB RAM + 28 GB GPU (Q3 + vision tower)",
      max: "4× H100 FP8",
      notes: "Vision tower adds ~4 GB on top of base footprint",
    },
    {
      variant: "GLM-4-9B (small)",
      min: "6 GB VRAM (Q4)",
      max: "24 GB VRAM FP16",
    },
  ],

  personality: {
    oneLiner: "The Z.ai research model",
    tone: "Academic and structured. GLM-4.6's instruction-tuned chat tends toward outlined, bullet-heavy responses and leans on established phrasing rather than casual voice.",
    quirks: "Strong on multilingual and tool use, weaker at playful conversation. Smaller community fine-tuning ecosystem than Llama or Qwen, so fewer 'flavored' checkpoints to pick from -- most deployments run the base instruction-tune.",
  },
  metaTitle: "GLM-5.4 Review 2026: Price, Open Weights, Coding Plan",
  metaDescription: "GLM-5.4 review: Z.ai's Nov 23, 2026 flagship costs $1.40/$4.40 per 1M tokens. Weights are not public yet. GLM Coding Plan prices and GLM-5.3 compared.",
};
