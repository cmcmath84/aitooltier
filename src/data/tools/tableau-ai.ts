import { ToolReview } from "@/lib/types";

export const tableauAi: ToolReview = {
  slug: "tableau-ai",
  name: "Tableau AI",
  tagline: "**Tableau's AI still sits in the premium tier. Cloud+ Edition and the Tableau+ Bundle (contact sales) now add Tableau Studio, a workspace Tableau introduced on Nov 17, 2026 where analysts build dashboards and Data Apps by chatting with Tableau Agent.** Standard ($15/$42/$75 per Viewer/Explorer/Creator) and Enterprise ($35/$70/$115) include Pulse and Data Apps but no agent.",
  category: "ai-data-analytics",
  url: "https://tableau.com",

  scores: {
    easeOfUse: 5,
    outputQuality: 9,
    value: 5,
    features: 9,
    overall: 7.0,
  },

  hasFreeTier: false,
  pricing: [
    {
      plan: "Standard Edition -- Viewer / Explorer / Creator",
      price: "$15 / $42 / $75",
      period: "user/month, billed annually",
      features: [
        "Tableau Cloud with up to 3 sites, Tableau Pulse, Tableau Data Apps, Tableau MCP and MCP Skills",
        "Creators get Tableau Desktop and Prep Builder",
        "Tableau Agent (the AI assistant) is not included in Standard",
      ],
    },
    {
      plan: "Enterprise Edition -- Viewer / Explorer / Creator",
      price: "$35 / $70 / $115",
      period: "user/month, billed annually",
      features: [
        "Everything in Standard plus Data Management and Advanced Management",
        "Up to 10 sites, eLearning; Private Connect and cross-region continuity as add-ons",
        "Tableau Agent still not included",
      ],
    },
    {
      plan: "Cloud+ Edition / Tableau+ Bundle",
      price: "Contact sales",
      features: [
        "Tableau Studio: build workbooks and Data Apps by chatting with Tableau Agent, guided by Tableau Skills",
        "Tableau Agent in dashboards, Pulse, Web Authoring, Prep and Catalog; Tableau Knowledge graphs",
        "Premier Success, up to 200 sites depending on capacity, Release Preview sites",
        "Tableau+ Bundle adds Tableau Next (agentic analytics on Agentforce 360) and Data 360 with 250K credits",
      ],
    },
    {
      plan: "Tableau Server+ Edition",
      price: "Contact sales",
      features: [
        "Self-managed Tableau Server with Tableau Studio, extra non-production environments and pre-built containers",
        "Premier Success included",
        "Tableau Agent in dashboards is in open beta on Server+ (as of 2026-10-29)",
      ],
    },
    {
      plan: "Tableau Next",
      price: "From $40",
      period: "user/month, billed annually",
      features: ["Tableau Agent, Tableau Semantics, native Slack integration", "Sold standalone or in the Tableau+ Bundle; Creator and Consumer licenses"],
    },
  ],

  pros: [
    "Visualization quality is still best-in-class -- nothing else produces dashboards this polished and interactive",
    "Tableau Pulse (metrics and digests) ships in every edition, including Standard, and Tableau MCP lets outside AI agents query Tableau content without the premium tier",
    "With Cloud+ or the Tableau+ Bundle, Tableau Agent works across Tableau Studio, authoring, Prep, Catalog, dashboards and Pulse, grounded in Tableau Knowledge graphs of your metadata and semantics",
    "Tableau Data Apps come with every Cloud edition: build a custom web app in Tableau Studio or with an outside agent such as Claude or ChatGPT over MCP, and it keeps Tableau's permissions and row-level security",
    "Handles massive datasets without breaking a sweat -- this is enterprise-grade infrastructure",
  ],
  cons: [
    "The learning curve is steep even with AI assistance -- this is not a tool you pick up in an afternoon",
    "Pricing is per-user and adds up quickly for teams -- a 10-person team on Creator is $750/month",
    "The AI is gated to the top tier: on Tableau Cloud, Tableau Agent and Tableau Studio are only in Cloud+ Edition or the Tableau+ Bundle, both contact-sales, so Standard ($75 Creator) and Enterprise ($115 Creator) buyers pay full price for analytics with no AI assistant",
    "Overlapping AI-era products (three Cloud editions, Server+, Tableau Next on Agentforce 360, and the Tableau+ Bundle) make it hard to tell what you are buying without a sales call",
  ],
  knownIssues: [
    {
      description: "Tableau Studio and Data Apps arrive, but Studio needs a premium tier (2026-11-17). Tableau calls Tableau Studio 'a new agentic workspace for vibe coding analytics'. Analysts chat with Tableau Agent to build views and dashboards, and built-in Tableau Skills steer the agent toward clearer charts. Studio is only in Cloud+ Edition, Server+ Edition and the Tableau+ Bundle. Tableau Data Apps, introduced on Nov 3, are custom web apps hosted on Tableau that keep its permissions. You can build them in Studio or with an outside agent such as Claude or ChatGPT through Tableau MCP. Data Apps are included in every Tableau Cloud edition. The Cloud+ site limit rose from 50 to up to 200 sites, depending on capacity. List prices did not change.",
      source: "Tableau blog (tableau.com/blog/what-is-tableau-studio, 'November 17, 2026'; tableau.com/blog/what-are-tableau-data-apps, 'November 3, 2026'); Tableau pricing (tableau.com/pricing, modified 2026-11-20) and Tableau Cloud pricing (tableau.com/pricing/cloud, modified 2026-11-18) -- fetched 2026-12-07 via Firecrawl",
      date: "2026-11-17",
    },
    {
      description: "Tableau Agent now answers questions inside dashboards (2026-10-29). Any user can ask a dashboard a question in plain language and get text, tables and charts back. Tableau says the answers use the field names, calculations and permissions already set up in Tableau, including row-level security. The feature is generally available for Tableau Cloud+ and Tableau+ customers and in open beta for Tableau Server+ customers. The Cloud pricing page now shows that Viewers can use Tableau Agent in dashboards and in Pulse, subject to edition limits. Standard and Enterprise editions still do not include Tableau Agent.",
      source: "Tableau blog (tableau.com/blog/tableau-agent-conversational-analytics-dashboards, 'October 29, 2026') and Tableau Cloud pricing (tableau.com/pricing/cloud) -- fetched 2026-12-07 via Firecrawl",
      date: "2026-10-29",
    },
    {
      description: "PRICING AND PACKAGING REFRESH -- AI MOVED TO CLOUD+ AND TABLEAU+; ENTERPRISE EDITION PRICED; ASK DATA AND EINSTEIN DISCOVERY NO LONGER ON THE PRICING PAGES (tableau.com/pricing and /pricing/cloud checked 2026-10-12, vendor-primary; this page was last reviewed 2026-03-27): **Standard Edition: Creator $75, Explorer $42, Viewer $15 per user/month billed annually** (unchanged from this page) with Tableau Cloud (3 sites), Pulse, Desktop, Prep Builder and Tableau MCP. **Enterprise Edition: Creator $115, Explorer $70, Viewer $35**, adding Data Management, Advanced Management, eLearning and 10 sites. **Cloud+ Edition (contact sales)** is where the AI lives: Tableau Knowledge, **Tableau Agent in Pulse, Authoring, Prep, Catalog and dashboards**, Premier Success and 50 sites. **Tableau+ Bundle (contact sales)** adds Tableau Next and Data 360 (250K credits). **Tableau Next** starts at $40 per user/month billed annually. No monthly plans exist; every deployment needs at least one Creator; capacity-based Viewer blocks are available on Cloud, compute-based (8-core) licensing on Server. **Corrections on this page:** the old pricing rows listed 'Ask Data' and 'Einstein Discovery' as included features -- neither appears anywhere on the current Tableau pricing pages, which name Tableau Agent and Pulse instead, so those claims were removed from pricing, pros and cons rather than carried forward unverified. Scores unchanged pending a hands-on check of Tableau Agent.",
      source: "Tableau pricing (tableau.com/pricing -- edition cards for Cloud, Server and Next) and Tableau Cloud pricing (tableau.com/pricing/cloud -- role-based prices, edition feature table, FAQ) -- fetched 2026-10-12 via Firecrawl (curl and WebFetch are blocked by Akamai)",
      date: "2026-10-12",
    },
    {
      description:
        "Ask Data sometimes generates incorrect visualizations when field names are similar (e.g., 'Revenue' vs 'Net Revenue')",
      source: "Tableau Community Forum",
      date: "2026-03",
    },
    {
      description:
        "Einstein Discovery predictions can be misleading when training data has significant class imbalance",
      source: "Reddit r/tableau",
      date: "2026-02",
    },
  ],
  bestFor:
    "Enterprise analytics teams who need production-grade dashboards and governed AI analytics at scale.",
  notFor:
    "Small teams or individuals looking for a quick, affordable way to analyze data with AI.",
  verdict:
    "Tableau with AI is the most powerful analytics tool you can buy -- and it knows it, based on the pricing. The AI features are promising, and Tableau Studio and Tableau Agent in dashboards are the clearest examples. But they only come with the contact-sales Cloud+, Server+ or Tableau+ tiers, and you're paying enterprise prices, dealing with enterprise complexity, and navigating Salesforce's increasingly tangled product lineup. If your org already has Tableau, the AI additions are worth enabling. If you're starting from scratch, make sure you actually need this level of power.",

  lastReviewedDate: "2026-12-07",
  dataSources: [
    { name: "Tableau: Pricing -- Cloud, Server (incl. Server+) and Next editions", url: "https://www.tableau.com/pricing", dateAccessed: "2026-12-07" },
    { name: "Tableau: Tableau Cloud pricing -- role-based prices per edition, feature table, FAQ", url: "https://www.tableau.com/pricing/cloud", dateAccessed: "2026-12-07" },
    { name: "Tableau blog: What Is Tableau Studio? (2026-11-17)", url: "https://www.tableau.com/blog/what-is-tableau-studio", dateAccessed: "2026-12-07" },
    { name: "Tableau blog: Tableau Data Apps -- From Prompt to Trusted Agentic Analytics (2026-11-03)", url: "https://www.tableau.com/blog/what-are-tableau-data-apps", dateAccessed: "2026-12-07" },
    { name: "Tableau blog: Tableau Brings Conversational Analytics to Cloud and Server (2026-10-29)", url: "https://www.tableau.com/blog/tableau-agent-conversational-analytics-dashboards", dateAccessed: "2026-12-07" },
    { name: "Tableau blog: All Stories (post index)", url: "https://www.tableau.com/blog/all-stories", dateAccessed: "2026-12-07" },
    { name: "Tableau official site", dateAccessed: "2026-03-27" },
    { name: "Tableau Community Forum", dateAccessed: "2026-03-27" },
    { name: "Reddit r/tableau", dateAccessed: "2026-03-27" },
  ],
  affiliateUrl: "https://tableau.com",
  status: "active",
  metaTitle: "Tableau AI Review 2026: Studio and Agent Need Cloud+",
  metaDescription: "Tableau AI review: Tableau Studio and Agent need Cloud+ or Tableau+. Standard is $75/$42/$15 and Enterprise $115/$70/$35 per user a month, billed yearly.",
};
