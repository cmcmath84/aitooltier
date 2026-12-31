import { ToolReview } from "@/lib/types";

export const boltNew: ToolReview = {
  slug: "bolt-new",
  name: "Bolt.new",
  tagline: "**Dec 2026: Bolt Forge, the agent that ran on open-source models, left the Pro plan on November 30.** Bolt is an AI web app builder from StackBlitz: describe what you want and it writes the code in your browser. Pro costs $25 a month or $216 a year, and Bolt can train AI models on your projects unless you opt out (off by default in the EU, UK and Switzerland).",
  category: "ai-website-builders",
  url: "https://bolt.new",

  scores: {
    easeOfUse: 8,
    outputQuality: 6,
    value: 5,
    features: 7,
    overall: 6.5,
  },

  hasFreeTier: true,
  pricing: [
    {
      plan: "Free",
      price: "$0",
      features: ["1M tokens/month, 300K daily limit", "Standard agent only", "Public and private projects, up to 3 collaborators per project", "Website hosting (up to 333k web requests), Bolt branding", "Unlimited databases"],
    },
    {
      plan: "Pro",
      price: "$25",
      period: "month",
      features: ["$18/mo billed yearly ($216/yr)", "Starts at 10M tokens/month, no daily limit", "Unused tokens roll over (valid for two months)", "Standard and Max agents, unlimited collaborators", "Custom domains, no Bolt branding, security audits"],
    },
    {
      plan: "Teams",
      price: "$30",
      period: "member/month",
      features: ["$27/seat/mo billed yearly ($324/yr per seat)", "Everything in Pro, starting at 10M tokens per paid seat", "Centralized billing and team-level access management", "Private NPM registries, design-system knowledge", "Tokens are per member, not shared"],
    },
    {
      plan: "Enterprise",
      price: "Custom",
      features: ["SSO, audit logs, compliance support", "Dedicated account manager & 24/7 priority support", "Custom workflows, integrations & SLAs"],
    },
  ],

  pros: [
    "The initial magic is real -- you can go from a text prompt to a working web app in minutes, not hours",
    "Runs entirely in the browser via WebContainers, so there's nothing to install or configure locally",
    "Free tier gives you enough tokens to build a simple prototype and see if the approach works for you",
    "Supports multiple frameworks (React, Next.js, Astro, etc.) and can scaffold full-stack apps with databases",
    "Steady stream of useful additions since June: visual edits in the preview, a prompt queue (up to 20 prompts), Bolt Slides, reusable skills, Safari support, and a security audit on paid plans that does not use your tokens",
  ],
  cons: [
    "Falls apart on anything beyond ~1,000 lines of code -- the AI forgets context, duplicates components, and introduces bugs",
    "Token consumption is brutal -- a single auth bug can burn 3-5M tokens across retry attempts",
    "Deploying to production is painful for non-developers -- the gap between prototype and real app is still huge",
    "1.4 stars on Trustpilot -- customer support is essentially nonexistent when things go wrong",
    "Making small changes frequently breaks unrelated parts of your app",
    "Model training is on by default: Bolt may use your projects and chats to train AI models unless you opt out (off by default only in the EU, UK and Switzerland), for content from 2026-10-07",
  ],
  knownIssues: [
    {
      description: "New Bolt database tables are private by default from December 14, 2026 (vendor-primary). Your app now needs explicit permission to read or write a new table, and tables made before that date are not affected. If a project shows a database permissions error, ask Bolt to fix the table permissions. Bolt first dated this change October 30, and this page reported that. Its release notes now list it under the week of December 14. The same week added a notifications panel on the homepage that covers all your workspaces. The week of December 7 brought a new homepage sidebar with a built-in template browser. Prices are unchanged on 2026-12-31: Pro $25 a month, Teams $30 per paid seat.",
      source: "Bolt release notes, 'Dec 14 - 20' and 'Dec 7 - 13' (support.bolt.new/release-notes); bolt.new/pricing (both fetched 2026-12-31); the October 30 wording is from the copy fetched 2026-12-14",
      date: "2026-12-14",
    },
    {
      description: "Bolt Forge was removed from the Pro plan (2026-11-30, vendor-primary). Forge is a third Bolt agent that runs on open-source models such as GLM 5.3 and Kimi K3. Its research preview was first set to end on October 14, but it ran until November 30, 2026. Forge now works only on the $9-a-month Lite plan, and Lite is closed to new subscribers. Projects built with Forge on Pro now open with the Standard agent. Unused Forge usage was not converted into regular tokens. If you cancel Lite, you cannot sign up for it again.",
      source: "Bolt release notes, 'Nov 30 - Dec 6' (support.bolt.new/release-notes); support.bolt.new/account/bolt-forge (fetched 2026-12-14)",
      date: "2026-11-30",
    },
    {
      description: "The Free plan got tighter (week of 2026-11-09, vendor-primary). Free projects can now have at most 3 collaborators, though people you already invited keep their access. You can transfer a project only if the sender or the recipient has a paid plan. Smaller additions in November and December: password rules for your app's users (week of November 16), suggested follow-up prompts after a build, and account deletion from Bolt's own settings (both week of November 30). Deleting your Bolt account also deletes your StackBlitz account.",
      source: "Bolt release notes, 'Nov 9 - 15', 'Nov 16 - 22' and 'Nov 30 - Dec 6' (support.bolt.new/release-notes, fetched 2026-12-14)",
      date: "2026-11",
    },
    {
      description: "MODEL-TRAINING DEFAULT (2026-10-07, vendor-primary): a new Model training setting decides whether Bolt can use your projects and chats to train AI models -- 'It's on by default, except for accounts based in the EU, UK, or Switzerland, where it's off by default.' 'The setting applies to content you create or submit to Bolt's AI features on or after October 7, 2026.' Also: from 2026-11-01 Stripe's Link handles plan and domain billing (local-currency checkout possible), and Bolt's notes then said new database tables would be private by default from 2026-10-30. Bolt now dates that change December 14, 2026 (see the entry at the top).",
      source: "Bolt release notes (support.bolt.new/release-notes, fetched 2026-11-05)",
      date: "2026-10-07",
    },
    {
      description: "CORRECTION (2026-11-05): the pricing table on this page still showed 'Pro $20/month'. bolt.new/pricing shows 'Pro $25 /month Billed monthly' (starting at 10M tokens/month) and 'Teams Popular $30 /month Per member, billed monthly'; yearly billing saves 'up to 28%'. Yearly prices, captured 2026-12-14: Pro $216 per year ($18 a month) and Teams $324 per year per paid seat ($27 a month). The Microsoft partnership post also moved: it now lives at bolt.new/blog/bolt-microsoft-partnership.",
      source: "bolt.new/pricing, bolt.new/blog/bolt-microsoft-partnership (fetched 2026-11-05; prices re-checked 2026-12-14)",
      date: "2026-11-05",
    },
    {
      description: "Bolt Forge launched as a research preview (2026-09-14, vendor-primary). 'Bolt Forge is a new third agent' that runs on open-source models (GLM 5.3, GLM 5.3 Flash, Kimi K3 and DeepSeek v4 Pro at launch; DeepSeek v4.1 Flash is listed now). It was free on individual Pro plans and also sold alone as Bolt Lite for $9 a month. Forge prompts and code are stripped of identifying details and shared with Bolt's partners to train open-source models. Bolt first said Pro access would end on October 14, and this page reported that as final. The preview was extended and ended on November 30 (see the entry above).",
      source: "Bolt release notes, 'Sep 14 - Sep 20' (support.bolt.new/release-notes); support.bolt.new/account/bolt-forge (fetched 2026-12-14)",
      date: "2026-09-14",
    },
    {
      description: "FEATURE RELEASES (Jun-Oct 2026, vendor-primary release notes): Bolt Slides (week of 2026-07-13), reusable skills (week of 2026-07-20), a security audit on paid plans plus Safari support (week of 2026-07-27), a template marketplace and the retirement of the v1 agent -- 'As of August 3, 2026, the v1 Agent (legacy) and Discussion Mode are retired.' -- voice dictation (Aug 10-23), a prompt queue of up to 20 prompts (Aug 24-30), visual edits in the preview (Aug 31-Sep 6), pinned preview comments you can send to Bolt (Oct 5-11) and a fuller mobile experience (Oct 12-18).",
      source: "Bolt release notes (support.bolt.new/release-notes, fetched 2026-11-05)",
      date: "2026-10",
    },
    {
      description: "MODEL SELECTION ABSTRACTED (May 2026, vendor release notes 5/2-5/15 window): Bolt replaced individual model selection with **two agents -- 'Standard' and 'Max'** -- and now 'handles model selection behind the scenes.' (Claude Sonnet 4.6 had become the default model in the April 4-10 release; that distinction is now invisible to users.) Pricing-page state verified 2026-06-10 and again 2026-11-05: Free 1M tokens, **Pro $25/mo starting at 10M tokens**, Teams $30/member. NOTE: an aggregator-circulated 'Pro raised to 13M tokens on 5/5' claim is CONTRADICTED by the live pricing page (10M) -- not written here as fact",
      source: "Bolt release notes (support.bolt.new/release-notes), bolt.new/pricing (verified 2026-06-10 and 2026-11-05)",
      date: "2026-05",
    },
    {
      description: "PARTNERSHIP (2026-05-05): StackBlitz / Bolt.new announced a **strategic Microsoft partnership** -- Bolt.new is now purchasable through Microsoft vendor channels, deploys generated apps to Azure, and integrates with Microsoft 365. Material competitive shift: positions Bolt against Grok Build (formerly Cursor) / Lovable / v0 for the enterprise-procured app-builder slot inside Microsoft-shop organizations. Pairs with the broader Microsoft Agent 365 / Copilot agent platform push -- Bolt becomes the consumer-friendly entry point for non-developers in M365 shops who want to scaffold internal tools without going through IT. Pricing impact: enterprise via Microsoft channels typically lands at custom Azure-billed rates rather than the $25/mo Pro retail price.",
      source: "Bolt.new blog (bolt.new/blog/bolt-microsoft-partnership), Bolt on X (x.com/boltdotnew)",
      date: "2026-05-05",
    },
    {
      description: "Projects degrade badly past 10+ components -- AI starts hallucinating, duplicating files, and modifying code you didn't ask it to touch",
      source: "Reddit r/webdev",
      date: "2026-02",
    },
    {
      description: "Token burn rate is a consistent complaint -- users report spending 5-8M tokens on Supabase auth issues alone",
      source: "Trustpilot",
      date: "2026-01",
    },
    {
      description: "Customer support is unresponsive -- users report waiting weeks with no reply to emails or Discord messages",
      source: "Trustpilot",
      date: "2026-03",
    },
  ],
  bestFor: "Non-developers who want to quickly prototype a web app idea and don't need production quality. Also useful for developers who want to scaffold boilerplate fast and then take over manually.",
  notFor: "Anyone trying to build a production app purely with AI prompts. Once your project gets complex, you'll need to write real code. Developers are better off using Grok Build (formerly Cursor) or Claude Code. Also anyone who does not want their projects used for model training without opting out.",
  verdict: "Bolt.new is the most impressive AI app builder demo you'll ever see -- and the most frustrating production tool you'll ever use. The first 15 minutes are magical: describe an app, watch it appear. But past a basic prototype, the AI loses context, burns tokens, and breaks things faster than it builds them. The 2026 additions (visual edits, prompt queue, skills, security audits) smooth the workflow without fixing that core problem, Pro costs $25 a month ($216 a year), and model training on your content is on by default outside the EU, UK and Switzerland. Use it to prototype ideas quickly, then port the code to a real development environment. Don't try to build your startup on it.",

  lastReviewedDate: "2026-12-31",
  dataSources: [
    { name: "Bolt.new pricing", url: "https://bolt.new/pricing", dateAccessed: "2026-12-31" },
    { name: "Bolt release notes", url: "https://support.bolt.new/release-notes", dateAccessed: "2026-12-31" },
    { name: "Bolt help: Bolt Forge", url: "https://support.bolt.new/account/bolt-forge", dateAccessed: "2026-12-31" },
    { name: "Bolt help: Choose an agent (Standard and Max)", url: "https://support.bolt.new/building/agents", dateAccessed: "2026-12-31" },
    { name: "Bolt help: Billing (annual plan prices)", url: "https://support.bolt.new/account/billing", dateAccessed: "2026-12-31" },
    { name: "Bolt help: Tokens (free limits, rollover)", url: "https://support.bolt.new/account/tokens", dateAccessed: "2026-12-31" },
    { name: "Bolt.new blog: Bolt.new comes to Microsoft Azure and Microsoft 365 (2026-05-05)", url: "https://bolt.new/blog/bolt-microsoft-partnership", dateAccessed: "2026-12-14" },
    { name: "Bolt.new blog index", url: "https://bolt.new/blog", dateAccessed: "2026-12-31" },
    { name: "Bolt.new official site", url: "https://bolt.new", dateAccessed: "2026-12-31" },
    { name: "Trustpilot reviews", dateAccessed: "2026-04-02" },
    { name: "Reddit r/webdev", dateAccessed: "2026-04-02" },
    { name: "Product Hunt reviews", dateAccessed: "2026-04-02" },
  ],
  affiliateUrl: "https://bolt.new",
  status: "active",
  metaTitle: "Bolt.new Review 2026: AI App Builder That Hits a Wall Fast",
  metaDescription: "Bolt.new review: fast AI prototypes that break on complex projects. Pro is $25/mo or $216/yr, Forge is gone from Pro, and training is on by default. Dec 2026.",
};
