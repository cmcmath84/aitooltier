import { ToolReview } from "@/lib/types";

export const lovable: ToolReview = {
  slug: "lovable",
  name: "Lovable",
  tagline: "Describe an app in plain words and Lovable builds it. **Since Nov 11, 2026, Lovable can run recurring jobs for you with automations, and since Nov 25 they work on every plan.** **On Dec 15, older free Google Maps connections pause unless you accept paid terms.** Pro is $25 a month and Business is $50, each with 100 credits.",
  category: "ai-code-assistants",
  url: "https://lovable.dev",

  scores: {
    easeOfUse: 9.5,
    outputQuality: 6.5,
    value: 7.5,
    features: 7.5,
    overall: 7.8,
  },

  hasFreeTier: true,
  pricing: [
    {
      plan: "Free",
      price: "$0",
      features: ["5 build credits a day (up to 30 a month) plus 20 Cloud credits a month (vendor FAQ, verified 2026-09-28)", "Free daily chat allowance in Chat mode since 2026-09-21", "Basic app generation", "Lovable subdomain hosting"],
    },
    {
      plan: "Pro",
      price: "$25",
      period: "month",
      features: ["100 monthly credits, plus 5 build credits a day (some regional plans cap these at 30 a month)", "Yearly billing gives 2 months free; verified students get up to 50% off", "Custom domains, remove the Lovable badge, credit top-ups", "20 Cloud credits, 4 app AI credits and 1 connector credit a month"],
    },
    {
      plan: "Business",
      price: "$50",
      period: "month",
      features: ["100 monthly credits with the same extra grants as Pro", "SSO, role-based access, security center", "Workspace-only publishing"],
    },
    {
      plan: "Enterprise",
      price: "Custom",
      features: ["Platform fee plus volume-based credit pricing", "SCIM, audit logs, EU inference, custom SLA"],
    },
  ],

  pros: [
    "Growth tools (2026-10-14) carry a Lovable app past launch: a goal-driven plan, SEO and listing prep, generated ad creative and Google/Meta ad campaigns launched from the chat, with no Lovable fee on top of normal chat credits and ad spend billed by Google or Meta",
    "Automations (since Nov 11, 2026) run recurring jobs on a schedule on every plan, with a monthly credit cap you can set",
    "The ease of use is unmatched -- describe what you want in natural language and get a working full-stack app in minutes",
    "Built-in Supabase integration means you get a real database and auth without configuring anything yourself",
    "Iterative editing actually works -- you can say 'make the header blue' or 'add a login page' and it just does it",
    "One-click deploy to a live URL removes the entire DevOps headache for simple projects",
  ],
  cons: [
    "Ads launched from Lovable spend real money on your Google and Meta accounts; Lovable gates spending behind your approval, but the campaign strategy is the model's, and the chat credits used to plan and generate creative are billed as usual",
    "Generated code gets messy fast once you go beyond simple apps -- expect spaghetti React components on complex projects",
    "Backend flexibility is limited -- you're mostly locked into Supabase, and custom server logic is an afterthought",
    "Vendor lock-in is a real concern -- while you can export to GitHub, the code is structured around Lovable's patterns",
    "The credit system means you are still watching a meter while building -- Default Mode charges by task complexity, and the free daily grant is five build credits. Chat mode (Sept 2026) is the first lane that is free to sit in",
  ],
  knownIssues: [
    {
      description: "Automations, safer publishing and new app models (2026-11-11 to 2026-12-02, vendor changelog). Automations (Nov 11) let you hand recurring work to Lovable. They reached Enterprise on Nov 25, 'so they are available on all plans', and since Dec 2 you can cap the credits each one uses in a month. If your workspace blocks publishing with critical security issues, that block now covers chat, Slack, the API and MCP too (Nov 18). Apps can use GPT-6.2 Astra and Sol (Nov 20), Claude Sonnet 5.5 (Nov 27) and Gemini 4 Neon, Carbon and Hydrogen (Nov 28). New paid workspaces can claim one free domain for a year, but not a .com (Nov 20).",
      source: "Lovable changelog (lovable.dev/changelog, entries dated Nov 11 to Dec 2, 2026) -- fetched 2026-12-03",
      date: "2026-12-02",
    },
    {
      description: "Google Maps changes on Dec 15, and AI model switches in your apps (2026-11-19 to 2026-12-02, vendor changelog). Google Maps connections managed by Lovable now use credits. Ones made before Nov 19 stay free 'until December 15, 2026'. After that, 'Lovable pauses the connection's requests' unless the person who made it accepts the terms. Claude Haiku 4.5 was due to retire in Lovable apps on Dec 2, with requests going to Haiku 5.5. Haiku 5.5 rejects some old settings, such as a custom temperature, so those requests can fail. Gemini 3.6 Flash was due to stop on Nov 19. Lovable has posted no follow-up confirming it.",
      source: "Lovable changelog (lovable.dev/changelog, entries dated Nov 19 and Nov 26, 2026, plus the earlier Gemini 3.6 Flash entry) -- fetched 2026-12-03",
      date: "2026-11-26",
    },
    {
      description: "Correction: Lovable's plans and prices (checked 2026-12-03). This page listed Starter at $20, Launch at $50 and Scale at $200. Lovable's pricing page has none of those. It sells Free, Pro at $25 a month and Business at $50 a month, each paid plan with 100 monthly credits, plus Enterprise. Plans are priced by credits, not by seats, so inviting people costs nothing extra. Yearly billing gives two months free. Monthly plan credits expire two months after they are issued. Plan Mode costs 1 credit per message.",
      source: "Lovable pricing (lovable.dev/pricing) -- fetched 2026-12-03 via Firecrawl",
      date: "2026-12-03",
    },
    {
      description: "PAYPAL CHECKOUT, A CONNECTOR ACTIVITY LOG, GPT-6.1 TERRA AND GPT IMAGE 2.6 IN APPS, AND A RUN OF NEW CONNECTORS (2026-11-05 to 2026-11-09, vendor-primary changelog): **PayPal (11/08):** 'You can now connect your Lovable app to PayPal to create checkouts, take the money after the buyer approves an order, issue refunds, and read order details in a PayPal account you already have.' **Connector Activity tab (11/06):** the project's Connectors view 'lists the requests your app and your project chat send through a connector, each with its status and how long it took, next to the success rate and median response time', with a Fix with Lovable button on failed requests; 'Chat connectors, requests your app sends straight to a provider, and incoming webhooks are not recorded.' **New models for app AI features (11/06):** GPT-6.1 Terra (openai/gpt-6.1-terra) 'for fast reasoning, image analysis, and writing at lower cost than GPT-6.1 Sol', plus GPT Image 2.6 Flare and GPT Image 2.6 Sunburst, which 'can produce a short animated GIF, guide an edit with a drawing on the image, and produce a still image with a transparent background'; 'None of the three models is available while EU inference is enabled.' Topaz Starlight Fast 2 video restoration to 1080p or 4K was added 11/05 ('can take hours'; admins enable TopazLabs first). **Connectors:** Jira and Mailjet as app + chat connectors (11/09); Sentry now works inside the app, reporting errors and performance data with a DSN (11/09); Resend can be connected by signing in instead of pasting an API key (11/09); ActiveCampaign for apps and Supermetrics as a chat connector (11/06); Fortnox, Mailchimp and Mailchimp Transactional (11/05). **Access and governance:** people outside the audience of an internally published app can now request access, approved or declined from your Inbox without republishing (11/06); on Enterprise, 'a workspace policy can now require an admin or owner to approve before anyone enables Lovable backend services in a project' (11/07). **MCP (11/05):** problem reports can be sent to Lovable from the client connected to the Lovable MCP server, free. No plan or credit price change appears in these entries; image generation and video restoration use credits. Still pending from the 10/09 entry: Gemini 3.6 Flash stops working in Lovable-built apps on 2026-11-19.",
      source: "Lovable (lovable.dev/changelog, entries dated Nov 5, Nov 6, Nov 7, Nov 8 and Nov 9, 2026) -- fetched 2026-11-11",
      date: "2026-11-09",
    },
    {
      description: "DREAMING, BROWSER-ERROR MONITORING, SUBFOLDER AGENTS.MD AND ABANDONMENT PROTECTION (2026-11-02 to 2026-11-04, vendor-primary changelog): **Dreaming (11/04):** 'Lovable now tidies up project memory in the background on paid plans'; it checks memory and AGENTS.md rules against the code and project chat, 'then rewrites or removes what no longer applies, and rules you asked for stay as written'. App code never changes, AGENTS.md edits show in chat and version history, and 'Dreaming does not use credits.' **Project monitoring (11/02, paid plans):** 'now also checks the errors that happen in your visitors' browsers', traces the cause in your code and emails the owner about important findings; it only collects browser errors while Visitor analytics is on. **Instruction files (11/03):** Lovable 'now follows the AGENTS.md and CLAUDE.md files in your project's subfolders', reading the files in the edited file's folder and every folder above it. **Abandonment protection (11/03, Enterprise):** 'protect a project from cleanup so Lovable never marks it abandoned. A protected project is never deleted for inactivity' -- relevant because workspaces can configure auto-deletion of abandoned projects (off by default). Also 11/04: published-app audience lists now show external invitees' email addresses with an EXT label.",
      source: "Lovable (lovable.dev/changelog, entries dated Nov 2, Nov 3 and Nov 4, 2026) -- fetched 2026-11-05",
      date: "2026-11-04",
    },
    {
      description: "MEMORY, IMPORTS FROM RIVAL BUILDERS AND SECURITY SELF-SERVICE (changelog 2026-10-28 to 2026-11-01, vendor-primary): **Oct 30 -- memory:** Lovable 'remembers the preferences, decisions, and facts you state as you build, and applies them in later conversations without being reminded'; project memory is shared by everyone who can edit the project, personal memory follows you across projects, and workspace and project settings show 'a plain-language summary of what Lovable remembers' that you can correct or switch off. Same day: a publish progress bar with next steps. **Oct 29 -- import:** 'For a project from Replit, Bolt, Base44, v0, or Manus, export it as a ZIP and upload it. For a website, including one built with Wix, Squarespace, or Webflow, enter its address.' 'Your first import is free. After that, imports are treated as standard build usage and consume credits.' Also Oct 29: ask for a Deep scan from the project chat (the scans are free; the chat turns use credits), SSO provider migration for Business and Enterprise, one-click Google login. **Oct 31:** open a page of your app from Chats. **Nov 1:** 'download a software bill of materials (SBOM) for your project ... in SPDX 2.3 or CycloneDX 1.5 format', free. **Oct 28:** admins get an email when credits are likely to run out before the monthly refill (not sent while auto top-up is on), a redesigned Share menu, and 2FA setup from a dashboard banner. **HOW TO READ IT:** the import path is aimed squarely at Bolt, v0 and Replit users, and memory closes a gap with the chat assistants.",
      source: "Lovable changelog (lovable.dev/changelog, entries dated Oct 28, Oct 29, Oct 30, Oct 31 and Nov 1, 2026), fetched 2026-11-02",
      date: "2026-11-01",
    },
    {
      description: "OCTOBER 16 TO 27 CHANGELOG (vendor-primary): **(1) Admin and governance:** Enterprise workspace policies can 'block publishing or require an admin or owner to approve it first' (10/16); an Action center for Business and Enterprise lists publish requests, ownerless projects, credit spikes and public apps with critical findings (10/16); organizations group several Enterprise workspaces under one SSO and SCIM setup through the account team (10/20); IdP group-to-role mapping (10/26); Events and Hooks let Business and Enterprise workspaces notify or gate actions through their own HTTPS endpoint (10/27). **(2) Building:** 'Lovable now adds a small test when you add or change a rule in your app, such as a price, a limit, or a permission' (10/16); OIDC sign-in with Auth0, Okta, Entra ID or Keycloak for Cloud apps, where the build uses credits and 'Sign-ins consume no credits' (10/16); Lovable can create a Supabase project that 'Supabase bills ... to your own organization' (10/20). **(3) App AI models:** GPT Transcribe is the new default speech-to-text model (10/16); ByteDance Seedream 5 Pro images and Seedance 2.5 video once an admin enables ByteDance (10/20); Gemini 2.5 Pro, Flash and Flash Lite 'retired on October 20, 2026', with requests routed to Gemini 3.8 Flash or Gemini 3.1 Flash Lite, and 'the replacement can cost a different amount per request' (posted 10/22). **(4) Connectors:** Pledge, Cube, LlamaParse, n8n, Scrive; workspace Knowledge is renamed Instructions (10/27). No plan or price change, and no Gemini 4 Carbon or GPT-6.1 Terra in app AI as of 10/27.",
      source: "Lovable changelog (lovable.dev/changelog, entries Oct 16 to Oct 27, 2026), fetched 2026-10-29",
      date: "2026-10-27",
    },
    {
      description: "OCTOBER 12-15 CHANGELOG -- GROWTH TOOLS AND ADS, SIGN IN WITH LOVABLE, PROJECT RESTORE, ARGON AND GPT-6.1 SOL IN APPS (vendor changelog): **(1) Growth tools (10/14):** 'Lovable now helps you find customers, from the same chat where you build.' Set a goal and it builds a plan from 'your app, your audience, and your traffic' -- what to fix first, and it 'says so when ads are premature'; recommendations for search and AI-assistant discoverability, landing-page offers, community/directory/creator outreach and Google Business Profiles; **ads launched from Lovable** on Google, YouTube, Facebook and Instagram (create or connect a Google Ads account, use your Facebook account; 'You decide the ad budget and approve when spending can start'); launch videos, demos, ad images and copy; results in a redesigned Analytics view. 'Lovable adds no extra fees for using Growth tools'; normal chat costs apply and Google/Meta bill ad spend directly. **(2) Sign in with Lovable (10/14-10/15):** apps on Lovable Cloud can offer it (default on new login pages from 10/15, next to email/password and Google), and any website can add it with a script tag or standard OpenID Connect; workspaces can register OAuth clients (sensitive scopes need Business/Enterprise plus Lovable verification); sign-ins cost no credits. **(3) Recovery (10/14):** deleted projects restorable for 60 days with code, history and chat; deleted workspaces restorable for 60 days on Free, Pro and Business. **(4) Run-credit investigation (10/14):** ask Lovable what drives run-credit usage and it traces jobs, functions, storage and AI calls to code and proposes fixes. **(5) Models for app AI features:** Gemini 4 Argon (google/gemini-4-argon, 10/13, 'comes at a premium price') and GPT-6.1 Sol (openai/gpt-6.1-sol, 10/15). **(6) Other:** WebMCP browser-agent tools in apps (10/13); 'always allow all tools' per chat connector (10/13); Lovable Cloud now refuses CREATE EXTENSION outside a fixed list (pg_cron, pg_net, vector, postgis...) (10/13); in-app image editing in the Files tab, free-allowance coverage view, Loops connector (10/12); Bing Webmaster Tools connector (10/14); Enterprise audit-log export to S3, GCS, Azure Blob, Splunk or Azure Log Analytics hourly or every 3 hours, past the 13 weeks Lovable keeps (10/15); Lovable MCP in Claude via enterprise SSO (Okta) on Business/Enterprise (10/15).",
      source: "Lovable changelog (lovable.dev/changelog, entries dated Oct 12, Oct 13, Oct 14 and Oct 15, 2026) -- fetched 2026-10-15 via curl",
      date: "2026-10-15",
    },
    {
      description: "CHANGELOG 10/06-10/09 -- SPEND CONTROLS, INVITE-ONLY PUBLISHING, DRIZZLE MIGRATIONS, NINE CONNECTORS (vendor-primary): **10/07 -- usage limits and alerts:** admins and owners on paid plans can set credit thresholds for the workspace, a project or a member (and, on Business/Enterprise, a group or access token) that trigger an alert or a **block that stops building or pauses Lovable Cloud, AI features and metered connector requests in deployed apps**; members can request increases. Also: high-load warnings for Cloud databases with a Resolve flow and credit-priced resize offers, **Cloud schema changes now recorded as Drizzle migration files under drizzle/migrations/** (backward-incompatible changes refused unless allowed), faster inline text edits. **10/08 -- Invite-only publishing on Free and Pro** (workspace members or emailed outsiders, login required; workspace/group publishing still needs Business or Enterprise); app + chat connectors for **Zendesk, Neon, MotherDuck, Oracle Autonomous AI Database, IBM Db2, Qlik Cloud, Omni, Metabase and GoodData**; a **Loom** chat connector; and the three pre-build 'design directions' were removed. **10/09 -- Enterprise publishing domains** (projects publish at your-app.yourdomain.com; old lovable.app addresses keep working), chats can reference or send tasks to other chats, a Generate button for shared secrets, .si domains, and **out-of-credits forecasts on Free, Pro and Business**; Enterprise credit balances shown as numbers. **10/06 --** Klaviyo connector, Excalidraw+ chat connector, Databricks user OAuth, a redesigned model list. **Model retirements inside Lovable's app AI features:** Gemini 3.6 Flash marked deprecated and stops working there on 2026-11-19, Gemini 3.7 Flash on 2027-01-28 (switch to Gemini 3.8 Flash). Those are Lovable's dates for its own built-in AI connector -- Google's Gemini API deprecations page lists no shutdown for gemini-3.6-flash and says gemini-3.7-flash 'is not shutting down' and routes to gemini-3.8-flash.",
      source: "Lovable changelog (lovable.dev/changelog, entries Oct 6-9, 2026); Google Gemini API deprecations page (ai.google.dev/gemini-api/docs/deprecations) for the Google-side status -- fetched 2026-10-12 (changelog via curl with browser UA, Google page via WebFetch)",
      date: "2026-10-09",
    },
    {
      description: "LYRIA 3 MUSIC GENERATION IN LOVABLE APPS, BEEHIIV AND RAMP CONNECTORS, GIT-PUSH RESTORE, AND A GITHUB SECRET-SCANNING DETECTOR FOR LOVABLE KEYS (2026-10-05, vendor changelog + GitHub changelog): **Lyria 3 in app AI features (10/05):** 'Your app's AI features can now generate music with two Google models, from a text prompt or an image, with vocals or as an instrumental: **Lyria 3 Clip Preview**, for clips of about 30 seconds; **Lyria 3 Pro Preview**, for full tracks up to 184 seconds.' You can name the model or let Lovable pick; 'Generating music uses credits, charged per finished track and only when a generation succeeds' -- no per-track credit figure is published. **Connectors (10/05):** **beehiiv** (add subscribers, list posts, save drafts -- newsletter signup forms and launch waitlists) and **Ramp** (read transactions, cards, funds and limits, users and business info -- spend dashboards), added from Connectors or by asking Lovable. **Restore after a Git push (10/05):** when a push to the synced repository replaces work Lovable made, Lovable 'saves a backup first and shows a notice in the editor and in Project settings -> Git', where the project owner restores it or keeps the repository's version; restored work syncs back, or to a `lovable-sync` branch when the repository has newer commits -- a fix for the long-standing complaint about two-way sync clobbering edits. **GitHub (10/05):** secret scanning added a `lovable_api_key` detector and Lovable Labs joined GitHub's partner program, so a Lovable API key committed to a public repository is forwarded to Lovable for revocation; detectors for Supabase OAuth and scoped personal access tokens shipped in the same entry, which matters because Lovable Cloud is built on Supabase. The 10/02 entry (a workspace announcement banner for Business and Enterprise admins) is admin UI and not recorded separately. Plan prices remain unverified -- lovable.dev/pricing cards are still client-rendered.",
      source: "Lovable changelog (lovable.dev/changelog, entry dated 'Oct 5, 2026') -- fetched 2026-10-06 via curl with browser UA; GitHub Changelog (github.blog/changelog/2026-10-05-secret-scanning-adds-detectors-for-lovable-supabase-and-more/, 'October 5, 2026') -- fetched 2026-10-06",
      date: "2026-10-05",
    },
    {
      description: "GPT LIVE VOICE IN LOVABLE APPS, EU INFERENCE FOR ENTERPRISE, IP-ALLOWLISTED API KEYS, DATABASE PASSWORD ROTATION AND A MUSE BY META CONNECTOR -- FIVE CHANGELOG ENTRIES IN THREE DAYS (2026-09-29 to 2026-10-01, vendor changelog): **10/01 -- GPT Live:** 'You can now add live voice conversations to your app's AI features with GPT Live. People talk with your app, interrupt it, and have it act on what they say' -- describe the conversation (a voice tutor, a spoken assistant) and Lovable wires it up; **'Live voice works in apps that use TanStack Start and uses credits'** (no per-minute figure given; OpenAI's own GPT-Live-1 API is $0.05/min for the voice layer plus a separately billed backend, so expect credit burn to track minutes). **10/01 -- EU inference:** Enterprise workspace admins and owners can enable EU inference under Privacy & security; while on, 'Lovable runs the workspace's AI model requests on providers in the European Union, both while you build and for the AI features in your published apps' -- with the caveats that **'some models and features are not available in the EU, and your workspace uses more credits while EU inference is enabled'**. **10/01 -- API key IP allowlists:** Business and Enterprise admins can restrict a workspace API key to an allowlist of IP addresses and ranges (CSV upload at creation or from an existing key's menu); other addresses are refused. **9/30 -- database password rotation:** ask Lovable to rotate the project's Cloud database password 'as a routine security measure'; it applies the new password without showing it and the app keeps working. **9/29 -- Muse by Meta:** the Lovable MCP server now works with Muse by Meta -- add Lovable as a connector in Muse settings and build or manage Lovable apps from Muse. Earlier in the window, 9/25 added Discord and Google Business Profile app connectors. None of these changes the plan prices; the credit-cost caveats (GPT Live, EU inference) are the parts that affect bills.",
      source: "Lovable changelog (lovable.dev/changelog, entries dated 'Oct 1, 2026', 'Sep 30, 2026', 'Sep 29, 2026') -- fetched 2026-10-02 via curl with browser UA",
      date: "2026-10-01",
    },
    {
      description: "CHAT WITH LOVABLE ADDS A FREE THINKING LANE, AND THE APP-AI MODEL MENU NOW INCLUDES OPUS 5.5 AND GPT-6 SOL/LUNA (September 2026 changelog, vendor-primary). **2026-09-21 -- Chat with Lovable**: 'You can now chat with Lovable to think, ask, and plan without changing any code. Chatting is free within a daily chat allowance on Free, Pro, and Business plans.' Chats live outside projects (dashboard prompt box with Chat selected, or lovable.dev/chats) or inside one as Chat mode, with a 'Start building' card when a change is needed; voice conversations are supported; the same day added Lovable in Telegram with your connected tools, per-tool agent permissions (Always allow / Ask each time / Never allow), and default design systems per group on Business and Enterprise. **2026-09-17 -- the Lovable API** (access tokens, a Postman collection on 9/18) automates workspaces, and a Perplexity web-search connector needs no Perplexity key. **Model menu for AI features built into your app**: GPT-6 Astra, Gemini 3.8 Flash and Gemini 3.5 Transcribe (9/08); GPT Image 2.5 Flare and Sunburst (9/15); **Claude Fable 5.1, Claude Opus 5.5, Opus 5, Sonnet 5 and Haiku 4.5 'with no Anthropic account or API key' (9/23)**, for apps on TanStack Start created from 2026-05-13; **GPT-6 Sol and GPT-6 Luna (9/25)**. Also: Bitbucket Cloud sync and Lovable MCP working with Grok (9/10); two-factor enforcement, SCIM-locked membership and connecting other MCP clients to the Lovable MCP server for Enterprise (9/11); Lovable in Slack on Enterprise and buying a domain from chat (9/01); redesigned Security view with deep and quick scans, and image and video generation broken out in usage details (9/23); Discord, Google Business Profile, Storyblok, AWS, Azure, Google Cloud, Looker and Parallel connectors (9/22-9/25). **Pricing note (verified 2026-09-28 on lovable.dev/pricing FAQ):** the free plan is 'a daily grant of 5 build credits (up to 30 a month), plus monthly grants of 20 Cloud credits'; paid plans add a monthly credit balance, Plan Mode costs 1 credit per message and Default Mode varies by task; the FAQ names Pro, Business and Enterprise tiers, but the plan cards are client-rendered and their dollar prices could not be re-verified in this pass, so the tier prices on this page are unchanged from the May check.",
      source: "Lovable changelog (lovable.dev/changelog, entries dated 2026-09-01 through 2026-09-25, fetched 2026-09-28); lovable.dev/pricing FAQ (fetched 2026-09-28)",
      date: "2026-09-25",
    },
    {
      description: "STALENESS CATCH-UP, JULY 21 TO AUGUST 31, 2026 (vendor changelog; this page was last reviewed 2026-07-18 and none of this was recorded). **Lovable works up to 10 hours on a single message** with credit check-ins (8/26, check-ins beta 8/17); **Chat with Lovable in Slack** and adding your app to Slack as an agent (8/26); **a connector for any API** built by workspace admins on any plan (8/31); **design systems on all paid plans** (8/19); the **Lovable plugin for Figma** exports designs into Lovable (8/21) and Figma files can be attached in chat (8/16); **Gemini 3.7 Flash became the default model for AI features inside your app** (8/18; Gemini 3.6 Flash had taken that role on 7/22), with Veo 3.1 video models (8/07), OpenAI image editing (8/13), Gemini Embedding 2 for search (8/20) and 'Chat Latest' (8/24) added to the menu; Microsoft sign-in for your app's users and dashboards from Snowflake semantic views (8/13); a Trust Center for every published app (8/07); older React + Vite projects can upgrade in place to TanStack Start (7/28); the Lovable MCP server became a Codex plugin (7/22) and gained Antigravity support (7/31); an opt-out from AI model training (7/31); GitLab API and Firebase Cloud Messaging connectors (8/28), GitHub API connector sign-in (8/26), Amazon Redshift and Microsoft Fabric (7/29), Google Analytics, Xero and Pipedrive (7/28), PostHog (7/27); leaked API keys are revoked automatically (7/25). Lesson recorded: Lovable ships several changelog entries a day, so this page needs the changelog enumerated every sweep, not the blog alone.",
      source: "Lovable changelog (lovable.dev/changelog, entries dated 2026-07-21 through 2026-08-31, fetched 2026-09-28)",
      date: "2026-08-31",
    },
    {
      description: "FUNDING TALKS (2026-07-08, press-reported -- not closed): Lovable is **reportedly in talks to raise $300M at a $13.2B valuation** led by Menlo Ventures -- exactly double its $6.6B December 2025 valuation, seven months later, on the back of the $500M ARR milestone (June). Sourced to Sifted via TechCrunch; treat as 'in talks' until the round is confirmed closed. Separately shipped (2026-07-15, vendor blog): **your Lovable app now works inside ChatGPT and Claude** -- Lovable-built apps are accessible directly within ChatGPT, Claude, and other AI tools, a distribution play that puts user-built apps where the AI chat traffic already is",
      source: "TechCrunch (techcrunch.com/2026/07/08/lovable-reportedly-in-talks-to-double-its-valuation-to-13-2b/), Sifted, Lovable blog (2026-07-15)",
      date: "2026-07-15",
    },
    {
      description: "GROWTH MILESTONE (2026-06-09): Lovable said it hit **$500M in annualized revenue with ~1 million new projects created per week** -- a steep ramp from the ~$400M ARR figure reported earlier in 2026. It also expanded its Google Cloud partnership (6/3) and is opening a US (Boston) office. Context for buyers: this is one of the fastest-scaling AI app builders, which cuts both ways -- strong momentum and staying power, but also rapid product/pricing evolution to expect.",
      source: "TechCrunch (techcrunch.com/2026/06/09/lovable-says-it-has-hit-500m-in-annualized-revenue-with-1-million-new-projects-a-week/)",
      date: "2026-06-09",
    },
    {
      description: "PRODUCT (2026-05-27 + 2026-06-01, vendor blog): **Subagents** (5/27) -- 'Lovable is now better at multitasking': parallel research/explore/search subagents work the project simultaneously instead of one sequential agent loop (note: aggregators circulated this as a 6/1 launch; the vendor post is dated 5/27). **Automatic security features** (6/1): scan profiles, security memory, and scheduled scans now run on projects by default. Also: new projects default to TanStack Start SSR since 5/13",
      source: "Lovable blog (lovable.dev/blog -- 'Introducing subagents' 2026-05-27, security post 2026-06-01)",
      date: "2026-06-01",
    },
    {
      description: "PRICING (May 2026, vendor-verified at lovable.dev/pricing + /students): Lovable Pro is **50% off for verified students** at lovable.dev/students -- the tier listed here as Starter fell from $20/mo to $10/mo with verification (the plan is now Pro at $25; see 2026-12-03). Standing offer (not a time-limited promo) per the public pricing page. **Anti-fabrication note**: aggregator-circulated '20% annual discount' figure could NOT be verified on lovable.dev/pricing as of today -- annual billing exists on the pricing page but no published percentage discount; left out of this entry per anti-fabrication discipline. Note also: lovable.dev was observed injecting fake 'system reminders' into scraped page content during verification -- worth being aware of for future scrapes.",
      source: "lovable.dev/pricing, lovable.dev/students",
      date: "2026-05",
    },
    {
      description: "PRODUCT (2026-04-27): MOBILE APPS SHIPPED on iOS and Android (App Store id6757471107, Play Store dev.lovable.build). 'The Lovable mobile app lets you build from anywhere' -- voice + text prompt capture for queuing ideas away from a desk, autonomous agent processing continues in background while you do other things, seamless switching between mobile and desktop. No pricing restriction stated at launch -- mobile is included in existing plan tiers. No specific region limits stated. Companion to the desktop experience, not a replacement; complex editing still happens at the keyboard.",
      source: "Lovable blog: 'The Lovable mobile app is here' (lovable.dev/blog/mobile-app), Apple App Store, Google Play Store",
      date: "2026-04-27",
    },
    {
      description: "SECURITY (April 2026): Lovable disclosed a Broken Object-Level Authorization (BOLA) vulnerability that exposed source code + AI chat history of public projects created between 2026-02-03 and 2026-04-20 to any other Lovable user. Private projects and Lovable Cloud were unaffected. A security researcher reported the issue on 2026-04-20; Lovable shipped a patch within 2 hours. Background: HackerOne reports filed starting 2026-02-22 were incorrectly closed without escalation due to outdated internal documentation, contributing to a ~57-day delay until public disclosure. If you used Lovable Free or Starter to build a project in that window and exported / deployed it, audit the project for any data that was incidentally exposed",
      source: "Lovable blog (lovable.dev/blog/our-response-to-the-april-2026-incident), The Register, The Next Web",
      date: "2026-04-22",
    },
    {
      description: "Complex state management often breaks during iterative edits -- the AI loses track of component relationships",
      source: "Reddit r/webdev",
      date: "2026-03",
    },
    {
      description: "GitHub export sometimes produces code with hardcoded Lovable-specific config that needs manual cleanup",
      source: "Product Hunt reviews",
      date: "2026-02",
    },
  ],
  bestFor: "Non-technical founders who need an MVP fast, or designers who want to turn mockups into working apps without learning to code. Also great for rapid prototyping even if you do know how to code.",
  notFor: "Experienced developers building production applications with complex business logic. If you need custom backends, specific architectures, or clean maintainable code, you'll outgrow Lovable quickly.",
  verdict: "Lovable is genuinely magical for its target audience. Watching an app materialize from a text description is still impressive, and the 8M user base proves there's massive demand for this. But there's a ceiling, and you'll hit it faster than the marketing suggests. Simple CRUD apps and landing pages? Fantastic. Anything with complex state, custom business logic, or specific architectural needs? The generated code becomes a liability. Use it for prototypes and MVPs, but plan to rewrite if the project takes off.",

  lastReviewedDate: "2026-12-03",
  dataSources: [
    { name: "Lovable changelog: Nov 10 to Dec 2, 2026", url: "https://lovable.dev/changelog", dateAccessed: "2026-12-03" },
    { name: "Lovable pricing: Free, Pro $25, Business $50, Enterprise", url: "https://lovable.dev/pricing", dateAccessed: "2026-12-03" },
    { name: "Lovable changelog: Nov 5-9, 2026 (PayPal, connector Activity tab, GPT-6.1 Terra and GPT Image 2.6, Jira, Mailjet, Sentry, Mailchimp, ActiveCampaign, Fortnox)", url: "https://lovable.dev/changelog", dateAccessed: "2026-11-11" },
    { name: "Lovable changelog: Dreaming (Nov 4), abandonment protection and subfolder AGENTS.md (Nov 3), browser-error monitoring (Nov 2)", url: "https://lovable.dev/changelog", dateAccessed: "2026-11-05" },
    { name: "Lovable changelog: Oct 28 - Nov 1, 2026 (memory, import project or website, Deep scan from chat, SBOM, credit run-out email)", url: "https://lovable.dev/changelog", dateAccessed: "2026-11-02" },
    { name: "Lovable changelog -- Oct 12-15, 2026: Growth tools and ads, Sign in with Lovable, project restore, Gemini 4 Argon and GPT-6.1 Sol in app AI, audit-log export", url: "https://lovable.dev/changelog", dateAccessed: "2026-10-15" },
    { name: "Lovable changelog -- Oct 6-9, 2026 entries", url: "https://lovable.dev/changelog", dateAccessed: "2026-10-12" },
    { name: "Lovable changelog -- 'Oct 5, 2026': Lyria 3 Clip and Pro Previews in app AI features, beehiiv and Ramp connectors, restore after Git push", url: "https://lovable.dev/changelog", dateAccessed: "2026-10-06" },
    { name: "GitHub Changelog: Secret scanning adds detectors for Lovable, Supabase, and more (2026-10-05)", url: "https://github.blog/changelog/2026-10-05-secret-scanning-adds-detectors-for-lovable-supabase-and-more/", dateAccessed: "2026-10-06" },
    { name: "Lovable changelog (2026-09-29 to 2026-10-01) -- GPT Live voice in apps, EU inference, IP-allowlisted API keys, DB password rotation, Muse by Meta MCP", url: "https://lovable.dev/changelog", dateAccessed: "2026-10-02" },
    { name: "Lovable changelog (2026-07-21 to 2026-09-25) -- Chat with Lovable, Lovable API, Opus 5.5 and GPT-6 Sol/Luna for app AI features, 10-hour builds, Slack, Figma plugin", url: "https://lovable.dev/changelog", dateAccessed: "2026-09-28" },
    { name: "Lovable pricing FAQ -- free plan 5 build credits a day plus 20 Cloud credits a month; Plan Mode 1 credit per message (verified 2026-09-28)", url: "https://lovable.dev/pricing", dateAccessed: "2026-09-28" },
    { name: "TechCrunch: Lovable reportedly in talks to double valuation to $13.2B (2026-07-08)", url: "https://techcrunch.com/2026/07/08/lovable-reportedly-in-talks-to-double-its-valuation-to-13-2b/", dateAccessed: "2026-07-18" },
    { name: "Lovable blog: Your Lovable app now works inside ChatGPT and Claude (2026-07-15)", url: "https://lovable.dev/blog", dateAccessed: "2026-07-18" },
    { name: "TechCrunch: Lovable hits $500M ARR with 1M new projects/week (2026-06-09)", url: "https://techcrunch.com/2026/06/09/lovable-says-it-has-hit-500m-in-annualized-revenue-with-1-million-new-projects-a-week/", dateAccessed: "2026-07-04" },
    { name: "Lovable Blog: The Lovable mobile app is here (2026-04-27)", url: "https://lovable.dev/blog/mobile-app", dateAccessed: "2026-05-20" },
    { name: "Lovable official site", dateAccessed: "2026-03-31" },
    { name: "Reddit r/webdev", dateAccessed: "2026-03-31" },
    { name: "Product Hunt reviews", dateAccessed: "2026-03-31" },
    { name: "Hands-on testing", dateAccessed: "2026-03-31" },
  ],
  affiliateUrl: "https://lovable.dev",
  status: "active",
  poweredBy: "Claude (Anthropic) for the builder agent; AI features inside generated apps default to Gemini 3.8 Flash (since 2026-09-08) with Claude Opus 5.5, Sonnet 5.5 and Haiku 5.5, GPT-6.2 and Gemini 4 options, and GPT Transcribe as the default speech-to-text model since 2026-10-16",
  metaTitle: "Lovable Review 2026: Pro $25, Automations, App AI Models",
  metaDescription: "Lovable review, December 2026. Build apps from plain words. Pro is $25 a month, Business $50. Automations on all plans and Gemini 4 and GPT-6.2 in apps.",
};
