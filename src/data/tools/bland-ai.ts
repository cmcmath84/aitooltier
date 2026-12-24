import { ToolReview } from "@/lib/types";

export const blandAi: ToolReview = {
  slug: "bland-ai",
  name: "Bland AI",
  tagline: "**Bland now sells an Agent Phone Plan that gives assistants such as Claude, ChatGPT or Codex their own US phone number, at $9.99 for the first month and $19.99 a month after that.** Its main product is still an AI phone agent platform for business inbound and outbound calls. Bland says it was certified FedRAMP 20x Class C (Moderate) on November 17, 2026.",
  category: "ai-voice-agents",
  url: "https://bland.ai",

  scores: {
    easeOfUse: 5,
    outputQuality: 7,
    value: 6,
    features: 7,
    overall: 6.3,
  },

  hasFreeTier: true,
  pricing: [
    {
      plan: "Start",
      price: "$0",
      period: "platform fee; $0.14/min talk time",
      features: ["Two credits plus an inbound number ($15/mo value), no card required", "$0.05/min transfer time", "10 concurrent calls, 100 calls/day, 1 voice, 10 knowledge bases", "No token charges -- LLM, STT and TTS included in the per-minute rate"],
    },
    {
      plan: "Build",
      price: "$299",
      period: "month platform fee; $0.12/min talk time",
      features: ["$0.04/min transfer time", "50 concurrent calls, 2,000 calls/day, 1,000/hour", "5 voices, 50 knowledge bases"],
    },
    {
      plan: "Agent Phone Plan",
      price: "$19.99",
      period: "month ($9.99 for the first month, once per account owner)",
      features: ["One US local number for calls and texts that your AI assistant controls", "Unlimited US and Canada calls and texts under fair use: one call at a time, 20 calls an hour, 50 a day, 1,000 call minutes a day, 100 texts a day", "Works with ChatGPT, Claude, Codex, Meta Muse and Grok Bot through Bland's MCP server or API", "Free try covers outbound calls only, from a shared number"],
    },
    {
      plan: "Enterprise",
      price: "Custom",
      features: ["Contracted per-minute rate and concurrency", "On-prem / VPC deployment, dedicated orchestration server", "BAA, SSO, data residency, 99.9% uptime SLA", "Forward-deployed engineers"],
    },
  ],

  pros: [
    "Handles both inbound and outbound calls with decent conversational ability",
    "API-first design gives developers full control over call flows and logic",
    "Supports call transfers to human agents mid-conversation",
    "Scales to high call volumes without needing your own telephony stack",
    "The $19.99 a month Agent Phone Plan is a simple way to let a personal AI assistant place and take calls on its own number",
    "FedRAMP 20x Class C (Moderate) certification (November 2026) plus SOC 2 Type II and HIPAA with a BAA make it usable for government and regulated call centers",
  ],
  cons: [
    "~800ms latency creates noticeable pauses that make calls feel unnatural",
    "Customer support is widely reported as slow or unresponsive, even for paying customers",
    "Documentation is sparse -- expect to spend time in Discord hunting for answers",
    "CRM sync covers HubSpot and Salesforce (added July 2026); other systems still need custom webhook or API work",
    "Price jumped 56% on the free tier in late 2025 with little warning",
  ],
  knownIssues: [
    {
      description: "Bland now sells an Agent Phone Plan for personal AI assistants. Its blog first described the plan on October 27, 2026. The plan gives an assistant such as Claude, ChatGPT, Codex, Meta Muse or Grok Bot one US phone number for calls and texts. It costs $9.99 for the first month and $19.99 a month after that. Calls and texts to the US and Canada have no per-minute charge, within fair-use limits. Those limits are one call at a time, 20 calls an hour, 50 calls a day and 1,000 call minutes a day. The assistant connects through Bland's MCP server or its API. A free try covers outbound calls only, from a shared number.",
      source: "Bland AI phone number page (bland.ai/ai-phone-number); Bland blog: 'Can Codex make phone calls?' (2026-11-03), 'Which agent phone plans can answer incoming calls?' (2026-11-04), blog index page 3 ('Can Claude make phone calls?', Oct 27, 2026) -- fetched 2026-12-07",
      date: "2026-10-27",
    },
    {
      description: "Bland says it is now FedRAMP 20x Class C (Moderate), certified on November 17, 2026, with FedRAMP Marketplace ID FR2628647242. That lets US government agencies use Bland to automate calls such as appointment confirmations and benefit status checks. Bland also lists SOC 2 Type II, HIPAA with a signed BAA, GDPR and self-attested PCI DSS v4.0.1. Business plans and per-minute rates were re-checked on December 7, 2026 and have not changed since October. Bland's public changelog has no entries after August 3, 2026.",
      source: "Bland blog: FedRAMP 20x Class C (Moderate) certification (bland.ai/blog/fedramp-certified, updated 2026-12-03); Bland pricing page FAQ (bland.ai/pricing); Bland changelog (bland.ai/changelog) -- fetched 2026-12-07",
      date: "2026-11-17",
    },
    {
      description: "PRICE CHECK -- THE $499 SCALE TIER IS GONE; THREE PLANS NOW (verified 2026-10-15 on the live pricing page): Bland now lists **Start** ($0 platform fee, $0.14/min talk, $0.05/min transfer, 10 concurrent / 100 calls a day), **Build** ($299/month platform fee, $0.12/min talk, $0.04/min transfer, 50 concurrent / 2,000 a day) and **Enterprise** (custom). The **Scale plan ($499/month, $0.11/min) this page carried since April no longer appears.** Bland now advertises 'No token charges. No model-provider pass-throughs' -- LLM, transcription and premium TTS are inside the per-minute rate. The Start and Build per-minute rates are unchanged from April.",
      source: "Bland AI pricing page (bland.ai/pricing, title 'Pricing | Bland AI') -- fetched 2026-10-15 via curl",
      date: "2026-10-15",
    },
    {
      description:
        "Average 800ms response latency creates awkward pauses during dynamic conversations, making the AI agent obvious to callers",
      source: "Multiple review sites",
      date: "2026-02",
    },
    {
      description:
        "No staging environment or call simulator -- you have to debug flows on live calls, which is risky at scale. Update: since April 13, 2026, Bland's changelog lists Agent-to-Agent Testing, an AI caller that simulates full conversations against success criteria before real callers reach the agent",
      source: "Reddit r/VAPI_AI, competitor reviews; update from Bland changelog (bland.ai/changelog, 'April 13, 2026' entry), fetched 2026-12-07",
      date: "2026-01",
    },
    {
      description:
        "Free tier pricing increased from $0.09/min to $0.14/min in December 2025, frustrating existing users",
      source: "Bland AI docs, user reports",
      date: "2025-12",
    },
  ],
  bestFor:
    "Dev teams building outbound calling automations who can handle the webhook-heavy integration work and don't mind getting their hands dirty with API setup.",
  notFor:
    "Non-technical teams or anyone expecting plug-and-play CRM integration. The setup complexity and weak documentation will slow you down.",
  verdict:
    "Bland AI works if you have developers who can wire up the integrations and tolerate the latency. The call quality is decent but not indistinguishable from a human. The bigger concern is support -- when things break (and they will), you're mostly on your own in Discord. At $0.14/min on the free tier, test carefully before committing volume. If you only want your own AI assistant to make calls, the $19.99 a month Agent Phone Plan is a much simpler starting point.",

  lastReviewedDate: "2026-12-24",
  dataSources: [
    { name: "Bland AI pricing -- Start $0 + $0.14/min, Build $299/mo + $0.12/min, Enterprise custom (confirmed unchanged 2026-12-24)", url: "https://www.bland.ai/pricing", dateAccessed: "2026-12-24" },
    { name: "Bland AI phone number -- Agent Phone Plan $9.99 first month, then $19.99/month (confirmed unchanged 2026-12-24)", url: "https://www.bland.ai/ai-phone-number", dateAccessed: "2026-12-24" },
    { name: "Bland AI official site (title: Bland | Enterprise Voice AI Platform for Phone Agents)", url: "https://www.bland.ai/", dateAccessed: "2026-12-24" },
    { name: "Bland changelog (latest entry still 2026-08-03)", url: "https://www.bland.ai/changelog", dateAccessed: "2026-12-24" },
    { name: "Bland blog index (newest dated post still 2026-11-17)", url: "https://www.bland.ai/blog", dateAccessed: "2026-12-24" },
    { name: "Bland AI phone number -- Agent Phone Plan $9.99 first month, then $19.99/month", url: "https://www.bland.ai/ai-phone-number", dateAccessed: "2026-12-07" },
    { name: "Bland blog: Can Codex make phone calls? (2026-11-03)", url: "https://www.bland.ai/blog/can-codex-make-phone-calls", dateAccessed: "2026-12-07" },
    { name: "Bland blog: Which agent phone plans can answer incoming calls? (2026-11-04)", url: "https://www.bland.ai/blog/agent-phone-plans-that-answer-incoming-calls", dateAccessed: "2026-12-07" },
    { name: "Bland blog: FedRAMP 20x Class C (Moderate) certification (updated 2026-12-03)", url: "https://www.bland.ai/blog/fedramp-certified", dateAccessed: "2026-12-07" },
    { name: "Bland changelog (latest entry 2026-08-03)", url: "https://www.bland.ai/changelog", dateAccessed: "2026-12-07" },
    { name: "Bland AI pricing -- Start $0 + $0.14/min, Build $299/mo + $0.12/min, Enterprise custom (confirmed unchanged 2026-12-07)", url: "https://www.bland.ai/pricing", dateAccessed: "2026-12-07" },
    { name: "Bland AI official site", url: "https://www.bland.ai/", dateAccessed: "2026-12-07" },
    { name: "Lindy.ai review", dateAccessed: "2026-04-02" },
    { name: "Dialora.ai review", dateAccessed: "2026-04-02" },
    { name: "Synthflow review", dateAccessed: "2026-04-02" },
  ],
  affiliateUrl: "https://bland.ai",
  status: "active",
  metaTitle: "Bland AI Review 2026: AI Phone Agent Worth the Cost?",
  metaDescription: "Bland AI review: phone agents at $0.14/min with no platform fee or $0.12/min on the $299 Build plan, plus a $19.99/mo Agent Phone Plan for AI assistants.",
};
