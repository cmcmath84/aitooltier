import { ToolReview } from "@/lib/types";

export const windsurf: ToolReview = {
  slug: "windsurf",
  name: "Devin Desktop (formerly Windsurf)",
  tagline: "Devin Desktop is the VS Code-based editor that was called Windsurf until June 2, 2026. **Since 2026-11-12 the Teams plan is a flat $80 a month for up to 100 people, and nobody pays for an extra Devin Desktop seat.** The 2026-11-25 release added an in-app browser that the agent can control, and Cognition's new SWE-2.1 model is free here through 12/8.",
  category: "ai-code-assistants",
  url: "https://devin.ai/desktop",

  scores: {
    easeOfUse: 8,
    outputQuality: 7,
    value: 8,
    features: 7,
    overall: 7.5,
  },

  hasFreeTier: true,
  pricing: [
    {
      plan: "Free",
      price: "$0",
      features: ["Light quota to code with agents", "Limited model availability", "Unlimited inline edits", "Unlimited Tab completions"],
    },
    {
      plan: "Pro",
      price: "$20",
      period: "month (raised from $15 in March 2026)",
      features: [
        "Increased quotas (refresh daily and weekly), including frontier models from OpenAI, Claude, Gemini, and SpaceXSI (formerly xAI), plus leading open source models",
        "Full model availability and a free SWE model",
        "Access to cloud agents (Devin Cloud), with 2 Free-mode sessions at a time",
        "Purchase extra usage at API pricing",
        "Use your ChatGPT plan",
      ],
    },
    {
      plan: "Max",
      price: "$200",
      period: "month",
      features: ["Everything in Pro", "Access to Devin Bots", "Significantly higher quotas (refresh weekly)", "4 Free-mode sessions at a time"],
    },
    {
      plan: "Teams",
      price: "$80",
      period: "month flat, up to 100 members (no per-seat price)",
      features: [
        "The $80 becomes shared on-demand credits each month; members have no allowance of their own",
        "Devin Desktop and Devin Bots for everyone",
        "Multiplayer sessions for sharing and collaboration",
        "2 Free-mode sessions at a time per user",
        "SAML/OIDC SSO, centralized billing, cost controls with 3 usage tiers",
        "Slack channel support",
      ],
    },
    {
      plan: "Enterprise",
      price: "Custom",
      features: [
        "SCIM and role-based access control, centralized enterprise admin controls",
        "Dedicated deployment option",
        "Devin Bots",
        "Dedicated account management and highest priority support",
      ],
    },
  ],

  pros: [
    "The Agent Command Center lets you supervise local and cloud agents from one window. Since v3.13.4 (2026-11-17) it has tabs, and local sessions keep running after you close the app",
    "Devin's cloud agent is built in, so it can work in the background while you edit. Devin Bots joined in v3.14.30819 (2026-11-17), and an in-app browser the agent can control in v3.15.14 (2026-11-25)",
    "Autocomplete remains fast and accurate -- on par with GitHub Copilot and sometimes better for boilerplate code. Free tier is still among the most generous in the category",
    "Built on VS Code like Grok Build (the former Cursor), so your extensions and keybindings carry over without friction. Cognition keeps investing -- weekly Devin Desktop releases through autumn 2026, a free SWE model on paid plans, and a $2B Series E at a $48B valuation (2026-09-08)",
  ],
  cons: [
    "Migration churn for long-time Windsurf users -- Cascade was removed in v3.9.19 (2026-09-08), workflows are being deprecated in favor of skills, and legacy entry points (Vibe & Replace, Deploy, workflow commands) were stripped in v3.10.23; hooks, workflows and memories have to go through the Cascade Migration Wizard",
    "Cloud agents (Devin) can accumulate unreviewed commits while you're away -- a common problem with cloud coding agents. Set explicit budgets and review loops",
    "Pro and Max use quotas that refresh daily or weekly, and extra use is billed at API pricing. The step above Pro is the $200 Max plan, with nothing in between. Teams members share one pool of credits, so one heavy user can drain it unless you set limits",
    "Community / third-party skill ecosystem is smaller than that of Grok Build (the former Cursor), and the product is changing fast enough that third-party tutorials age quickly",
  ],
  knownIssues: [
    {
      description: "Version 3.16.16 (2026-12-03) is a small update. Audio files that Devin attaches in chat now play inside the app, with no download. In Design Mode, Cmd+Enter or Ctrl+Enter sends the selected element straight to Devin. Cloud setup now shows how to connect a repository your organization has not connected yet. Desktop also uses less CPU when a session works in a window you are not looking at. No price or plan changed.",
      source: "Devin Desktop changelog (docs.devin.ai/desktop/changelog, entry v3.16.16 'December 3, 2026') -- fetched 2026-12-07",
      date: "2026-12-03",
    },
    {
      description: "Admins can now control the in-app browser, and the agent can drive it (v3.15.14 to v3.16.11, 2026-11-25 to 2026-12-02). Version 3.15.14 (11/25) added a Browser tab that opens web pages, local dev servers and Devin Cloud ports next to your session. It keeps cookies and lets the agent control the page. Version 3.16.11 (12/02) lets admins limit that browser to approved sites, and blocks unsafe link types in plan files. Company-managed computers can also enforce a sign-in policy since 3.15.14. On a Mac you can select text in any app and choose Services, then Ask Devin. If you work with untrusted web pages, set the approved-sites limit first.",
      source: "Devin Desktop changelog (docs.devin.ai/desktop/changelog, entries v3.15.14 'November 25, 2026' and v3.16.11 'December 2, 2026') -- fetched 2026-12-03",
      date: "2026-12-02",
    },
    {
      description: "SWE-2.1 is free in Devin Desktop through 12/8 (2026-11-24). After that Cognition offers it at 'a discounted price until 1/30', but it has not published a list price. Cognition's own table puts SWE-2.1 at 41.3 on FrontierCode 2.0, up from 24.1 for SWE-2 and behind Claude Opus 5.5 at 47.3. Separately, the free period for SWE-2 Flash was due to end on 11/30. Its post still says 'Free through 11/30', so we cannot confirm what it costs now. Pro, Max and Teams keep a free SWE model: Cognition calls that 'a permanent part' of those plans, and plans to swap in newer versions over time.",
      source: "Cognition (cognition.com/blog/swe-2-1, JSON-LD datePublished 2026-11-24; cognition.ai/blog/swe-2-flash); Devin blog (devin.ai/blog/devin-teams-plan) -- fetched 2026-12-03",
      date: "2026-11-24",
    },
    {
      description: "Devin Bots and session tabs arrived, and local sessions no longer stop when you close the app (both 2026-11-17). Version 3.14.30819 added Devin Bots: you give a Bot an outcome in chat, and it plans the work and runs sessions until it is done. Devin's pricing page lists Bots on Max, Teams and Enterprise. Version 3.13.4 gave the Agent Command Center tabs, and moved local sessions into a background process. You can close or reopen the app without stopping a session. One habit to change: the embedded editor in a session now saves only when you press Cmd/Ctrl+S, not automatically. Version 3.12.57 (11/12) moved to Electron 43.8.8, which includes Chromium security fixes, so update.",
      source: "Devin Desktop changelog (docs.devin.ai/desktop/changelog, entries v3.12.57, v3.13.4 and v3.14.30819); devin.ai/pricing -- fetched 2026-12-03",
      date: "2026-11-17",
    },
    {
      description: "Teams no longer pay for Devin Desktop seats (2026-11-12). Cognition's post says 'You no longer need to pay for Devin Desktop seats'. The pricing page now says Teams is 'a flat $80/month for up to 100 members, with no per-seat price'. This page used to list $80 plus $40 for each full developer seat. The $80 becomes shared on-demand credits each month. Members have no allowance of their own, but each gets 2 Free-mode sessions at a time. **If you are on the old Teams plan, act soon: quota seats retire 30 days after the post, around 2026-12-12, and the limit fell from 200 seats to 100.**",
      source: "Devin blog (devin.ai/blog/devin-teams-plan, JSON-LD datePublished 2026-11-12); devin.ai/pricing, read via Firecrawl 2026-12-03",
      date: "2026-11-12",
    },
    {
      description: "HOST, NAME AND PLAN CHECK (2026-11-12, vendor pages): the product is still **Devin Desktop** from Cognition, but the Windsurf web property is gone -- windsurf.com and windsurf.com/editor redirect to devin.ai/desktop, windsurf.com/pricing to devin.ai/pricing, windsurf.com/blog to devin.ai/blog and windsurf.com/changelog to docs.devin.ai/desktop/changelog; cognition.ai now redirects to cognition.com. The live plan ladder is **Free $0, Pro $20/month, Max $200/month (marked NEW), Teams at '$80/month for team plan + $40/mo per full dev seat' (up to 100 users), and Enterprise**. Pro adds full model availability, 'free use of SWE-2', Devin Cloud access, extra usage at API pricing and 'Use your ChatGPT plan'. The $30 Team row this page carried is not on the live page; the date the Max and Teams pricing took effect is not published there. (Update 2026-12-03: the page now shows a flat $80 for Teams -- see the entry above.) Latest stable build is v3.12.43 (2026-11-09)",
      source: "devin.ai/pricing, devin.ai/desktop (redirect target of windsurf.com), docs.devin.ai/desktop/changelog -- all fetched 2026-11-12",
      date: "2026-11-12",
    },
    {
      description: "AGENT WINDOW REBUILT ON THE DEVIN WEB APP (v3.11.212, 2026-10-23): 'The Agent Window now runs the same interface as the Devin web app' -- sessions sidebar, session view, Automations, Review, Wiki, settings and Command Palette match app.devin.ai. You can drag sessions to view up to 8 side by side, every session gets Files, Changes and Terminal tabs, and cloud sessions have an IDE button that opens a Remote SSH window on the session's machine. Earlier in the window: remote agent hosts over SSH and always-on ACP (v3.10.23, 2026-09-10), any number of agent windows side by side (v3.8.20, 2026-08-21), shareable Devin Local conversations (v3.7.16, 2026-08-10)",
      source: "Devin Desktop changelog (docs.devin.ai/desktop/changelog)",
      date: "2026-10-23",
    },
    {
      description: "MODELS AND COMPANY (September 2026, vendor blog; recorded late on 2026-11-12): **SWE-2** (2026-09-10), Cognition's own coding model, 'available starting today in Devin Desktop and CLI' and free to use on paid plans per the pricing page -- Cognition reports 50.0% on FrontierCode 1.1 Main, 'within one point of Fable 5.1 while being 64% cheaper'. **Fusion in Devin Desktop & CLI** (2026-09-11): pick a frontier 'lead' model for planning and review plus a cheaper 'sidekick' for execution. **Series E** (2026-09-08): 'Cognition has raised over $2B at a $48B valuation', led by Andreessen Horowitz and Accel. On 2026-09-25 Cognition said it 'crossed $1B in annualized revenue run rate'. See our Devin page for SWE-2 Flash (2026-11-04) and per-model availability",
      source: "Cognition blog (cognition.com/blog/swe-2, /blog/local-fusion, /blog/series-e, /blog/1b-run-rate)",
      date: "2026-09-10",
    },
    {
      description: "CASCADE REMOVED FROM THE PRODUCT (v3.9.19, 2026-09-08): 'Cascade has been removed. Devin Local is now the only agent available in Devin Desktop. Use the Continue in Devin Local prompt to migrate existing conversations to the new agent.' Two days later v3.10.23 removed the remaining legacy Cascade entry points (new-agent option, annotations, conversation mentions, settings group, automatic Lifeguard checks, Vibe & Replace, Deploy and workflow commands). A guided Cascade Migration Wizard for hooks, workflows and memories shipped in v3.6.22 (2026-07-29), when workflow surfaces also began stating that workflows are being deprecated in favor of skills. Note the timeline: the vendor blog set Cascade end-of-life for July 1, 2026, but the changelog shows Cascade fixes still shipping in v3.5.17 (2026-07-17) and the actual removal on September 8",
      source: "Devin Desktop changelog (docs.devin.ai/desktop/changelog -- v3.9.19, v3.10.23, v3.6.22, v3.5.17)",
      date: "2026-09-08",
    },
    {
      description: "CASCADE END-OF-LIFE (2026-07-01, vendor blog; removal actually landed 2026-09-08 in v3.9.19 -- see above): the legacy **Cascade local agent reached end-of-life on July 1, 2026** -- Devin Local, rewritten from scratch in Rust, is now the sole local agent ('the successor to Cascade as our primary local agent,' per Cognition; same capabilities and settings, up to 30% more token-efficient, adds subagents). Any automations or scripts that invoked Cascade directly stop working; quotas and plan structures carry over under the Devin Local name",
      source: "Devin blog (devin.ai/blog/windsurf-is-now-devin-desktop/ -- Cascade migration section)",
      date: "2026-07-01",
    },
    {
      description: "REBRAND (2026-06-02): **Windsurf is now Devin Desktop.** Cognition shipped the rename as an over-the-air update (build 2026.5.26) -- windsurf.com/editor now titles itself 'Devin Desktop' and the changelog has become 'Devin Docs.' Nothing breaks: plans, pricing, settings, and extensions carry over unchanged. What's new in the bundle: the local agent is branded **Devin Local**, and **Devin Cloud agent access now starts on the $20 Pro plan** (previously enterprise-only positioning). The rebrand completes the post-acquisition consolidation -- Cognition now ships one product family (Devin Cloud, Devin Desktop, Devin Review) instead of two brands. Context: Cognition announced 2026-05-27 it has raised over $1B at a $26B valuation (Lux Capital, General Catalyst, 8VC)",
      source: "Devin blog (devin.ai/blog, 'Windsurf is now Devin Desktop', 2026-06-02), windsurf.com/editor, Cognition blog (cognition.ai/blog, 'More Devins in More Places')",
      date: "2026-06-02",
    },
    {
      description: "PRODUCT (2026-05-12): Windsurf bundled **Devin Review** into all paid Windsurf IDE tiers at no extra cost -- self-serve subscribers get a 2-week free trial of Devin Review. Two flavors: 'Fast' (quick PR scan) and 'Comprehensive' (deep review with Devin reasoning). Same-day shipped: **Claude Opus 4.7 fast mode** added to the Windsurf model picker. The Devin Review integration is the most concrete payoff yet from the Cognition acquisition of Windsurf -- the IDE now embeds Cognition's flagship code-review agent without a separate Cognition contract, narrowing Cursor's PR-review edge (Cursor 3.3 5/7 PR review experience). Practical implication: any team comparing Cursor vs Windsurf for PR-review-in-editor should re-evaluate now -- the 2-week free trial gives a clean A/B on Cognition's review quality before committing.",
      source: "Windsurf blog (windsurf.com/blog/devin-review-windsurf)",
      date: "2026-05-12",
    },
    {
      description: "SECURITY (2026-04-15): CVE-2026-30615 -- a prompt-injection vulnerability in Windsurf 1.9544.26 allows remote attackers to execute arbitrary commands on a victim system. Severity 8.0 (HIGH) per CISA-ADP scoring; NIST has not yet enriched the entry. Update past 1.9544.26 to a newer build. Caveat: NVD publicly notes 'this CVE record is not being prioritized for NVD enrichment efforts due to resource or other concerns,' so the canonical severity score comes from CISA-ADP rather than NIST -- but the underlying vulnerability is real and the recommendation to update is unchanged",
      source: "NVD (nvd.nist.gov/vuln/detail/CVE-2026-30615), CISA-ADP",
      date: "2026-04-15",
    },
    {
      description: "Windsurf Pro was raised from $15/mo to $20/mo in March 2026, and the entire credit system shifted from a monthly allocation to daily/weekly quotas. If your old monthly budget assumed evenly-distributable credits, the new quota cadence may surprise you in burst-usage weeks",
      source: "Windsurf pricing page",
      date: "2026-03",
    },
    {
      description: "Windsurf 2.0 Agent Command Center is new as of 2026-04-15 -- expect early rough edges in multi-agent handoff and background-agent commit tracking over the next few weeks",
      source: "TestingCatalog, Cognition blog",
      date: "2026-04",
    },
    {
      description: "Cascade sometimes enters loops where it repeatedly tries to fix the same error with the same approach -- long-standing issue that Agent Command Center may help surface but hasn't eliminated",
      source: "Reddit r/Windsurf",
      date: "2026-03",
    },
    {
      description: "Extension compatibility issues with some VS Code extensions that work fine in Cursor persist through the 2.0 release",
      source: "GitHub Issues",
      date: "2026-02",
    },
  ],
  bestFor: "Developers who want agent-first coding (background + inline) inside a familiar VS Code-based editor, and who value Cognition's Devin integration as a core part of the workflow. It is a direct alternative to Grok Build (the former Cursor) for this use case.",
  notFor: "Developers who just want great autocomplete and inline chat -- Grok Build (the former Cursor) or Copilot is simpler, and there is no individual tier between the $20 Pro and $200 Max plans. Also not for teams with strict data-residency needs that preclude Cognition's cloud agents (unless you buy the Enterprise dedicated deployment).",
  verdict: "The Windsurf name is gone. Since June 2, 2026 this product is Devin Desktop, part of one Devin family: you supervise work in the editor, and Devin Cloud works on its own. The editor kept its VS Code base and your extensions still work. Cascade, the old built-in agent, was removed in v3.9.19 (2026-09-08). For agent-heavy work this is a first-tier choice alongside Grok Build (the former Cursor). If you only want autocomplete and chat, Grok Build or Copilot is simpler. Plans are Free, Pro $20, Max $200 and Teams at a flat $80 for up to 100 people, which is now easy to budget for. With $2B raised at a $48B valuation in September 2026, Cognition has the money to keep building.",

  lastReviewedDate: "2026-12-07",
  dataSources: [
    { name: "Devin Desktop changelog (v3.16.16, 2026-12-03)", url: "https://docs.devin.ai/desktop/changelog", dateAccessed: "2026-12-07" },
    { name: "Devin: Plans and pricing (Teams flat $80 for up to 100 members; windsurf.com/pricing redirects here)", url: "https://devin.ai/pricing", dateAccessed: "2026-12-03" },
    { name: "Devin Desktop product page (windsurf.com redirects here)", url: "https://devin.ai/desktop", dateAccessed: "2026-12-03" },
    { name: "Devin Desktop changelog (v3.12.57 to v3.16.11)", url: "https://docs.devin.ai/desktop/changelog", dateAccessed: "2026-12-03" },
    { name: "Devin blog: The new Teams plan (2026-11-12)", url: "https://devin.ai/blog/devin-teams-plan", dateAccessed: "2026-12-03" },
    { name: "Cognition: SWE-2.1 (2026-11-24)", url: "https://cognition.com/blog/swe-2-1", dateAccessed: "2026-12-03" },
    { name: "Devin blog index (windsurf.com/blog redirects here)", url: "https://devin.ai/blog", dateAccessed: "2026-11-12" },
    { name: "Cognition: Introducing SWE-2 (2026-09-10)", url: "https://cognition.com/blog/swe-2", dateAccessed: "2026-11-12" },
    { name: "Cognition: Introducing Fusion in Devin Desktop & CLI (2026-09-11)", url: "https://cognition.com/blog/local-fusion", dateAccessed: "2026-11-12" },
    { name: "Cognition: Announcing our Series E (2026-09-08)", url: "https://cognition.com/blog/series-e", dateAccessed: "2026-11-12" },
    { name: "Cognition: $1B annualized revenue run rate (2026-09-25)", url: "https://cognition.com/blog/1b-run-rate", dateAccessed: "2026-11-12" },
    { name: "Devin blog: Windsurf is now Devin Desktop (2026-06-02)", url: "https://www.devin.ai/blog", dateAccessed: "2026-06-09" },
    { name: "Cognition: More Devins in More Places ($1B raise, 2026-05-27)", url: "https://www.cognition.ai/blog", dateAccessed: "2026-06-09" },
    { name: "Cognition: Introducing Devin in Windsurf", url: "https://cognition.ai/blog/devin-in-windsurf", dateAccessed: "2026-04-17" },
    { name: "TestingCatalog: Windsurf 2.0 adds Devin and Agent Command Center", url: "https://www.testingcatalog.com/windsurf-2-0-adds-devin-and-agent-command-center/", dateAccessed: "2026-04-17" },
    { name: "KuCoin: Cognition launches Windsurf 2.0 with Agent Command Center + Devin cloud agent", url: "https://www.kucoin.com/news/flash/cognition-ai-launches-windsurf-2-0-with-agent-command-center-and-built-in-devin-cloud-agent", dateAccessed: "2026-04-17" },
    { name: "Windsurf official site", url: "https://windsurf.com", dateAccessed: "2026-04-17" },
    { name: "Reddit r/Windsurf", dateAccessed: "2026-04-17" },
  ],
  affiliateUrl: "https://devin.ai/desktop",
  status: "active",
  poweredBy: "Cognition SWE-2.1 (since 2026-11-24) and SWE-2 + frontier models from OpenAI, Anthropic, Google and SpaceXSI (formerly xAI) plus open source models (user selects) + Devin Cloud agent",
  metaTitle: "Devin Desktop (Formerly Windsurf) Review: What Changed",
  metaDescription: "Windsurf is now Devin Desktop. Teams is a flat $80 a month for up to 100 people. New: agent-controlled browser and Devin Bots. Free, Pro $20, Max $200.",
};
