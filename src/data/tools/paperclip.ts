import { ToolReview } from "@/lib/types";

export const paperclip: ToolReview = {
  slug: "paperclip",
  name: "Paperclip",
  tagline: "**Paperclip v2026.1221.0 (December 21, 2026) adds a cap on attempted runs and an Emergency STOP that cancels all running work for a company.** Open-source orchestration layer that turns your AI agents into a company -- org charts, budgets, governance, and heartbeats for the whole team. Hosted Paperclip Cloud is still on a waitlist",
  category: "ai-agent-orchestration",
  url: "https://paperclip.ing/",

  scores: {
    easeOfUse: 7.5,
    outputQuality: 8.5,
    value: 9.5,
    features: 9,
    overall: 8.6,
  },

  hasFreeTier: true,
  pricing: [
    {
      plan: "Self-Hosted (MIT)",
      price: "$0",
      features: [
        "Full Node.js server + React dashboard",
        "Embedded Postgres or BYO database",
        "Unlimited agents, unlimited companies per install",
        "Org charts, ticketing, budgets, audit log",
        "No Paperclip account required",
        "Bring-your-own model gateway (OpenRouter, Amazon Bedrock, Google Gemini, custom endpoints) since v2026.1023.0",
      ],
    },
    {
      plan: "Agent Runtime Costs",
      price: "Varies",
      period: "usage",
      features: [
        "You bring your own agents (OpenClaw, Claude Code, Codex, Cursor, Gemini CLI, OpenCode, Pi, Hermes, Grok Build, Kimi Code, GitHub Copilot, Google Antigravity, HTTP webhooks)",
        "Each agent has a per-month budget enforced by Paperclip",
        "Typical autonomous-biz setup: $100-$500/month across 5-10 agents",
      ],
    },
    {
      plan: "Paperclip Cloud (hosted)",
      price: "Waitlist",
      features: [
        "Hosted version not generally available -- the README says 'Sign up for the Paperclip Cloud waitlist'",
        "No public price (paperclip.ing has no pricing page as of 2026-12-17)",
        "The self-hosted MIT install remains the shipping product",
      ],
    },
  ],

  pros: [
    "Actually solves the problem agent frameworks don't -- not 'how do I build an agent' but 'how do I run fifteen of them without losing track of cost, state, or what they did yesterday'",
    "Bring-your-own-agent is the right call -- Paperclip doesn't fight with OpenClaw or Claude Code, it manages them, so you don't have to pick a single runtime",
    "Hard budget enforcement with auto-pause at 100% is the feature everyone else is missing -- no more $400 token surprises from a runaway loop (enforcement uses recorded spend, so in-flight work can still overshoot slightly; v2026.1221.0 added a cap on attempted runs and an Emergency STOP)",
    "Ticket system plus immutable audit log means you can actually review what your agents did, which matters the moment one of them does something dumb (they will)",
  ],
  cons: [
    "Assumes you already have agents to orchestrate -- not a starting point, it's a step-two tool, and many users don't need it yet",
    "The 'autonomous company' framing is aspirational -- in practice you'll spend real hours on prompts and governance before it 'just runs,' the marketing understates that",
    "Heartbeat-based execution adds latency -- things happen on schedules, not instantly, and that tradeoff catches some users off-guard",
    "Hosted Paperclip Cloud is still waitlist-only with no published price, so today you run and patch the Node.js server yourself -- company import/export lets you reuse org setups across instances, but the roadmap still lists broader company-template distribution as 'eventually'",
  ],
  knownIssues: [
    {
      description: "Paperclip v2026.1221.0 adds hard stops for a runaway company (2026-12-21). Budget policies can now cap attempted runs over a rolling 24-hour, 72-hour or 7-day window, next to the spend budgets. A new Emergency STOP blocks new starts, cancels queued and running work, and shows proof that everything stopped. A new AI billing policy can be set to subscription-only, which refuses metered API-key connections. Ten more connectors join, including HubSpot, Figma, Dropbox, Trello, Attio and Canva. Speko voice calls are no longer experimental. Before you upgrade, note that the experimental Cases feature is removed and the Slack connector is now two connectors, Slack and Slackbot. The release has 292 commits.",
      source: "Paperclip changelog v2026.1221.0 (paperclip.ing/changelog/v2026.1221.0/, JSON-LD datePublished 2026-12-21), vendor-primary -- fetched 2026-12-24",
      date: "2026-12-21",
    },
    {
      description: "Five releases shipped since our last review, v2026.1106.0 to v2026.1214.0. The Paperclip Runner is now the default for new agents: 'new Claude, Codex, OpenCode, and Pi agents start on the native Runner on qualified macOS and Linux hosts' (2026-11-06). GitHub Copilot joined as a native harness in the same release. v2026.1117.0 made the Coordinator layout and Agent Chat standard. v2026.1202.0 lets a cut-off run continue 'in a fresh run from its last saved work'. v2026.1207.0 added a headless pc command and an SDK with channels and claimable task queues, and made Google Antigravity a regular harness. v2026.1214.0 (2026-12-14) is a speed and quality release. Hosted Paperclip Cloud is still waitlist-only with no price. The repo shows 122,563 GitHub stars as of 2026-12-17.",
      source: "Paperclip changelog v2026.1106.0 to v2026.1214.0 (paperclip.ing/changelog/), paperclip.ing homepage, GitHub README + API (vendor-primary)",
      date: "2026-12-14",
    },
    {
      description: "Upgrade notes for self-hosters: four of the five releases since our last review are marked Breaking. In v2026.1106.0, 'The Pipelines experiment is removed.' In v2026.1117.0 the built-in Google Workspace connector is off by default while Paperclip's Google app verification is pending, and every subtask gets its own execution workspace. In v2026.1202.0, 'Assistant connections (MCP) are always on.' Paperclip adds: 'There is no instance-wide switch to turn the endpoint off'. If you had kept it off on purpose, restrict /mcp/paperclip at your reverse proxy. Run logs and skill packages also moved out of PostgreSQL into your configured storage. Read each release's breaking-change list before you upgrade.",
      source: "Paperclip changelog: v2026.1106.0, v2026.1117.0, v2026.1202.0, v2026.1207.0 (paperclip.ing/changelog/), vendor-primary",
      date: "2026-12-02",
    },
    {
      description: "CORRECTION (2026-11-05): from April this page said the 'Ecosystem is three weeks old' with the 'Cliphub template marketplace' still coming soon, and the verdict cited '53k stars in three weeks'. Vendor now: portable company templates ship in the open-source app ('Export/import orgs, agents, and skills with secret scrubbing and collision handling'), the roadmap describes import/export as the foundation 'eventually for broader company-template distribution', and the repo shows 111,350 stars (GitHub API, 2026-11-05). No current Paperclip page we checked mentions Cliphub, so this page no longer describes it.",
      source: "Paperclip GitHub README + ROADMAP.md + GitHub API (github.com/paperclipai/paperclip), vendor-primary",
      date: "2026-11-05",
    },
    {
      description: "HOSTED PAPERCLIP CLOUD ON A WAITLIST (checked 2026-11-05, vendor-primary): the GitHub README now opens with 'Sign up for the Paperclip Cloud waitlist', and the homepage hero button reads 'Join the waitlist'. The roadmap marks Cloud deployments as in progress: 'Shipped so far: multi-tenant isolation with per-company JWT keys and company-scoped cloud tenants', plus portable import/export and cloud-managed instance bootstrap. No hosted price is published (paperclip.ing/pricing returns 404). The homepage title now reads 'The app people use to manage AI agents for work'. Supported runtimes now include Gemini CLI, OpenCode, Pi, Hermes, Grok Build and Kimi Code alongside OpenClaw, Claude Code, Codex and Cursor.",
      source: "paperclip.ing homepage, GitHub README + ROADMAP.md (vendor-primary)",
      date: "2026-11-05",
    },
    {
      description: "PRODUCT: v2026.1023.0 -- PRIVATE WORK, BYO MODEL GATEWAY, EXACT COST LEDGER (2026-10-23, vendor-primary): the release carries 200 commits and 'The headline is private work': tasks and projects can be marked private and shared only with named people and agents. Agents can now run through your own model gateway -- 'OpenRouter, Amazon Bedrock, Google Gemini, or any OpenAI Responses, Anthropic Messages, or Chat Completions endpoint'. Also: Slack bots set themselves up through Slack's Manifest API, the GitHub review bot publishes a 'Paperclip Review' status check, Costs becomes an exact ledger that also shows connected ChatGPT or Claude subscription fees, and connected MCP assistants can edit tasks and configure agents. Breaking changes: the Operator role preset grows from one grant to fourteen ('Review your member roles if Operators were meant to be read-mostly.'), GitHub review bots move behind an experimental setting, and 'Budgets hold on unpriced usage by default.' Cadence stayed near-weekly: 19 releases on the vendor changelog from v2026.517.0 (2026-05-17) to v2026.1023.0.",
      source: "Paperclip changelog (paperclip.ing/changelog/v2026.1023.0/), vendor-primary",
      date: "2026-10-23",
    },
    {
      description: "PRODUCT (2026-05-13, TODAY): Paperclip v2026.513.0 shipped. Highlights from the GitHub release notes: (a) Source-scoped recovery actions -- stalled or missing-disposition recovery now creates first-class recovery actions on the source issue itself (rather than discarding state into a side queue), (b) Blocked Inbox attention view -- a new Blocked Inbox tab surfaces blocked work alongside active assignments so an agent can triage without the org chart, (c) Local plugin development workflow -- `paperclipai plugin init` scaffolding now ships with a CLI-first authoring loop (faster dev cycle for community plugins). Maintainer continues weekly cadence -- v2026.512.0 had been the prior release with planning mode + claude-sonnet-4-6/4-5 routing additions.",
      source: "GitHub releases (github.com/paperclipai/paperclip/releases/tag/v2026.513.0)",
      date: "2026-05-13",
    },
    {
      description: "Embedded Postgres occasionally corrupts on unclean shutdown, recommended to move to external Postgres before production use",
      source: "GitHub Issues",
      date: "2026-04",
    },
    {
      description: "Budget stops can lag spend: Paperclip's README says 'Enforcement uses recorded spend; usage reporting and in-flight work can delay a stop.' Earlier GitHub issues reported small overshoots under high-concurrency task checkout after a restart. Since v2026.1023.0, budget policies also block on unpriced usage by default.",
      source: "Paperclip GitHub README (vendor-primary), GitHub Issues",
      date: "2026-04",
    },
  ],
  bestFor: "Operators running multiple agents who need real coordination -- an indie hacker running a content shop, a small team testing autonomous-biz concepts, or anyone whose 'I'll just open another Claude Code tab' workflow has hit the wall. The org-chart framing is a huge upgrade if you have 5+ agents already.",
  notFor: "Anyone who only needs one agent. Also not the right pick if you want a drag-and-drop workflow builder -- Paperclip is opinionated about the 'company' model and will feel rigid if you wanted something like Zapier for AI.",
  verdict: "Paperclip is the most interesting open-source launch of Q1 2026, full stop. Passing 122k GitHub stars by December 2026 isn't an accident -- it's solving a problem the category has ignored, which is what happens when you have fifteen agents, ten tabs, and no audit trail. The design choices are correct: BYO agent, hard budgets, immutable tickets, governance gates. If you have one agent, skip this and come back later. If you have three, install it this weekend. If you have ten, you already needed this six months ago.",

  lastReviewedDate: "2026-12-24",
  dataSources: [
    { name: "Paperclip changelog: v2026.1221.0 (2026-12-21)", url: "https://paperclip.ing/changelog/v2026.1221.0/", dateAccessed: "2026-12-24" },
    { name: "Paperclip changelog: v2026.1214.0 (2026-12-14)", url: "https://paperclip.ing/changelog/v2026.1214.0/", dateAccessed: "2026-12-17" },
    { name: "Paperclip changelog: v2026.1207.0 (2026-12-07)", url: "https://paperclip.ing/changelog/v2026.1207.0/", dateAccessed: "2026-12-17" },
    { name: "Paperclip changelog: v2026.1202.0 (2026-12-02)", url: "https://paperclip.ing/changelog/v2026.1202.0/", dateAccessed: "2026-12-17" },
    { name: "Paperclip changelog: v2026.1117.0 (2026-11-17)", url: "https://paperclip.ing/changelog/v2026.1117.0/", dateAccessed: "2026-12-17" },
    { name: "Paperclip changelog: v2026.1106.0 (2026-11-06)", url: "https://paperclip.ing/changelog/v2026.1106.0/", dateAccessed: "2026-12-17" },
    { name: "GitHub paperclipai/paperclip README (raw; runtimes list, Cloud waitlist link)", url: "https://raw.githubusercontent.com/paperclipai/paperclip/master/README.md", dateAccessed: "2026-12-17" },
    { name: "Paperclip changelog: v2026.1023.0 (2026-10-23)", url: "https://paperclip.ing/changelog/v2026.1023.0/", dateAccessed: "2026-11-05" },
    { name: "Paperclip changelog index", url: "https://paperclip.ing/changelog/", dateAccessed: "2026-12-17" },
    { name: "Paperclip ROADMAP.md", url: "https://raw.githubusercontent.com/paperclipai/paperclip/master/ROADMAP.md", dateAccessed: "2026-12-17" },
    { name: "GitHub API: paperclipai/paperclip (stars)", url: "https://api.github.com/repos/paperclipai/paperclip", dateAccessed: "2026-12-17" },
    { name: "Paperclip v2026.513.0 release (2026-05-13)", url: "https://github.com/paperclipai/paperclip/releases", dateAccessed: "2026-05-13" },
    { name: "Paperclip official site", url: "https://paperclip.ing/", dateAccessed: "2026-12-17" },
    { name: "GitHub paperclipai/paperclip (README)", url: "https://github.com/paperclipai/paperclip", dateAccessed: "2026-11-05" },
    { name: "Towards AI: open-source OS for multi-agent companies", url: "https://pub.towardsai.net/paperclip-the-open-source-operating-system-for-zero-human-companies-2c16f3f22182", dateAccessed: "2026-04-13" },
    { name: "Paperclip documentation", url: "https://docs.paperclip.ing/", dateAccessed: "2026-04-13" },
  ],
  affiliateUrl: "https://paperclip.ing/",
  status: "active",
  metaTitle: "Paperclip Review 2026: Open-Source AI Agent Orchestrator",
  metaDescription: "Paperclip review: open-source orchestration for teams of AI agents. Org charts, budgets, governance, native Runner. Hosted Cloud on a waitlist. Dec 2026.",
};
