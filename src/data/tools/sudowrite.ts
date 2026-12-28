import { ToolReview } from "@/lib/types";

export const sudowrite: ToolReview = {
  slug: "sudowrite",
  name: "Sudowrite",
  tagline: "**On 2026-12-08 Sudowrite gave every plan more credits and added a new Max plan with 6,000,000 credits a month for $75 a month billed yearly.** It is an AI writing assistant built for fiction authors, with its own fiction models, Muse and Ballad.",
  category: "ai-writing-tools",
  url: "https://www.sudowrite.com",

  scores: {
    easeOfUse: 7,
    outputQuality: 8,
    value: 6,
    features: 8,
    overall: 7.3,
  },

  hasFreeTier: false,
  pricing: [
    {
      plan: "Hobby & Student (verified 2026-12-28)",
      price: "$10",
      period: "month billed yearly ($120 a year), or $19 month to month",
      features: [
        "300,000 credits/month (up from 225,000 on 2026-12-08)",
        "No credit rollover",
        "Write, Rewrite, Describe and Expand with story intelligence",
        "Muse & Ballad (Sudowrite's fiction models) plus 30+ other models",
        "Style matching and series continuity",
      ],
    },
    {
      plan: "Professional (verified 2026-12-28)",
      price: "$22",
      period: "month billed yearly ($264 a year), or $29 month to month",
      features: [
        "1,500,000 credits/month (up from 1,000,000 on 2026-12-08)",
        "Unused credits roll over for up to 6 months (new on 2026-12-08)",
        "Everything in Hobby & Student",
        "Feedback: developmental edits, line edits and beta reads",
      ],
    },
    {
      plan: "Max (new plan from 2026-12-08)",
      price: "$75",
      period: "month billed yearly ($900 a year), or $100 month to month",
      features: [
        "6,000,000 credits/month",
        "Unused credits roll over for up to 12 months",
        "Feedback: developmental edits, line edits and beta reads",
        "Replaces the old Max plan, which this page listed in October at $44 a month with 2,000,000 credits; existing Max subscribers keep it as Max (Legacy) with 3,000,000 credits a month",
      ],
    },
  ],

  pros: [
    "Purpose-built for fiction -- understands story structure, characters, and prose in a way ChatGPT doesn't",
    "Story Bible feature keeps characters, settings, and plot points consistent across your novel",
    "Describe and Expand tools generate prose that actually sounds like creative writing, not corporate blog posts",
    "Canvas view gives a visual overview of your story structure that's genuinely useful for plotting",
    "Chat with Fast and Smart modes now works in the iOS and Android apps, and threads sync with the web (2026-12-17)",
    "Style Guide (2026-12-08) holds up to 3,500 words of style rules and prose samples per style, and it now shapes Rewrite as well as Write and Draft",
  ],
  cons: [
    "No free plan, only a free trial with no credit card. The entry plan is $10 a month billed yearly, or $19 month to month",
    "Allowances are credits rather than words (300,000 a month on the cheapest plan), so it is hard to predict how far a plan goes",
    "Chat now always spends credits. The Fast and Smart modes added on 2026-12-08 replaced Chat Only, which did not use credits. Sudowrite says a 2026-12-17 update cut Chat credit costs by 15%",
    "The new Max plan costs $75 a month billed yearly ($100 month to month), against the $44 a month this page listed for the old Max in October, although it triples the credits",
    "Output quality varies wildly -- sometimes brilliant, sometimes generic fantasy prose",
    "Learning curve to get the most out of all the specialized tools",
  ],
  knownIssues: [
    {
      description: "Chat comes to the mobile apps and costs fewer credits (vendor-primary): On 2026-12-17 Sudowrite added its new Chat to the iOS and Android apps. You can pick Fast or Smart mode there, and Chat can edit your documents from the phone for the first time. Chat threads now sync between web and mobile, so you can start on a laptop and carry on from your phone. Custom Instructions apply everywhere. Sudowrite says the same update cut Chat credit costs by 15% in both modes, made replies about 2.5 seconds faster on average and made Chat up to 20% less likely to fail a task. Plans and prices are unchanged since the 2026-12-08 update.",
      source: "Sudowrite changelog, 'Your Chat Threads Now on Mobile (plus Efficiency Improvements)' (feedback.sudowrite.com/changelog, dated Dec 17, 2026); sudowrite.com/pricing -- fetched 2026-12-28",
      date: "2026-12-17",
    },
    {
      description: "More credits on every plan, and a new Max plan (vendor-primary): On 2026-12-08 Sudowrite made what it calls the first change to its plans in three years. Prices did not change for Hobby & Student or Professional. Hobby & Student now gets 300,000 credits a month, up from 225,000, for $19 monthly or $120 a year. Professional gets 1,500,000, up from 1,000,000, for $29 monthly or $264 a year. Its unused credits now roll over for up to 6 months. A new Max plan gives 6,000,000 credits a month with 12 months of rollover, for $100 monthly or $900 a year. Current Max subscribers become Max (Legacy) with 3,000,000 credits. The new credits arrive at each subscriber's next monthly refresh.",
      source: "Sudowrite changelog, 'Plan Updates: More Credits for All!' (feedback.sudowrite.com/changelog, dated Dec 8, 2026); sudowrite.com/pricing -- fetched 2026-12-09",
      date: "2026-12-08",
    },
    {
      description: "Chat modes now spend credits, and Style Guide arrives (vendor-primary): Also on 2026-12-08, Chat got two new modes, Fast and Smart. Both can edit your manuscript, and both use credits. They replace the Allow Edits and Chat Only modes, and Chat Only did not use credits. Sudowrite says Fast uses about 75% fewer credits than Allow Edits, and Smart is 28% more accurate. A new Style Guide tool holds up to 3,500 words of instructions per style. Earlier updates added images in Chat and an Images library (2026-11-06) and the Claude Fable 5.2 model (2026-12-01). The 2026-12-09 roundup adds book cover generation.",
      source: "Sudowrite changelog (feedback.sudowrite.com/changelog): entries dated Nov 6, Dec 1, Dec 8 and Dec 9, 2026 -- fetched 2026-12-09",
      date: "2026-12-08",
    },
    {
      description: "PRICING CHECK (2026-10-19): sudowrite.com/pricing still lists Hobby & Student $10, Professional $22 and Max $44 per month, with a yearly toggle advertised as 'up to 50% off'. Allowances are now **credits, not words**: 225,000 / 1,000,000 (struck through from 450,000, labelled '2x as much!') / 2,000,000 per month, and Max credits roll over for 12 months. Every plan has a free trial with no credit card, and all plans include Sudowrite's own fiction models Muse and Ballad plus '30+ industry-leading models'. Max adds developmental edits, line edits and beta reads.",
      source: "sudowrite.com/pricing",
      date: "2026-10-19",
    },
    {
      description: "Word credits get consumed faster than expected because regenerations and edits all count against the limit",
      source: "Reddit r/writing",
      date: "2026-03",
    },
    {
      description: "Story Bible sometimes loses context in very long manuscripts (80K+ words), leading to character inconsistencies",
      source: "Reddit r/sudowrite",
      date: "2026-01",
    },
    {
      description: "Some authors report the AI defaulting to YA fantasy tropes regardless of genre settings",
      source: "Reddit r/sudowrite",
      date: "2025-12",
    },
  ],
  bestFor: "Fiction writers who want an AI co-pilot that understands narrative, not just grammar. Particularly useful for NaNoWriMo participants and indie authors.",
  notFor: "Non-fiction writers, copywriters, or anyone looking for general-purpose writing help. This is a specialized tool for storytelling.",
  verdict: "Sudowrite is the best AI tool built specifically for fiction writers, and it shows. The story-aware features like Story Bible and structured brainstorming set it apart from generic LLMs. The December 2026 plan update raised the credits on every plan, but Chat now spends credits too, so heavy users can still run through a month's allowance quickly. It's a solid co-pilot for drafting and brainstorming, not a replacement for actually writing your novel.",

  lastReviewedDate: "2026-12-28",
  dataSources: [
    { name: "Sudowrite changelog: Your Chat Threads Now on Mobile (Dec 17, 2026)", url: "https://feedback.sudowrite.com/changelog/your-chat-threads-now-on-mobile-plus-efficiency-improvements", dateAccessed: "2026-12-28" },
    { name: "Sudowrite changelog: Plan Updates (Dec 8, 2026) -- $19 monthly or $120 yearly, $29 or $264, $100 or $900", url: "https://feedback.sudowrite.com/changelog/plan-updates-more-credits-for-all-plus-rollover-for-pro", dateAccessed: "2026-12-28" },
    { name: "Sudowrite pricing -- Hobby & Student $10, Professional $22, Max $75 a month billed yearly; 300,000 / 1,500,000 / 6,000,000 credits", url: "https://sudowrite.com/pricing", dateAccessed: "2026-12-28" },
    { name: "Sudowrite changelog -- Chat on mobile (Dec 17, 2026); Plan Updates, Chat Fast and Smart modes, Style Guide (Dec 8, 2026); Fall Update roundup (Dec 9, 2026); Dec 1 and Nov 6 updates", url: "https://feedback.sudowrite.com/changelog/", dateAccessed: "2026-12-28" },
    { name: "Sudowrite official site ($10/month after free trial, no credit card needed)", url: "https://sudowrite.com/", dateAccessed: "2026-12-28" },
    { name: "Sudowrite pricing", url: "https://www.sudowrite.com/pricing", dateAccessed: "2026-10-19" },
    { name: "Sudowrite official site", dateAccessed: "2026-04-02" },
    { name: "Reddit r/sudowrite", dateAccessed: "2026-04-02" },
    { name: "Reddit r/writing", dateAccessed: "2026-04-02" },
    { name: "G2 Reviews", dateAccessed: "2026-04-02" },
  ],
  affiliateUrl: "https://www.sudowrite.com",
  status: "active",
  metaTitle: "Sudowrite Review 2026: Best AI for Fiction Writers?",
  metaDescription: "Sudowrite review for fiction writers, December 2026. More credits on every plan; $10, $22 or $75 a month billed yearly. Story Bible, Style Guide, verdict.",
};
