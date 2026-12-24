import { ToolReview } from "@/lib/types";

export const microsoftAgent365: ToolReview = {
  slug: "microsoft-agent-365",
  name: "Microsoft Agent 365",
  tagline:
    "**At Ignite on November 17, 2026, Agent 365 gained protection that can block attacks on AI agents running on Windows PCs, and started giving agents from other companies their own Microsoft identity.** It is Microsoft's tool for finding, controlling and securing every AI agent in a company. It costs $15 per user a month paid yearly, or comes with Microsoft 365 E7 at $99.",
  category: "ai-agent-orchestration",
  url: "https://learn.microsoft.com/en-us/microsoft-agent-365/overview",

  scores: {
    easeOfUse: 6,
    outputQuality: 8,
    value: 7,
    features: 9,
    overall: 7.5,
  },

  hasFreeTier: false,
  pricing: [
    {
      plan: "Standalone",
      price: "$15",
      period: "user/month, paid yearly",
      features: [
        "GA 2026-05-01; 'Agent 365 $15.00 user/month, paid yearly (Annual commitment)'",
        "Unified agent registry for Microsoft and third-party agents, plus agents found on employee PCs (that registry view is in preview)",
        "Needed for non-Microsoft agent insights and advanced security; basic usage insights for Microsoft agents now come with qualifying Microsoft 365 subscriptions",
        "Identity (Microsoft Entra), security posture and threat protection (Microsoft Defender), data security and compliance (Microsoft Purview)",
        "Registry sync GA: Amazon Bedrock, Google Cloud Gemini Enterprise Agent Platform, Anthropic Claude, Databricks Genie, Salesforce Agentforce (Snowflake, Oracle OCI, UiPath 'to follow soon')",
      ],
    },
    {
      plan: "Microsoft 365 E7 (includes Agent 365)",
      price: "$99",
      period: "user/month, paid yearly",
      features: [
        "Microsoft's product page: 'Microsoft 365 E7: The Frontier Suite includes Agent 365'",
        "Microsoft 365 E7 (No Teams): $90.45 user/month, paid yearly",
        "Aimed at organizations already on the Microsoft enterprise stack",
        "Same Agent 365 capability surface as standalone",
      ],
    },
  ],

  pros: [
    "Finding hidden agents is the big one. Microsoft Defender and Entra can now discover more than 60 local AI agents, such as Claude Code and GitHub Copilot CLI, and show them in the Agent 365 registry. Discovery in Defender is generally available (November 2026); the registry view is in preview",
    "It can stop attacks, not only report them. Defender runtime protection for local agents is generally available on Windows and covers Claude Code, GitHub Copilot CLI, OpenClaw and ChatGPT Desktop (Chat)",
    "Registry sync goes well beyond Microsoft turf -- generally available for Amazon Bedrock, Google Cloud Gemini Enterprise Agent Platform, Anthropic Claude, Databricks Genie, and Salesforce Agentforce, with Snowflake, Oracle OCI, and UiPath to follow. Rare in Microsoft enterprise tooling and a real differentiator vs single-cloud competitors",
    "Policy-based runtime controls mean IT can block malicious or out-of-policy agent behavior in real time, not just after the fact in a SIEM. Pairs the discovery side with enforcement",
    "Central tools governance: Tools management (GA in the September 2026 update) applies tenant-wide allow or block controls across MCP servers, plugins, skills, and connectors, and cost management for usage-based AI spend is included with Microsoft cloud subscriptions",
    "40+ ecosystem partner agents pre-integrated at GA: Zendesk, n8n, Kore.ai, plus Copilot Studio agents and the Windows 365 for Agents secure environment (public preview). Microsoft reports more than 50 million agents registered as of November 2026",
  ],
  cons: [
    "$15/user/month (paid yearly) is meaningful at scale -- a 5,000-seat company is $900,000/year on the standalone tier before any Microsoft 365 E7 ($99/user/month) conversion math",
    "Locked to Microsoft 365 / Azure AD identity model -- if your org isn't already on the Microsoft enterprise stack, the integration cost gets real",
    "Enterprise-only positioning means there's no SMB or self-serve tier, even though small teams increasingly need agent governance too. Underserved gap below 250 users",
    "Many of the newest features are still previews as of November 2026: dynamic agent risk, multi-tenant management, blocking unapproved local agents, and Entra Agent ID for other platforms. Business Analytics is only in the Frontier program. Plan your rollout in waves",
  ],
  knownIssues: [
    {
      description: "Third-party agents: a December recap. On December 16, 2026, Microsoft explained how Agent 365 brings in agents from other companies through Connected Platforms. An admin connects a platform, and its agents sync into the Microsoft 365 agent registry while they keep running where they are. Microsoft named the 11 platforms whose synced agents get their own Microsoft Entra Agent ID: Salesforce Agentforce, Amazon AgentCore, Google Vertex AI, Databricks, Snowflake, Anthropic Claude Managed Agents, OpenAI, Oracle, SAP, ServiceNow and UiPath. It says that rollout will complete in December. A guided setup wizard, activity monitoring and the dynamic risk level are still in preview. Prices were unchanged on December 24: $15 alone, or $99 with Microsoft 365 E7.",
      source: "Microsoft Tech Community: How Microsoft Agent 365 brings third-party agents into view (2026-12-16); microsoft.com/en-us/microsoft-agent-365 (fetched 2026-12-24)",
      date: "2026-12-16",
    },
    {
      description:
        "Ignite 2026 security and identity updates. On November 17, 2026, Defender runtime protection for local agents became generally available on Windows. It can block harmful instructions before an agent acts. Discovery of local agents in Defender is also generally available and covers more than 60 agents. Agents from Salesforce, Amazon, Google, Databricks, Snowflake, Anthropic, OpenAI and others are getting their own Microsoft Entra Agent ID; Microsoft says that rollout will finish in December. A single risk level for each agent, and one view for managing agents across several company accounts, are both in preview. Microsoft says more than 50 million agents are registered.",
      source: "Microsoft Tech Community: What's new in Microsoft Agent 365: Ignite 2026 (2026-11-17), fetched 2026-12-03",
      date: "2026-11-17",
    },
    {
      description:
        "Ignite 2026 licensing and cost updates. Basic usage insights for Microsoft-built agents are now included with qualifying Microsoft 365 subscriptions. You still need Agent 365 or Microsoft 365 E7 for insights on other companies' agents and for advanced security. The tools registry, and controls for plugins and skills, are generally available. A new Business Analytics view shows what AI costs and what it returns. It is rolling out to the Frontier program and needs at least one Microsoft 365 Copilot license. GitHub Copilot activity can also stream into Agent 365 for some GitHub Enterprise customers. Prices did not change: $15 alone, or $99 with Microsoft 365 E7.",
      source: "Microsoft Tech Community: What's new in Microsoft Agent 365: Ignite 2026 (2026-11-17); GitHub Changelog: 2026-11-17-github-copilot-app-microsoft-ignite-releases; microsoft.com/en-us/microsoft-agent-365 (fetched 2026-12-03)",
      date: "2026-11-17",
    },
    {
      description:
        "SEPTEMBER 2026 UPDATE (posted 2026-09-30): 'Since launching Agent 365 in May 2026, nearly 50 million agents have been registered across tens of thousands of organizations.' 'Now generally available, Tools management in Agent 365 expands the centralized governance experience beyond MCP servers to include plugins, skills, and connectors.' Public previews: AI mode (natural-language registry search), Agent Management Rules (automatic blocking or policy actions), and custom MCP servers registered via the Agent 365 CLI and submitted for admin approval. The Azure API Management integration began rolling out September 30. Cost management (FinOps for AI) 'is included with Microsoft cloud subscriptions'",
      source: "Microsoft Tech Community: What's new in Agent 365 - September 2026",
      date: "2026-09-30",
    },
    {
      description:
        "JULY 2026 UPDATE (posted 2026-08-04): registry sync is GA -- 'Supported platforms at general availability include Amazon Bedrock, Google Cloud Gemini Enterprise Agent Platform, Anthropic Claude, Databricks Genie, Salesforce Agentforce. Additionally, Snowflake, Oracle OCI, and UIPath to follow soon.' Agents sync on a daily or weekly cadence, and where platform APIs allow, admins can take governance actions directly. The update also added partner risk signals from Cyera, Darktrace, and Zenity and multi-tenant management",
      source: "Microsoft Tech Community: What's new in Agent 365 - July 2026",
      date: "2026-08-04",
    },
    {
      description:
        "JUNE 2026 UPDATE (posted 2026-07-08): the GA-time promise to expand beyond OpenClaw is delivered. 'With local agents now in the Agent 365 registry (public preview), IT and security teams gain a unified view of shadow local agents detected across the environment', showing publisher, detected device count, and last-scanned date per agent. Microsoft Purview Audit 'introduces support for emerging local and developer-focused agents, including GitHub Copilot CLI, Claude Code, OpenAI Codex, and OpenClaw', and Defender and Purview protections for local agents are in public preview",
      source: "Microsoft Tech Community: What's new in Agent 365 - June 2026",
      date: "2026-07-08",
    },
    {
      description:
        "Microsoft Agent 365 went GA on 2026-05-01 with Shadow AI Discovery covering 'local AI agents running on Windows devices, starting with OpenClaw agents and expanding soon to other widely used agents like GitHub Copilot CLI and Claude Code' (that expansion arrived in the June 2026 update -- see above). Multi-cloud registry sync shipped at GA for AWS Bedrock + Google Cloud connections, not just Azure",
      source: "Microsoft Security Blog (microsoft.com/en-us/security/blog/2026/05/01/microsoft-agent-365-now-generally-available-expands-capabilities-and-integrations/), Microsoft Learn",
      date: "2026-05-01",
    },
    {
      description:
        "Pairs with the Anthropic OpenClaw lockout (2026-04-04, enforced 4/10) -- enterprises that had OpenClaw running unmonitored against Claude Pro/Max are now both billed differently AND visible to Microsoft Agent 365's Shadow AI Discovery. The compliance-and-cost story for unmanaged agentic stacks just changed materially in the same window",
      source: "Microsoft Security Blog 2026-05-01, TechCrunch (Anthropic ban 2026-04-10)",
      date: "2026-05-01",
    },
    {
      description:
        "Windows 365 for Agents is in public preview at GA -- it provides a secure cloud-VM environment specifically for agents to run in, isolated from human user sessions. Useful for high-risk autonomous workloads but expect preview-tier limits and rough edges through 2026-Q3",
      source: "Microsoft Security Blog",
      date: "2026-05-01",
    },
  ],
  bestFor:
    "Enterprise IT and security teams running mixed-AI environments who need a single pane of glass over local agents (GitHub Copilot CLI, Claude Code, OpenAI Codex, OpenClaw), Copilot Studio agents, and cloud agents synced from Amazon Bedrock, Google Cloud, Anthropic Claude, Databricks, and Salesforce. Especially valuable for orgs already on or moving to Microsoft 365 E7, which includes Agent 365 and removes the per-seat math.",
  notFor:
    "Solo developers, prosumers, and SMBs under ~250 users -- there's no self-serve tier and the per-seat pricing assumes enterprise-scale governance budget. Also not for orgs that have explicitly avoided Microsoft 365 / Azure AD: the identity-model lock-in is real.",
  verdict:
    "Agent 365 answers a question most big companies now have: which AI agents are running here, who owns them, and can we stop one that misbehaves? It finds agents from Microsoft, from other companies, and on employee PCs, and puts them in one list. Since November 2026 it can also block attacks on local agents on Windows. Microsoft says more than 50 million agents are registered. The cost is real: at $15 per user a month paid yearly, 5,000 people cost $900,000 a year. Many new features are still previews. It fits large organizations already on Microsoft 365 best. If you have Microsoft 365 E7 ($99 per user a month), Agent 365 is included.",

  lastReviewedDate: "2026-12-24",
  dataSources: [
    { name: "Microsoft Tech Community: How Microsoft Agent 365 brings third-party agents into view (2026-12-16)", url: "https://techcommunity.microsoft.com/blog/agent-365-blog/how-microsoft-agent-365-brings-third-party-agents-into-view/4583016", dateAccessed: "2026-12-24" },
    {
      name: "Microsoft Tech Community: What's new in Microsoft Agent 365: Ignite 2026 (2026-11-17)",
      url: "https://techcommunity.microsoft.com/blog/agent-365-blog/whats-new-in-microsoft-agent-365-ignite-2026/4571753",
      dateAccessed: "2026-12-03",
    },
    {
      name: "Microsoft Agent 365 product and pricing page",
      url: "https://www.microsoft.com/en-us/microsoft-agent-365",
      dateAccessed: "2026-12-24",
    },
    {
      name: "Microsoft Security Blog: Agent 365 GA (2026-05-01)",
      url: "https://www.microsoft.com/en-us/security/blog/2026/05/01/microsoft-agent-365-now-generally-available-expands-capabilities-and-integrations/",
      dateAccessed: "2026-11-02",
    },
    {
      name: "Microsoft Learn: Agent 365 overview",
      url: "https://learn.microsoft.com/en-us/microsoft-agent-365/overview",
      dateAccessed: "2026-12-24",
    },
    {
      name: "Microsoft Tech Community: What's new in Agent 365 - September 2026",
      url: "https://techcommunity.microsoft.com/blog/agent-365-blog/whats-new-in-agent-365---september-2026/4560803",
      dateAccessed: "2026-11-02",
    },
    {
      name: "Microsoft Tech Community: What's new in Agent 365 - July 2026",
      url: "https://techcommunity.microsoft.com/blog/agent-365-blog/whats-new-in-agent-365-%E2%80%93-july-2026/4543654",
      dateAccessed: "2026-11-02",
    },
    {
      name: "Microsoft Tech Community: What's new in Agent 365 - June 2026",
      url: "https://techcommunity.microsoft.com/blog/agent-365-blog/whats-new-in-agent-365-%E2%80%93-june-2026/4535107",
      dateAccessed: "2026-11-02",
    },
    {
      name: "Microsoft Tech Community: Agent 365 May 2026 update",
      url: "https://techcommunity.microsoft.com/blog/agent-365-blog/what-s-new-in-agent-365-may-2026/4516340",
      dateAccessed: "2026-05-01",
    },
  ],
  affiliateUrl: "https://learn.microsoft.com/en-us/microsoft-agent-365/overview",
  status: "active",
  metaTitle: "Microsoft Agent 365 Review 2026: Find and Secure AI Agents",
  metaDescription:
    "Microsoft Agent 365 review. Find, control and protect every AI agent in a company. November 2026 Ignite updates explained. $15 per user a month, or with E7.",
};
