import { ToolReview } from "@/lib/types";

export const claudeScience: ToolReview = {
  slug: "claude-science",
  name: "Claude Science (Anthropic)",
  tagline: "**The separate Claude Science desktop app has ended: access stopped on December 16, 2026 on Pro, Max, Ultra and Team plans, and Enterprise keeps it until January 8, 2027.** Claude Science helps scientists run analyses, search research databases and keep the code behind each figure, and it now runs inside Claude as a beta on paid plans at no extra cost. Your old app work is not deleted, and you can still add it at claude.ai/move-claude-science.",
  category: "ai-data-analytics",
  url: "https://claude.com/product/claude-science",

  scores: {
    easeOfUse: 7,
    outputQuality: 8.5,
    value: 8,
    features: 8,
    overall: 7.9,
  },

  hasFreeTier: false,
  pricing: [
    {
      plan: "Included with Claude Pro / Max / Ultra / Team / Enterprise (beta)",
      price: "from $20",
      period: "month (Claude Pro)",
      features: [
        "No separate fee: it uses the limits of your Claude plan",
        "Now comes as plugins inside Claude; the desktop app can no longer be downloaded",
        "Can query 60+ scientific databases",
        "Keeps the code and environment behind each result",
        "Team and Enterprise: an owner must turn it on first, and members can then share work with colleagues",
      ],
    },
    {
      plan: "Claude Team plan for scientists",
      price: "$0",
      period: "per standard seat / month ($15 per premium seat)",
      features: [
        "For verified academic and nonprofit research groups, 1 to 25 seats",
        "Discounted price lasts 12 months; limited number of groups",
        "The lead researcher applies; most applications are reviewed within seven business days",
        "Includes Claude Science, Claude Code and Claude Cowork",
      ],
    },
    {
      plan: "AI for Science program",
      price: "$0",
      features: [
        "Up to $20,000 in Claude API credits for six months, by application",
        "Applications are reviewed on the first Monday of each month",
        "The credits do not work in the Claude web app",
        "The launch grants of up to $30,000 closed to applications on 2026-07-15",
      ],
    },
  ],

  pros: [
    "Set up for science from the start: it can query 60+ scientific databases and has tools for genomics, single-cell work, proteins and chemistry",
    "Every figure and table keeps the code and environment that made it, so results can be checked and repeated",
    "Code can run where your data is: in Anthropic's cloud, on your own Mac or Windows PC, or on a Linux server or cluster you connect (since Dec 3, 2026)",
    "No new subscription: it is included on every paid Claude plan, and verified academic and nonprofit groups can get standard Team seats for $0",
    "Anthropic is dogfooding it -- the company says it will use Claude Science for its own drug-discovery research into rare and neglected diseases",
  ],
  cons: [
    "Beta software in a domain where errors are expensive -- outputs still need expert review before anything reaches a wet lab or a paper",
    "The move into Claude loses some things: SSH settings, saved passwords, Modal and BioNeMo NIM connections, older file versions and files over 30 MB do not come over. Servers and clusters must be connected again, and Modal has no plugin in Claude yet",
    "The new version is still rolling out, and Anthropic says the app's end dates apply even if you do not have it yet",
    "Field-specific plugins still lean toward biology, chemistry and clinical research",
    "It uses your Claude plan's limits, so heavy analysis uses up the same budget as everything else",
  ],
  knownIssues: [
    {
      description: "Access to the Claude Science desktop app ended on December 16, 2026 for Pro, Max, Ultra and Team plans. Enterprise plans keep it until January 8, 2027. Your saved work is not deleted. It stays on the computer or server where you used the app, and you do not need the app to move it. Quit the app, open claude.ai/move-claude-science on that computer, and choose the projects to add. Do not erase that computer or delete the `.claude-science` folder first, because it may hold the only copy. On Team and Enterprise an admin may need to allow this. Organizations with HIPAA compliance turned on cannot add work after March 31, 2027.",
      source: "Claude docs: Claude Science desktop app changelog (claude.com/docs/claude-science/changelog, notice 'Access to the standalone app ended on December 16, 2026') and Claude Science migration FAQ (claude.com/docs/claude-science/migration-faq) -- fetched 2026-12-17",
      date: "2026-12-16",
    },
    {
      description: "Anthropic described what Claude Science gains inside Claude (December 15, 2026). On Team and Enterprise plans you can now share your work, so colleagues can pick up where you left off. There is nothing to install. Once you are set up, you can check on long jobs from another computer or the Claude phone app. It stays in beta on paid plans with no change to pricing. Pro, Max and Ultra users turn it on at claude.ai/science. On Team and Enterprise an owner turns it on first. One of Anthropic's examples is a chemistry quality check, where Claude measured purity at 96.4% against the lab's own 96.33%.",
      source: "Claude blog: 'Making Claude Science easier to use and share' (claude.com/resources/articles/claude-science-easier-to-use-and-share, JSON-LD datePublished 2026-12-15) -- fetched 2026-12-17",
      date: "2026-12-15",
    },
    {
      description: "Claude Science now works inside Claude and can use your own machines (2026-12-03). On Dec 3, Anthropic edited its launch post to say Claude Science is now available in Claude. Its code runs in Anthropic's cloud by default. You can also let it run code on your own computer, which needs an Apple silicon Mac or a Windows PC with an Intel or AMD chip. That code runs in a separate virtual machine with up to 4 processor cores and 8 GB of memory. For bigger jobs, connect a Linux server, lab machine or cluster by running one command on it. You must connect it again in each new chat. On Team and Enterprise, an owner turns these options on, and remote machines are not open to every Enterprise organization yet.",
      source: "Anthropic (anthropic.com/news/claude-science-ai-workbench, changelog note 'Edit December 3, 2026'); Claude docs (claude.com/docs/claude-science-in-claude/your-own-compute.md and whats-different-in-claude.md) -- fetched 2026-12-07",
      date: "2026-12-03",
    },
    {
      description: "The Claude Science desktop app is ending, so move your work. You can use an installed copy until December 16, 2026 on Pro, Max, Ultra and Team plans, or January 8, 2027 on Enterprise. It can no longer be downloaded or reinstalled. Claude Science continues inside Claude as plugins. To move, open claude.ai/move-claude-science on the computer where you used the app and choose your projects. Copies are uploaded and the originals stay put. You can do this even after access ends. In Claude, code runs in the cloud by default, and you start the Reviewer yourself. Team and Enterprise owners may need to turn things on first. Anthropic's changelog dates the move to Dec 2 and says it reaches Pro, Max and Ultra first, with Team and Enterprise to follow.",
      source: "Claude docs (claude.com/docs/claude-science/migration-faq and claude-science-in-claude/whats-different-in-claude, sitemap lastmod 2026-12-02); claude.com/product/claude-science -- fetched 2026-12-03. Claude changelog (claude.com/changelog/claude-science-moving-into-claude, Dec 2, 2026) -- fetched 2026-12-07",
      date: "2026-12-02",
    },
    {
      description: "AI for Science grew to funders and institutions (2026-10-28). Anthropic named 20 foundations, institutions and research groups that will get or share Claude credits. They include the US National Science Foundation, the Simons and Sloan foundations, EMBL, the Francis Crick Institute and the Wellcome Sanger Institute. Single researchers can still apply on their own. Anthropic's help page offers up to $20,000 in API credits for six months and says applications are reviewed on the first Monday of each month. Those credits are for the API only, not for the Claude web app.",
      source: "Anthropic (anthropic.com/news/ai-for-science-expands-foundations-research-institutions, JSON-LD 2026-10-28); support.claude.com/en/articles/11199177 -- fetched 2026-12-03",
      date: "2026-10-28",
    },
    {
      description: "Verified life science teams can get fewer biology blocks (2026-09-17). Anthropic opened the Life Sciences Verification Program in beta for teams and institutions. Standard Use grants cover most biology work with Mythos, Opus and Sonnet models. High-risk Use grants are for one project and need extra checks. The grants work in Claude Science, where users can switch between them. Anthropic keeps the related data for 30 days to watch for misuse. At launch the program was not open to individual plans or through other cloud platforms.",
      source: "Anthropic (anthropic.com/news/life-sciences-verification-program, JSON-LD 2026-09-17) -- fetched 2026-12-03",
      date: "2026-09-17",
    },
    {
      description: "Research groups can get Claude Team seats for $0 (new pricing from 2026-08-27). On the Claude Team plan for scientists, standard seats are free and premium seats are $15 a month. The price lasts 12 months from sign-up. It is for verified academic and nonprofit groups of 1 to 25 people, led by a principal investigator. Space is limited, and Anthropic confirms the final price after it checks eligibility. Claude Science is on by default. Groups with no activity for 90 days may go back to standard Team pricing.",
      source: "Claude Help Center (support.claude.com/en/articles/16634237-claude-team-plan-for-scientists, modified 2026-10-30); claude.com/programs/team-plan-for-scientists -- fetched 2026-12-03",
      date: "2026-08-27",
    },
    {
      description: "THE MODEL HARDWARE STANDARD -- ANTHROPIC'S SECOND OPEN STANDARD, THIS TIME FOR PHYSICAL LAB EQUIPMENT (2026-08-27, vendor-primary): Anthropic opened a **research preview of the Model Hardware Standard (MHS)**, '**a shared specification for AI agents to safely operate physical devices**', to a first group of scientific research labs and advanced manufacturers. **What it does:** lets agents drive **multiple lab and manufacturing instruments in parallel** -- Anthropic names **microscopes, liquid handlers and robotic arms** -- for work ranging from routine drug-discovery experiments to **laser calibration on a quantum computer**. **The claimed win is integration time: what typically takes a lab weeks or months to set up drops to 'hours or minutes'**, because MHS replaces bespoke per-device integrations with a **standardized driver** exposing simple primitives (`read`, e.g. get temperature; `write`, e.g. set temperature) plus **standard-format discoverability** so devices and agents find each other across networks. The driver also supplies machine characteristics an agent cannot infer from code alone. Anthropic says agents can reason through each step, update parameters in real time, and **in some cases recover from hardware errors without intervention**. **THE STRATEGIC SHAPE IS THE SAME PLAY AS MCP, AND THAT IS THE POINT: MHS is explicitly model-agnostic, works with any device that has a programmable interface, and any agent harness can reach it over standard protocols including the Model Context Protocol.** Anthropic is again defining the interoperability layer rather than a Claude-only feature. **Origin: a collaboration with HHMI Janelia Research Campus.** **STATUS CAVEATS THAT MATTER -- it is an early version, access is application-gated, partners are being recruited specifically to co-develop safety evaluations and best practices for AI operating physical equipment, and it is NOT open source yet ('ahead of making the standard open source').** Nothing here is generally available, and no pricing exists.",
      source: "Anthropic (anthropic.com/news/model-hardware-standard-research-preview, on-page 'Aug 27, 2026') -- fetched 2026-08-28 via curl with browser UA",
      date: "2026-08-27",
    },
    {
      description: "LAUNCH (2026-06-30): Claude Science shipped in beta for Claude Pro, Max, Team, and Enterprise users -- an AI workbench pairing a generalist coordinating agent with 60+ curated skills/connectors for genomics, single-cell analysis, proteomics, structural biology, and cheminformatics, plus auditable output history. Anthropic simultaneously announced up to 50 'AI for Science' grants of up to $30,000 in credits (applications through July 15, awards by July 31) and said it will use the product internally for drug-discovery research into rare/neglected diseases. MIT Technology Review called it Anthropic's 'newest flagship product'",
      source: "Anthropic (anthropic.com/news/claude-science-ai-workbench), MIT Technology Review (2026-06-30), STAT News",
      date: "2026-06-30",
    },
  ],
  bestFor: "Biology, chemistry and clinical research teams on a paid Claude plan, plus academic and nonprofit labs that qualify for the $0 Team seats for scientists.",
  notFor: "Anyone who needs clinical or diagnostic software, labs that depend on Modal (no plugin in Claude yet), or people without a paid Claude plan.",
  verdict: "Claude Science is a good research helper with a strong record-keeping habit: each figure and table keeps the code that made it. It costs nothing extra on paid Claude plans, and verified academic labs can get standard Team seats for $0. The big change is where it lives. The desktop app ended on December 16, 2026 for most plans and ends on January 8, 2027 for Enterprise, and the work now happens in Claude. If you used the app, add your projects at claude.ai/move-claude-science and check what does not carry over, such as SSH settings and Modal connections. It is still a beta, so an expert must check its results before they are used in research.",

  lastReviewedDate: "2026-12-17",
  dataSources: [
    { name: "Claude: Making Claude Science easier to use and share (2026-12-15)", url: "https://claude.com/resources/articles/claude-science-easier-to-use-and-share", dateAccessed: "2026-12-17" },
    { name: "Claude docs: Claude Science desktop app changelog -- notice that access ended on December 16, 2026", url: "https://claude.com/docs/claude-science/changelog", dateAccessed: "2026-12-17" },
    { name: "Claude docs: Claude Science migration FAQ -- app access ended 2026-12-16, Enterprise 2027-01-08, HIPAA cut-off 2027-03-31", url: "https://claude.com/docs/claude-science/migration-faq.md", dateAccessed: "2026-12-17" },
    { name: "Claude docs: Your own compute in Claude Science in Claude", url: "https://claude.com/docs/claude-science-in-claude/your-own-compute", dateAccessed: "2026-12-07" },
    { name: "Claude changelog: Access to Claude Science is moving into Claude (Dec 2, 2026)", url: "https://claude.com/changelog/claude-science-moving-into-claude", dateAccessed: "2026-12-07" },
    { name: "Anthropic: Claude Science, an AI workbench for scientists (edited 2026-12-03: now available in Claude)", url: "https://www.anthropic.com/news/claude-science-ai-workbench", dateAccessed: "2026-12-07" },
    { name: "Claude docs: How Claude Science in Claude compares with the desktop app (SSH hosts reconnect over HTTPS; Modal plugin coming soon)", url: "https://claude.com/docs/claude-science-in-claude/whats-different-in-claude", dateAccessed: "2026-12-07" },
    { name: "Claude docs: Claude Science desktop app changelog (newest 0.1.76, 2026-12-01)", url: "https://claude.com/docs/claude-science/changelog", dateAccessed: "2026-12-07" },
    { name: "Claude: Claude Science (beta) product page", url: "https://claude.com/product/claude-science", dateAccessed: "2026-12-03" },
    { name: "Claude docs: Claude Science migration FAQ -- app ends 2026-12-16, Enterprise 2027-01-08", url: "https://claude.com/docs/claude-science/migration-faq", dateAccessed: "2026-12-03" },
    { name: "Claude docs: Claude Science in Claude", url: "https://claude.com/docs/claude-science-in-claude/overview", dateAccessed: "2026-12-03" },
    { name: "Claude docs: How Claude Science in Claude compares with the desktop app", url: "https://claude.com/docs/claude-science-in-claude/whats-different-in-claude", dateAccessed: "2026-12-03" },
    { name: "Claude docs: Claude Science desktop app changelog (0.1.76, 2026-12-01)", url: "https://claude.com/docs/claude-science/changelog", dateAccessed: "2026-12-03" },
    { name: "Claude Help Center: Claude Team plan for scientists (modified 2026-10-30)", url: "https://support.claude.com/en/articles/16634237-claude-team-plan-for-scientists", dateAccessed: "2026-12-03" },
    { name: "Claude Help Center: Anthropic's AI for Science Program", url: "https://support.claude.com/en/articles/11199177-anthropic-s-ai-for-science-program", dateAccessed: "2026-12-03" },
    { name: "Anthropic: AI for Science expands to foundations and institutions (2026-10-28)", url: "https://www.anthropic.com/news/ai-for-science-expands-foundations-research-institutions", dateAccessed: "2026-12-03" },
    { name: "Anthropic: Introducing the Life Sciences Verification Program (2026-09-17)", url: "https://www.anthropic.com/news/life-sciences-verification-program", dateAccessed: "2026-12-03" },
    { name: "Claude pricing: Pro $20 a month; Claude Science on paid plans", url: "https://claude.com/pricing", dateAccessed: "2026-12-03" },
    { name: "Anthropic: Model Hardware Standard research preview (2026-08-27)", url: "https://www.anthropic.com/news/model-hardware-standard-research-preview", dateAccessed: "2026-08-28" },
    { name: "Anthropic: Claude Science -- an AI workbench for scientists (2026-06-30)", url: "https://www.anthropic.com/news/claude-science-ai-workbench", dateAccessed: "2026-07-05" },
    { name: "MIT Technology Review: Claude Science is Anthropic's newest flagship product", url: "https://www.technologyreview.com/2026/06/30/1139987/claude-science-is-anthropics-newest-flagship-product/", dateAccessed: "2026-07-05" },
    { name: "STAT News: Anthropic releases Claude Science", url: "https://www.statnews.com/2026/06/30/anthropic-release-claude-science-ceo-dario-amodei/", dateAccessed: "2026-07-05" },
  ],
  affiliateUrl: "https://claude.ai",
  status: "active",
  metaTitle: "Claude Science Review 2026: Desktop App Ended Dec 16",
  metaDescription: "Claude Science review. Anthropic's research tool now runs inside Claude. The desktop app ended Dec 16, 2026 (Jan 8, 2027 on Enterprise). How to move your work.",
};
