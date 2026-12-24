import { ToolReview } from "@/lib/types";

export const powerBi: ToolReview = {
  slug: "power-bi",
  name: "Power BI",
  tagline: "**Power BI's separate Copilot is being replaced by Microsoft Copilot. The default switch was due on December 18, 2026, and the old version retires on January 15, 2027.** Power BI turns company data into charts and dashboards. Pro costs $14 and Premium Per User costs $24 per user a month, paid yearly.",
  category: "ai-data-analytics",
  url: "https://powerbi.microsoft.com",

  scores: {
    easeOfUse: 6,
    outputQuality: 8,
    value: 7,
    features: 9,
    overall: 7.5,
  },

  hasFreeTier: true,
  pricing: [
    {
      plan: "Power BI Desktop / Fabric free account",
      price: "$0",
      features: ["Full desktop authoring app", "Local data analysis and report creation", "Included in the Microsoft Fabric free account", "Upgrade to Pro or Premium to share reports"],
    },
    {
      plan: "Power BI Pro",
      price: "$14",
      period: "user/month, paid yearly",
      features: ["Cloud sharing and collaboration", "Per-user license", "Was $10 on this page in March 2026"],
    },
    {
      plan: "Power BI Premium Per User",
      price: "$24",
      period: "user/month, paid yearly",
      features: ["Everything in Pro", "Advanced AI, dataflows and datamarts", "XMLA endpoint read/write", "Larger model memory limits", "Available as a $14 paid-yearly step-up add-on for Pro, Microsoft 365 E5 and Office 365 E5 licences"],
    },
    {
      plan: "Microsoft Fabric capacity (F SKUs)",
      price: "Capacity-based",
      period: "see Fabric pricing; annual purchase saves 40.5% over pay-as-you-go",
      features: ["Org-wide deployment on shared capacity", "Viewers consume Power BI content without per-user licences at F64 and above (and legacy P1 and above)", "Copilot in Fabric"],
    },
    {
      plan: "Microsoft Fabric F0 with on-demand billing (preview, 2026-11-23)",
      price: "Pay for use",
      period: "1x to 3x the pay-as-you-go rate",
      features: ["No upfront charge for compute capacity", "The multiplier depends on the billing category", "Admins can set spend limits over a rolling 24 hours"],
    },
  ],

  pros: [
    "The feature set is staggeringly deep -- DAX, Power Query, dataflows, paginated reports, and now Copilot AI on top of all of it",
    "Copilot natural language querying actually works for straightforward questions -- 'show me sales by region last quarter' returns a real chart",
    "Integration with the Microsoft ecosystem is seamless -- Excel, Teams, SharePoint, Azure all play nicely together",
    "The free Desktop version is legitimately powerful for individual analysts who don't need to share reports",
    "More people can ask questions in plain English: Microsoft is opening Fabric IQ in the Power BI service to people without a Copilot Premium license (preview, December 2026)",
  ],
  cons: [
    "Three things you may rely on are going away: standalone Power BI Copilot on January 15, 2027, Q&A on January 22, 2027 for iPhone and iPad dashboards and in February for the rest, and all R and Python visuals in May 2027, including ones in reports you already published",
    "The learning curve is brutal -- DAX alone takes months to get comfortable with, and the UI has layers of complexity",
    "Copilot features sit behind Premium Per User or Fabric capacity, and the per-user prices rose 40% on Pro ($10 to $14) and 20% on PPU ($20 to $24) -- the feature everyone wants costs the most, and it costs more than it did",
    "Performance degrades noticeably with large datasets (10M+ rows) unless you're on Premium capacity",
    "The web experience is clunky compared to Desktop -- publishing and managing reports online feels like an afterthought",
  ],
  knownIssues: [
    {
      description: "Microsoft previewed Power BI Desktop for Apps on December 15, 2026. You describe an app in chat, and an agent builds it from a semantic model you already have. You can publish it to a Pro workspace or one on Fabric capacity. You turn it on under Options, in Preview features. The December update also moved a deadline. The Q&A feature on dashboards in the Power BI app for iPhone and iPad now ends on January 22, 2027. The other Q&A features still end in February 2027. The next full feature update is due in February 2027.",
      source: "Microsoft Fabric Community, Power BI Updates Blog: Power BI December 2026 Feature Summary; Build apps from your semantic models with Power BI Desktop for Apps (Preview) (both 2026-12-15), fetched 2026-12-21",
      date: "2026-12-15",
    },
    {
      description: "Microsoft moved the Copilot switch to December 18. A Power BI blog post on December 7, 2026 says Microsoft Copilot will be on by default, and standalone Power BI Copilot off by default, starting December 18, 2026. The earlier date was December 8, and a Microsoft Learn page still showed that date on December 9. If an admin has already set either option, that choice stays. Standalone Power BI Copilot retires on January 15, 2027, together with Copilot inside workspace apps. Admins can turn the standalone version back on until then. Copilot inside reports is not affected. Microsoft is also opening the preview to people without a Copilot Premium license. The Approved for Copilot setting will retire too, on a date not yet announced. Update 2026-12-24: the December 18 switch was due but is still not confirmed. Microsoft's post still words it as upcoming, and the Learn page still shows December 8. No Power BI blog post has appeared since December 16.",
      source: "Microsoft Fabric Community, Power BI Updates Blog: Retiring standalone Power BI Copilot in favor of Microsoft Copilot (Preview) (dated December 7, 2026), read via Firecrawl 2026-12-09; Microsoft Learn: Microsoft Copilot in Power BI and Fabric (updated 2026-12-03), fetched 2026-12-09",
      date: "2026-12-07",
    },
    {
      description: "Fabric adds pay-for-use billing. On November 23, 2026, Microsoft previewed on-demand billing and a new F0 capacity for Fabric, the platform behind Power BI. F0 has no upfront charge for compute. You pay 1x to 3x the normal pay-as-you-go rate, depending on the type of work. Admins can set spending limits over a rolling 24-hour window. Power BI's own prices did not change: on December 3, 2026, Pro was still $14 and Premium Per User was still $24 per user a month, paid yearly.",
      source: "Microsoft Fabric Community: Fabric on-demand billing and zero-provisioned F0 capacity (2026-11-23); Microsoft Power BI pricing page (fetched 2026-12-03)",
      date: "2026-11-23",
    },
    {
      description: "Power BI's standalone Copilot is being replaced. On December 8, 2026, Microsoft Copilot will be turned on by default and standalone Power BI Copilot will be turned off by default. Admins can still change the setting. Microsoft plans to end support for the standalone version on the web, in Teams and in the mobile app by the end of January 2027. Copilot inside workspace apps will be removed in January 2027. Copilot inside reports stays. Users with only a Basic Copilot license will be able to ask questions about their Power BI data. Also in November, OneDrive and SharePoint integration became generally available. Update 2026-12-09: Microsoft moved the default switch to December 18 and set the retirement for January 15, 2027. See the entry above.",
      source: "Microsoft Fabric Community: Power BI November 2026 Feature Summary; Microsoft Learn: What's new in Power BI (November 2026 update), fetched 2026-12-03",
      date: "2026-11-17",
    },
    {
      description: "R and Python visuals stop working in May 2027. Microsoft announced on November 9, 2026 that it will remove the built-in R and Python visuals. They will stop working in all published reports, including older ones. Python scripts in Power Query that load data into tables are not affected. If your reports use these visuals, plan to rebuild them before May 2027.",
      source: "Microsoft Fabric Community: Announcing the retirement of R and Python visuals in Power BI (2026-11-09), fetched 2026-12-03",
      date: "2026-11-09",
    },
    {
      description: "PER-USER PRICES ARE $14 AND $24, NOT $10 AND $20, AND PREMIUM PER CAPACITY NOW LIVES UNDER MICROSOFT FABRIC (verified 2026-10-06, Microsoft pricing page): the Power BI pricing page lists **Power BI Pro at $14.00 user/month, paid yearly** and **Power BI Premium Per User at $24.00 user/month, paid yearly**, with a **$14.00 paid-yearly add-on** that steps Pro, Microsoft 365 E5 and Office 365 E5 users up to Premium Per User; the free tier is described as the **Microsoft Fabric free account** ('Upgrade to Pro or Premium to share reports') and Power BI Desktop remains a free download. **The $4,995 Premium Per Capacity row this page carried has no price on the page any more:** capacity is sold as Microsoft Fabric F SKUs ('Annual purchase, saving 40.5% over pay-as-you-go prices'), and the footnotes say consuming Power BI content without a paid per-user licence 'applies to Fabric SKUs F64 and above, and Power BI Premium per capacity SKUs P1 and above'; the comparison table lists Copilot in Fabric, advanced AI, advanced dataflows and datamarts and XMLA read/write among the paid-tier features. This page's March 2026 prices were the pre-increase figures; the $4 per-user rise is a 40% increase on Pro and 20% on PPU. Scores unchanged (value was already scored with Premium in mind), but the ten-person-team arithmetic now reads $140 per month on Pro, not $100.",
      source: "Microsoft (microsoft.com/en-us/power-platform/products/power-bi/pricing -- '$14.00 user/month, paid yearly', '$24.00 user/month, paid yearly', Fabric capacity footnotes) -- fetched 2026-10-06 via curl with browser UA",
      date: "2026-10-06",
    },
    {
      description: "Copilot occasionally generates incorrect DAX measures, especially with complex date hierarchies and many-to-many relationships",
      source: "Reddit r/PowerBI",
      date: "2026-03",
    },
    {
      description: "Scheduled refresh failures are common with on-premise data gateway connections, requiring manual intervention",
      source: "Microsoft Community Forum",
      date: "2026-02",
    },
  ],
  bestFor: "Enterprise teams already invested in the Microsoft stack who need serious BI capabilities. The Copilot integration makes it more accessible, but Power BI's real strength is still its depth for trained analysts.",
  notFor: "Teams that depend on R or Python visuals, which stop working in May 2027. Small teams or individuals who just want quick insights from a CSV. If you don't need enterprise features and Microsoft integration, tools like Tableau or even Google Sheets with Gemini are simpler starting points.",
  verdict: "Power BI is the most feature-complete BI platform on the market, and adding Copilot AI on top makes it even more powerful for users who know what they're doing. The natural language querying genuinely helps bridge the gap between analysts and business users. But let's be honest -- Power BI was complex before Copilot, and it's still complex. The AI doesn't magically flatten the learning curve; it just adds another layer on top. If your organization is already on Microsoft 365, Power BI is the obvious choice. If you're starting fresh, the total cost of ownership (licensing plus training time) is worth thinking hard about. Plan for three changes in 2027: standalone Power BI Copilot gives way to Microsoft Copilot on January 15, Q&A ends in January and February, and R and Python visuals stop working in May.",

  lastReviewedDate: "2026-12-24",
  dataSources: [
    { name: "Power BI Updates Blog index (newest post 2026-12-16; nothing about the December 18 switch)", url: "https://community.fabric.microsoft.com/category/fabricupdatesblogs/blog/fbc_pbiupdatesblog", dateAccessed: "2026-12-24" },
    { name: "Power BI Updates Blog: Power BI December 2026 Feature Summary (2026-12-15)", url: "https://community.fabric.microsoft.com/blog/fbc_pbiupdatesblog/power-bi-december-2026-feature-summary/5452242", dateAccessed: "2026-12-21" },
    { name: "Power BI Updates Blog: Power BI Desktop for Apps, preview (2026-12-15)", url: "https://community.fabric.microsoft.com/blog/fbc_pbiupdatesblog/build-apps-from-your-semantic-models-with-power-bi-desktop-for-apps-preview/5464415", dateAccessed: "2026-12-21" },
    { name: "Microsoft Learn: Standalone Copilot in Power BI (updated 2026-12-09; says it is retiring)", url: "https://learn.microsoft.com/en-us/power-bi/explore-reports/copilot-chat-with-data-standalone", dateAccessed: "2026-12-24" },
    { name: "Power BI Updates Blog: Retiring standalone Power BI Copilot in favor of Microsoft Copilot, preview (2026-12-07; defaults change December 18, retirement January 15, 2027)", url: "https://community.fabric.microsoft.com/blog/fbc_pbiupdatesblog/retiring-standalone-power-bi-copilot-in-favor-of-microsoft-copilot-preview/5454486", dateAccessed: "2026-12-24" },
    { name: "Microsoft Learn: Microsoft Copilot in Power BI and Fabric, preview (updated 2026-12-03; still lists December 8)", url: "https://learn.microsoft.com/en-us/fabric/iq/connectors/copilot-power-bi-fabric", dateAccessed: "2026-12-24" },
    { name: "Microsoft Learn: What's new in Power BI (November 2026 update)", url: "https://learn.microsoft.com/en-us/power-bi/fundamentals/whats-new", dateAccessed: "2026-12-21" },
    { name: "Microsoft Fabric Community: Power BI November 2026 Feature Summary", url: "https://community.fabric.microsoft.com/blog/fbc_pbiupdatesblog/power-bi-november-2026-feature-summary/5414287", dateAccessed: "2026-12-03" },
    { name: "Microsoft Learn: What's new in Power BI (November 2026 update)", url: "https://learn.microsoft.com/en-us/power-bi/fundamentals/whats-new", dateAccessed: "2026-12-03" },
    { name: "Microsoft Fabric Community: Fabric on-demand billing and F0 capacity, preview (2026-11-23)", url: "https://community.fabric.microsoft.com/blog/fbc_fabricupdatesblogs/fabric-on-demand-billing-and-zero-provisioned-f0-capacity-preview/5377585", dateAccessed: "2026-12-03" },
    { name: "Microsoft Fabric Community: Retirement of R and Python visuals in Power BI (2026-11-09)", url: "https://community.fabric.microsoft.com/blog/fbc_pbiupdatesblog/announcing-the-retirement-of-r-and-python-visuals-in-power-bi/5400748", dateAccessed: "2026-12-03" },
    { name: "Microsoft Power BI pricing -- Pro $14, Premium Per User $24 (paid yearly), Fabric capacity footnotes", url: "https://www.microsoft.com/en-us/microsoft-fabric/features/power-bi/pricing", dateAccessed: "2026-12-21" },
    { name: "Microsoft Power BI official site", dateAccessed: "2026-03-31" },
    { name: "Reddit r/PowerBI", dateAccessed: "2026-03-31" },
    { name: "G2 Reviews", dateAccessed: "2026-03-31" },
    { name: "Hands-on testing", dateAccessed: "2026-03-31" },
  ],
  affiliateUrl: "https://powerbi.microsoft.com",
  status: "active",
  metaTitle: "Power BI Review 2026: Pricing, Copilot and What Is Changing",
  metaDescription: "Power BI review. Pro costs $14 and Premium Per User $24 a month, paid yearly. Standalone Copilot retires January 15, 2027; R and Python visuals in May.",
};
