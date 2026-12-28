import { ToolReview } from "@/lib/types";

export const tabnine: ToolReview = {
  slug: "tabnine",
  name: "Tabnine",
  tagline: "**Tabnine is now an enterprise-only product owned by Tricentis. The IDE marketplaces list the individual plugin as '(Legacy) Tabnine' and say it takes no new users, while Tabnine Enterprise still ships monthly releases, most recently the v6.7.34 security release on Dec 3, 2026.** Tricentis bought Tabnine on July 30, 2026, and tabnine.com now redirects to tricentis.com.",
  category: "ai-code-assistants",
  url: "https://www.tabnine.com",

  scores: {
    easeOfUse: 8,
    outputQuality: 6,
    value: 5,
    features: 6,
    overall: 6.3,
  },

  hasFreeTier: false,
  pricing: [
    {
      plan: "Basic and Dev (individual plans, closed to new users)",
      price: "Not sold",
      features: [
        "The VS Code and JetBrains listings are now titled '(Legacy) Tabnine' and say Tabnine does not onboard new users to this plugin",
        "Last public prices (March 2026): Basic $0, Dev $9 a month",
        "Tabnine's docs describe only two subscriptions: Enterprise (SaaS) and Enterprise (private installation)",
      ],
    },
    {
      plan: "Enterprise (SaaS or private installation)",
      price: "Contact sales",
      features: [
        "Secure SaaS, or self-hosted in a private VPC, on-premises or fully air-gapped",
        "Tabnine Agent in the IDE and the Tabnine CLI, plus Chat and the Context Engine",
        "Admins choose the models: Tabnine's own, Claude, GPT and Gemini models, open models, or their own endpoints",
        "Organization-wide monthly Agent budget and cost controls (v6.7.0, Oct 21, 2026)",
        "Contact enterprise@tabnine.com; tabnine.com/pricing redirects to a Tricentis contact form",
      ],
    },
  ],

  pros: [
    "Privacy-first approach -- code never leaves your machine on the local model, which matters for regulated industries",
    "Enterprise plugins cover VS Code, JetBrains, Eclipse and Visual Studio, and there is a Tabnine CLI, so teams do not have to switch editors",
    "Admins choose which models their developers can use: Tabnine's own, Claude, GPT and Gemini models, open models such as Devstral, GLM and Qwen, or private endpoints",
    "The Enterprise Context Engine -- a graph-plus-vector model of an organization's repos, docs, tickets and APIs -- is the asset Tricentis paid for, and it still deploys on-premises, in a private VPC or fully air-gapped",
    "Lightweight and fast -- completions appear instantly without the latency you sometimes get with cloud-based tools",
  ],
  cons: [
    "Individuals cannot sign up any more. The plugin is labeled '(Legacy) Tabnine' on the VS Code and JetBrains marketplaces, and the only plans in the docs are Enterprise ones",
    "Since the 2026-07-30 Tricentis acquisition there is no public pricing and no Tabnine blog -- tabnine.com redirects to Tricentis, and the stated plan is to fold the technology into a testing platform",
    "Completion quality has fallen behind GitHub Copilot, Grok Build (formerly Cursor) and Devin Desktop (formerly Windsurf) -- the suggestions are shorter and less contextual",
    "There is no way to try it without talking to sales, while GitHub Copilot and Claude Code both sell self-serve plans",
  ],
  knownIssues: [
    {
      description: "Security release v6.7.34, and nothing else has moved (2026-12-03). Tabnine's release notes list v6.7.34, dated December 3, 2026. The entry sums up the security updates shipped after v6.7.7. It tightens account, administrator, invitation and SCIM authorization checks, including checks for deactivated accounts and revoked sessions. It adds protection for stored model-provider credentials and limits model connection testing to administrators. The Context Engine gets stronger repository and team access checks. We checked again on December 28. tabnine.com still redirects to tricentis.com. The VS Code and JetBrains listings are still titled '(Legacy) Tabnine'. The docs still describe only Enterprise plans, and the Tricentis newsroom lists no new Tabnine release.",
      source: "Tabnine docs release notes (docs.tabnine.com/main/administering-tabnine/release-notes, v6.7.34 'December 3, 2026'); Visual Studio Marketplace (TabNine.tabnine-vscode, 9,676,659 installs), JetBrains Marketplace API (plugin 12798), Tabnine docs Subscription Plans, tricentis.com/news and the tabnine.com redirect -- all fetched 2026-12-28",
      date: "2026-12-03",
    },
    {
      description: "Individual plugin closed to new users, while Tabnine Enterprise keeps shipping (2026-11-24). The VS Code Marketplace listing is now titled '(Legacy) Tabnine' and says: 'Tabnine does not onboard new users to this plugin.' The JetBrains listing says the same and points to enterprise@tabnine.com. Tabnine has not published when this changed, and this page did not record the label on 2026-10-06. The enterprise product is still active. Version 6.7.0 on Oct 21 made the new Tabnine Agent available to every team with Agent access and added an organization-wide monthly Agent budget. Version 6.7.5 on Nov 18 let developers apply Chat suggestions directly in VS Code, JetBrains, Eclipse and Visual Studio. Version 6.7.7 followed on Nov 24.",
      source: "Visual Studio Marketplace (TabNine.tabnine-vscode, title '(Legacy) Tabnine', v3.335.0, 9,670,162 installs) and JetBrains Marketplace (plugin 12798, name '(Legacy) Tabnine') -- both fetched 2026-12-07; Tabnine docs release notes (docs.tabnine.com, v6.7.0 'October 21, 2026', v6.7.5 'November 18, 2026', v6.7.7 'November 24, 2026') -- fetched 2026-12-07",
      date: "2026-11-24",
    },
    {
      description: "Tricentis One lists an Enterprise Context Engine (2026-11-25). Tricentis published a page for Tricentis One, which it calls 'the unified control system for software quality'. One of its four main parts is an 'Enterprise Context Engine', which lets customers 'deploy quality agents that work within the context of how your organization builds and releases software.' That is the same name as the Tabnine technology Tricentis said it would build into its platform when it bought Tabnine. The page does not mention Tabnine by name and gives no prices. Tricentis One starts with three testing workflows across its qTest and Tosca products, such as turning manual tests into Tosca automation.",
      source: "Tricentis (tricentis.com/one, JSON-LD datePublished 2026-11-25) -- fetched 2026-12-07; Tricentis newsroom (tricentis.com/news) lists no Tabnine release after 2026-07-30 -- fetched 2026-12-07",
      date: "2026-11-25",
    },
    {
      description: "TRICENTIS ACQUIRED TABNINE -- THE 'ENTERPRISE CONTEXT ENGINE' IS BEING FOLDED INTO A SOFTWARE-TESTING PLATFORM, AND THE STANDALONE MARKETING SITE IS GONE (2026-07-30, acquirer press release; site state checked 2026-10-06): Tricentis, 'the global leader in agentic quality engineering', 'announced the acquisition of Tabnine, the AI-coding platform purpose-built for secure, context-aware enterprise software development' and said it 'will integrate Tabnine's Enterprise Context Engine technology into the Tricentis Agentic Quality Engineering Platform'. The release describes the engine as 'a structured, continuously updated knowledge graph of an organization's systems' (entities, dependencies and architectural patterns pulled from repositories, documentation, tickets, APIs and infrastructure metadata) that deploys 'on-premises, in a private VPC, or fully air-gapped'; Tricentis cites customer-reported 'up to a two-times improvement in AI accuracy, up to 80 percent reduction in token consumption' and 'up to 50 percent faster time to resolution'. Tabnine founder and CEO Dror Weiss: 'Bringing our technology into that platform is exactly what it was built for.' **No deal terms were disclosed, and the release does not mention the Tabnine IDE product, its plans or its users at all.** **What we verified on 2026-10-06:** tabnine.com now 301-redirects to tricentis.com/products, tabnine.com/pricing redirects to a Tricentis contact form, and tabnine.com/blog redirects to Tricentis Learn -- so the $9 Dev and $39 Enterprise prices this page carried since March have no vendor source any more; docs.tabnine.com still serves the product documentation; the Tabnine VS Code extension is still listed (version 3.335.0, about 9.64 million installs); app.tabnine.com returned HTTP 503 at check time. **How to read it:** this is an acqui-integration by a QA vendor, not a continuation of Tabnine as a Copilot competitor. Existing enterprise customers should ask Tricentis about contract continuity; individuals should assume the Dev plan is no longer sold. This page keeps its 'active' status because the extension and docs are live and no end-of-life has been announced, but the category comparison now reads Tabnine as legacy. **Missed window note:** the acquisition closed more than two months before it reached this page; the staleness sweep caught it.",
      source: "Tricentis (tricentis.com/news/tricentis-acquires-tabnine/, dateline 'AUSTIN, Texas -- July 30, 2026') -- fetched 2026-10-06 via curl; tabnine.com, tabnine.com/pricing and tabnine.com/blog redirect targets observed 2026-10-06; Visual Studio Marketplace (TabNine.tabnine-vscode, Version 3.335.0, '9,643,109 installs') and docs.tabnine.com, both fetched 2026-10-06; app.tabnine.com HTTP 503 on 2026-10-06",
      date: "2026-07-30",
    },
    {
      description: "Completions in TypeScript projects sometimes suggest patterns from outdated library versions",
      source: "GitHub Issues",
      date: "2026-02",
    },
    {
      description: "JetBrains plugin occasionally causes IDE slowdowns, especially in larger Java projects",
      source: "JetBrains Marketplace Reviews",
      date: "2026-01",
    },
  ],
  bestFor: "Existing Tabnine Enterprise customers, especially regulated teams that need a self-hosted or air-gapped coding agent, and Tricentis shops. Individuals cannot sign up.",
  notFor: "Individual developers and small teams -- the individual plugin takes no new users. GitHub Copilot, Claude Code, Grok Build (formerly Cursor) and Devin Desktop (formerly Windsurf) are the self-serve options.",
  verdict: "Tabnine carved out a niche with privacy and on-premise deployment, and that niche is what Tricentis bought on July 30, 2026. Since then Tabnine has become an enterprise-only product. The individual plugin is labeled Legacy and takes no new users, the marketing site redirects to Tricentis, and there is no public price list. The enterprise product is not standing still, though. Monthly releases keep adding Agent features, admin budgets and model choices, and Tricentis now lists an Enterprise Context Engine in its new Tricentis One platform. For regulated enterprises that need a self-hosted or air-gapped coding agent, Tabnine Enterprise is still worth a sales call. For everyone else, it is not something you can sign up for, and the self-serve tools were already ahead on completion quality.",

  lastReviewedDate: "2026-12-28",
  dataSources: [
    { name: "Tabnine docs: Release Notes (v6.7.34 security release, December 3, 2026)", url: "https://docs.tabnine.com/main/administering-tabnine/release-notes", dateAccessed: "2026-12-28" },
    { name: "tabnine.com (redirects to tricentis.com/products; /pricing redirects to tricentis.com/contact-us)", url: "https://www.tabnine.com", dateAccessed: "2026-12-28" },
    { name: "Visual Studio Marketplace: '(Legacy) Tabnine' (9,676,659 installs)", url: "https://marketplace.visualstudio.com/items?itemName=TabNine.tabnine-vscode", dateAccessed: "2026-12-28" },
    { name: "JetBrains Marketplace: '(Legacy) Tabnine' plugin listing (still closed to new users)", url: "https://plugins.jetbrains.com/api/plugins/12798", dateAccessed: "2026-12-28" },
    { name: "Tabnine docs: Subscription Plans (still Enterprise SaaS and private installation only)", url: "https://docs.tabnine.com/main/welcome/readme/tabnine-subscription-plans", dateAccessed: "2026-12-28" },
    { name: "Tabnine docs: AI Models (unchanged since 2026-12-07)", url: "https://docs.tabnine.com/main/welcome/readme/ai-models", dateAccessed: "2026-12-28" },
    { name: "Tricentis newsroom (no Tabnine release after 2026-07-30)", url: "https://www.tricentis.com/news", dateAccessed: "2026-12-28" },
    { name: "Tricentis One (unchanged since 2026-12-07)", url: "https://www.tricentis.com/one", dateAccessed: "2026-12-28" },
    { name: "Visual Studio Marketplace: '(Legacy) Tabnine' -- 'does not onboard new users to this plugin' (v3.335.0, 9,670,162 installs)", url: "https://marketplace.visualstudio.com/items?itemName=TabNine.tabnine-vscode", dateAccessed: "2026-12-07" },
    { name: "JetBrains Marketplace: '(Legacy) Tabnine' plugin listing", url: "https://plugins.jetbrains.com/api/plugins/12798", dateAccessed: "2026-12-07" },
    { name: "Visual Studio Marketplace: Tabnine for Enterprise extension (enterprise customers only)", url: "https://marketplace.visualstudio.com/items?itemName=TabNine.tabnine-vscode-self-hosted-updater", dateAccessed: "2026-12-07" },
    { name: "Tabnine docs: Release Notes (v6.7.0 Oct 21 to v6.7.7 Nov 24, 2026)", url: "https://docs.tabnine.com/main/administering-tabnine/release-notes", dateAccessed: "2026-12-07" },
    { name: "Tabnine docs: Subscription Plans (Enterprise SaaS and private installation)", url: "https://docs.tabnine.com/main/welcome/readme/tabnine-subscription-plans", dateAccessed: "2026-12-07" },
    { name: "Tabnine docs: AI Models (model choices for Agent and Chat)", url: "https://docs.tabnine.com/main/welcome/readme/ai-models", dateAccessed: "2026-12-07" },
    { name: "Tricentis One (page published 2026-11-25; lists an Enterprise Context Engine)", url: "https://www.tricentis.com/one", dateAccessed: "2026-12-07" },
    { name: "Tricentis: Tricentis Acquires Tabnine to Further Scale Agentic Quality Engineering for the Enterprise (2026-07-30)", url: "https://www.tricentis.com/news/tricentis-acquires-tabnine/", dateAccessed: "2026-10-06" },
    { name: "Tabnine docs (still live 2026-12-07); tabnine.com and /pricing redirect to Tricentis", url: "https://docs.tabnine.com/main", dateAccessed: "2026-12-07" },
    { name: "Tabnine official site", dateAccessed: "2026-03-27" },
    { name: "G2 Reviews", dateAccessed: "2026-03-27" },
    { name: "GitHub Issues", dateAccessed: "2026-03-27" },
  ],
  affiliateUrl: "https://www.tabnine.com",
  status: "active",
  poweredBy: "Tabnine's own models, plus admin-selected Claude, GPT, Gemini and open models (Devstral, GLM, Qwen, MiniMax) or private endpoints",
  metaTitle: "Tabnine Review 2026: Enterprise-Only Under Tricentis",
  metaDescription: "Tabnine review: owned by Tricentis since July 2026, it now sells only Enterprise plans and the individual plugin is Legacy. What still ships, and alternatives.",
};
