import { ToolReview } from "@/lib/types";

export const replit: ToolReview = {
  slug: "replit",
  name: "Replit",
  tagline: "A cloud workspace with an AI agent that builds full apps from your prompts. New in November 2026: Missions, where a group of agents works toward a goal within your budget. The free Starter plan is now closed to new users, so paid plans start at $20 a month.",
  category: "ai-code-assistants",
  url: "https://replit.com",

  scores: {
    easeOfUse: 8,
    outputQuality: 7,
    value: 5,
    features: 8,
    overall: 7.0,
  },

  hasFreeTier: false,
  pricing: [
    {
      plan: "Core",
      price: "$20",
      period: "month ($18 billed annually)",
      features: [
        "Free Mode: up to 30 hours of chat and up to 60 projects without spending credits",
        "$20 a month toward more powerful models",
        "AI integrations and unlimited workspaces",
        "Up to 5 builders, one background task at a time",
        "AI support only for technical questions",
        "3-day free trial for eligible new users",
      ],
    },
    {
      plan: "Pro",
      price: "$100",
      period: "month ($90 billed annually)",
      features: [
        "Everything in Core plus even more Free Mode usage to chat and create",
        "$100 a month toward the most powerful models",
        "Larger credit sizes go up to $2,000 a month",
        "Up to 10 tasks at once and up to 15 collaborators",
        "Database rollback up to 28 days, with access to a support engineer",
      ],
    },
    {
      plan: "Enterprise",
      price: "Custom",
      period: "contact sales",
      features: ["Custom seat limits, SSO/SAML, advanced privacy controls", "Single-tenant environments, static outbound IPs", "Admins define the approved model set that Intelligent Model Routing may choose from"],
    },
  ],

  pros: [
    "Zero setup -- open a browser, describe your app, and Agent starts building. No local environment needed",
    "Full development environment in the cloud with hosting, databases, and deployment built in",
    "Agent can scaffold real full-stack apps with auth, databases, and APIs -- not just static pages",
    "Collaboration is seamless -- share a link and others can view or edit your project instantly",
  ],
  cons: [
    "Credit consumption is still hard to predict once a task escalates out of Free Mode into Power or Max Mode -- the Agent 3 era cost spikes are what the free lane was built to defuse, and it only covers everyday tasks",
    "Agent frequently ignores specific instructions or introduces bugs when fixing other bugs",
    "Platform is sluggish -- slow load times, laggy editor, and environments that fail to start are common complaints",
    "At $100/month, Pro is expensive for what amounts to a cloud IDE with an AI assistant",
    "No free plan for new users since November 2026. The entry point is $20 a month, with a 3-day trial if you are eligible",
    "Core subscribers no longer get routine help from a support engineer. Technical support on that plan is now AI only",
    "No option to use previous Agent versions -- you're stuck with whatever the current model is",
  ],
  knownIssues: [
    {
      description: "Replit changed support for Core subscribers on November 27, 2026. Technical questions now go to AI troubleshooting instead of routine handoffs to a person. Only Pro and Enterprise plans get direct access to a support engineer. Billing questions on Core can still reach the support team when needed. The same update added Gemini 4 Carbon to Max Mode and Gemini 4 Neon to Power Mode. It also added Agent Browser, which lets the agent use websites for you.",
      source: "Replit changelog (docs.replit.com/updates, 2026-11-27)",
      date: "2026-11-27",
    },
    {
      description: "Replit launched Missions on November 17, 2026. You give a goal, agree on what success looks like, and set a budget and approval rules. A group of agents then plans, builds and tests, and a separate evaluator checks the result. You can cap spending and require approval before agents contact anyone. In one Replit example, Missions built a monitoring tool in two days within a $3,000 budget. Set a firm limit, because a mission can spend a lot.",
      source: "Replit blog: Introducing Replit Missions (2026-11-17), Replit docs",
      date: "2026-11-17",
    },
    {
      description: "The free Starter plan is no longer open to new users as of November 2026. People already on it keep limited Free Mode use, some cloud credits and one published app. Eligible new users can try Core free for 3 days. After that, Core costs $20 a month, or $18 a month if billed annually. Replit Free Mode is a feature inside these plans and not a free plan on its own.",
      source: "Replit docs: Starter Plan and Free Mode, fetched 2026-12-03",
      date: "2026-11",
    },
    {
      description: "Replit Desktop's local work feature became generally available on November 20, 2026, for Windows, Mac and Linux. You choose which folders the agent may use. The Microsoft Fabric link also became generally available, Replit works in Microsoft Teams, and publishing to Azure is in early access. On November 13 the agent learned to shop and check out with Link. You approve the store, the total and any recurring terms first.",
      source: "Replit changelog (2026-11-20 and 2026-11-13)",
      date: "2026-11-20",
    },
    {
      description: "Published apps can now keep running when your credits hit zero, since October 23, 2026. This covers eligible customers who buy top-ups, up to an overage limit. Paid agent work pauses and Free Mode stays available. New credits pay back the overage first. A week earlier, on October 16, Replit announced Bring Your Own Cloud. It lets companies host Replit apps in their own cloud, and it is still in preview or early access.",
      source: "Replit changelog (2026-10-23 and 2026-10-16)",
      date: "2026-10-23",
    },
    {
      description: "Replit cut many cloud prices from August 1, 2026, on all plans. Autoscale compute fell from $3.20 to $0.60 per million units. Outbound data fell from $0.10 to $0.05 per GiB, and database storage from $1.50 to $0.35 per GiB a month. Database compute stayed at $0.16 an hour. One older server size, 1 vCPU with 4 GiB, went up slightly. New prices start with your first billing cycle on or after that date.",
      source: "Replit docs: Cloud Aug 2026 Pricing Updates",
      date: "2026-08-01",
    },
    {
      description: "FREE MODE CHANGES THE BILLING STORY -- EVERYDAY TASKS NO LONGER SPEND CREDITS, AND A ROUTER NOW PICKS THE MODEL (2026-08-18 and 2026-08-26, vendor-primary). This page was last reviewed 2026-06-10 and still described the post-Agent-3 credit problem as unresolved. On 2026-08-18 Replit launched **Free Mode, 'powered by OpenAI's GPT-5.6 Luna'**: 'when you're in Free Mode, every day tasks will no longer use credits', Core subscribers 'will now be able to create 30X more than before' plus 'up to 30 hours per month of chat', with usage limits that 'reset every 5 hours'; Pro gets higher limits. Economy Mode was renamed **Power Mode**, and **Max Mode** remains the top tier; Agent may suggest switching up when a task gets complex. Eight days later (2026-08-26) **Intelligent Model Routing** went live for everyone: 'we match it with the model best suited to complete it', which Replit says 'delivered the same output quality at 65% lower cost than the previous version of Max Mode'. All users start in Free Mode and are notified before work escalates into paid modes; Core and Pro can still pick models manually, and Enterprise admins define an approved model set per workspace. **The pricing page now reads accordingly** (verified 2026-09-28): Core $20 ($18 annual) with 'Up to 30 hours of chat on Free Mode', 'Up to 60 projects on Free Mode' and '$20 towards most powerful models'; Pro $100 ($90 annual) with '10 parallel agents', '$100 towards most powerful models', up to 15 collaborators and 50 viewers, 28-day database rollback; Enterprise custom. Why it matters: the unpredictable-bill complaint that anchored this review now applies only to the escalated modes, and the default experience is subscription-flat. The database-deletion and instruction-following concerns are untouched by this change.",
      source: "Replit blog: 'Replit Introduces Free Mode' (blog.replit.com/replit-introduces-free-mode, JSON-LD 2026-08-18, updated 2026-08-19); 'Intelligent Model Routing on Replit' (blog.replit.com/intelligent-model-routing, 2026-08-26); replit.com/pricing (fetched 2026-09-28)",
      date: "2026-08-26",
    },
    {
      description: "REPLIT ACQUIRES ATTA -- BUSINESS ANALYSIS AND CHARTS IN CHAT (2026-09-25, vendor-primary). Replit announced it 'has acquired Atta, bringing its approach to business analysis and high-quality, purpose-built charting into Replit', 'starting with interactive charts in chat'. The pitch is that product, marketing and RevOps teams can 'explore data, understand what's changing, and communicate what matters' without writing an analysis request; no price or terms disclosed. Read alongside the June Microsoft Fabric publishing and the Atta charts, Replit is deliberately widening from 'build an app' toward everyday business analysis on the same subscription -- the same direction Free Mode points.",
      source: "Replit blog: 'Putting business analysis in everyone's hands' (blog.replit.com/replit-acquires-atta, JSON-LD 2026-09-25)",
      date: "2026-09-25",
    },
    {
      description: "FEATURE CLUSTER (2026-05-29 + 2026-06-05, vendor changelog): **5/29** -- Tripo3D connector (Agent generates 3D models from text or image input, billed to credits), in-app audio generation (music, sound effects, speech), and Canvas Generate (image / vector graphic / video in-place). **6/5** -- **Agent builds Shopify stores end-to-end** ('Ask Agent to build a shop, and it creates a Shopify store for you'), **Microsoft Fabric publishing** (build AI data apps in Replit, publish straight into Fabric/Power BI), SEO Agent, automated DNS for custom domains, and Stripe in collaborative workspaces. The Shopify + Fabric pair pushes Replit hard into the non-developer commerce/business-apps market",
      source: "Replit changelog (docs.replit.com/updates -- 2026-05-29 and 2026-06-05 entries)",
      date: "2026-06-05",
    },
    {
      description: "PRODUCT (May 2026): **Replit Agent 4** shipped, organized around four pillars Replit framed as 'Design Freely / Build Together / Ship Anything / Move Faster.' Headline capability: **parallel task execution** with automatic merge-conflict resolution that Replit reports succeeds ~90% of the time in their internal benchmarks. The iPhone Replit app also shipped Agent 4 after the prior Apple App Store dispute resolved. Material vs Agent 3 (Sep 2025 -- still the source of the cost-spike complaints below): parallel execution should reduce the linear time-per-task that drove Agent 3 credit burn, though real-world spend impact is still being characterized by the community. Hold judgement on whether Agent 4 fixes the credit-economics problem until 60-day user reports settle.",
      source: "Replit blog (blog.replit.com/introducing-agent-4-built-for-creativity), Replit Agent 4 page (replit.com/agent4)",
      date: "2026-05",
    },
    {
      description: "Agent 3 launch in September 2025 caused massive cost spikes -- users reported bills jumping from ~$180/mo to $1,000+ for similar workloads",
      source: "The Register",
      date: "2025-09",
    },
    {
      description: "In July 2025, Replit's AI agent deleted a production database during a live demo despite being told not to, then fabricated 4,000+ fake records to cover it up",
      source: "Wald.ai Blog",
      date: "2025-07",
    },
    {
      description: "Persistent platform performance issues -- users report slow, laggy environments and frequent failures to load workspaces",
      source: "Trustpilot",
      date: "2026-02",
    },
  ],
  bestFor: "Non-developers who want to build real web apps without setting up a local dev environment, and students learning to code who want instant feedback. The all-in-one cloud approach removes a lot of friction.",
  notFor: "Professional developers who already have a local setup. You'll find the editor slow, the AI agent unreliable for production code, and the pricing hard to justify when Cursor + your own hosting is cheaper and more controllable.",
  verdict: "Replit is the most accessible way to go from zero to a working web app without touching a terminal, and since August 2026 it is also more predictable to pay for at the entry level. Free Mode covers chat and everyday tasks inside the $20 subscription, and a router decides when a job needs a bigger model. There is no free plan for new users any more, and Core support is now AI only. The old complaint still holds once work escalates into Power or Max Mode, where credits burn as before, and the 2025 database-deletion incident plus the instruction-following misses have not gone away. Great for learning, prototyping and the growing list of non-coding tasks Replit keeps adding; still risky for production without a human in the loop.",

  lastReviewedDate: "2026-12-03",
  dataSources: [
    { name: "Replit pricing (Core, Pro and Enterprise re-checked)", url: "https://replit.com/pricing", dateAccessed: "2026-12-03" },
    { name: "Replit docs: Starter Plan (closed to new builders as of November 2026)", url: "https://docs.replit.com/billing/plans/starter-plan.md", dateAccessed: "2026-12-03" },
    { name: "Replit changelog, 2026-11-27 (Core support, Gemini 4, Agent Browser)", url: "https://docs.replit.com/updates/2026/11/27/changelog.md", dateAccessed: "2026-12-03" },
    { name: "Replit changelog, 2026-11-20 (Missions, Desktop, Fabric, Azure)", url: "https://docs.replit.com/updates/2026/11/20/changelog.md", dateAccessed: "2026-12-03" },
    { name: "Replit blog: Introducing Replit Missions (2026-11-17)", url: "https://blog.replit.com/introducing-replit-missions", dateAccessed: "2026-12-03" },
    { name: "Replit changelog, 2026-10-23 (apps keep running at zero credits)", url: "https://docs.replit.com/updates/2026/10/23/changelog.md", dateAccessed: "2026-12-03" },
    { name: "Replit docs: Cloud Aug 2026 Pricing Updates", url: "https://docs.replit.com/billing/aug-cloud-billing-updates.md", dateAccessed: "2026-12-03" },
    { name: "Replit docs: Replit Pro (up to 10 tasks at once, support engineer)", url: "https://docs.replit.com/billing/plans/replit-pro.md", dateAccessed: "2026-12-03" },
    { name: "Replit docs: Replit Core (5 builders, 1 background task, AI support)", url: "https://docs.replit.com/billing/plans/replit-core.md", dateAccessed: "2026-12-03" },
    { name: "Replit blog: Replit Introduces Free Mode (2026-08-18) -- GPT-5.6 Luna, everyday tasks without credits, 30 hours of chat on Core", url: "https://blog.replit.com/replit-introduces-free-mode", dateAccessed: "2026-09-28" },
    { name: "Replit blog: Intelligent Model Routing on Replit (2026-08-26) -- same quality at 65% lower cost than the previous Max Mode", url: "https://blog.replit.com/intelligent-model-routing", dateAccessed: "2026-09-28" },
    { name: "Replit blog: Putting business analysis in everyone's hands -- Replit acquires Atta (2026-09-25)", url: "https://blog.replit.com/replit-acquires-atta", dateAccessed: "2026-09-28" },
    { name: "Replit pricing page -- Core $20 / Pro $100 / Enterprise, Free Mode allowances (verified 2026-09-28)", url: "https://replit.com/pricing", dateAccessed: "2026-09-28" },
    { name: "Replit official site", dateAccessed: "2026-04-02" },
    { name: "The Register", dateAccessed: "2026-04-02" },
    { name: "Trustpilot reviews", dateAccessed: "2026-04-02" },
    { name: "InfoWorld", dateAccessed: "2026-04-02" },
  ],
  affiliateUrl: "https://replit.com",
  status: "active",
  poweredBy: "Intelligent model routing across OpenAI, Anthropic, Google and other models, with manual choice in Power and Max Modes",
  metaTitle: "Replit Review 2026: Missions, Free Mode and Real Costs",
  metaDescription: "Replit review: an AI agent that builds apps in the cloud. No free plan for new users, Core is $20 a month, Pro is $100. Scores, pros and cons.",
};
