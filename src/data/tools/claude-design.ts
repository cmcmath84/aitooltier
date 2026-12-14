import { ToolReview } from "@/lib/types";

export const claudeDesign: ToolReview = {
  slug: "claude-design",
  name: "Claude Design (Anthropic)",
  tagline: "**The old Claude Design site (claude.ai/design) was due to close on December 14, 2026. If it still opens for you, move or download your projects right away.** Claude Design now lives inside Claude on every plan, including Free, where it makes designs, prototypes and slide decks.",
  category: "ai-design-tools",
  url: "https://claude.com/product/claude-design",

  scores: {
    easeOfUse: 9,
    outputQuality: 8.5,
    value: 8,
    features: 8,
    overall: 8.4,
  },

  hasFreeTier: true,
  pricing: [
    {
      plan: "Claude Free",
      price: "$0",
      features: ["Claude Design is available on the Free plan", "New designs and slide decks are created as artifacts in Claude", "No design systems in Claude on this plan, but you can download ones you own from the old site while it is open", "The old claude.ai/design site was due to close on 2026-12-14"],
    },
    {
      plan: "Claude Pro (via claude.ai)",
      price: "$20",
      period: "month",
      features: ["Claude Design included alongside Claude chat and coding tools", "Higher usage than Free", "Moving design systems shares nothing on individual plans", "Project owners move their own projects from the standalone site"],
    },
    {
      plan: "Claude Max / Ultra (Ultra was Max 20x until about 2026-10-30)",
      price: "$100-200",
      period: "month",
      features: ["Max: 5x Pro usage; Ultra: 10x Pro usage every week", "Best for designers doing hundreds of variations"],
    },
    {
      plan: "Claude Team / Enterprise",
      price: "Per seat",
      features: ["Owner can set an organization default design system", "Owners can use 'Move everything' to bring over all projects, templates and design systems", "Enterprise: design systems are off by default -- an owner must turn artifacts and design systems on"],
    },
  ],

  pros: [
    "Design-systems-first approach is the differentiator -- Claude Design outputs a coherent token palette (colors, type scale, spacing, components) first, then applies it across the prototype. That is structurally the right move and what most AI design tools have gotten wrong",
    "Launched 2026-04-17 as a natural same-week follow-on to Opus 4.7 -- the underlying reasoning quality is best-in-class for layout decisions, information hierarchy, and long-horizon consistency across a multi-page deliverable",
    "Positioned as 'replaces the starting point, not the workflow' -- outputs are editable in Figma, Canva, and exportable to HTML/PDF, so it doesn't lock you into Anthropic's tooling",
    "Included on every Claude plan, Free through Enterprise, and now built into the Claude app as artifacts -- if you use Claude, you already have it. No new subscription to evaluate",
  ],
  cons: [
    "The old claude.ai/design site was due to close on 2026-12-14. You have to move or download your projects yourself, and chats and comments cannot move",
    "A project you move into Claude loses its canvas and drawing tools at first. You must convert each page to get them back, and that counts toward your usage limits",
    "On Enterprise plans, design systems stay off until an owner turns them on, so people may not be able to move theirs yet",
    "Not a full Figma/Canva replacement. The workflow is: Claude Design generates the starting point, you edit in Figma. If you were hoping to abandon Figma, you won't",
    "Anthropic's CPO leaving Figma's board the same week (per TechCrunch) signals the competitive positioning is intentional and adversarial. Figma, Canva, and Adobe will respond -- expect feature leapfrogging through 2026",
  ],
  knownIssues: [
    {
      description: "The old Claude Design site was due to close on December 14, 2026. Anthropic had not posted a notice that it has closed when we checked that day. If claude.ai/design still opens, act now. To move several projects, open the Artifacts page in Claude and click 'Move' in the 'Claude Design lives here now' banner. To keep copies instead, click 'Download' on the old site's home page, then 'Download everything'. Downloads leave out chats and comments, so save those by hand. Only a project's owner can move it, but owners of Team and Enterprise plans can pick 'Move everything'. Anthropic deletes whatever is left some time after closing. It gives no exact date.",
      source: "Claude Help Center: Move from standalone Claude Design to Claude (support.claude.com/en/articles/17440474, dateModified 2026-12-10) and Claude changelog (claude.com/changelog) -- fetched 2026-12-14",
      date: "2026-12-14",
    },
    {
      description: "What changes once the old site closes (help article updated December 10). Claude Code can no longer read or change projects on the old site through its MCP server, `/design-login` or `/design-sync`. You can still use `/design-sync` to publish a design system to Claude, with Claude Code 2.1.329 or later. The `/design` command keeps working. Pages you shared with 'Publish as artifact' also keep their links. A moved project opens one page at a time with no canvas. To edit by hand again, open a page and click 'Convert to Artboards'. Claude makes a new copy, which counts toward your usage limits.",
      source: "Claude Help Center: Move from standalone Claude Design to Claude (support.claude.com/en/articles/17440474, dateModified 2026-12-10) -- fetched 2026-12-14",
      date: "2026-12-10",
    },
    {
      description: "Projects now have to be moved too, before December 14, 2026 (help article updated 2026-12-02). Earlier advice said projects needed no action. Now each project's owner opens it on claude.ai/design, reads a review of what moves, and confirms. It then becomes an artifact in Claude. The old copy turns read-only, and this cannot be undone. On Team and Enterprise plans an owner can use 'Move everything' for projects, templates and design systems. Chats and comments do not move, and Anthropic deletes them some time after the site closes. Anything that cannot move should be downloaded first. The move and the bulk download are still rolling out, so you may not see them yet.",
      source: "Claude Help Center (support.claude.com/en/articles/17440474-migrate-from-standalone-claude-design-to-claude, dateModified 2026-12-02) -- fetched 2026-12-03",
      date: "2026-12-02",
    },
    {
      description: "NEW SIBLING ARTIFACT TYPES -- CLAUDE SHEETS, WHITEBOARDS AND DATA -- AND DESIGN SYSTEMS NOW APPLY TO CLAUDE DATA (2026-11-10, vendor-primary): Anthropic launched Claude Whiteboards and Claude Sheets in beta and made Claude Dashboards generally available as Claude Data, 'available on all paid plans'. Its announcement says these 'work with its existing abilities to create documents, slide decks, and designs', and that 'since Claude carries the same context through every step, an idea can carry over from a whiteboard to a spreadsheet to a dashboard'; a whiteboard can be turned into a doc or deck. For design-system owners the relevant line is 'Design systems are now supported in Claude Data', so a migrated design system now styles dashboards as well as designs and slides. Nothing in the announcement changes Claude Design's own plan availability or the 2026-12-14 closing date of the standalone site. Claude Motion (beta on Team and Enterprise plans, on by default on Team and off by default on Enterprise) is referenced as the artifact type for short animations.",
      source: "Anthropic (claude.com/resources/articles/more-ways-to-work-with-claude-sheets-whiteboards-and-interactive-connectors and claude.com/resources/articles/sheets-whiteboards-data, JSON-LD datePublished 2026-11-10; support.claude.com/en/articles/17454997-get-started-with-claude-motion) -- fetched 2026-11-11",
      date: "2026-11-10",
    },
    {
      description: "MOVING INTO CLAUDE (announced October 2026): **Claude Design now lives in Claude.** Anthropic's help center says the standalone Claude Design site (claude.ai/design) **will close on December 14, 2026** and stays usable until then; afterwards claude.ai/design redirects to Claude. New designs, design systems and slide decks started in Claude are created as **artifacts**. Claude Design is available on **Free, Pro, Max, Team and Enterprise** plans. Migration: open the Artifacts page, click 'Migrate team design systems' in the 'Claude Design lives here now' banner; one migration brings over every design system in the organization (anyone with Claude Design access can start it); owners and sharing carry over; empty systems and ones made from a built-in starter theme are not migrated; published non-private systems become visible to the whole organization. At the time projects needed no action; that changed (see the December 2 entry). Team/Enterprise owners should set a default design system and check that artifacts and design systems are on (off by default on Enterprise). Claude Code 2.1.302 (2026-10-16) added the same closure notice to /design-sync and /design-login.",
      source: "support.claude.com/en/articles/17440474-migrate-from-standalone-claude-design-to-claude, Claude Code CHANGELOG 2.1.302",
      date: "2026-10-17",
    },
    {
      description: "SUPERSEDED (Claude Design is now on every plan, Free included -- see the 2026-10 entry): gated research-preview rollout as of launch date 2026-04-17. Not everyone has access yet. Broad Pro-tier availability is rolling out through end of April per Anthropic",
      source: "Anthropic launch post, TechCrunch",
      date: "2026-04",
    },
    {
      description: "Figma (ticker FIG) stock dropped approximately 5 percent on the launch news. This is a real competitive signal -- track whether Figma's own AI features (Figma AI, already on this site) accelerate in response through Q2 2026",
      source: "TechCrunch, The New Stack",
      date: "2026-04",
    },
  ],
  bestFor: "Designers who use Claude Pro or Max and want an AI starting point for design systems, prototypes, slide decks, or one-pagers -- especially when the design decisions need to be internally consistent across many screens or slides. Also good for non-designer product managers and founders who need credible deliverables without hiring.",
  notFor: "Full production design workflows that end at Claude Design rather than continue in Figma or Canva. Also not ideal for heavily visual/illustrative work where Midjourney, Nano Banana 2, or a human illustrator will outperform on the image side. Use Gamma or Canva AI for pure slide generation if you do not already live in the Claude ecosystem.",
  verdict: "Claude Design is the most credible move into AI-native design tooling since Figma AI and Canva AI shipped in 2024. Launching the day after Opus 4.7, on the same Anthropic reasoning stack, gives it a quality foundation the pure-play AI design startups cannot match. The 'replaces the starting point, not the workflow' positioning is exactly right -- Anthropic is not trying to be your whole design stack, just the one that eliminates the blank canvas. For anyone already paying for Claude, it is essentially a free new capability worth trying in week one. For serious designers, expect this to become a routine ideation layer feeding into Figma, not a Figma replacement. If you used the old standalone site, it was due to close on December 14, 2026, so check claude.ai/design now and move or download anything you still need.",

  lastReviewedDate: "2026-12-14",
  dataSources: [
    { name: "Claude Help Center: Move from standalone Claude Design to Claude (modified 2026-12-10)", url: "https://support.claude.com/en/articles/17440474-move-from-standalone-claude-design-to-claude", dateAccessed: "2026-12-14" },
    { name: "Claude Help Center: Get started with Claude Design (modified 2026-12-10) -- plans, no design systems on Free", url: "https://support.claude.com/en/articles/14604416-get-started-with-claude-design", dateAccessed: "2026-12-14" },
    { name: "Claude changelog -- no closing notice for the old site as of 2026-12-14", url: "https://claude.com/changelog", dateAccessed: "2026-12-14" },
    { name: "Claude pricing: Claude Design on every plan, Pro $20, Max $100, Ultra $200 (unchanged)", url: "https://claude.com/pricing", dateAccessed: "2026-12-14" },
    { name: "Claude Help Center: Move from standalone Claude Design to Claude (modified 2026-12-02)", url: "https://support.claude.com/en/articles/17440474-migrate-from-standalone-claude-design-to-claude", dateAccessed: "2026-12-03" },
    { name: "Claude pricing: Claude Design listed on every plan, Pro $20, Max $100, Ultra $200", url: "https://claude.com/pricing", dateAccessed: "2026-12-03" },
    { name: "Claude: More ways to work with Claude -- Sheets, Whiteboards and interactive connectors (2026-11-10)", url: "https://claude.com/resources/articles/more-ways-to-work-with-claude-sheets-whiteboards-and-interactive-connectors", dateAccessed: "2026-11-11" },
    { name: "Claude: Introducing Claude Whiteboards, Claude Sheets and Claude Data -- design systems supported in Claude Data (2026-11-10)", url: "https://claude.com/resources/articles/sheets-whiteboards-data", dateAccessed: "2026-11-11" },
    { name: "Claude Help Center: Get started with Claude Motion (beta, Team and Enterprise)", url: "https://support.claude.com/en/articles/17454997-get-started-with-claude-motion", dateAccessed: "2026-11-11" },
    { name: "Claude Help Center: Migrate from standalone Claude Design to Claude", url: "https://support.claude.com/en/articles/17440474-migrate-from-standalone-claude-design-to-claude", dateAccessed: "2026-10-17" },
    { name: "Claude Code CHANGELOG (2.1.302 closure notice)", url: "https://github.com/anthropics/claude-code/blob/main/CHANGELOG.md", dateAccessed: "2026-10-17" },
    { name: "Claude: Claude Design product page", url: "https://claude.com/product/claude-design", dateAccessed: "2026-12-03" },
    { name: "Anthropic: Introducing Claude Design by Anthropic Labs (2026-04-17)", url: "https://www.anthropic.com/news/claude-design-anthropic-labs", dateAccessed: "2026-12-03" },
    { name: "The New Stack: Anthropic Claude Design launch", url: "https://thenewstack.io/anthropic-claude-design-launch/", dateAccessed: "2026-04-17" },
    { name: "TechCrunch: Anthropic CPO leaves Figma board after competing-product reports", url: "https://techcrunch.com/2026/04/16/anthropic-cpo-leaves-figmas-board-after-reports-he-will-offer-a-competing-product/", dateAccessed: "2026-04-17" },
    { name: "Hands-on testing via claude.ai", dateAccessed: "2026-04-17" },
  ],
  affiliateUrl: "https://claude.com/product/claude-design",
  status: "active",
  metaTitle: "Claude Design Review 2026: Old Site Closing, What to Do",
  metaDescription: "Claude Design now lives in Claude on every plan, Free included. The old site was due to close December 14, 2026. How to keep your projects.",
};
