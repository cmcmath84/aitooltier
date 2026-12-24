import { ToolReview } from "@/lib/types";

export const beautifulAi: ToolReview = {
  slug: "beautiful-ai",
  name: "Beautiful.ai",
  tagline: "**Since December 1, new users can make 50 free slides with Pro features and no credit card, but only by signing up through the ChatGPT or Claude connector.** Beautiful.ai is an AI presentation builder that auto-formats slides as you add content. Pro costs $14.50 a month billed yearly or $45 monthly.",
  category: "ai-presentation-tools",
  url: "https://www.beautiful.ai",

  scores: {
    easeOfUse: 8,
    outputQuality: 7,
    value: 5,
    features: 7,
    overall: 6.8,
  },

  hasFreeTier: true,
  pricing: [
    {
      plan: "Free (via ChatGPT or Claude)",
      price: "$0",
      features: ["50 free slides with Pro features, no credit card", "Only when you sign up through the ChatGPT or Claude connector", "Includes AI generation, editable exports, analytics and no watermarks", "After 50 slides you must upgrade to make more slides or keep using AI generation", "You can still edit, share and manage what you already made"],
    },
    {
      plan: "Pro",
      price: "$14.50",
      period: "month (billed annually)",
      features: ["Individuals", "Unlimited AI content generation", "300+ Smart Slide layouts", "PowerPoint import and export", "Custom branding and theme builder", "14-day free trial (credit card required)", "Students with a valid .edu email get a year free"],
    },
    {
      plan: "Pro (Monthly)",
      price: "$45",
      period: "month",
      features: ["Everything in Pro, billed monthly", "Pitched for one-off projects", "Monthly subscriptions are non-refundable"],
    },
    {
      plan: "Team",
      price: "$40",
      period: "user/month (billed annually); $50 billed monthly",
      features: ["2 to 20 seats", "Real-time collaborative editing", "Centralized slide and template library, shared assets", "Live data linking, viewer and slide analytics", "Presentations in 100+ languages", "Small teams can also ask sales about a flat-rate SMB plan"],
    },
    {
      plan: "Enterprise",
      price: "Custom",
      features: ["SSO, user provisioning (SCIM), advanced permissions, audit logs", "Configurable brand guardrails", "SOC 2 Type II, GDPR, CCPA, PCI", "Dedicated onboarding and priority support"],
    },
  ],

  pros: [
    "Smart formatting actually works -- slides snap into clean layouts as you type, saving real time",
    "Template library is strong and the designs look modern, not like stock PowerPoint themes",
    "PowerPoint import/export means you're not locked in -- you can bring existing decks over",
    "Viewer analytics let you see who opened your deck and which slides they spent time on",
  ],
  cons: [
    "The only free option is 50 slides through the ChatGPT or Claude connector. On the website there is just a 14-day trial that needs a credit card, then you pay at least $14.50/mo on annual billing (or $45 monthly)",
    "Monthly pricing is absurd at $45/mo for a single user -- clearly designed to force annual commits",
    "PowerPoint exports can break formatting on complex slides -- fonts, images, and layouts shift",
    "Design output is starting to look dated compared to newer competitors like Gamma and Tome",
    "No public developer API was listed when we checked the integrations page on 2026-12-07. The ChatGPT and Claude connectors are the main way to build decks from outside the app, which limits other automation",
  ],
  knownIssues: [
    {
      description: "Beautiful.ai now has a free way in (2026-12-01). If you sign up through its ChatGPT or Claude connector, you get 50 free slides with Pro features. That includes AI generation, editable exports, analytics and no watermarks. No credit card is needed. After 50 slides you must upgrade to make more slides or to keep using AI generation. You can still edit, share and manage what you already made. The offer does not apply if you sign up on the website, where the 14-day trial still needs a credit card. Prices were checked again on December 24, 2026 and have not changed. Pro is $14.50 a month billed yearly or $45 monthly. Team is $40 a user billed yearly or $50 monthly.",
      source: "Beautiful.ai product updates (beautiful.ai/product-updates, 'December 1, 2026' entry) and pricing page (beautiful.ai/pricing, 'Try with 50 slides free, no credit card') -- fetched 2026-12-24",
      date: "2026-12-01",
    },
    {
      description: "Beautiful.ai now works inside ChatGPT, and its Claude connector was rebuilt (2026-11-20). On October 30, Beautiful.ai launched in ChatGPT. You can turn a conversation, project content or an uploaded PowerPoint into a deck, then revise it through chat. On November 13 the ChatGPT version gained access to Team Presentation Templates and Shared Slides. On November 20 a new Claude connector arrived, and users of the original connector were told to connect to the new version. It can create decks, revise slides through chat and work with existing presentations, using your team's Brand Kits. Correction: this page said the product changelog had no entries after September 29, 2026. That was wrong. The changelog has entries most weeks through December 1.",
      source: "Beautiful.ai product updates (beautiful.ai/product-updates, entries dated October 30, November 13 and November 20, 2026) -- fetched 2026-12-24",
      date: "2026-11-20",
    },
    {
      description: "PRICE CHECK -- PRO ANNUAL RISES TO $14.50 (verified 2026-10-15 on the live pricing page): 'Pro is $14.50 per month for individuals, billed annually. Teams of 2 to 20 pay $40 per user per month billed annually, or $50 billed monthly.' This page had listed Pro at $12 since April. The month-to-month Pro option is still $45 ('Our monthly option makes one-time projects a breeze'); an Enterprise tier (custom pricing, SSO, SOC 2 Type II) is now listed. At that time there was no free plan, only a 14-day trial of Pro or Team. Rechecked on the live page in December 2026, and all four prices were the same. An earlier version of this entry said the product changelog had no entries after Sep 29, 2026. It does have later entries; see the two entries above.",
      source: "Beautiful.ai pricing page (beautiful.ai/pricing, title 'Beautiful.ai Pricing and Plans') -- fetched 2026-10-15 and again 2026-12-07 via curl; product updates page (beautiful.ai/product-updates) fetched 2026-12-07",
      date: "2026-10-15",
    },
    {
      description: "Claude connector lets you make decks from outside the app (2026-07-29). Beautiful.ai says it is now a Verified Claude Connector. You can ask Claude for a deck in plain language or give it an outline. The deck is built on Smart Slides with your team's Brand Kit applied. It arrives as a normal Beautiful.ai presentation in the right folder, and you can export it to PDF or PPTX. To set it up in Claude, go to Customize, then Connectors, then Beautiful.ai, then Connect. Until 2026-12-07 this page said Beautiful.ai had no way to generate decks programmatically. The integrations page still lists no public developer API.",
      source: "Beautiful.ai blog (beautiful.ai/blog/beautiful-ai-claude-connector, JSON-LD datePublished 2026-07-29) and integrations page (beautiful.ai/integrations) -- fetched 2026-12-07",
      date: "2026-07-29",
    },
    {
      description: "Cancellation process is frustrating -- users report unexpected auto-renewals for a full year after free trial ends",
      source: "Trustpilot",
      date: "2026-02",
    },
    {
      description: "Customer support is hard to reach -- no phone support, slow email responses, some users report being ignored entirely",
      source: "Capterra Reviews",
      date: "2026-01",
    },
    {
      description: "PowerPoint exports lose formatting on slides with custom layouts -- font rendering and image placement break",
      source: "G2 Reviews",
      date: "2025-12",
    },
  ],
  bestFor: "Sales teams and consultants who make a lot of presentations and want them to look polished without hiring a designer. The analytics are a nice bonus for tracking prospect engagement.",
  notFor: "Casual users, students, or anyone who balks at paying $14.50-45/mo for a presentation tool. Google Slides and Canva's free tiers are better starting points.",
  verdict: "Beautiful.ai is a solid presentation tool if you make decks regularly and can commit to annual billing. The smart formatting genuinely saves time, and the templates look good. But the pricing is aggressive -- $45/mo on monthly billing is hard to justify when Canva and Gamma exist. The billing complaints on Trustpilot are a red flag worth noting before you hand over a credit card.",

  lastReviewedDate: "2026-12-24",
  dataSources: [
    { name: "Beautiful.ai pricing -- 50 free slides via ChatGPT or Claude; Pro $14.50/mo annual, $45 monthly; Team $40/user annual or $50 monthly (checked 2026-12-24)", url: "https://www.beautiful.ai/pricing", dateAccessed: "2026-12-24" },
    { name: "Beautiful.ai product updates (changelog; newest entry December 1, 2026)", url: "https://www.beautiful.ai/product-updates", dateAccessed: "2026-12-24" },
    { name: "Beautiful.ai official site (footer: Beautiful Slides, Inc.)", url: "https://www.beautiful.ai/", dateAccessed: "2026-12-24" },
    { name: "Beautiful.ai pricing -- Pro $14.50/mo annual, $45 monthly; Team $40/user annual or $50 monthly (rechecked 2026-12-07)", url: "https://www.beautiful.ai/pricing", dateAccessed: "2026-12-07" },
    { name: "Beautiful.ai product updates (changelog)", url: "https://www.beautiful.ai/product-updates", dateAccessed: "2026-12-07" },
    { name: "Beautiful.ai blog: Beautiful.ai x Claude Connector (2026-07-29)", url: "https://www.beautiful.ai/blog/beautiful-ai-claude-connector", dateAccessed: "2026-12-07" },
    { name: "Beautiful.ai integrations", url: "https://www.beautiful.ai/integrations", dateAccessed: "2026-12-07" },
    { name: "Beautiful.ai official site", dateAccessed: "2026-04-02" },
    { name: "Trustpilot reviews", dateAccessed: "2026-04-02" },
    { name: "Capterra reviews", dateAccessed: "2026-04-02" },
    { name: "G2 Reviews", dateAccessed: "2026-04-02" },
  ],
  affiliateUrl: "https://www.beautiful.ai",
  status: "active",
  metaTitle: "Beautiful.ai Review 2026: Smart Slides Worth the Price?",
  metaDescription: "Beautiful.ai review: smart auto-formatting slides. 50 free slides via ChatGPT or Claude, then Pro $14.50/mo billed annually or $45 monthly. Checked Dec 2026.",
};
