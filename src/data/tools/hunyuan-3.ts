import { ToolReview } from "@/lib/types";

export const hunyuan3: ToolReview = {
  slug: "hunyuan-3",
  name: "Tencent Hy4 / Hy3 (formerly Hunyuan)",
  tagline: "Tencent's open-weight AI models. **Hy4.1 flash arrived on December 22, 2026 as open weights: 220B parameters with 12B active, text and image input, and up to 1M tokens. Since December 24 it also answers Tencent Cloud API calls to hy4-flash at the same $0.07 / $0.281 per 1M tokens.** The flagship Hy4 (November 4) costs $0.834 in / $2.501 out per 1M tokens. All three use the Tencent Hy License, which limits big companies that sell access to AI models.",
  category: "ai-llms",
  url: "https://hy.tencent.ai/",

  scores: {
    easeOfUse: 7,
    outputQuality: 8,
    value: 9.5,
    features: 8,
    overall: 8.1,
  },

  hasFreeTier: true,
  pricing: [
    {
      plan: "Free (consumer)",
      price: "$0",
      features: [
        "Yuanbao app (Tencent's consumer chatbot), including its free Agent function",
        "WorkBuddy and CodeBuddy (the launch offers for Hy4 and Hy4 flash have ended)",
        "ima and other Tencent products",
        "Basic usage limits apply",
      ],
    },
    {
      plan: "API (Hy4)",
      price: "$0.834",
      period: "per 1M input tokens",
      features: [
        "$2.501 per 1M output tokens, $0.042 per 1M cache-hit tokens (Tencent Cloud TokenHub list price)",
        "50% off on TokenHub until the end of 2026-12-31, Beijing time",
        "770B total / 49B active MoE, 1M-token context, text and image input",
        "Also on OpenRouter ($0.417 in / $1.2505 out during the sale) and Together AI ($0.83 in / $2.50 out), checked 2026-12-14",
      ],
    },
    {
      plan: "API (Hy4 flash)",
      price: "$0.07",
      period: "per 1M input tokens",
      features: [
        "$0.281 per 1M output tokens, $0.003 per 1M cache-hit tokens (Tencent Cloud TokenHub)",
        "About 220B total / 12B active, 1M-token context, text and image input",
        "Tencent suggests it for most everyday tasks, and Hy4 for harder work such as long coding jobs",
        "Same price on OpenRouter (checked 2026-12-14)",
        "Since 2026-12-24 the hy4-flash model ID is served by Hy4.1 flash at the same rates (Tencent Cloud notice)",
      ],
    },
    {
      plan: "API (Hy3)",
      price: "$0.132",
      period: "per 1M input tokens",
      features: [
        "$0.528 per 1M output tokens, $0.033 per 1M cache-hit tokens (Tencent Cloud TokenHub, international pricing)",
        "295B total / 21B active MoE, 256K context",
        "OpenRouter had no active host for Hy3 on 2026-12-14",
      ],
    },
    {
      plan: "Self-hosted (open weights)",
      price: "$0 + GPU costs",
      features: [
        "On Hugging Face and ModelScope: Hy4, Hy4 flash, Hy4 preview, and Hy3 (plus FP8 builds)",
        "Hy4 and Hy4 flash use the Tencent Hy License; Hy3 and Hy4 preview stay on Apache 2.0",
        "Tencent's example commands for Hy4 and Hy4 flash use 8 GPUs with the FP8 build; for Hy3 it recommends 8 GPUs such as H20-3e or larger-memory GPUs",
      ],
    },
  ],

  pros: [
    "Hy4.1 flash (2026-12-22) is a newer open-weight model with only 12B parameters active per token. Tencent reports 74.9% on OSWorld 2.1 for computer use",
    "Hy4 flash is very cheap -- $0.07 in / $0.281 out per 1M tokens with a 1M-token context and image input. Tencent says it slightly beats the much larger Hy4 preview at about 1/13 of the cost per task, on its own internal test",
    "Hy4 can now see -- it reads images and charts, and it can operate apps through a graphical screen or a command line. Earlier Hy models in this family were text only",
    "A 1M-token context on Hy4 and Hy4 flash, and 256K on Hy3, which is plenty for long documents and agents",
    "Full weights are downloadable, including base models for Hy4 and Hy4 flash, so you can run or fine-tune them yourself",
    "Some outside evidence -- in the OpenClaw Foundation's ShellBench update (2026-12-03), Hy4 had the highest single-attempt pass rate among the open-weight models in the cost comparison: 49.3%, at about 8.5 cents per attempt. Tencent is a donor to that foundation, but the foundation says Tencent did not help build the test",
    "Wide reach in China -- Tencent runs these models in Yuanbao, WorkBuddy, CodeBuddy, WeCom, QQ, and ima",
  ],
  cons: [
    "The license got tighter -- Hy4 and Hy4 flash are not Apache 2.0. If you sell general access to AI models, you may need a separate written license from Tencent (see known issues)",
    "Most of the headline results come from Tencent itself, such as its blind test with 213 finance professionals (Hy4 3.04 out of 4, DeepSeek-V4.1-Flash-1017 2.97). Wait for independent tests before you rely on them",
    "PRC content filters apply -- expect refusals or blandness on Tiananmen, Taiwan sovereignty, Xi Jinping, and other politically sensitive topics. Pattern matches DeepSeek and Qwen",
    "English-language polish lags Claude and GPT for nuanced writing tasks -- this is a coding / reasoning / Chinese-language pick first, prose-quality pick second",
    "Hy4 can think for too long. Tencent's team called this a known issue in a November 2026 Q&A. Tencent also says a notable gap remains between Hy4 and the top closed models on hard math, long coding jobs, and advanced image questions",
    "Both Hy4 models are too big for a home computer -- Tencent's own setup examples use 8 GPUs",
  ],
  knownIssues: [
    {
      description: "Tencent Cloud documented a new kind of model, Hy Decision Flash. Its API name is hy-decision-v0.1-flash and it has a 256k context length. It does not write an answer. It checks text and images against questions you define and returns a decision with probabilities. It handles single-choice, yes or no, and rating questions, with up to 64 questions in one call. Tencent suggests it for intent recognition, content classification, routing, risk checks and quality scoring. The documentation page was last updated on December 30, 2026, and first showed up in the TokenHub menu between December 28 and December 31. It gives no price, and Tencent has posted no launch notice, so we cannot say when it opened or what it costs.",
      source: "Tencent Cloud docs: Decision Model (tencentcloud.com/document/product/1300/87736, 'Last updated: 2026-12-30') and the TokenHub announcements page -- fetched 2026-12-31",
      date: "2026-12-30",
    },
    {
      description: "Tencent Cloud moved its Hy4 flash API to Hy4.1 flash on December 24, 2026. A Tencent Cloud notice says the switch started at 14:00 Beijing time and needs no action from you. The model ID stays hy4-flash, and calls are billed at the existing rates. So the Hy4.1 flash API price is the Hy4 flash price: $0.07 in and $0.281 out per 1M tokens. If you test against exact outputs, run those tests again, because the same ID now answers with a newer model.",
      source: "Tencent Cloud notice 'Notice on the Silent Upgrade of the Hy4 flash model to Hy4.1 flash model' (tencentcloud.com/announce/detail/101657, published 2026-12-24) -- fetched 2026-12-28",
      date: "2026-12-24",
    },
    {
      description: "Tencent released Hy4.1 flash as open weights on December 22, 2026. Tencent calls it its most cost-effective Hy model so far. It has 220B total parameters, including 64B Engram parameters, with 12B active per token. It reads text and images and takes up to 1M tokens. Tencent says it reaches a 74.9% task success rate on OSWorld 2.1, up 6.8 points from Hy4 flash, and that computer use with it is now in WorkBuddy. A small built-in drafter model called DFly2.1 (0.85B) is included for speculative decoding. An INT4 version is also posted. The model card says Hy4.1 flash is priced the same as Hy4 flash and that Hy4 pricing is unchanged. We found no Hy4.1 flash price on the Tencent pages we saved on December 24. The licence is the Tencent Hy License. The card names no hardware requirement.",
      source: "Tencent model card on Hugging Face (tencent/Hy4.1-flash README; API record createdAt 2026-12-22) -- read 2026-12-24",
      date: "2026-12-22",
    },
    {
      description: "Hy4 preview is on its way out of Tencent's cloud (2026-12-07). Tencent said it would remove the hy4-preview model from TokenHub on December 7, 2026, Beijing time, and told users to switch to hy4. Some users are moved to Hy4 automatically, but for others calls to hy4-preview will fail. On December 14 the price page still showed it as 'To Be Discontinued'. Hy4 has the same list price. The Hy4 preview weights are still on Hugging Face under Apache 2.0.",
      source: "Tencent Cloud notice (tencentcloud.com/announce/detail/101604, listed 2026-11-09); Tencent Cloud model pricing -- fetched 2026-12-14",
      date: "2026-12-07",
    },
    {
      description: "Hy4 and Hy4 flash come with a new license (2026-11-20). The Tencent Hy License is based on Apache 2.0 but adds rules for companies that sell general access to AI models, for example through an API. They need a separate written license if they make more than US$50 million a year in total revenue, or before using the model in a product with more than 100 million monthly users. Using the model only inside your own company is exempt. So are apps that use it just for specific features. Hy3 and Hy4 preview keep plain Apache 2.0.",
      source: "Hugging Face: tencent/Hy4 LICENSE, Section 10 (added to the Hy4 repo 2026-11-20); the identical tencent/Hy4-flash LICENSE was added 2026-11-18 -- fetched 2026-12-14",
      date: "2026-11-20",
    },
    {
      description: "Tencent released Hy4 flash, a smaller and much cheaper model (2026-11-16). It costs $0.07 in / $0.281 out per 1M tokens. It takes text and images and up to 1M tokens. Tencent says it slightly beats Hy4 preview overall at about 1/13 of the cost per task. On Tencent's own WorkIndex test it scored 42.1, against 39.7 for Hy4 preview and 51.4 for Hy4. Tencent suggests flash for everyday office work and Hy4 for hard tasks. Tencent's pages disagree slightly on its size: 224B parameters in the announcement, 220B on the model card.",
      source: "Tencent newsroom: Hy4 flash launch (2026-11-16); huggingface.co/tencent/Hy4-flash model card",
      date: "2026-11-16",
    },
    {
      description: "Tencent released the full version of Hy4 (2026-11-04). It is the same size as Hy4 preview (770B total, 49B active) and has the same list price. It adds image input and computer use for the first time. In Tencent's blind test with 213 finance professionals, Hy4 scored 3.04 out of 4, ahead of DeepSeek-V4.1-Flash-1017 (2.97), Kimi K3.1 Pro (2.68) and GLM-5.3 (2.68). Tencent ran that test. Tencent's announcement and model card also give different hallucination rates for Hy4, so this page quotes neither.",
      source: "Tencent newsroom: Hy4 launch (2026-11-04); huggingface.co/tencent/Hy4 model card; hy.tencent.ai/research/hy4",
      date: "2026-11-04",
    },
    {
      description: "Tencent released Hy4 preview (2026-08-28), a 770B total / 49B active model with a 1M-token context and Apache 2.0 weights on Hugging Face and ModelScope. The model card warned that it could reason for too long and check its own work too much. The full Hy4 has since replaced it.",
      source: "Tencent: Tencent Releases and Open-Sources Tencent Hy4 preview (2026-08-28); huggingface.co/tencent/Hy4-preview",
      date: "2026-08-28",
    },
    {
      description: "Which site is official: Tencent renamed Hunyuan to Tencent Hy. Its English site is hy.tencent.ai, and you can try the models at aistudio.tencent.ai. The address aistudio.tencent.com is the Chinese version. The site hy3ai.com, which this page once listed as the product site, is a community page and not a Tencent property",
      source: "hy.tencent.ai, aistudio.tencent.com (international-site banner), huggingface.co/tencent/Hy4; hy3ai.com footer (checked 2026-11-02)",
      date: "2026-12-14",
    },
    {
      description: "HY3 REACHED GA (2026-07-06): Tencent officially released the final Hy3 model, upgrading the preview launched on 23 April with strengthened reinforcement learning and higher-quality data. Same architecture (295B total / 21B active MoE, 256K context) but two material changes: (1) it ships under **Apache 2.0** with the preview's **EU / UK / South Korea use restriction lifted**, open-weights day-one on Hugging Face + ModelScope; (2) heavily strengthened autonomous-agent capability -- Caixin reported a **~90% task-completion rate** across several Tencent internal applications, and Yuanbao added a free Agent function. API is served via **Tencent Cloud's TokenHub** platform",
      source: "Tencent (tencent.com/en-us/articles/2202386.html), Caixin Global (2026-07-06), TechNode (2026-07-07), Pandaily",
      date: "2026-07-06",
    },
    {
      description: "List prices on Tencent Cloud's international price page on 2026-12-14, per 1M tokens (input / output / cached input): Hy4 $0.834 / $2.501 / $0.042, Hy4 flash $0.07 / $0.281 / $0.003, and Hy3 $0.132 / $0.528 / $0.033. Hy4 is half price there until the end of December 31, 2026, Beijing time. Tencent's launch post gives rougher Hy4 figures of about $0.90 / $2.70, so use the price page. We did not check prices in mainland China",
      source: "Tencent Cloud: Model pricing (tencentcloud.com/document/product/1300/78937) -- fetched 2026-12-14",
      date: "2026-12-14",
    },
    {
      description: "PRC content filtering applies. Hy3 declines to engage on Tiananmen Square, Taiwan sovereignty, and other regulated topics. Same operating reality as DeepSeek, Qwen, Kimi, GLM -- if your use case needs unfiltered geopolitics, choose a Western frontier model or a community-tuned open-weights variant",
      source: "Pattern from DeepSeek/Qwen; Hy3 follows the same regulatory regime",
      date: "2026-04",
    },
  ],
  bestFor:
    "Developers who want a very cheap API for everyday tasks (Hy4 flash at $0.07 per 1M input tokens), teams that want a large open model with image input and a 1M-token context (Hy4), and products for Chinese-speaking users. Hy3 is still a good pick if you need plain Apache 2.0 weights.",
  notFor:
    "English-first creative writing (Claude or GPT are stronger), topics the Chinese government treats as sensitive, or teams that need a long record of independent testing. Large companies that sell access to AI models should read the Tencent Hy License before using Hy4 or Hy4 flash.",
  verdict:
    "Tencent has moved fast: Hy3 in July 2026, then the full Hy4 and Hy4 flash in November. Hy4 flash is the one to try first. It costs $0.07 / $0.281 per 1M tokens and handles text, images, and very long inputs. Hy4 at $0.834 / $2.501 is the stronger model for hard work, though it can think for too long and still trails the best closed models, by Tencent's own account. There are three catches. Most of the test results come from Tencent, Chinese content rules apply, and the new models use a Tencent license with limits for large model sellers. If you need plain Apache 2.0, Hy3 still has it.",

  lastReviewedDate: "2026-12-31",
  dataSources: [
    { name: "Tencent Cloud docs: Decision Model (Hy Decision Flash, hy-decision-v0.1-flash; last updated 2026-12-30)", url: "https://www.tencentcloud.com/document/product/1300/87736", dateAccessed: "2026-12-31" },
    { name: "Tencent Cloud notice: Hy4 flash silently upgraded to Hy4.1 flash (2026-12-24)", url: "https://www.tencentcloud.com/announce/detail/101657", dateAccessed: "2026-12-28" },
    { name: "Hugging Face model card: tencent/Hy4.1-flash (2026-12-22)", url: "https://huggingface.co/tencent/Hy4.1-flash/raw/main/README.md", dateAccessed: "2026-12-24" },
    { name: "Hugging Face API record: tencent/Hy4.1-flash (createdAt 2026-12-22)", url: "https://huggingface.co/api/models/tencent/Hy4.1-flash", dateAccessed: "2026-12-24" },
    { name: "Tencent: Hy4 launch (2026-11-04)", url: "https://www.tencent.com/tencent-launches-hy4-joining-the-ranks-of-the-worlds-leading-open-source-ai-models/", dateAccessed: "2026-12-14" },
    { name: "Tencent: Hy4 flash launch (2026-11-16)", url: "https://www.tencent.com/tencent-launches-hy4-flash-to-power-high-speed-cost-efficient-ai-deployment-for-everyday-workflows/", dateAccessed: "2026-12-14" },
    { name: "Tencent: Inside Hy4 -- AI team answers Reddit's questions (2026-11-27)", url: "https://www.tencent.com/inside-hy4-tencents-ai-team-answers-reddits-questions/", dateAccessed: "2026-12-14" },
    { name: "Tencent Hy: Introducing Hy4 (research page)", url: "https://hy.tencent.ai/research/hy4", dateAccessed: "2026-12-14" },
    { name: "Hugging Face: tencent/Hy4 model card", url: "https://huggingface.co/tencent/Hy4/raw/main/README.md", dateAccessed: "2026-12-14" },
    { name: "Hugging Face: tencent/Hy4 LICENSE (Tencent Hy License 1.0)", url: "https://huggingface.co/tencent/Hy4/raw/main/LICENSE", dateAccessed: "2026-12-14" },
    { name: "Hugging Face: tencent/Hy4-flash model card", url: "https://huggingface.co/tencent/Hy4-flash/raw/main/README.md", dateAccessed: "2026-12-14" },
    { name: "Tencent Cloud: Model pricing (TokenHub, international)", url: "https://www.tencentcloud.com/document/product/1300/78937", dateAccessed: "2026-12-14" },
    { name: "Tencent Cloud: Notice on decommissioning Hy4 preview", url: "https://www.tencentcloud.com/announce/detail/101604", dateAccessed: "2026-12-14" },
    { name: "Tencent Cloud: TokenHub announcements list", url: "https://www.tencentcloud.com/document/product/1300/80199", dateAccessed: "2026-12-14" },
    { name: "OpenRouter models API (tencent/hy4, tencent/hy4-flash)", url: "https://openrouter.ai/api/v1/models", dateAccessed: "2026-12-14" },
    { name: "OpenRouter API: tencent/hy3 endpoints (none active)", url: "https://openrouter.ai/api/v1/models/tencent/hy3/endpoints", dateAccessed: "2026-12-14" },
    { name: "Together AI pricing (Tencent Hy4)", url: "https://www.together.ai/pricing", dateAccessed: "2026-12-14" },
    { name: "OpenClaw: Tencent deepens its partnership with the Foundation (ShellBench Hy4 figures, 2026-12-06)", url: "https://openclaw.ai/blog/tencent-openclaw-foundation-partnership", dateAccessed: "2026-12-14" },
    { name: "Tencent Hy (official English site)", url: "https://hy.tencent.ai/", dateAccessed: "2026-12-14" },
    { name: "Hy AI Studio (international site)", url: "https://aistudio.tencent.ai/", dateAccessed: "2026-12-14" },
    { name: "Hy AI Studio (Chinese site)", url: "https://aistudio.tencent.com/", dateAccessed: "2026-12-14" },
    { name: "Tencent: Tencent Releases and Open-Sources Tencent Hy4 preview (2026-08-28)", url: "https://www.tencent.com/tencent-releases-and-open-sources-tencent-hy4-preview/", dateAccessed: "2026-12-14" },
    { name: "Tencent: Hunyuan officially releases Hy3 (GA, 2026-07-06)", url: "https://www.tencent.com/en-us/articles/2202386.html", dateAccessed: "2026-12-14" },
    { name: "Hugging Face: tencent/Hy4-preview model card", url: "https://huggingface.co/tencent/Hy4-preview/raw/main/README.md", dateAccessed: "2026-12-14" },
    { name: "Hugging Face: tencent/Hy3 model card", url: "https://huggingface.co/tencent/Hy3/raw/main/README.md", dateAccessed: "2026-12-14" },
    { name: "Caixin Global: Tencent launches final Hunyuan 3 model with free AI-agent feature (2026-07-06)", url: "https://www.caixinglobal.com/2026-07-06/tencent-launches-upgraded-hunyuan-3-ai-model-with-free-agent-feature-102461489.html", dateAccessed: "2026-07-22" },
    { name: "TechNode: Tencent launches Hunyuan Hy3, integrates across products (2026-07-07)", url: "https://technode.com/2026/07/07/tencent-launches-hunyuan-hy3-integrates-model-across-multiple-products/", dateAccessed: "2026-07-22" },
    { name: "Caixin Global: Tencent unveils new AI model to close gap with rivals (2026-04-23)", url: "https://www.caixinglobal.com/2026-04-23/tencent-unveils-new-ai-model-to-close-gap-with-rivals-102437241.html", dateAccessed: "2026-04-25" },
    { name: "HuggingFace: tencent/Hy3-preview", url: "https://huggingface.co/tencent/Hy3-preview", dateAccessed: "2026-04-25" },
    { name: "Pandaily: How Tencent is building its global AI moat", url: "https://pandaily.com/beyond-the-model-race-how-tencent-is-building-its-global-ai-moat", dateAccessed: "2026-04-25" },
    { name: "Dataconomy: Tencent uses product rollout to define Hy3 Preview", url: "https://dataconomy.com/2026/04/24/tencent-uses-product-rollout-not-just-benchmarks-to-define-hy3-preview/", dateAccessed: "2026-04-25" },
    { name: "hy3ai.com (third-party community information page, not Tencent)", url: "https://hy3ai.com/", dateAccessed: "2026-11-02" },
  ],
  affiliateUrl: "https://aistudio.tencent.ai/",
  status: "active",

  systemRequirements: [
    {
      variant: "Hy4 (770B total, 49B active MoE)",
      min: "8 GPUs with the FP8 build (Tencent vLLM / SGLang example commands)",
      max: "Multi-GPU datacenter node for the 1M-token context",
      notes: "Tencent Hy License, not Apache 2.0. Weights: tencent/Hy4, tencent/Hy4-FP8, and tencent/Hy4-base",
    },
    {
      variant: "Hy4 flash (about 220B total, 12B active)",
      min: "8 GPUs with the FP8 build (Tencent vLLM / SGLang example commands)",
      max: "8-GPU datacenter node",
      notes: "Tencent Hy License, not Apache 2.0. Weights: tencent/Hy4-flash, tencent/Hy4-flash-FP8, and tencent/Hy4-flash-base. Tencent also links a compressed GGUF build for testing",
    },
    {
      variant: "Hy3 (295B total, 21B active MoE)",
      min: "8 GPUs -- Tencent recommends H20-3e or other GPUs with larger memory",
      max: "8-GPU datacenter node (BF16; Hy3-FP8 build also published)",
      notes: "Apache 2.0. Weights: tencent/Hy3 and tencent/Hy3-FP8 on Hugging Face. 21B-active means inference is cheaper than the 295B total suggests, but production serving wants datacenter GPUs",
    },
    {
      variant: "Hy4 preview (770B total, 49B active MoE)",
      min: "8 GPUs with tensor parallel 8 on the FP8 build (Tencent vLLM / SGLang reference commands)",
      max: "Multi-GPU datacenter node for the 1M-token context",
      notes: "Apache 2.0. Weights: tencent/Hy4-preview and tencent/Hy4-preview-FP8. Built-in MTP layer for speculative decoding",
    },
  ],

  personality: {
    oneLiner: "Tencent's first serious open-weights LLM",
    tone: "Direct and structured, similar to DeepSeek's chat tone -- compact answers in technical domains, reasonable Chinese-language polish, English noticeably less expressive than Claude or GPT.",
    quirks: "PRC content filters apply across the same set of regulated topics as DeepSeek and Qwen. Distribution via Yuanbao, WorkBuddy, CodeBuddy, and Weixin means many Hy users in the wild are talking to it through Tencent app surfaces rather than a developer console.",
  },
  metaTitle: "Tencent Hy4 and Hy3 Review 2026 (formerly Hunyuan)",
  metaDescription: "Tencent Hy4 review: 1M context, image input, $0.834/$2.501 per 1M tokens. Hy4 flash costs $0.07/$0.281. What the new Tencent Hy License limits.",
};
