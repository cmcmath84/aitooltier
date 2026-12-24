import { ToolReview } from "@/lib/types";

export const juliusAi: ToolReview = {
  slug: "julius-ai",
  name: "Julius AI",
  tagline: "Chat with your data files: upload a spreadsheet, ask questions in plain English, and get charts and answers. **Julius now calls itself 'Your AI Workspace' and also makes decks, reports, websites, images and video. Paid plans start at Plus for $20, Pro for $45 and Business for $450 a month on credits, and the old Max plan is now a bigger credit level inside Pro.**",
  category: "ai-data-analytics",
  url: "https://julius.ai",

  scores: {
    easeOfUse: 9,
    outputQuality: 7,
    value: 8,
    features: 6,
    overall: 7.5,
  },

  hasFreeTier: true,
  pricing: [
    {
      plan: "Free (verified 2026-12-24)",
      price: "$0",
      features: [
        "Free daily credits",
        "Julius Lite models",
        "Create presentations, reports, websites, images and video (limited)",
        "Google Drive, OneDrive and SharePoint connectors",
        "Scheduled runs: 3",
      ],
    },
    {
      plan: "Plus (verified 2026-12-24)",
      price: "$20",
      period: "month ($16/month billed yearly)",
      features: [
        "2,000 credits per month (24,000 per year on annual) plus 100 daily refresh credits",
        "Frontier models named on the page: GPT-6.1 Sol and Claude Opus 5.5",
        "16 GB of RAM and 7-day file storage",
        "Publish websites on a custom Julius domain; browser and parallel agents for research",
        "Snowflake, BigQuery and Postgres data connectors",
      ],
    },
    {
      plan: "Pro (verified 2026-12-24; the old Max plan is now a credit level here)",
      price: "$45",
      period: "month ($37 billed yearly) for 5,000 credits; $200 ($166) for 25,000 credits; $500 ($416) for 70,000 credits",
      features: [
        "Credit picker on the card: 5,000, 25,000 or 70,000 credits a month, plus 100 daily refresh credits",
        "GPT-6.1 Sol and Claude Opus 5.5",
        "32 GB of RAM, browser agents and unlimited parallel agents",
        "7-day file storage",
        "Priority email support",
      ],
    },
    {
      plan: "Business (verified 2026-12-24)",
      price: "$450",
      period: "month ($375 billed yearly) for 60,000 credits; the credit picker goes up to 850,000 credits at $5,000 ($4,166)",
      features: [
        "Other credit levels: 100,000 for $750 ($625), 200,000 for $1,400 ($1,166), 400,000 for $2,500 ($2,083)",
        "Invite teammates and collaborate; add up to 50 team members",
        "Postgres, BigQuery, Snowflake and more, with no table limit",
        "GPT-6.1 Sol and Claude Opus 5.5; 7-day file storage",
      ],
    },
    {
      plan: "Enterprise",
      price: "Custom",
      features: ["Unlimited credits", "All models, including the most powerful models", "Custom data connectors and permanent file storage", "SOC 2 Type II, SSO, user roles and permissions"],
    },
  ],

  pros: [
    "The lowest barrier to data analysis you'll find -- upload a CSV and start asking questions like you're texting a friend",
    "Visualizations are clean and actually presentable -- you can drop the charts directly into a deck, and the workspace now builds the deck too",
    "Handles messy data better than expected -- it can usually figure out what you mean even with inconsistent formatting",
    "Every paid plan now connects to Snowflake, BigQuery and Postgres, so you are no longer limited to uploading files",
    "Plus at $20/month ($16 annual) with GPT-6.1 Sol and Claude Opus 5.5 is reasonable next to enterprise analytics tools",
    "Works inside ChatGPT too: a vendor guide dated October 21, 2026 walks through the 'Julius: Excel & Data Analysis' plugin for cleaning workbooks and building charts in a ChatGPT chat",
  ],
  cons: [
    "Falls apart on complex multi-step analysis -- anything beyond basic aggregations and correlations gets unreliable",
    "The credit system makes cost unpredictable: 2,000 credits on Plus can disappear fast on heavy analysis or image and video generation, and the page does not publish per-action credit costs",
    "Can't handle very large datasets -- files over a few hundred thousand rows slow down or fail entirely",
    "The AI sometimes makes subtle calculation errors that are hard to catch if you don't verify the output",
    "The pivot to presentations, websites, images and video dilutes what was a focused data tool",
    "Plus, Pro and Business keep uploaded files for only 7 days; permanent file storage is listed for Enterprise only",
  ],
  knownIssues: [
    {
      description: "Max is now a credit level inside Pro, and the paid plans name newer models (pricing page checked 2026-12-07, vendor-primary): The pricing page now shows three paid cards: Plus, Pro and Business. Max no longer has its own card. Instead, Pro has a credit picker: 5,000 credits for $45 a month ($37 billed yearly), 25,000 for $200 ($166) and 70,000 for $500 ($416). Business runs from 60,000 credits at $450 ($375) up to 850,000 at $5,000 ($4,166). Plus, Pro and Business now list GPT-6.1 Sol and Claude Opus 5.5, where Plus used to list GPT-5.6 and Claude Sonnet 5. Files on those three plans are kept for 7 days. Permanent storage is now listed for Enterprise only. Julius gives no date for the change.",
      source: "Julius AI pricing page (julius.ai/pricing) -- Firecrawl render and curl copy with the plan data, fetched 2026-12-07",
      date: "2026-12-07",
    },
    {
      description: "PLAN LADDER AND POSITIONING RE-VERIFIED (2026-10-05, vendor-primary): julius.ai/pricing now presents Julius as 'Your AI Workspace' ('Analyze data and research, create presentations and reports, build websites, and generate images and video') with Free ($0, free daily credits, Julius Lite models, Google Drive/OneDrive/SharePoint connectors, 3 scheduled runs), Plus ($20/month or $16 yearly; 2,000 credits/month, 1 seat, GPT-5.6 and Claude Sonnet 5, Snowflake/BigQuery/Postgres connectors), Pro ($45 or $37 yearly; 5,000 credits, all models including Claude Fable 5, expanded context), Max ($200 or $166 yearly; 25,000 credits, most powerful models, early access, permanent file storage), Business ($450 or $375 yearly; 60,000 credits, up to 50 members, unlimited custom agents and scheduled runs, audit logs) and Enterprise (unlimited credits, custom connectors, SOC 2 Type II, SSO). The Essential tier this page listed in March 2026 is gone; Plus takes its $20 slot. One oddity on the vendor page: the Business card says 'Everything in Ultra, plus' although no Ultra plan is listed -- treated as a vendor typo. Hands-on quality notes from March were not re-tested.",
      source: "Julius AI pricing page (julius.ai/pricing) -- fetched 2026-10-05 via curl with browser UA",
      date: "2026-10-05",
    },
    {
      description:
        "Pivot table-style analyses occasionally produce incorrect totals when data contains blank rows",
      source: "Reddit r/analytics",
      date: "2026-02",
    },
    {
      description:
        "Chart exports sometimes lose formatting or truncate axis labels on complex visualizations",
      source: "Julius AI Discord",
      date: "2026-03",
    },
  ],
  bestFor:
    "Non-technical people who need to quickly analyze spreadsheets or a warehouse table and turn the result into charts, a report or a deck without learning SQL or Python.",
  notFor:
    "Data teams needing repeatable, auditable analysis pipelines, or anyone who wants predictable per-seat pricing rather than a monthly credit budget.",
  verdict:
    "Julius AI is the tool you wish existed when your boss asks you to 'pull some insights' from a spreadsheet and you don't know pandas from Excel VLOOKUP. The 2026 version adds warehouse connectors on every paid plan and a credit-based ladder that starts at $20 a month, plus a growing pile of presentation, website and media features. For quick, one-off analysis of small-to-medium datasets it's genuinely useful. But don't trust it blindly -- always sanity-check the numbers, watch the credit meter, and don't expect it to replace a real analytics workflow.",

  lastReviewedDate: "2026-12-24",
  dataSources: [
    { name: "Julius AI pricing page -- rechecked, unchanged: Plus $20/$16, Pro $45/$37 with credit levels to $500/$416, Business $450/$375 with credit levels to $5,000/$4,166; GPT-6.1 Sol and Claude Opus 5.5", url: "https://julius.ai/pricing", dateAccessed: "2026-12-24" },
    { name: "Julius AI homepage (title: AI Tools for Excel, Presentations, Websites and More | Julius AI)", url: "https://julius.ai/", dateAccessed: "2026-12-24" },
    { name: "Julius AI pricing page -- Plus $20/$16, Pro $45/$37 with credit levels to $500/$416, Business $450/$375 with credit levels to $5,000/$4,166, Enterprise; GPT-6.1 Sol and Claude Opus 5.5 (fetched 2026-12-07)", url: "https://julius.ai/pricing", dateAccessed: "2026-12-07" },
    { name: "Julius AI homepage", url: "https://julius.ai/", dateAccessed: "2026-12-07" },
    { name: "Julius AI: How to Use ChatGPT for Excel Analysis with Julius (2026-10-21)", url: "https://julius.ai/articles/chatgpt-excel-analysis", dateAccessed: "2026-12-07" },
    { name: "Julius AI blog index", url: "https://julius.ai/blog", dateAccessed: "2026-12-07" },
    { name: "Julius AI pricing page -- Free, Plus $20/$16, Pro $45/$37, Max $200/$166, Business $450/$375, Enterprise; credits, models and connectors per plan (fetched 2026-10-05)", url: "https://julius.ai/pricing", dateAccessed: "2026-10-05" },
    { name: "Julius AI official site", dateAccessed: "2026-03-27" },
    { name: "Reddit r/analytics", dateAccessed: "2026-03-27" },
    { name: "Product Hunt reviews", dateAccessed: "2026-03-27" },
  ],
  affiliateUrl: "https://julius.ai",
  status: "active",
  metaTitle: "Julius AI Review 2026: Plus $20, Pro $45, Business $450",
  metaDescription:
    "Julius AI review, December 2026: ask data questions in plain English, get charts and decks. Plus $20, Pro $45 to $500, Business from $450 a month on credits.",
};
