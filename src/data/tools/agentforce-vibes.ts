import { ToolReview } from "@/lib/types";

export const agentforceVibes: ToolReview = {
  slug: "agentforce-vibes",
  name: "Agentforce Vibes",
  tagline: "**Every org outside Gov Cloud gets free daily Vibes use: 60 requests or 1.2 million tokens a day on Claude Sonnet 5.5, shared across the org. Paid access is Flex Credits at $500 per 100k, or a flat fee that Salesforce lists at $125 per user a month.** Salesforce's AI development environment for building on the platform, shipped as an IDE and VS Code extension under the AIforce umbrella.",
  category: "ai-agent-orchestration",
  url: "https://www.salesforce.com/agentforce/",

  scores: {
    easeOfUse: 6,
    outputQuality: 8,
    value: 6.5,
    features: 9,
    overall: 7.4,
  },

  hasFreeTier: true,
  pricing: [
    {
      plan: "Daily Free (shared org allowance)",
      price: "$0",
      features: [
        "60 requests or 1,200,000 tokens per day, whichever the org reaches first; resets daily",
        "Runs on Claude Sonnet 5.5",
        "On for every org outside Gov Cloud since extension v4.46.0 (Dec 12, 2026); Developer Edition orgs keep ongoing access",
        "The allowance is shared by everyone in the org, not per user",
        "With no paid access, chat pauses until the next daily reset",
      ],
    },
    {
      plan: "Flex Credits (metered)",
      price: "$500",
      period: "per 100k Flex Credits (USD list)",
      features: [
        "Claude Sonnet 5.5 (default), Claude Sonnet 5, Claude Opus 4.8 / 5 / 5.5, GPT 5.4, GPT-6 Luna, GPT 6.1 Sol",
        "Billed per 2,000-token increment by Prompt Usage Type (Starter, Basic, Standard, Advanced); Opus uses Advanced prompts",
        "Same credits as the rest of Agentforce; tracked in Digital Wallet",
      ],
    },
    {
      plan: "Unmetered (Platform Developer and Admin AI User permission set licence)",
      price: "$125",
      period: "user/month (USD list price for Flat Fee Access)",
      features: [
        "Flat fee per user; Salesforce says to contact sales for detailed pricing",
        "GPT 6.0 Luna included (contractual fair use); the guide still lists GPT 5, which extension v4.48.0 retired",
        "Premium models Claude Sonnet 5.5 (default) and Claude Sonnet 5: 3,600 requests or 50 million tokens per user per org, resetting every 30 days after first use",
        "After the premium limit, switch to Flex Credits or the included model",
      ],
    },
  ],

  pros: [
    "Every Salesforce capability is now addressable as API / MCP / CLI -- Claude Code, Cursor, and Codex can operate Salesforce objects directly without bespoke integrations. This is the big unlock: you write agents once and they run across Sales Cloud, Service Cloud, Marketing Cloud",
    "Multi-model support (Claude Sonnet, Claude Opus and GPT families in a model picker) means you're not locked into a single vendor for agent reasoning -- differs sharply from OpenAI-only competitors like Microsoft's Copilot Studio",
    "Works with the coding agents teams already use: Salesforce says its MCP tools and coding skills run in Claude Code, Cursor, Codex and Windsurf, so Vibes is one option rather than a forced switch",
    "TDX 2026 launch (2026-04-15) shipped more than 60 new MCP tools and 30+ preconfigured coding skills in one drop, and since December 2026 every org outside Gov Cloud gets a free daily allowance to try it",
  ],
  cons: [
    "Only useful if you're already deep in Salesforce -- there's no standalone use case. For non-Salesforce shops, you'd pick CrewAI / LangGraph / Paperclip instead",
    "Production pricing is hard to predict -- flat-fee access lists at $125 per user a month and caps premium models, and metered use burns Flex Credits ($500 per 100k) in 2,000-token increments, with Opus models on the most expensive prompt type",
    "The free daily pool is small: 60 requests or 1.2M tokens shared by everyone in the org. After that, chat pauses until the reset unless the org pays through Flex Credits or an unmetered licence",
    "Most mid-market buyers will not have the SFDC muscle to take advantage of the new MCP tools and skills -- the product is aimed at enterprises with dedicated Salesforce teams",
  ],
  knownIssues: [
    {
      description: "Correction (2026-12-31): the flat-fee price is published. This page said the Unmetered licence had no public price. Salesforce's Agentforce Vibes pricing page lists Flat Fee Access at $125 per user per month in US dollars, next to Flex Credits at $500 per 100k credits. The same figure was in our December 17 copy of the page, and we missed it because the numbers load separately from the text. The pricing page does not use the word Unmetered, so we match the two by description. Salesforce says the page is for information only and tells buyers to contact a sales representative for detailed pricing.",
      source: "salesforce.com/agentforce/developers/vibe-coding/pricing/ (fetched 2026-12-31, raw HTML; compared with the copy fetched 2026-12-17)",
      date: "2026-12-31",
    },
    {
      description: "Extension v4.48.0 retired GPT-5 (2026-12-29). If GPT-5 was your saved model, Vibes now switches you to GPT-6 Luna and shows a one-time notice. The same release lets you ask questions about a running plan in Orchestrate, which is still Beta, and turn a problem into a follow-up task that you approve. Gov Cloud orgs on a paid tier can now pick GPT 5.6 Sol and GPT 5.6 Luna. Salesforce's billing guide had not caught up on December 31, 2026: it still lists GPT 5 as an included model on Unmetered licences. The free daily limits did not change. Version 4.48.2 appeared on the Marketplace on December 31.",
      source: "Agentforce Vibes change log on the VS Code Marketplace (v4.48.0; version dates from the Marketplace listing); Salesforce Developers billing guide (afv-admin-billing) and free-tier guide (afv-free-tier), fetched 2026-12-31",
      date: "2026-12-29",
    },
    {
      description: "Salesforce now calls the product Agentforce Vibes. Its developer docs, pricing page and extension listing no longer use the 2.0 label from the April 2026 launch, and the extension itself is at version 4.47. This page dropped the 2.0 from its name on December 17, 2026. Older entries below still say 2.0 where they describe the launch.",
      source: "developer.salesforce.com/docs/platform/agentforcevibes (change log and billing guide) and salesforce.com/agentforce/developers/vibe-coding/pricing/, read 2026-12-17",
      date: "2026-12-17",
    },
    {
      description: "Free daily use opened to every org outside Gov Cloud (2026-12-12). Extension v4.46.0 turned Free Vibes on for every org outside Gov Cloud and removed the setting that controlled it. Chats use the daily free Claude Sonnet 5.5 allowance first, then move to the org's paid tier. Salesforce's guide puts the allowance at 60 requests or 1,200,000 tokens a day, shared by everyone in the org. The same release moved the Orchestrate planning mode to Beta and added GPT-6.1 Sol and Claude Opus 5.5 as premium models on Unmetered orgs. v4.47.0 on December 16 added bring-your-own Anthropic key for orgs that enable it and retired Metadata Experts",
      source: "Agentforce Vibes change log on the VS Code Marketplace (v4.46.0, v4.47.0; version dates from the Marketplace listing); Salesforce Developers: Build Every Day for Free with Agentforce Vibes, fetched 2026-12-17",
      date: "2026-12-12",
    },
    {
      description: "AIforce December 2026 release notes. In the week of December 7, Salesforce marked three pieces generally available: the Salesforce MCP Server for connecting any agent, the Metadata Grounding MCP Server, and Builder Central for building apps, flows and agents from a text description. Third-party agents are now registered in the Headless Toolkit App instead of through a hand-made connected app. Salesforce also published a plan to charge Flex Credits for actions taken by third-party agents, and says metering will not start until it gives 30 days' written notice. Salesforce in Claude became generally available in the week of December 14. None of these notes change Vibes pricing",
      source: "Salesforce Help: AIforce release notes, December 2026 section (help.salesforce.com release-notes.rn_headless360, Winter 27)",
      date: "2026-12",
    },
    {
      description: "Claude 5 models and higher limits (2026-11-07). Extension v4.43.0 added the Claude 5 family. On Flex Credits, Sonnet 5, Sonnet 5.5, Opus 5 and Opus 5.5 joined the picker and Sonnet 5.5 became the default. On Unmetered licences, Sonnet 5.5 and Sonnet 5 replaced Sonnet 4.6 as premium models, and the limit rose to 3,600 requests or 50M tokens per month. The Developer Edition free tier moved to Sonnet 5.5 with 60 requests or 1.2M tokens a day. The Salesforce DX MCP server was retired; the agent now reaches the org through skills and the Salesforce CLI. v4.44.0 on November 17 added GPT-6.1 Sol and GPT-6 Luna. Our 2026-11-11 review quoted the older documentation figures and missed this release",
      source: "Agentforce Vibes change log on the VS Code Marketplace (v4.43.0, v4.44.0; version dates from the Marketplace listing); Salesforce Developers billing guide (afv-admin-billing), fetched 2026-12-17",
      date: "2026-11-07",
    },
    {
      description:
        "SUPERSEDED IN PART -- the free allowance and model list quoted here are out of date; see the 2026-12-12 and 2026-11-07 entries above. CORRECTION (2026-11-11): several claims on this page traced only to third-party coverage and do not match Salesforce's own pages. (1) Free tier: the page said Developer Editions get 110 requests / 1.5M tokens on Claude Sonnet 4.5 as a LIFETIME limit. Salesforce's developer guide now states Developer Edition orgs get **50 requests per day or 1 million tokens per day on Claude Sonnet 4.6, resetting every 24 hours**, per org -- 'No trial period, no expiration'. (2) The 'open agent harness' for CrewAI / LangGraph / Paperclip and the '100+ new agent tools' figure appear on no Salesforce page we fetched; the launch post says 'More than 60 new MCP tools and 30+ preconfigured coding skills'. Those pros were rewritten. (3) Vibes is described by Salesforce as 'an AI development environment' (an IDE and VS Code extension), not a general agent-orchestration platform. (4) Model list updated from the billing doc: Claude Sonnet 4.6 default, GPT-5, GPT-5.4, Claude Opus 4.5 through 4.8",
      source: "Salesforce Developers: Agentforce Vibes Developer Guide (afv-free-tier, afv-admin-billing), Salesforce newsroom Headless 360 announcement (2026-04-15), all fetched 2026-11-11",
      date: "2026-11-11",
    },
    {
      description:
        "HEADLESS 360 RENAMED AIFORCE (2026-09-04): Salesforce's release notes state 'As of September 4, 2026, Headless 360 has been rebranded to AIforce ... While the name is new, the functionality and content remains unchanged.' AIforce is the umbrella for Agentforce Vibes, Salesforce Multi-Framework and the Salesforce MCP Servers. September release notes also added Agentforce Commerce Vibes for B2C Commerce and an Agentic Development dashboard in DevOps Center (developer preview) for tracking Vibes usage",
      source: "Salesforce Help: AIforce release notes (help.salesforce.com release-notes.rn_headless360, Winter 27)",
      date: "2026-09-04",
    },
    {
      description:
        "VIBES 4.xx PRE-RELEASE (2026-06-06): the Vibes VS Code extension changelog announced the first public pre-release of version 4.xx -- redesigned multi-tab chat with conversation history and reasoning visibility, a new Plan Mode, tool execution with approvals and native VS Code diff review, expanded MCP support including platform-hosted MCP servers, built-in Skills and Rules, live previews for Lightning Web Components and React UIs, and a unified Claude / GPT model picker",
      source: "Salesforce Developers: Agentforce Vibes change log (developer.salesforce.com/docs/platform/agentforcevibes/guide/afv-changelog.html)",
      date: "2026-06-06",
    },
    {
      description:
        "SUPERSEDED IN PART -- see the 2026-11-11 correction above; the Developer Edition limits quoted here are no longer what Salesforce documents. BILLING CHANGE -- VIBES NO LONGER FREE (effective 2026-06-01): agentic chat in Vibes now requires Flex Credits or the Unmetered Platform Developer and Admin AI User Permission Set License for non-Developer Edition orgs. Developer Editions keep limited free access -- 110 requests / 1.5M tokens on Claude Sonnet 4.5 as a LIFETIME org limit (no monthly refresh), with no fallback model (previously 50 requests / 1M tokens on GPT-5 with GPT-5 mini fallback). GPT-5 became a selectable model the same day. Budget accordingly before adopting for prototyping",
      source: "SalesforceBen (2026-05-15), Salesforce developer billing docs",
      date: "2026-06-01",
    },
    {
      description:
        "Launched 2026-04-15 at Salesforce TDX 2026 as part of the broader Headless 360 announcement. Vibes 2.0 specifically is the multi-model, org-aware iteration of the earlier Agentforce Vibes; the 2.0 label signals this is a significant rework rather than an incremental update",
      source: "VentureBeat, SalesforceBen (TDX 2026 coverage)",
      date: "2026-04",
    },
    {
      description:
        "Headless 360 exposes every Salesforce capability as an API / MCP server / CLI tool. This is the platform shift that matters most long-term -- it means Claude Code, Cursor, Codex, and any MCP-compatible agent can drive Salesforce directly. Implications for Salesforce consultants are large: agents can now do work that previously required click-ops admins",
      source: "VentureBeat, The Register",
      date: "2026-04",
    },
    {
      description:
        "UNVERIFIED (flagged 2026-11-11): launch coverage described an 'Open Agent Harness' for third-party agent frameworks with unclear commercial terms. No Salesforce page fetched on 2026-11-11 uses that term; what Salesforce documents is MCP tools and coding skills usable from external coding agents (Claude Code, Cursor, Codex, Windsurf). Treat harness licensing claims as unconfirmed",
      source: "TDX 2026 session recordings, SalesforceBen",
      date: "2026-04",
    },
  ],
  bestFor:
    "Enterprise Salesforce shops with existing Agentforce deployments and mature agent platform teams. Also firms where Claude or GPT models are already approved for enterprise use -- Vibes inherits model selection flexibility.",
  notFor:
    "Anyone without a Salesforce org. Also not a fit for mid-market buyers who don't have dedicated Salesforce admins or integration engineers -- the tools are powerful but require skill to wire together.",
  verdict:
    "Agentforce Vibes + Headless 360 (renamed AIforce in September 2026) is one of the more strategically consequential enterprise AI releases of 2026. The deeper story isn't the agent -- it's that Salesforce now exposes every piece of its platform as API/MCP/CLI, which means external agents (Claude Code, Cursor, Codex) can operate the world's biggest CRM directly. For enterprise Salesforce buyers, this is the new baseline. For everyone else, it's mostly a signal that the agent-driven-enterprise-software era has started arriving in enterprise SaaS, not a product you can buy today.",

  lastReviewedDate: "2026-12-31",
  dataSources: [
    { name: "VS Code Marketplace: Agentforce Vibes listing (version history to v4.48.2)", url: "https://marketplace.visualstudio.com/items?itemName=salesforce.salesforcedx-einstein-gpt", dateAccessed: "2026-12-31" },
    { name: "VS Code Marketplace: Agentforce Vibes change log (v4.43.0 to v4.48.0)", url: "https://marketplace.visualstudio.com/items/salesforce.salesforcedx-einstein-gpt/changelog", dateAccessed: "2026-12-31" },
    { name: "Salesforce Developers: Build Every Day for Free with Agentforce Vibes", url: "https://developer.salesforce.com/docs/platform/agentforcevibes/guide/afv-free-tier.html", dateAccessed: "2026-12-31" },
    { name: "Salesforce Developers: Usage and Billing for Agentforce Vibes", url: "https://developer.salesforce.com/docs/platform/agentforcevibes/guide/afv-admin-billing.html", dateAccessed: "2026-12-31" },
    { name: "Salesforce Developers: Agentforce Vibes change log", url: "https://developer.salesforce.com/docs/platform/agentforcevibes/guide/afv-changelog.html", dateAccessed: "2026-12-17" },
    { name: "Salesforce: Agentforce Vibes pricing", url: "https://www.salesforce.com/agentforce/developers/vibe-coding/pricing/", dateAccessed: "2026-12-31" },
    { name: "Salesforce Help: AIforce release notes (Headless 360 rebrand, 2026-09-04)", url: "https://help.salesforce.com/s/articleView?id=release-notes.rn_headless360.htm&language=en&release=264&type=5", dateAccessed: "2026-12-17" },
    { name: "Salesforce newsroom: Introducing Salesforce Headless 360 (2026-04-15)", url: "https://www.salesforce.com/news/stories/salesforce-headless-360-announcement/", dateAccessed: "2026-11-11" },
    { name: "Salesforce blog: TDX 2026 Roundup, Agentforce Edition (2026-04-15)", url: "https://www.salesforce.com/blog/tdx-2026-roundup-agentforce-edition/", dateAccessed: "2026-11-11" },
    { name: "SalesforceBen: Agentforce Vibes no longer free for use", url: "https://www.salesforceben.com/agentforce-vibes-no-longer-free-for-use/", dateAccessed: "2026-07-05" },
    { name: "VentureBeat: Salesforce Headless 360 launch", url: "https://venturebeat.com/technology/salesforce-launches-headless-360-to-turn-its-entire-platform-into-infrastructure-for-ai-agents", dateAccessed: "2026-04-21" },
    { name: "The Register: Salesforce Headless 360", url: "https://www.theregister.com/2026/04/15/salesforce_headless_360/", dateAccessed: "2026-04-21" },
    { name: "SalesforceBen: TDX 2026 keynote coverage", url: "https://www.salesforceben.com/salesforce-headless-360-and-agentforce-vibes-2-0-revealed-at-tdx-2026/", dateAccessed: "2026-04-21" },
  ],
  affiliateUrl: "https://www.salesforce.com/agentforce/",
  status: "active",
  metaTitle: "Agentforce Vibes Review 2026: Salesforce AI Dev Tool",
  metaDescription:
    "Agentforce Vibes review. Salesforce's multi-model AI dev environment plus AIforce (ex-Headless 360). Free daily allowance of 60 requests per org.",
};
