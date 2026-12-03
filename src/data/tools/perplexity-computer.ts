import { ToolReview } from "@/lib/types";

export const perplexityComputer: ToolReview = {
  slug: "perplexity-computer",
  name: "Perplexity Computer",
  tagline: "**Perplexity Computer is an AI agent that does tasks on a computer for you, and since 2026-11-25 paid Pro plans include some use each week.** The included use runs on the Light setting, and higher settings need credits. Max users also get teammates they can call by phone and Multiagent, which puts up to 16 agents on one job.",
  category: "ai-personal-agents",
  url: "https://www.perplexity.ai/hub/blog/introducing-perplexity-computer",

  scores: {
    easeOfUse: 8.5,
    outputQuality: 9,
    value: 6.5,
    features: 9.5,
    overall: 8.4,
  },

  hasFreeTier: false,
  pricing: [
    {
      plan: "Perplexity Pro",
      price: "$20",
      period: "month",
      features: [
        "Computer use every week since 2026-11-25, on the Light setting. Higher settings need credits",
        "The week starts with your first task and resets seven days later. Unused use does not carry over",
        "Works in the Mac, Windows and mobile apps, and through the browser extension",
        "Deep Research",
        "Comet browser (Mac, Windows, iOS, Android)",
      ],
    },
    {
      plan: "Perplexity Max",
      price: "$200",
      period: "month",
      features: [
        "35,000 bonus credits and 10,000 credits a month for Computer",
        "Multiagent: up to 16 agents on different models work on one job",
        "Teammates on web, Mac, iOS and Android, with voice calls",
        "Unlimited Deep Research",
        "Advanced Comet browser",
        "Long-running workflows (hours to months)",
      ],
    },
    {
      plan: "Enterprise",
      price: "Custom",
      period: "contact sales",
      features: [
        "Team seats and admin controls",
        "SOC 2 and data controls",
        "Workspace-scoped agents",
      ],
    },
  ],

  pros: [
    "You choose how hard it works. Light uses GPT-6.2 Sol and High uses GPT-6.2 Astra, and a Custom setting lets you pick Gemini 4 Carbon or Claude Fable 5.2",
    "Truly long-running -- workflows can run for hours or months across restarts, which is the feature that separates 'agent' from 'chatbot with tools' in 2026",
    "Zero infrastructure, zero sandboxing to configure -- the Max subscription replaces what would otherwise be a weekend of OpenClaw setup plus a VPS bill",
    "Operates real applications through a browser/desktop layer, not just API calls, so it handles web apps that OpenAI-style tool use cannot reach",
  ],
  cons: [
    "Pro includes only Light-setting use each week, and the best features sit on the $200 Max plan. Running models on your own machine uses no credits, but Portable Computer needs a 24 GB GPU and local Mac use works best with 36 GB of memory or more",
    "Closed-source and fully hosted -- your data, your workflows, your credentials live on Perplexity's infrastructure with no self-hosted escape hatch",
    "Sibling product Comet has a documented prompt-injection-to-phishing exploit (March 2026) -- Computer uses the same agentic infrastructure, treat it as an active security surface",
    "Perplexity changes the models behind Computer often. In September 2026 it said sessions ran on GLM 5.2, and in November it moved the Light and High settings to GPT-6.2 models. You can check the setting, but you cannot see every helper model it uses",
  ],
  knownIssues: [
    {
      description: "Paid Pro plans now include weekly Computer use (2026-11-25). A meter in the app shows how much you have left and when it resets. The week starts with your first task, and unused use does not carry over. Included use runs on the Light setting only. Other settings need credits and use up the weekly amount faster. When the amount runs out, Computer spends your credits next. If you have none and auto-refill is off, the task stops. Max, Enterprise and promotional Pro plans keep their old benefits.",
      source: "Perplexity (perplexity.ai/hub/blog/perplexity-pro-now-includes-weekly-computer-usage, hub index date Nov 25, 2026) -- fetched 2026-12-03",
      date: "2026-11-25",
    },
    {
      description: "Multiagent, phone calls and a browser extension (2026-11-24). Multiagent is a new setting above Ultra. A lead agent splits a big job across up to 16 agents that run on different models. It is for Max and Enterprise Max. Max users can call teammates from iOS, Android and CarPlay, and manage them in the Mac app. A new extension lets Computer work in Chrome, Edge or Brave with your signed-in sites. Brain can now write personal skills on its own. It is on by default for eligible US Max users. Light now runs GPT-6.2 Sol and High runs GPT-6.2 Astra.",
      source: "Perplexity changelog (perplexity.ai/changelog/multiagent-teammates-on-mobile-and-chrome-extension, dated 11/24/26); hub blog: Work with teammates on mobile with voice mode (Nov 18, 2026) -- fetched 2026-12-03",
      date: "2026-11-24",
    },
    {
      description: "TEAMMATES -- LONG-RUNNING AGENTS THAT OWN ONGOING WORK, MAX ONLY AT LAUNCH (2026-11-04, vendor-primary): 'Today, we're launching teammates, personal agents that can take on that long-running work. They plan and coordinate projects, switch gears as priorities change, and present results for review.' Teammates 'work inside Computer with all of your tools and files', coordinate Computer sessions and other teammates, 'remember project goals, task history, and shared files across runs', monitor work and follow up without a fresh query, can be added to a Slack channel, and can hand work to each other. They build on Projects, skills, memory and automations. **Isolation:** 'Each teammate runs in a separate environment, with browser sessions separate from other teammates', saved credentials are encrypted, and you can take over the desktop. **Availability:** 'initially launching on the web and soon on iOS for Perplexity Max subscribers'; Free and Pro users must upgrade. No extra price beyond Max was stated.",
      source: "Perplexity (perplexity.ai/hub/blog/teammates-are-agents-for-complex-ongoing-work, dated Nov 4, 2026 on the hub index; rendered via Firecrawl) -- fetched 2026-11-05",
      date: "2026-11-04",
    },
    {
      description: "COMPUTER RUNS FULLY LOCAL ON MAC, AND VALARIAN PUTS IT INSIDE AIR-GAPPED NETWORKS (2026-10-20, vendor-primary): 'Today, we're launching Computer fully local on Mac, making it possible to run the AI model, harness, and task execution entirely on device.' 'It runs Qwen 3.6 or PPLX Pro, a post-trained version of Qwen.' Available to Perplexity Pro, Max and Enterprise subscribers; 'For running Computer locally on Mac, 36 GB or more is recommended.' Keep this separate from Portable Computer's PPLX 27B / Qwen 3.8 27B path. Same day, Valarian lets institutions 'bring Computer inside institutions' own servers and systems. That includes air-gapped networks'; 'Deployments are available starting today' through sovereignai@perplexity.ai, no public price.",
      source: "Perplexity hub: Perplexity Computer now runs fully local on Mac + Perplexity brings Computer to enterprise infrastructure with Valarian (both dated Oct 20, 2026 on the perplexity.ai/hub/blog index via Firecrawl), fetched 2026-10-29",
      date: "2026-10-20",
    },
    {
      description: "PERPLEXITY OPEN-SOURCES SPACE, THE SANDBOX UNDER COMPUTER (2026-10-15, vendor-primary): 'Today, we're open-sourcing SPACE to give developers a foundation for building safer agent systems' (github.com/perplexityai/SPACE, docs at space.docs.perplexity.ai). SPACE replaced Computer's commercial sandbox provider in July; 'Since July, SPACE has powered all Computer sessions and has handled millions of sandbox creations per day', with sandbox creation 'three to five times faster' than the previous provider on the same traffic. **Design:** each sandbox is a small VM with its own OS under a central control plane; network access and platform-held credentials are managed outside the sandbox so agents reach authorised services without credentials in their workspace; frequent file snapshots and full-environment checkpoints support pause/resume, recovery and session branching. **Security evidence:** Perplexity's published red-team found 'no escape from the virtual machine to the host in 108 attempts, but some found ways around network restrictions', since fixed. **Distribution:** Akamai has launched SPACE on its cloud, Crusoe is adding it to Managed AI Services, CoreWeave published CKS setup guidance. For Computer users nothing changes functionally; it makes the isolation layer inspectable, which matters for buyers weighing an agent that runs for hours with connector credentials. Joins Perplexity's other open security releases (BrowseSafe, Numbat, Bumblebee).",
      source: "Perplexity (perplexity.ai/hub/blog/open-sourcing-space, hub 'Recently published' list dated Oct 15, 2026) -- fetched 2026-10-15 via Firecrawl (curl returned a Cloudflare challenge)",
      date: "2026-10-15",
    },
    {
      description: "AUTOMATIONS -- COMPUTER BECOMES A STANDING AGENT WITH EVENT TRIGGERS AND MEMORY ACROSS RUNS (2026-09-29, vendor-primary): Perplexity launched **Automations**, 'which bring Computer's capabilities to long-running agents that work proactively on a schedule or in response to conditional events'. Each automation uses Computer's connected files, tools and Projects, and **'remembers prior work, picking up where it left off without waiting for a new request'** -- Perplexity's contrast is explicit: 'Unlike other agents, Automations don't start from scratch every time.' **They replace Scheduled Tasks**, adding event triggers from **Slack, Gmail, Outlook, Linear or GitHub** with conditions (sender, request type) and absence detection ('Flag any priority customer account that hasn't replied in four days'). Setup from the omnibar or Automations > New Automation with instructions, trigger, connected accounts and Projects; users decide which actions run unattended and which need review; admins limit connector access and actions; run history shows trigger and output. **No credit price per run is published** -- the page's standing caveat that Computer work burns credits applies, and the 10/01 American Express Skills bundle (Enterprise subscribers; ten finance/marketing/ops/hiring workflows) states outright that 'running Skills requires Computer Credits'. Portable Computer's credit-free local runs are a separate path and the post does not say whether Automations can run there.",
      source: "Perplexity (perplexity.ai/hub/blog/computer-adds-automations-for-ongoing-work, 'Sep 29, 2026'; perplexity.ai/hub/blog/perplexity-and-american-express-make-ai-easier-for-growing-businesses, 'Oct 1, 2026') -- dates from the hub index via Firecrawl, bodies via curl, fetched 2026-10-02",
      date: "2026-09-29",
    },
    {
      description: "STALENESS CATCH-UP (page last reviewed 2026-05-26): WHAT RUNS COMPUTER, PORTABLE COMPUTER ON YOUR OWN HARDWARE, AND THE SANDBOX RED-TEAM (2026-08-25 to 2026-09-24, vendor-primary): (1) **The model.** Perplexity's 9/21 research post 'Learning from real-world experience' says Computer sessions are served by **GLM 5.2** (Z.ai's open-weight model) post-trained by Perplexity with rejection-sampling fine-tuning plus hint-guided self-distillation on real sessions; the later checkpoint cut live tool-call failures 21.2% relative (2.24% to 1.77%) and 'becomes a model option in Computer'. This supersedes the launch-era 'Model Council' framing on this page (Opus 4.6, GPT-5.2, Gemini, Grok, Veo 3.1 routing) for the core session model; per-task routing to third-party models is not restated in the 9/21 post, so treat the council description as historical. (2) **Portable Computer.** Introduced 8/25 as 'Perplexity Computer entirely on device with NVIDIA, keeping private data local and escalating to the cloud only when a task needs it' (hub index); Windows app 9/14; **AMD Ryzen AI Max on 9/24** with the local models named for the first time -- **'Qwen 3.8 27B and PPLX 27B, Perplexity's post-trained model'** -- requiring at least 24 GB of GPU-accessible memory, Windows 10/11 and ~20 GB disk; 'local inference doesn't consume Computer credits'; local MCP servers reach apps on the same PC; **Pro and Max subscribers on individual and enterprise plans**, admin-gated on enterprise. (3) **Sandbox.** The 9/23 'Escaping SPACE: Part I' report red-teamed SPACE, 'the sandbox platform behind Perplexity Computer': nine models with root in a guest VM, **no VM-to-host escape in 108 runs**, but four models bypassed network confinement via DNS spoofing or shared-IP routing; defenses were added and a re-evaluation produced no verified bypass. (4) **Pricing rows and cons on this page were internally inconsistent** -- the pricing table has said since 5/26 that Personal Computer is included on the $20 Pro tier, while the cons still called $200 Max 'the only way to get it'; corrected today per the same-page rule.",
      source: "Perplexity (perplexity.ai/hub/blog/learning-from-real-world-experience, 9/21; perplexity.ai/hub/blog/portable-computer-comes-to-amd-powered-agentic-pcs, 9/24; perplexity.ai/hub/blog/escaping-space-part-i, 9/23; hub index dates via Firecrawl) -- fetched 2026-09-28",
      date: "2026-09-24",
    },
    {
      description: "PRICING / DISTRIBUTION (CONFIRMED 2026-05-26 via MacRumors): on 2026-05-07 Perplexity launched a Mac desktop app and expanded 'Personal Computer' access beyond Max to include the Pro $20/mo and Enterprise tiers (prior gating was Max-only at $200/mo). Runs on any Mac with macOS 14 Sonoma or later (a Mac mini is recommended for always-on operation); activated by pressing both Command keys; the agent gets local file + web access inside a secure sandbox with auditable, reversible actions. The Pro tier above is updated to reflect that it now includes Personal Computer on Mac. Note: Perplexity's own changelog/hub still returns 403 to automated fetch (same bot-blocking pattern as OpenAI), so tier-1 press is the verification path here rather than a vendor-page failure meaning 'no change'.",
      source: "MacRumors (macrumors.com/2026/05/07/perplexity-mac-app-personal-computer); Perplexity changelog (vendor, 403 to automated fetch)",
      date: "2026-05-07",
    },
    {
      description: "Comet browser (same agentic stack) was tricked into executing a phishing workflow within 4 minutes in controlled research -- Perplexity Computer inherits the same prompt-injection exposure, credentials held by the agent are at risk",
      source: "The Hacker News, March 2026",
      date: "2026-03",
    },
    {
      description: "Long-running workflows occasionally lose state on model-council handoffs -- Perplexity has acknowledged and is iterating on the orchestration layer",
      source: "Perplexity changelog",
      date: "2026-03",
    },
  ],
  bestFor: "People who do long research, drafting and multi-step work, such as consultants, analysts and founders. The $20 Pro plan is now a good way to try it. The $200 Max plan suits people who will use it every day.",
  notFor: "People who need heavy agent use at a low price, because higher settings need credits. It is also a poor fit if your data must stay on your own systems, unless you run it locally or through Valarian. It works in the browser, in apps, by email and in Slack, but not in chat apps such as Telegram.",
  verdict: "Perplexity Computer is one of the most capable hosted personal agents in 2026. It got easier to try in November, when paid Pro plans started to include some use each week. Heavy users still need credits or the $200 Max plan. The main worries are cost, and the risk that a web page tricks the agent with hidden instructions. Try it on Pro first. Choose OpenClaw or Hermes with your own API key if you want lower cost or more control.",

  lastReviewedDate: "2026-12-03",
  dataSources: [
    { name: "Perplexity: Pro now includes weekly Computer usage (2026-11-25)", url: "https://www.perplexity.ai/hub/blog/perplexity-pro-now-includes-weekly-computer-usage", dateAccessed: "2026-12-03" },
    { name: "Perplexity changelog: Multiagent, teammates on mobile, Chrome extension (11/24/26)", url: "https://www.perplexity.ai/changelog/multiagent-teammates-on-mobile-and-chrome-extension", dateAccessed: "2026-12-03" },
    { name: "Perplexity: Work with teammates on mobile with voice mode (2026-11-18)", url: "https://www.perplexity.ai/hub/blog/work-with-teammates-on-mobile-with-voice-mode", dateAccessed: "2026-12-03" },
    { name: "Perplexity pricing page", url: "https://www.perplexity.ai/hub/pricing", dateAccessed: "2026-12-03" },
    { name: "Perplexity: Teammates are agents for complex, ongoing work (2026-11-04)", url: "https://www.perplexity.ai/hub/blog/teammates-are-agents-for-complex-ongoing-work", dateAccessed: "2026-11-05" },
    { name: "Perplexity: Computer now runs fully local on Mac (2026-10-20)", url: "https://www.perplexity.ai/hub/blog/perplexity-computer-now-runs-fully-local-on-mac", dateAccessed: "2026-10-29" },
    { name: "Perplexity: Computer on enterprise infrastructure with Valarian (2026-10-20)", url: "https://www.perplexity.ai/hub/blog/perplexity-brings-computer-to-enterprise-infrastructure-with-valarian", dateAccessed: "2026-10-29" },
    { name: "Perplexity: Open-sourcing SPACE, the sandbox platform behind Computer (2026-10-15)", url: "https://www.perplexity.ai/hub/blog/open-sourcing-space", dateAccessed: "2026-10-15" },
    { name: "Perplexity: Computer adds Automations for ongoing work (2026-09-29)", url: "https://www.perplexity.ai/hub/blog/computer-adds-automations-for-ongoing-work", dateAccessed: "2026-10-02" },
    { name: "Perplexity: Learning from real-world experience (2026-09-21) -- Computer sessions served by GLM 5.2, post-trained checkpoint as a model option, 21.2% fewer tool-call failures", url: "https://www.perplexity.ai/hub/blog/learning-from-real-world-experience", dateAccessed: "2026-09-28" },
    { name: "Perplexity: Portable Computer comes to AMD-powered agentic PCs (2026-09-24) -- PPLX 27B and Qwen 3.8 27B, 24 GB floor, credit-free local inference, Pro/Max", url: "https://www.perplexity.ai/hub/blog/portable-computer-comes-to-amd-powered-agentic-pcs", dateAccessed: "2026-09-28" },
    { name: "Perplexity: Escaping SPACE: Part I (2026-09-23) -- red-team of the sandbox behind Computer", url: "https://www.perplexity.ai/hub/blog/escaping-space-part-i", dateAccessed: "2026-09-28" },
    { name: "Perplexity hub blog index -- Portable Computer intro dated Aug 25, 2026 and post dates (via Firecrawl, 2026-09-28)", url: "https://www.perplexity.ai/hub/blog", dateAccessed: "2026-09-28" },
    { name: "MacRumors: Perplexity Mac app + Personal Computer (2026-05-07)", url: "https://www.macrumors.com/2026/05/07/perplexity-mac-app-personal-computer/", dateAccessed: "2026-05-26" },
    { name: "Introducing Perplexity Computer", url: "https://www.perplexity.ai/hub/blog/introducing-perplexity-computer", dateAccessed: "2026-04-13" },
    { name: "Perplexity Comet product page", url: "https://www.perplexity.ai/comet", dateAccessed: "2026-04-13" },
    { name: "The Hacker News: Comet phishing exploit", url: "https://thehackernews.com/2026/03/researchers-trick-perplexitys-comet-ai.html", dateAccessed: "2026-04-13" },
    { name: "IBM Think: Comet agentic browser", url: "https://www.ibm.com/think/news/comet-perplexity-take-agentic-browser", dateAccessed: "2026-04-13" },
    { name: "Perplexity changelog", url: "https://www.perplexity.ai/changelog/what-we-shipped---february-6th-2026", dateAccessed: "2026-04-13" },
  ],
  affiliateUrl: "https://www.perplexity.ai/",
  status: "active",
  poweredBy: "GPT-6.2 Sol on the Light setting and GPT-6.2 Astra on High (since 2026-11-24); other frontier models in the Custom setting; PPLX 27B or Qwen 3.8 27B in Portable Computer; GLM 5.2 served sessions as of 2026-09-21",
  metaTitle: "Perplexity Computer Review 2026: Now in the Pro Plan",
  metaDescription: "Perplexity Computer review: paid Pro plans include weekly use since Nov 25, 2026. Multiagent, teammates by phone, the Chrome extension and what Max adds.",
};
