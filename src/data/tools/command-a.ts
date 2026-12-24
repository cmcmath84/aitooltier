import { ToolReview } from "@/lib/types";

export const commandA: ToolReview = {
  slug: "command-a",
  name: "Cohere Command A",
  tagline: "**Cohere's pricing page lists Command A+ as free with an API key, but its docs cap newer Command models at 1,000 API calls a month until you talk to sales.** Command A+ (2026-05-20) is an Apache 2.0, 218B total / 25B active MoE covering 48 languages, with vision, reasoning and translation in one model that runs on 2x H100. The original 111B Command A keeps CC-BY-NC 4.0 weights.",
  category: "ai-local-models",
  url: "https://docs.cohere.com/docs/models",

  scores: {
    easeOfUse: 6.5,
    outputQuality: 8.5,
    value: 7,
    features: 8,
    overall: 7.5,
  },

  hasFreeTier: true,
  pricing: [
    {
      plan: "Self-hosted Command A+ (Apache 2.0)",
      price: "$0",
      features: [
        "Apache 2.0, commercial use allowed",
        "Weights on Hugging Face (CohereLabs; bf16, fp8 and w4a4)",
        "218B total / 25B active MoE; runs on 2x H100 or 1x B200",
        "128K input / 64K output context, 48 languages",
      ],
    },
    {
      plan: "Self-hosted Command A 111B (CC-BY-NC 4.0, research only)",
      price: "$0",
      features: [
        "Research + non-commercial use only",
        "Weights on Hugging Face",
        "2x H100 minimum for full-capability deployment",
        "Fine-tuning permitted for research purposes",
      ],
    },
    {
      plan: "Cohere API (Command A+)",
      price: "$0 / Free",
      period: "with an API key, rate-limited",
      features: [
        "Model ID command-a-plus-05-2026",
        "Cohere's pricing page shows $0 / Free for the API key and for the model download",
        "Docs: 20 requests a minute; trial keys, and production keys on newer models, get 1,000 API calls a month",
        "Production use: contact Cohere sales",
        "128K input, 64K output context",
      ],
    },
    {
      plan: "Cohere API (Command A and 2025 variants)",
      price: "Not listed",
      features: [
        "Command A, Command A Reasoning and Command A Vision are still Live in Cohere's docs",
        "cohere.com/pricing shows no per-token price for them",
        "Production keys get 500 requests a minute on Command A; Reasoning and Vision need a sales contact",
        "Enterprise SLAs, data residency, private deployments available",
      ],
    },
    {
      plan: "Cohere Enterprise contract",
      price: "Custom",
      features: [
        "Required for commercial self-hosting of the CC-BY-NC Command A weights",
        "Private cloud / air-gapped options available",
        "Governance + compliance add-ons for regulated industries",
      ],
    },
  ],

  pros: [
    "Command A+ is Apache 2.0 (2026-05-20), so the newest Command model can be self-hosted commercially without a Cohere contract, on as little as 2x H100 or 1x B200",
    "Best-in-class multilingual open-weight family for enterprise: Command A+ covers 48 languages including all official EU languages, and the original Command A's 23-language coverage (including Arabic, Korean, Japanese and Hindi) already beat Mistral and Llama for global enterprise deployment",
    "Runs on just 2x H100 at FP16 for the full 111B model -- much lower infrastructure bar than DeepSeek V3.2 (671B MoE needs 8x H100) or GLM-5.1 (744B MoE). Makes 'run your own frontier model on-prem' realistically achievable for mid-size enterprises",
    "256K context on the original Command A (Command A+ offers 128K input and 64K output), strong retrieval-augmented generation tuning, and enterprise-grade tool use. Cohere's enterprise heritage shows: the model is tuned for real business workflows (RAG over internal docs, multi-language customer support, structured extraction) rather than consumer chat",
    "Command A+ puts vision input, reasoning, translation and agentic tool use in one set of weights, so teams no longer need separate Command A Reasoning and Command A Vision deployments. One model to evaluate, procure and support",
  ],
  cons: [
    "The original 111B Command A weights are CC-BY-NC 4.0, so free self-hosting of that model is research / non-commercial only and commercial deployment requires a Cohere enterprise contract. Command A+ (Apache 2.0) removes that limit for the newest model, but check which checkpoint you deploy; other permissive options include Qwen, GLM, Granite, gpt-oss and Arcee Trinity (OpenMDW-1.1)",
    "Cohere has pivoted away from the consumer chatbot market -- there is no Cohere consumer product that competes with ChatGPT / Claude / Gemini. Command A is positioned squarely for enterprise developers, which means less community buzz and fewer third-party fine-tunes",
    "Absolute benchmarks don't top DeepSeek, GLM, or Qwen flagships -- Command A is optimized for enterprise multilingual RAG, not for peak reasoning or code benchmarks. Pick on fit, not on leaderboard",
    "Smaller open-source community than Llama or Qwen. Ollama / llama.cpp support is present but less aggressively optimized. Cohere's own API is the polished path",
  ],
  knownIssues: [
    {
      description: "Cohere and Aleph Alpha are now one company (2026-12-23). Cohere says its business combination with Aleph Alpha, a German AI company, 'has officially completed following all required regulatory approvals'. The combined company operates globally under the Cohere brand. Ilhan Scheer joins as Chief Operating Officer and Samuel Weinbach as Chief Research Officer. Cohere says it will keep investing in Canada and Germany, and will work more closely with Schwarz Digits and STACKIT on European infrastructure. The post announces no change to Command models, prices or licences. Cohere's changelog has no new Command entry, and its newest item is still Parse 5.1 from December 16.",
      source: "Cohere blog (cohere.com/blog/cohere-and-aleph-alpha-complete-business-combination, JSON-LD datePublished 2026-12-23); Cohere changelog (docs.cohere.com/changelog) and deprecations page (docs.cohere.com/docs/deprecations) -- fetched 2026-12-24",
      date: "2026-12-23",
    },
    {
      description: "Cohere's newest launches are not Command models (2026-12-16 and 2026-12-17). On Dec 17, Cohere introduced North Code, a coding platform for large companies. Its agents write code, review pull requests and can check each one for security problems. It works with models from any provider, and Cohere says it builds on open-source projects including OpenCode. It runs on dedicated Cohere infrastructure today, with on-premises planned for 2027. It is sold through Cohere's sales team, and no price is public. On Dec 16, Cohere released Parse 5.1, a document parsing model for 80 languages, at $1.00 per 1,000 pages, down from $1.50. Parse 5.0 is deprecated on February 15, 2027. Cohere's deprecations page lists no retirement date for any Command A model as of 2026-12-17.",
      source: "Cohere blog (cohere.com/blog/introducing-north-code, JSON-LD datePublished 2026-12-17; cohere.com/blog/parse-5-1, 2026-12-16) + Cohere changelog (docs.cohere.com/changelog, December 16, 2026) + docs.cohere.com/docs/deprecations -- fetched 2026-12-17",
      date: "2026-12-17",
    },
    {
      description: "Price correction: Cohere lists Command A+ as free, not $2.50 / $10 (checked 2026-12-10). Cohere's pricing table shows Command A+ at '$0 / Free' for an API key and '$0 / Free' for the model download. Earlier versions of this page said $2.50 input and $10 output per 1M tokens, but the live table does not show that price. The catch is usage limits. Cohere's docs allow 20 requests a minute on Command A+. They also say trial keys, and production keys on newer Command models, are limited to 1,000 API calls a month. For production use, Cohere says to contact sales. You can also self-host the Apache 2.0 weights. The original Command A no longer appears in the pricing table.",
      source: "cohere.com/pricing (Generative models tab, rendered via Firecrawl) + docs.cohere.com/docs/rate-limits + docs.cohere.com/docs/models -- fetched 2026-12-10",
      date: "2026-12-10",
    },
    {
      description: "LICENSE SCOPE (checked 2026-10-29): the original command-a-03-2025 is still Live in Cohere's docs with 256K context, and its Hugging Face weights remain CC-BY-NC 4.0. Command A Reasoning and Command A Vision are also still listed as Live, but Command A+ now covers vision and reasoning in one model. Earlier versions of this page framed CC-BY-NC as covering the whole family.",
      source: "docs.cohere.com/docs/models + huggingface.co/CohereLabs/command-a-03-2025 (license cc-by-nc-4.0), fetched 2026-10-29",
      date: "2026-10-29",
    },
    {
      description: "Newer Cohere open models use the North name (2026-06-09 and 2026-09-09). Cohere calls Command A+ 'the last model in the Command A family', and no Command model has shipped since. North Mini Code (2026-06-09) is a 30B total, 3B active coding model under Apache 2.0. North Small Translate (2026-09-09) uses the same 218B total, 25B active size as Command A+, but it is built for translation, and its weights are CC BY-NC 4.0, so non-commercial only. Cohere's changelog entries from 2026-10-29 to 2026-12-10 cover Model Vault, Embed 5, Rerank 5 and Transcribe 2, not Command.",
      source: "Cohere changelog (docs.cohere.com/changelog: June 9, September 9, November 3, November 4 and December 7, 2026 entries) + docs.cohere.com/docs/models -- fetched 2026-12-10",
      date: "2026-09-09",
    },
    {
      description: "COMMAND A+ RELEASED UNDER APACHE 2.0 (2026-05-20, Cohere changelog): Cohere released 'Command A+, the last model in the Command A family of models, combining support for vision inputs, reasoning capabilities, translation capabilities, and agentic tasks all within the same model.' It is Cohere's first mixture-of-experts model, 25B active / 218B total parameters (128 experts, 8 active per token), with 48 languages, 128K input and 64K output context, and it deploys on '1 x B200 or 2 x H100s'. License: Apache 2.0, with bf16, fp8 and w4a4 weights on Hugging Face (CohereLabs). Model ID: command-a-plus-05-2026. For the current API price, see the 2026-12-10 entry.",
      source: "Cohere changelog (docs.cohere.com/changelog, May 20, 2026) + huggingface.co/CohereLabs command-a-plus model card, fetched 2026-10-29",
      date: "2026-05-20",
    },
    {
      description: "CC-BY-NC 4.0 licensing creates commercial-use ambiguity: research and evaluation are fine on self-hosted weights, but production / revenue-generating deployment requires a Cohere enterprise contract. Many open-weight-adopters miss this and assume the model is Apache-2.0-equivalent. It is not (this applies to the original command-a-03-2025 weights; Command A+, released 2026-05-20, is Apache 2.0)",
      source: "Cohere model documentation",
      date: "2025-12",
    },
    {
      description: "Command A's multilingual strength sometimes surprises Western teams -- quality in languages like Korean, Arabic, Hindi is genuinely better than Llama or Mistral at comparable sizes. Worth testing specifically if multilingual is a requirement rather than trusting general benchmarks",
      source: "Enterprise customer reports, Cohere docs",
      date: "2025-11",
    },
  ],
  bestFor: "Mid-size to large enterprises needing a multilingual open-weight model with low-ish infrastructure requirements (2x H100 for full model). Especially good for retrieval-augmented generation over internal document stores, multi-language customer support, and workflows touching Asian / Middle Eastern / African languages where Command A's coverage materially beats Llama or Mistral. Also a strong pick for teams already in Cohere's enterprise ecosystem. Pick Command A+ if you need Apache 2.0 weights for commercial self-hosting or 48-language coverage.",
  notFor: "Teams that require Apache-2.0 / MIT licensing should skip the original Command A and use Command A+ or other permissive models (Qwen, GLM, Granite, gpt-oss, or Arcee Trinity under OpenMDW-1.1). Also not the right pick for consumer chat or for peak-benchmark chasing; Command A optimizes for enterprise fit, not leaderboard position.",
  verdict: "Cohere Command A is the most credible enterprise-multilingual open-weight family in 2026, and Command A+ (2026-05-20) fixed its biggest weakness. The original 111B model covers 23 languages and deploys on 2x H100, but its weights are CC-BY-NC 4.0, so commercial self-hosting needs a Cohere enterprise contract. Command A+ is Apache 2.0, covers 48 languages, folds vision and reasoning into one 218B-total / 25B-active MoE that still fits on 2x H100, and is listed as free with a rate-limited API key; production API use goes through Cohere sales. For new deployments, start with Command A+; the original remains the choice only if you need its 256K context.",

  lastReviewedDate: "2026-12-24",
  dataSources: [
    { name: "Cohere docs: Deprecations (newest entry 2026-12-16, Parse 5.0; no Command A model listed)", url: "https://docs.cohere.com/docs/deprecations.md", dateAccessed: "2026-12-24" },
    { name: "Cohere changelog (newest entry still Parse 5.1, December 16, 2026; no new Command entry)", url: "https://docs.cohere.com/changelog", dateAccessed: "2026-12-24" },
    { name: "Cohere: Cohere and Aleph Alpha complete business combination (2026-12-23)", url: "https://cohere.com/blog/cohere-and-aleph-alpha-complete-business-combination", dateAccessed: "2026-12-24" },
    { name: "Cohere: Introducing North Code (2026-12-17)", url: "https://cohere.com/blog/introducing-north-code", dateAccessed: "2026-12-17" },
    { name: "Cohere: Parse 5.1 (2026-12-16)", url: "https://cohere.com/blog/parse-5-1", dateAccessed: "2026-12-17" },
    { name: "Cohere changelog: Parse 5.1 (December 16, 2026); no new Command entry", url: "https://docs.cohere.com/changelog", dateAccessed: "2026-12-17" },
    { name: "Cohere docs: Deprecations (newest entry 2026-12-16, Parse 5.0; no Command A model listed)", url: "https://docs.cohere.com/docs/deprecations.md", dateAccessed: "2026-12-17" },
    { name: "Cohere changelog: Command A+ (May 20, 2026), North models, and entries through Dec 7, 2026", url: "https://docs.cohere.com/changelog", dateAccessed: "2026-12-10" },
    { name: "Cohere pricing: Command A+ listed as $0 / Free (API key and model download)", url: "https://cohere.com/pricing", dateAccessed: "2026-12-10" },
    { name: "Cohere docs: API keys and rate limits (Command A+ 20 req/min; 1,000 calls a month on trial keys and newer models)", url: "https://docs.cohere.com/docs/rate-limits.md", dateAccessed: "2026-12-10" },
    { name: "Cohere docs: Models overview (Command A+, Command A, Reasoning, Vision all Live)", url: "https://docs.cohere.com/docs/models.md", dateAccessed: "2026-12-10" },
    { name: "Hugging Face: CohereLabs/c4ai-command-a-03-2025 (license cc-by-nc-4.0)", url: "https://huggingface.co/api/models/CohereLabs/c4ai-command-a-03-2025", dateAccessed: "2026-12-10" },
    { name: "Hugging Face CohereLabs (command-a-plus-05-2026 apache-2.0; command-a-03-2025 cc-by-nc-4.0)", url: "https://huggingface.co/CohereLabs", dateAccessed: "2026-10-29" },
    { name: "Cohere: Command A model documentation", url: "https://docs.cohere.com/docs/models", dateAccessed: "2026-04-17" },
    { name: "VentureBeat: Cohere Command A launches", url: "https://venturebeat.com/ai/cohere-targets-global-enterprises-with-new-highly-multilingual-command-a-model-requiring-only-2-gpus", dateAccessed: "2026-04-17" },
  ],
  affiliateUrl: "https://docs.cohere.com/docs/models",
  status: "active",
  systemRequirements: [
    {
      variant: "Command A+ (218B total / 25B active MoE)",
      min: "2× H100 or 1× B200 (Cohere's stated minimum)",
      max: "Not published; fp8 and w4a4 quantized weights are on Hugging Face",
      notes: "Apache 2.0. 128 experts, 8 active per token. 128K input / 64K output",
    },
    {
      variant: "Command A (111B)",
      min: "2× H100 80 GB FP16",
      max: "4× H100 for production serving with multi-tenant load",
      notes: "CC-BY-NC 4.0 on weights (research only). Commercial requires Cohere enterprise contract",
    },
  ],
  metaTitle: "Cohere Command A and A+ Review 2026: Open-Weight LLM",
  metaDescription: "Cohere Command A review. Command A+: Apache 2.0 MoE, 25B active of 218B, 48 languages, vision, reasoning, 2x H100, free API key with caps. Original is CC-BY-NC.",
};
