import { ToolReview } from "@/lib/types";

export const vapiAi: ToolReview = {
  slug: "vapi-ai",
  name: "Vapi AI",
  tagline: "**On 2026-12-15 Vapi launched Sapien, its own language model for voice agents. Since the week of December 28 it is open to every US organization, and new assistants that would have used a GPT-4 model start on Sapien.** Agent Loop, its self-improving harness, has been in early access since 2026-11-11, with the full release planned for early 2027. Vapi is a developer platform for building and deploying AI voice agents with modular provider support.",
  category: "ai-voice-agents",
  url: "https://vapi.ai",

  scores: {
    easeOfUse: 5,
    outputQuality: 7,
    value: 5,
    features: 8,
    overall: 6.3,
  },

  hasFreeTier: true,
  pricing: [
    {
      plan: "By Usage (verified 2026-12-28)",
      price: "$0.05/min",
      period: "Vapi hosting fee",
      features: [
        "$5 free credits to start; models passed through at cost",
        "2 organizations, 1 Vapi number, 4 concurrent calls, 14-day data retention",
        "Community (Discord) support, email without SLA",
        "Vapi's own estimate for 1,000 min: $82-$129 all-in",
      ],
    },
    {
      plan: "Core (verified 2026-12-28)",
      price: "$29",
      period: "month + usage",
      features: [
        "5 Vapi numbers, 10 concurrent calls",
        "30-day data retention, ZDR included",
        "Email support, 2-business-day SLA",
      ],
    },
    {
      plan: "Pro (verified 2026-12-28)",
      price: "$999",
      period: "month minimum (10% of hosting fee)",
      features: [
        "10 organizations, 30 concurrent calls",
        "180-day retention, RBAC + ZDR",
        "Dedicated Slack support, 1-business-day SLA, 99% uptime SLA",
      ],
    },
    {
      plan: "Premier (verified 2026-12-28)",
      price: "Custom",
      features: [
        "Named support team, 1-hour P0 SLA, 99.9% uptime SLA",
        "Custom RBAC + ZDR + SSO, dedicated SIP",
        "Add-ons: HIPAA $2,000/mo, extra concurrency $10/line/mo",
      ],
    },
  ],

  pros: [
    "Extremely flexible -- pick your own STT, LLM, TTS, and telephony providers",
    "Squads feature lets you chain multiple specialized agents in a single call with handoffs",
    "Function calling lets agents trigger external APIs mid-conversation",
    "Knowledge base support (RAG) so agents can reference your docs during live calls",
    "Traffic splitting (October 2026) lets you send a set share of calls to a new assistant version and roll back instantly",
    "Sapien (2026-12-15) is a Vapi-built model in the model list. Vapi claims about 240 ms to first token and prices more than 15% below comparable models",
  ],
  cons: [
    "The $0.05/min hosting fee is only part of the bill -- Vapi's own calculator puts a typical stack at $0.08-$0.13/min, and third-party reviews report $0.15-$0.35/min with premium providers",
    "Documentation is poor and support is near non-existent; expect week-long waits for help",
    "Working assistants break when upstream APIs or models update, requiring emergency fixes",
    "No easy way to delete your account or remove payment info once added",
    "Steep learning curve -- this is a developer tool, not a business tool",
  ],
  knownIssues: [
    {
      description: "Vapi's update for the week of December 28, 2026 makes Sapien the starting model for many new assistants. Sapien is Vapi's own hosted model, and it is now available to every organization in the US. New assistants that would have started on a GPT-4 model now start on Sapien, unless the organization uses its own OpenAI key. Saved assistants keep their model. The same update adds GPT-Live 1.2 as the default for new GPT-Live assistants (US only), GPT-6.2 Sol, and Google's Gemini 4 Live speech-to-speech model (US and Australia). It also adds Rime Prism, AssemblyAI text-to-speech and Inworld TTS-2 Flash. The ElevenLabs voices Talia and Maisie replace Sarah and Matilda, which ElevenLabs is retiring, and Talia is the new default ElevenLabs voice.",
      source: "Vapi docs: What's New, Week of December 28, 2026 (docs.vapi.ai/whats-new) -- fetched 2026-12-31",
      date: "2026-12-28",
    },
    {
      description: "Vapi launches Sapien, its own voice model (vendor-primary): On 2026-12-15 Vapi launched Sapien, a language model it built for voice agents. Every Vapi customer can use it now by choosing Vapi as the provider and Sapien as the model. Your transcriber, voice, tools and prompts stay the same. Vapi says Sapien reaches its first token in about 240 ms with a 10k-token prompt, and that it is priced more than 15% below comparable models. The post gives no per-minute or per-token price. Vapi also reports 97 out of 105 on its own test suite. These are Vapi's own figures. The week of December 14 also added Claude Sonnet 5.5, Grok Voice 3.0, Phonic and GPT-Live 1.1 as model options. Prices on vapi.ai/pricing are unchanged.",
      source: "Vapi blog (vapi.ai/blog/introducing-vapi-sapien, JSON-LD 2026-12-15); Vapi docs, What's New, week of December 14, 2026 (docs.vapi.ai/whats-new); vapi.ai/pricing -- fetched 2026-12-28",
      date: "2026-12-15",
    },
    {
      description: "Vapi MCP server joins the Claude, ChatGPT and Codex directories (vendor-primary): On 2026-12-02 Vapi said its rebuilt MCP server is listed in the Claude, ChatGPT and Codex connector directories. You sign in with your Vapi account instead of an API key. Your AI tool can then create and update assistants and tools, run simulations, place calls and check how they ended. It asks for your approval before every call. Vapi says that in one recent week, 1.6M requests to its API came from AI agents. Prices have not changed: on 2026-12-09 vapi.ai/pricing still showed $0.05 a minute hosting, Core at $29 a month, Pro at 10% of the hosting fee with a $999 monthly minimum, and custom Premier.",
      source: "Vapi blog (vapi.ai/blog/vapi-mcp-server-launch, dated Dec 02, 2026); vapi.ai/pricing -- fetched 2026-12-09",
      date: "2026-12-02",
    },
    {
      description: "Agent Loop is in early access (vendor-primary): On 2026-11-11, at its VapiCon event, Vapi launched Agent Loop in early access. It is a self-improving harness on top of Vapi. You give it a goal, such as resolution rate. It scores each call against that goal, groups the misses into issues, drafts a fix, tests it in simulated calls, and sends it to a slice of live traffic. If the number drops, it rolls back. Nothing ships without a person approving it. Simulations and traffic splitting are already in the dashboard, while Goals, Call Health and Experiments are coming soon. Vapi plans the full Agent Loop for Q1 2027. Access is by waitlist.",
      source: "Vapi blog (vapi.ai/blog/agent-loop-launch, dated Nov 11, 2026; vapi.ai/blog/vapicon-2026-round-up-recordings, dated Dec 02, 2026) -- fetched 2026-12-09",
      date: "2026-11-11",
    },
    {
      description: "PRICING CHECK (2026-10-19): vapi.ai/pricing now sells **Success Packages** on top of the unchanged $0.05/min Vapi hosting fee: **By Usage** ($0 to start, $5 free credits, 4 concurrent calls, community support), **Core $29/month** (10 concurrent calls, 30-day retention, ZDR, 2-business-day email SLA), **Pro at 10% of the hosting fee with a $999/month minimum** (30 concurrent calls, 180-day retention, RBAC, Slack support, 99% uptime SLA) and **Premier** (custom; 1-hour P0 SLA, 99.9% uptime, SSO, dedicated SIP). Add-ons: HIPAA compliance $2,000/month, extra concurrency $10 per line per month, extra organizations $20 each. Models are passed through at cost; Vapi telephony/SIP, WebSockets and Daily WebRTC transport are free, Twilio $0.008-$0.014/min. Vapi's own calculator estimates **$82-$129 for 1,000 minutes** (Deepgram + OpenAI + ElevenLabs), lower than the $0.15-$0.35/min third-party estimate this page has cited.",
      source: "vapi.ai/pricing",
      date: "2026-10-19",
    },
    {
      description:
        "Working assistants randomly break after Vapi platform updates or upstream model changes, requiring immediate developer attention",
      source: "Trustpilot, Reddit",
      date: "2026-01",
    },
    {
      description:
        "Users report inability to delete accounts or remove credit card information from the platform",
      source: "Trustpilot",
      date: "2025-12",
    },
    {
      description:
        "Real per-minute costs are 3-4x higher than the advertised $0.05/min platform fee when all provider costs are included",
      source: "Reddit, Dograh AI review",
      date: "2026-02",
    },
  ],
  bestFor:
    "Developers building custom voice AI products who want full control over every component and don't mind managing multiple provider relationships. Production teams will want at least the $29 Core package for concurrency and an email SLA.",
  notFor:
    "Business users looking for a turnkey phone agent solution. The complexity, hidden costs, and maintenance burden will eat your time.",
  verdict:
    "Vapi is the most flexible voice agent platform out there, and that flexibility is both its strength and its curse. You can build almost anything, but you'll spend serious engineering time doing it, and the bills add up fast once you stack all the provider fees. Support is a known weak point, and Vapi now sells it explicitly: the free By Usage tier gets community support only, and SLAs start at the $29/month Core package. Agent Loop, in early access since November 2026, aims to automate much of the tuning work, but it is waitlist-only until its planned 2027 release. Sapien, the voice model Vapi launched in December 2026, adds a first-party option, though its speed and cost claims are Vapi's own. If you have the dev resources, it's powerful. If you don't, look at simpler alternatives.",

  lastReviewedDate: "2026-12-31",
  dataSources: [
    { name: "Vapi docs: What's New, Week of December 28, 2026", url: "https://docs.vapi.ai/whats-new", dateAccessed: "2026-12-31" },
    { name: "Vapi blog: Introducing Vapi Sapien, an intelligence model built for voice (2026-12-15)", url: "https://vapi.ai/blog/introducing-vapi-sapien", dateAccessed: "2026-12-28" },
    { name: "Vapi blog index (newest post: Sapien, 2026-12-15)", url: "https://vapi.ai/blog", dateAccessed: "2026-12-28" },
    { name: "Vapi pricing -- $0.05/min hosting, Core $29, Pro 10% of hosting ($999/mo minimum), Premier custom; unchanged since October", url: "https://vapi.ai/pricing", dateAccessed: "2026-12-28" },
    { name: "Vapi blog: Build voice agents from Claude, ChatGPT, and Codex with the Vapi MCP server (2026-12-02)", url: "https://vapi.ai/blog/vapi-mcp-server-launch", dateAccessed: "2026-12-09" },
    { name: "Vapi blog: Agent Loop is here (2026-11-11)", url: "https://vapi.ai/blog/agent-loop-launch", dateAccessed: "2026-12-09" },
    { name: "Vapi blog: VapiCon 2026 round-up -- full Agent Loop planned for Q1 (2026-12-02)", url: "https://vapi.ai/blog/vapicon-2026-round-up-recordings", dateAccessed: "2026-12-09" },
    { name: "Vapi blog: Traffic splitting is live (2026-10-26)", url: "https://vapi.ai/blog/traffic-splitting-is-live", dateAccessed: "2026-12-09" },
    { name: "Vapi docs: What's New (weekly changelog, newest week of December 14, 2026; docs.vapi.ai/changelog redirects here)", url: "https://docs.vapi.ai/whats-new", dateAccessed: "2026-12-28" },
    { name: "Vapi pricing", url: "https://vapi.ai/pricing", dateAccessed: "2026-10-19" },
    { name: "Vapi AI official site", dateAccessed: "2026-04-02" },
    { name: "Trustpilot reviews", dateAccessed: "2026-04-02" },
    { name: "Lindy.ai review", dateAccessed: "2026-04-02" },
    { name: "Coval.dev review", dateAccessed: "2026-04-02" },
  ],
  affiliateUrl: "https://vapi.ai",
  status: "active",
  metaTitle: "Vapi AI Review 2026: Agent Loop, Pricing and Real Costs",
  metaDescription:
    "Vapi AI review, December 2026. $0.05/min hosting plus Core $29 and Pro $999 packages; new Sapien voice model; Agent Loop early access; real costs; verdict.",
};
