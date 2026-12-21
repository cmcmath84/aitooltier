import { ToolReview } from "@/lib/types";

export const figmaAi: ToolReview = {
  slug: "figma-ai",
  name: "Figma AI",
  tagline: "**Since Dec 16 you can mention @Figma in Slack to put the Figma agent to work, and that work spends your AI credits.** Figma AI is a set of AI features inside the design tool many teams already use. It runs on monthly AI credits: 3,000 on a $16 Professional full seat and 500 on the free Starter plan.",
  category: "ai-design-tools",
  url: "https://www.figma.com",

  scores: {
    easeOfUse: 8,
    outputQuality: 6,
    value: 7,
    features: 6,
    overall: 6.8,
  },

  hasFreeTier: true,
  pricing: [
    {
      plan: "Starter",
      price: "$0",
      features: ["Unlimited drafts", "UI kits and templates", "150 AI credits/day, up to 500 AI credits/mo", "Figma MCP server: 20 tool calls / month"],
    },
    {
      plan: "Professional",
      price: "$16",
      period: "full seat / month, annual billing (Dev seat $12, Collab seat $3)",
      features: [
        "3,000 AI credits/mo per full seat (500 on Dev and Collab seats)",
        "Unlimited files and projects, team-wide design libraries",
        "Advanced Dev Mode inspection and MCP server",
        "Extra AI credits by subscription or pay-as-you-go; add-on packages carry 2x the credits since 2026-08-25 at the same cost",
      ],
    },
    {
      plan: "Organization",
      price: "$55",
      period: "full seat / month, billed annually (Dev seat $25, Collab seat $5)",
      features: ["3,500 AI credits/mo per full seat", "Shared libraries and fonts", "Centralized admin tools", "Internal publishing for Weave tools"],
    },
    {
      plan: "Enterprise",
      price: "$90",
      period: "full seat / month, billed annually (Dev seat $35, Collab seat $5)",
      features: ["4,250 AI credits/mo per full seat", "Custom team workspaces", "Design system theming and APIs", "SCIM seat management", "AI Usage Analytics API"],
    },
  ],

  pros: [
    "It's built right into Figma -- no plugins, no context switching, it just works where you already design",
    "Every seat on every plan, including free Starter, now includes AI credits, so the generally available Figma agent and Figma Make can be tried without paying",
    "Auto-layout suggestions and rename layers features save genuine time on tedious cleanup tasks",
    "Text generation for placeholder content is better than lorem ipsum and faster than writing it yourself",
    "Visual search lets you find components by describing what you want instead of scrolling through libraries",
  ],
  cons: [
    "AI-generated designs are mediocre at best -- they feel like generic templates, not thoughtful design work",
    "The 'Make a design' prompt feature produces layouts that need so much rework you might as well start from scratch",
    "AI features feel bolted on rather than deeply integrated -- they help with small tasks but don't transform the workflow",
    "AI is metered: the Starter plan gets 500 credits a month with a 150-a-day cap, a Make prompt can use roughly 30 to 100+ credits by Figma's own estimates, and the agent started consuming credits when it left beta on 2026-10-06",
  ],
  knownIssues: [
    {
      description: "Companies can now set up Figma in ChatGPT once for everyone (2026-12-17). Before, each person had to connect the Figma plugin and sign in. Now an admin does it one time, and the team can use Figma in ChatGPT, Codex and dots with the Figma access they already have. It is in beta. You need a Figma Organization or Enterprise plan with SAML single sign-on, plus an eligible ChatGPT Business or Enterprise plan. On the same day, Figma Specs got text highlights, @mentions, videos, code layers, search and PDF export. Specs are the documents that explain a design to the people building it. Figma gave no new prices.",
      source: "Figma release notes (figma.com/release-notes/?title=managed-authorization-for-figma-in-chatgpt and ?title=figma-specs-updates, both dated Dec 17, 2026 on the page; feed.json date_modified matches) -- fetched 2026-12-21",
      date: "2026-12-17",
    },
    {
      description: "The Figma agent now works in Slack and got eight new features (2026-12-15 and 2026-12-16, vendor-primary). Mention @Figma in a Slack thread or channel. The agent can apply feedback to a linked design file, build a prototype from an idea, or sum up a chat as a FigJam board. A Slack admin must install or upgrade the Figma for Slack app first. Agent work in Slack uses Figma AI credits. On Dec 15, Figma listed eight agent updates in Figma Design, including glass effects, prompt queuing and skills imported from other agents. Memory, model and effort controls, and tagging the agent in comments are rolling out over the coming weeks. Also on Dec 15, FigJam, Specs and Slides came to the Figma plugin in ChatGPT. Figma gave no new prices.",
      source: "Figma release notes (figma.com/release-notes/?title=figmas-agent-is-now-in-slack, dated Dec 16, 2026 on the page; 'December updates to the Figma agent' and 'FigJam, Specs, and Slides, now in ChatGPT', both dated Dec 15, 2026; feed.json date_modified matches) -- fetched 2026-12-17",
      date: "2026-12-16",
    },
    {
      description: "The Figma agent can now build prototypes (2026-12-10, vendor-primary). You can ask the agent to wire frames together into a clickable prototype, edit a prototype that is already wired, or make an interactive component set. Figma's MCP server now lets outside agents such as Codex and Grok Build, the former Cursor, create, read and edit wired prototypes. Those agents can then turn prototype interactions into code in your codebase. The same release added two non-AI controls. Motion variables set the duration, easing and delay of an interaction, and motion can now play and loop on its own. Figma gave no price for these changes.",
      source: "Figma release notes (figma.com/release-notes/?title=prototype-with-more-creative-control, dated Dec 10, 2026 on the page; feed.json date_modified 2026-12-10) -- fetched 2026-12-10",
      date: "2026-12-10",
    },
    {
      description: "Figma inside ChatGPT turns live and shared, and the agent takes video (2026-12-03 and 2026-12-04, vendor-primary). On Dec 3, Figma said you can work together on a live Figma canvas directly inside ChatGPT. Teammates see each other's edits as they happen, change text, shapes and layouts, and review feedback together. You add it by installing the Figma plugin in ChatGPT. One summary line on the note says Codex, but its title, body and install link all say ChatGPT. On Dec 4, the Figma agent began accepting MP4 videos up to 50 MB in chat, as a reference for designs or for Figma Motion. This works only in Figma Design. Audio is not supported yet, and the agent cannot watch videos placed on the canvas. Figma gave no price for either change.",
      source: "Figma release notes (figma.com/release-notes/?title=design-with-your-team-live-on-the-figma-canvas-inside-chatgpt, date 2026-12-03; ?title=attach-videos-to-the-figma-agent, date 2026-12-04; feed.json date_modified) -- fetched 2026-12-07",
      date: "2026-12-04",
    },
    {
      description: "The Figma agent is now generally available in FigJam (the whiteboard) and Figma Slides on all paid plans, since November 23. It can use connectors and attachments in both. Since November 19 you can also prompt it from Dev Mode. Since November 18 you can ask for several images from one prompt. The agent uses the same monthly AI credits as Figma Make. Separately, the free period for code layers was due to end on November 4. Figma's help page gives that date, but another help page still mentions the free period, so check your credit receipts. Seat prices and credit amounts did not change.",
      source: "Figma release notes (2026-11-23, 2026-11-19, 2026-11-18), Figma help center (What is new from Config India 2026), figma.com/pricing",
      date: "2026-11-23",
    },
    {
      description: "CODE LAYERS OPEN BETA + CONFIG INDIA (2026-10-15): at Config India Figma launched 'new ways to build and collaborate with code, capture and share context, and build with real data and content'. Per Figma's help center, **code layers entered open beta on 2026-10-15** and use AI credits. Figma said creating and editing code layers would be free through November 4, 2026 on paid plans, and would use credits after that. Follow-ups in the release notes: Gemini 4 Argon rolling out in Figma Make (2026-10-13), Weave video and image models reachable through the Figma MCP (2026-10-26), a Google Drive connector for the agent and Make on all plans (2026-10-30), prototype connections used as context for code layers (2026-11-03), and 3D transforms (2026-11-12)",
      source: "Figma release notes (figma.com/release-notes), Figma help center (How Figma AI credits work)",
      date: "2026-10-15",
    },
    {
      description: "AGENT GENERALLY AVAILABLE, NOW METERED (2026-10-06): the **Figma agent in Figma Design left beta**, with Figma citing improved latency, better multiplayer performance and better access to Figma context; **Weave tools went GA the same day**. Both now consume AI credits from the same shared budget as Figma Make -- usage during the beta was free. Agent usage varies with prompt complexity and attached context; if Make has already used a seat's monthly credits, the agent shows 0 left until the reset or until an admin buys more. Seat allowances per the pricing page: 500 credits/mo on Starter (150/day cap), 3,000 on a Professional full seat, 3,500 on Organization, 4,250 on Enterprise; Dev, Collab and View seats get 500",
      source: "Figma release notes (2026-10-06), Figma help center (AI credit updates FAQ), figma.com/pricing",
      date: "2026-10-06",
    },
    {
      description: "AI CREDIT ADD-ONS ENLARGED (2026-08-25): Figma raised the credits included in its paid AI credit add-ons at no change in price -- 2x more credits on the Professional plan and 1.6x more on Organization and Enterprise -- for both subscriptions and pay-as-you-go. The credits bundled with each seat did not change. Related admin controls arrived on 2026-08-05 (per-user AI credit limits and credit requests)",
      source: "Figma help center (AI credit updates FAQ), Figma release notes (2026-08-05)",
      date: "2026-08-25",
    },
    {
      description: "ACQUISITION (2026-07-07): Figma **acquired the team behind Bud (formerly Orchids)**, a vibe-coding / AI-agent platform for building applications across platforms. Both the Bud and Orchids products **shut down by July 18, 2026** -- existing users had to migrate their projects out before the deadline. Figma's stated aim: expand beyond design into coding and prototyping, 'giving teams more tools for building and prototyping apps, not just ideating over static concepts.' Read: the in-canvas design agent (May) + code layers (Config, June) + this team are one arc -- Figma is assembling an AI app-building layer directly on its canvas to defend against Claude Design / Cursor-style tools",
      source: "TechCrunch (techcrunch.com/2026/07/07/figma-acquires-team-behind-a-vibe-coding-app/)",
      date: "2026-07-07",
    },
    {
      description: "CONFIG 2026 (2026-06-24/25): At its annual conference Figma shipped a batch of AI + platform updates -- **code layers** (attach real code to design layers), **support for animations**, more AI features, and the in-canvas **design agent moving through beta**. Extends the May in-canvas agent and the design-to-code push, and lands as Figma defends its turf against Claude Design + Cursor-style design modes. Output-quality verdict below still stands until we re-test against the Config 2026 features.",
      source: "TechCrunch (techcrunch.com/2026/06/24/figma-adds-code-layers-support-for-animations-more-ai-features-in-new-update/)",
      date: "2026-06-24",
    },
    {
      description: "Figma launched a native in-canvas AI design agent on 2026-05-20. Distinct from the April MCP-agent support (external agents like Claude Code / Codex writing to Figma files), this agent lives on the multiplayer canvas: generate new designs from natural-language prompts, edit existing designs by instruction, auto-produce variations, and run MULTIPLE agents simultaneously on the same canvas, backed by design-tuned models. Rolling out in Figma Design first, expanding to other Figma products later. Figma frames it as a collaborator for testing ideas / visualizing edge cases / refining concepts, not a replacement for designer judgment. We have not independently tested output quality, so the verdict below (generative results still feel generic) stands until re-evaluated against this agent",
      source: "TechCrunch (techcrunch.com/2026/05/20/figma-adds-an-ai-assistant-to-its-collaborative-canvas), Figma",
      date: "2026-05-20",
    },
    {
      description: "Figma's April 2026 release introduced AI agent support -- AI agents can now write directly to Figma files via Figma's MCP server. 'Skills' framework lets agents follow design-system intent. Figma Weave workflows available on Community. Make kits/attachments support richer context (PRDs, code, videos). Video playback in FigJam/Slides/Buzz. Timed with Anthropic's Claude Design launch (Apr 17) and Figma stock dropping ~5-7% on the competitive news",
      source: "Figma release notes, DEV Community",
      date: "2026-04",
    },
    {
      description: "AI-generated components sometimes use inconsistent spacing that doesn't match the file's existing design system",
      source: "Figma Community Forum",
      date: "2026-03",
    },
    {
      description: "Visual search returns irrelevant results for abstract or complex component descriptions",
      source: "Reddit r/FigmaDesign",
      date: "2026-02",
    },
  ],
  bestFor: "Existing Figma users who want small AI-powered productivity boosts without changing their workflow.",
  notFor: "Anyone expecting AI to generate production-ready designs from a text prompt -- it's not there yet.",
  verdict: "Update, December 2026: the in-canvas Figma agent is now generally available (2026-10-06, and in FigJam and Slides since 2026-11-23) and Figma has added code layers, Motion, Weave tools and shaders around it, so the product is broader than the review below describes; it is also metered, with AI credits attached to every seat. We have not re-tested output quality since the agent left beta, so the assessment that follows is our earlier one. Figma AI is a collection of helpful shortcuts rather than a design revolution. The layer renaming, auto-layout suggestions, and content generation features genuinely save time on busywork. But the generative design features -- creating layouts from prompts -- produce generic results that no serious designer would ship. Think of it as a productivity add-on to an already great tool, not an AI design assistant. The real value is in the small time-savers, not the headline features.",

  lastReviewedDate: "2026-12-21",
  dataSources: [
    { name: "Figma release notes: Managed authorization for Figma in ChatGPT (2026-12-17)", url: "https://www.figma.com/release-notes/?title=managed-authorization-for-figma-in-chatgpt", dateAccessed: "2026-12-21" },
    { name: "Figma release notes: Figma Specs updates (2026-12-17)", url: "https://www.figma.com/release-notes/?title=figma-specs-updates", dateAccessed: "2026-12-21" },
    { name: "Figma release notes feed (JSON)", url: "https://www.figma.com/release-notes/feed/feed.json", dateAccessed: "2026-12-17" },
    { name: "Figma release notes: Figma's agent is now in Slack (Dec 16, 2026), December updates to the Figma agent and FigJam, Specs, and Slides in ChatGPT (Dec 15, 2026)", url: "https://www.figma.com/release-notes/?title=figmas-agent-is-now-in-slack", dateAccessed: "2026-12-17" },
    { name: "Figma release notes: Prototype with more creative control (2026-12-10)", url: "https://www.figma.com/release-notes/?title=prototype-with-more-creative-control", dateAccessed: "2026-12-10" },
    { name: "Figma release notes feed (entries through 2026-12-04)", url: "https://www.figma.com/release-notes/feed/feed.json", dateAccessed: "2026-12-07" },
    { name: "Figma release notes: Design with your team live on the Figma canvas inside ChatGPT (2026-12-03)", url: "https://www.figma.com/release-notes/?title=design-with-your-team-live-on-the-figma-canvas-inside-chatgpt", dateAccessed: "2026-12-07" },
    { name: "Figma release notes feed (entries through 2026-12-02)", url: "https://www.figma.com/release-notes/feed/feed.json", dateAccessed: "2026-12-03" },
    { name: "Figma: Plans & Pricing", url: "https://www.figma.com/pricing/", dateAccessed: "2026-12-03" },
    { name: "Figma help center: What is new from Config India 2026 (code layers free through Nov 4)", url: "https://help.figma.com/hc/en-us/articles/43663368947863", dateAccessed: "2026-12-03" },
    { name: "Figma help center: How Figma AI credits work", url: "https://help.figma.com/hc/en-us/articles/33459875669015-How-AI-credits-work", dateAccessed: "2026-12-03" },
    { name: "Figma help center: AI credit updates FAQ", url: "https://help.figma.com/hc/en-us/articles/42614902212887", dateAccessed: "2026-12-03" },
    { name: "TechCrunch: Figma acquires team behind a vibe-coding app (2026-07-07)", url: "https://techcrunch.com/2026/07/07/figma-acquires-team-behind-a-vibe-coding-app/", dateAccessed: "2026-07-18" },
    { name: "TechCrunch: Figma adds code layers, animation support, more AI (Config 2026, 2026-06-24)", url: "https://techcrunch.com/2026/06/24/figma-adds-code-layers-support-for-animations-more-ai-features-in-new-update/", dateAccessed: "2026-07-04" },
    { name: "TechCrunch: Figma adds an AI assistant to its collaborative canvas (2026-05-20)", url: "https://techcrunch.com/2026/05/20/figma-adds-an-ai-assistant-to-its-collaborative-canvas/", dateAccessed: "2026-05-26" },
    { name: "Figma release notes", url: "https://www.figma.com/release-notes/", dateAccessed: "2026-11-12" },
    { name: "DEV: Figma April 2026 AI step forward", url: "https://dev.to/spookuspookus/figma-made-a-huge-step-forward-in-ai-design-april-2026-1cin", dateAccessed: "2026-04-18" },
    { name: "Figma Community Forum", dateAccessed: "2026-04-18" },
    { name: "Reddit r/FigmaDesign", dateAccessed: "2026-04-18" },
  ],
  affiliateUrl: "https://www.figma.com",
  status: "active",
  metaTitle: "Figma AI Review Dec 2026: Helpful Shortcuts or Overhyped?",
  metaDescription: "Figma AI review. Design live with your team inside ChatGPT, and the Figma agent now takes video. AI credits: 3,000/mo on a $16 seat, 500 free.",
};
