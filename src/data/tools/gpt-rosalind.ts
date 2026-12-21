import { ToolReview } from "@/lib/types";

export const gptRosalind: ToolReview = {
  slug: "gpt-rosalind",
  name: "GPT-Rosalind (OpenAI)",
  tagline: "OpenAI's family of models for life sciences research, open to approved organizations only. **GPT-6 Rosalind joined the family on 2026-10-30 at $10 input / $50 output per 1M tokens, for organizations approved for the Research tier.** Some US university labs can apply for up to 30 free seats through the Rosalind Academic Plan.",
  category: "ai-llms",
  url: "https://openai.com/index/introducing-gpt-rosalind/",

  scores: {
    easeOfUse: 3,
    outputQuality: 9,
    value: 7,
    features: 8,
    overall: 6.8,
  },

  hasFreeTier: false,
  pricing: [
    {
      plan: "Rosalind Academic Plan (from 2026-10-15)",
      price: "$0",
      period: "per seat per month, up to 30 seats for up to 12 months",
      features: ["US university labs only; the PI or lab lead applies and OpenAI vets the institution, the lead and the intended use", "GPT-Rosalind access subject to trusted-access approval, plus all commercially available frontier OpenAI models within plan limits", "Rosalind Workbench tool orchestration (medicinal chemistry, genomics, wet-lab assistance)", "No API access; research data not used for training by default; a payment card is required during setup", "Labs at universities with ChatGPT Edu cannot use this offer; they apply inside their Edu workspace and keep its billing terms"],
    },
    {
      plan: "GPT-6 Rosalind API (Research tier, trusted access)",
      price: "$10 / $50",
      period: "per 1M input / output tokens",
      features: [
        "Cached input $1 per 1M tokens; long context costs $20 input / $75 output",
        "Promotional price, available at least through December 31, 2026",
        "Released 2026-10-30 as gpt-6-rosalind for a limited set of approved Research organizations",
        "Also runs in Work and Codex, but not in the Chat tab; Enterprise workspaces start with a two-week admin preview that is off by default",
      ],
    },
    {
      plan: "GPT-Rosalind Research and Discovery API (trusted access)",
      price: "$5 / $25",
      period: "per 1M input / output tokens",
      features: [
        "gpt-rosalind-research and gpt-rosalind-discovery; cached input $0.50 per 1M tokens",
        "Discovery uses Rosalind 5.5 with stricter monitoring, for everyday science such as literature review and data analysis",
        "Generally available to eligible organizations worldwide since September 2026; prices took effect October 5, 2026",
        "Enterprise and Business customers can apply; a subscription alone does not grant access; not on Amazon Bedrock",
      ],
    },
    {
      plan: "Life Sciences Codex Plugin",
      price: "Free plugin",
      features: [
        "50+ scientific tool integrations (PubMed, BioRxiv, UniProt, etc.)",
        "Works with Codex cloud agent for multi-step research workflows",
        "Anyone can use the plugin with OpenAI's general models; using it with GPT-Rosalind still needs approval",
      ],
    },
    {
      plan: "Public access",
      price: "Not available",
      features: [
        "No consumer version: every user needs trusted-access approval through an organization or lab",
        "This is an enterprise and research tool",
      ],
    },
  ],

  pros: [
    "Since 2026-10-15 a vetted US university lab can get GPT-Rosalind at no cost: the Rosalind Academic Plan gives up to 30 Business Standard seats free for up to 12 months, with the other frontier OpenAI models included",
    "OpenAI's first named vertical/domain-specific model -- signals a new strategy beyond general-purpose GPT-5.x. The pattern (vertical + gated rollout + blue-chip launch partners) echoes the 2026-04-07 Anthropic Mythos Preview / Project Glasswing model and suggests how frontier-lab productization will work in 2026 and beyond",
    "Launch partners Amgen, Moderna, Allen Institute, Thermo Fisher are credible biotech and research institutions -- not just splashy logos. Suggests the model has been meaningfully trained/tuned on real biology data with real domain expertise in the loop",
    "Life Sciences Codex plugin is the practical hook -- 50+ scientific tool integrations (PubMed, BioRxiv, UniProt, scientific Python libraries) mean Codex can now run multi-step research workflows: literature search, protein lookup, reagent ordering scripts, experimental design in one chain",
    "OpenAI is now playing in the space Anthropic's Mythos targets (gated domain models) with Nvidia's vertical strategy (BioNeMo, Evo) and Google's Med-PaLM lineage. Competition drives rapid improvement",
  ],
  cons: [
    "You cannot simply sign up. An Enterprise or Business organization, or a US university lab, has to apply, pass a review and have an owner accept the terms",
    "Domain-specific model, so for general-purpose work Claude Opus 5.5, GPT-6.3 Astra or Gemini 4 Argon remain the right answer -- GPT-Rosalind will be narrower in scope even once broadly available",
    "The strongest model, GPT-6 Rosalind, needs a separate Research approval. Approval for the Discovery tier does not include it",
    "The published scores are OpenAI's own. The June 2026 update beat GPT-5.5 by small margins on two of OpenAI's three tests, and one test uses private data that outsiders cannot check",
  ],
  knownIssues: [
    {
      description: "The way university labs apply has changed. OpenAI's help page, updated around December 19, 2026, now says labs at schools with a ChatGPT Edu agreement must apply inside that Edu workspace. The lead researcher applies for the whole lab, and each group can hold up to 30 people. Those labs pay under the university's normal terms. The Rosalind Academic Plan, with its free seats, is only for US university labs without an OpenAI Enterprise agreement. It needs a new workspace and a payment card at setup. Prices for GPT-6 Rosalind and the older models have not changed since our last check on December 3.",
      source: "OpenAI Help Center: GPT-Rosalind for life sciences research (20001193) and Rosalind Academic Plan (20001602), both marked 'Updated: 2 days ago'; OpenAI API pricing -- fetched 2026-12-21",
      date: "2026-12-19",
    },
    {
      description: "Context, not a Rosalind release: on 2026-11-24 OpenAI published research showing that its general GPT-6 models can design proteins using only reasoning and code. In lab tests with Onava, proteins based on GPT-6.2 designs showed binding for at least one protein on each of five targets. Of 322 small proteins tested, 35 bound (10.9%). Specialized models still supplied the sequences and picked the candidates, and OpenAI calls predicting a whole protein structure a clear weakness. It matters here because general models are moving into Rosalind's territory. The post announces no change to Rosalind access or prices.",
      source: "OpenAI (openai.com/index/gpt-6-models-demonstrate-intrinsic-protein-design-capabilities/, November 24, 2026), fetched 2026-12-03",
      date: "2026-11-24",
    },
    {
      description: "OpenAI published a full version of MedChemBench, its drug chemistry test, on November 20, 2026. It has 99 problems taken from published research. GPT-6.2 Astra, a general model, earned 84.5% of the available credit. GPT-6 Astra earned 83.3%. The post gives no score for any Rosalind model, so you cannot tell from it whether the specialist model is better. Do not compare these numbers with the MedChemBench scores from June 2026 further down this page. OpenAI does not say the two tests are the same.",
      source: "OpenAI: Can AI help scientists identify promising drug candidates? (openai.com/index/introducing-medchembench/, November 20, 2026) -- fetched 2026-12-21",
      date: "2026-11-20",
    },
    {
      description: "GPT-6 Rosalind was released on 2026-10-30 as gpt-6-rosalind. It is limited to organizations approved for the Research tier. It works in ChatGPT Work and Codex, and in the API where separately approved. It is not in the Chat tab. The price is $10 input and $50 output per 1M tokens, which OpenAI calls promotional and promises at least through December 31, 2026. In Enterprise workspaces it starts with a two-week admin preview and is off by default. This page missed the release; it was recorded on 2026-12-03.",
      source: "OpenAI API changelog (Oct 30, 2026), API pricing and GPT-Rosalind help article, fetched 2026-12-03",
      date: "2026-10-30",
    },
    {
      description: "Correction: this page kept calling GPT-Rosalind an invite-only research preview. OpenAI said on 2026-09-11 that it was leaving research preview and was available worldwide to eligible organizations through trusted access. The API changelog dates general availability of gpt-rosalind-research to 2026-09-08. Prices took effect on 2026-10-05: $5 input and $25 output per 1M tokens. There are now two tiers. Discovery covers everyday research with stricter monitoring. Research covers frontier biology and needs extra review.",
      source: "OpenAI (openai.com/index/introducing-new-capabilities-to-gpt-rosalind/, 'Update on September 11, 2026'), API changelog (Sep 8, 2026), API pricing and help article, fetched 2026-12-03",
      date: "2026-09-11",
    },
    {
      description: "Correction: this page said OpenAI had published no benchmarks. It published three in June 2026, when it rebuilt GPT-Rosalind on GPT-5.5. All three are OpenAI's own tests against GPT-5.5. MedChemBench (drug chemistry) was 27.5% against 25.1%. GeneBench (genomics) was 21.6% against 20.4%, with 31% fewer tokens. LabWorkBench (lab work) was 63.2% against 55.8%. LabWorkBench uses private data, so outsiders cannot repeat it.",
      source: "OpenAI (openai.com/index/introducing-new-capabilities-to-gpt-rosalind/), fetched 2026-12-03",
      date: "2026-06-03",
    },
    {
      description: "ROSALIND ACADEMIC PLAN -- FREE SEATS FOR US ACADEMIC LABS, STILL BEHIND TRUSTED ACCESS (2026-10-15, vendor-primary): OpenAI introduced the Rosalind Academic Plan 'to help more academic scientists access GPT-Rosalind, our dedicated life sciences model, which combines frontier reasoning with Rosalind workbench that enables specialized tool orchestration across medicinal chemistry, genomics, wet-lab assistance, and other scientific applications'. **Terms:** 'Up to 30 Business Standard seats at $0 per user per month for up to 12 months'; 'Access to all commercially available frontier OpenAI models, subject to plan usage limits'; research data 'not used to train our models by default'; 'API access is not included at this time.' **Eligibility:** 'currently available to academic labs at U.S. universities'; PIs and lab leads at universities without an Enterprise agreement apply through OpenAI's trusted access process, those with one go through the university. OpenAI verifies the institution and the lead's identity and appointment and reviews research activities and intended use; applying 'doesn't give your lab immediate access'. Quoted users include labs at UCSF. **What changed for this page:** GPT-Rosalind is no longer limited to a handful of named enterprise partners -- a vetted academic lab can now get it at no cost -- but it is still not self-serve and there is still no public benchmark or consumer access. Separately, OpenAI's Enterprise token rate card (early October) lists GPT-Rosalind-Research for select Enterprise plans (see the ChatGPT page).",
      source: "OpenAI (openai.com/index/introducing-the-rosalind-academic-plan/, publicationDateText 'October 15, 2026') + ChatGPT release notes 'October 15, 2026' -- fetched 2026-10-15 via curl with browser UA",
      date: "2026-10-15",
    },
    {
      description: "At launch on 2026-04-16 there was no self-serve signup and fewer than 10 partners were named. No date for wider access was given then. Access opened to eligible organizations in September 2026, as described above",
      source: "OpenAI launch post",
      date: "2026-04",
    },
    {
      description: "At launch there were no independent benchmark results. OpenAI's claims of better life-science reasoning than its general models relied on its own tests. That is still true of the scores it published in June 2026, described above",
      source: "VentureBeat, OpenAI launch coverage",
      date: "2026-04",
    },
  ],
  bestFor: "Organizations and US university labs in biology, drug discovery, protein science or related fields that can pass OpenAI's trusted-access review. Also relevant to anyone building life-sciences AI products who needs to understand where OpenAI's vertical strategy is heading.",
  notFor: "General-purpose use (use GPT-6.3 Astra, Claude Opus 5.5 or Gemini 4 Argon). Individual users outside an approved organization or US academic lab, because there is no self-serve access. Teams that need it on Amazon Bedrock.",
  verdict: "GPT-Rosalind started in April 2026 as a small preview with Amgen, Moderna, the Allen Institute and Thermo Fisher. It is now a family of models with public prices and two access tiers. Discovery is for everyday research. Research is for frontier biology and adds GPT-6 Rosalind, released on 2026-10-30. Any eligible organization can apply, and US university labs without a ChatGPT Edu or other Enterprise agreement can get up to 30 free seats. The gate is still real: OpenAI reviews each applicant, and a subscription alone is not enough. The published gains over GPT-5.5 are OpenAI's own numbers and are mostly small. If you cannot get approval, Rosalind Workbench and the Life Sciences plugin for Codex work without the model.",

  lastReviewedDate: "2026-12-21",
  dataSources: [
    { name: "OpenAI Help Center: GPT-Rosalind for life sciences research (ChatGPT Edu application route)", url: "https://help.openai.com/en/articles/20001193-gpt-rosalind-for-life-sciences-research", dateAccessed: "2026-12-21" },
    { name: "OpenAI Help Center: Rosalind Academic Plan (eligibility, payment card, 30 seats)", url: "https://help.openai.com/en/articles/20001602", dateAccessed: "2026-12-21" },
    { name: "OpenAI API pricing: Rosalind models unchanged, promotional price at least through December 31, 2026", url: "https://developers.openai.com/api/docs/pricing.md", dateAccessed: "2026-12-21" },
    { name: "OpenAI: Introducing GPT-Rosalind (Life Sciences plugin free for all users with general models)", url: "https://openai.com/index/introducing-gpt-rosalind/", dateAccessed: "2026-12-21" },
    { name: "OpenAI: Can AI help scientists identify promising drug candidates? -- MedChemBench (November 20, 2026)", url: "https://openai.com/index/introducing-medchembench/", dateAccessed: "2026-12-21" },
    { name: "OpenAI Help Center: GPT-Rosalind for life sciences research (tiers, GPT-6 Rosalind Research, access routes)", url: "https://help.openai.com/en/articles/20001193-gpt-rosalind-for-life-sciences-research", dateAccessed: "2026-12-03" },
    { name: "OpenAI API pricing: Life Sciences trusted-access models", url: "https://developers.openai.com/api/docs/pricing.md", dateAccessed: "2026-12-03" },
    { name: "OpenAI API changelog (Oct 30 gpt-6-rosalind; Sep 8 gpt-rosalind-research general availability)", url: "https://developers.openai.com/api/docs/changelog.md", dateAccessed: "2026-12-03" },
    { name: "OpenAI: Introducing new capabilities to GPT-Rosalind (June 3, 2026; updated September 11, 2026)", url: "https://openai.com/index/introducing-new-capabilities-to-gpt-rosalind/", dateAccessed: "2026-12-03" },
    { name: "OpenAI: GPT-6 models demonstrate intrinsic protein-design capabilities (November 24, 2026)", url: "https://openai.com/index/gpt-6-models-demonstrate-intrinsic-protein-design-capabilities/", dateAccessed: "2026-12-03" },
    { name: "OpenAI: Bringing GPT-Rosalind to academic research labs -- Rosalind Academic Plan (2026-10-15)", url: "https://openai.com/index/introducing-the-rosalind-academic-plan/", dateAccessed: "2026-10-15" },
    { name: "OpenAI ChatGPT release notes -- October 15, 2026: applications for the Rosalind Academic Plan", url: "https://help.openai.com/en/articles/6825453-chatgpt-release-notes", dateAccessed: "2026-10-15" },
    { name: "OpenAI: Introducing GPT-Rosalind", url: "https://openai.com/index/introducing-gpt-rosalind/", dateAccessed: "2026-04-17" },
    { name: "VentureBeat: OpenAI debuts GPT-Rosalind + Codex plugin", url: "https://venturebeat.com/technology/openai-debuts-gpt-rosalind-a-new-limited-access-model-for-life-sciences-and-broader-codex-plugin-on-github", dateAccessed: "2026-04-17" },
    { name: "Industry analysis of vertical AI strategy", dateAccessed: "2026-04-17" },
  ],
  affiliateUrl: "https://openai.com/index/introducing-gpt-rosalind/",
  status: "active",
  metaTitle: "GPT-Rosalind Review 2026: OpenAI's Life Sciences Models",
  metaDescription: "GPT-Rosalind review: GPT-6 Rosalind costs $10/$50 per 1M tokens, older models $5/$25. Approval required. Free seats for US university labs.",
};
