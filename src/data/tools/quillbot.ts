import { ToolReview } from "@/lib/types";

export const quillbot: ToolReview = {
  slug: "quillbot",
  name: "QuillBot",
  tagline: "**Quillbot, a Learneo business, still lists Premium at $99.95 a year or $19.95 a month, but it is testing higher prices on some visitors.** It started as a paraphraser and grammar checker and now also bundles an AI humanizer, AI detector, AI chat and image tools.",
  category: "ai-writing-tools",
  url: "https://quillbot.com",

  scores: {
    easeOfUse: 9,
    outputQuality: 7,
    value: 8,
    features: 7,
    overall: 7.8,
  },

  hasFreeTier: true,
  pricing: [
    {
      plan: "Free",
      price: "$0",
      features: [
        "Paraphrase up to 125 words in 2 modes (Standard and Fluency)",
        "Basic grammar fixes",
        "Humanizer up to 125 words (limited usage)",
        "Summaries up to 1,200 words and limited AI Detector",
      ],
    },
    {
      plan: "Premium",
      price: "$19.95",
      period: "month (billed monthly; some visitors are shown $21.95 to $24.95)",
      features: [
        "Full paraphrasing in 9 built-in modes plus unlimited custom modes",
        "Advanced grammar recommendations and Tone insights",
        "Full Humanizer and AI Detector access",
        "Summaries up to 6,000 words",
        "Plagiarism checks up to 25,000 words/month",
        "Also sold quarterly ($39.95) and semi-annually ($79.95)",
      ],
    },
    {
      plan: "Premium (Annual)",
      price: "$8.33",
      period: "month (billed yearly)",
      features: [
        "All Premium features",
        "Billed $99.95/year (some visitors are shown $109.95 to $149.95)",
        "2-year plan: $159.95 ($6.66/mo)",
      ],
    },
    {
      plan: "Team",
      price: "Contact sales",
      features: [
        "Everything in Premium",
        "Usage metrics and user management dashboard",
        "Centralized billing and data controls",
        "Volume discount from 5 members",
      ],
    },
  ],

  pros: [
    "Dead simple to use -- paste text, pick a mode, click paraphrase",
    "Chrome extension and Word/Google Docs integrations make it easy to use where you already write",
    "Free tier is genuinely useful for light use, not just a teaser",
    "Annual pricing is still reasonable at $99.95/year ($8.33/mo), though it has doubled from the ~$50/year it used to be",
  ],
  cons: [
    "Paraphrased output can sound awkward or unnatural, especially in Creative/Formal modes",
    "125-word paraphrase limit (2 modes) on the free tier is tight -- you'll hit it constantly on anything longer than a paragraph",
    "Plagiarism checker is basic compared to Turnitin or Grammarly",
    "Heavy reliance on synonym swapping rather than true rewriting at times",
    "Prices are A/B tested, so you may be shown up to $24.95 a month or $149.95 a year for the same Premium plan",
  ],
  knownIssues: [
    {
      description: "Base prices unchanged, but the price tests now go higher: On December 28, 2026, the plan data in quillbot.com/premium still listed the same base prices: $19.95 a month, $39.95 a quarter, $79.95 for six months, $99.95 a year and $159.95 for two years. The page still carries test price sets. Monthly test prices are $21.95, $23.95 or $24.95. Yearly test prices are $109.95, $119.50, $119.95 or $149.95. The highest yearly test price we saw is $149.95, which works out to $12.50 a month. Some sets also raise the quarterly price to $43.95 or $47.95. One of our page loads showed $9.95 a month billed yearly and another showed $8.33. The free plan is still 125 words in 2 modes. The footer still reads 'Quillbot, a Learneo, Inc. business'.",
      source: "quillbot.com/premium (rendered twice via Firecrawl, plan data embedded in the page); QuillBot blog post list -- fetched 2026-12-28",
      date: "2026-12-28",
    },
    {
      description: "The price you see may not be the base price: On December 9, 2026, quillbot.com/premium still carried the same base prices: $19.95 a month, $39.95 a quarter, $79.95 for six months, $99.95 a year and $159.95 for two years. The page also holds several test price sets. They show monthly prices of $21.95, $23.95 or $24.95 and yearly prices of $109.95 ($9.16 a month) or $119.95. One of our page loads showed $9.16 a month and another showed $8.33. The free plan now lists 125 words in 2 paraphrasing modes, not the 100 words this page showed in October. The footer still reads 'Quillbot, a Learneo, Inc. business', and the site now spells the name Quillbot.",
      source: "quillbot.com/premium (rendered via Firecrawl, plan data embedded in the page) and quillbot.com -- fetched 2026-12-09",
      date: "2026-12-09",
    },
    {
      description: "PRICING CHECK (2026-10-19): quillbot.com/premium now lists Premium at **$8.33/month billed annually ($99.95/year)** -- double the $49.95/year ($4.17/mo) this page showed since April. The page's own plan data lists Monthly $19.95, Quarterly $39.95, Semi-Annual $79.95, Annual $99.95 and 2-Yearly $159.95; it also carries A/B price variants for the monthly plan ($21.95 and $23.95), so the monthly price you are shown may differ. The free plan is now 100 words in 2 paraphrasing modes (was 125 words / 3 modes) and adds a limited Humanizer and AI Detector. A Team plan (contact sales) adds usage metrics, user management and centralized billing.",
      source: "quillbot.com/premium",
      date: "2026-10-19",
    },
    {
      description: "Paraphraser sometimes produces grammatically incorrect output that the grammar checker doesn't catch",
      source: "Reddit r/QuillBot",
      date: "2026-02",
    },
    {
      description: "Chrome extension occasionally conflicts with Google Docs, causing lag or duplicate text",
      source: "Chrome Web Store reviews",
      date: "2026-01",
    },
    {
      description: "Some users report billing issues with annual plan auto-renewal being hard to cancel",
      source: "Trustpilot",
      date: "2025-12",
    },
  ],
  bestFor: "Students and non-native English speakers who need quick paraphrasing help and basic grammar checking, and who will pay annually -- the $19.95 month-to-month price is steep for what it is.",
  notFor: "Professional writers or editors who need high-quality rewriting -- the output often needs manual cleanup.",
  verdict: "QuillBot is the most popular paraphrasing tool for a reason: it's cheap, easy, and good enough for quick rewrites. But 'good enough' is the key phrase. The output regularly needs human editing, and power users will outgrow the free tier in minutes. If you just need to rephrase a few sentences for an email or assignment, it works great. If you need polished, publication-ready rewrites, you'll want something better.",

  lastReviewedDate: "2026-12-28",
  dataSources: [
    { name: "QuillBot Premium pricing", url: "https://quillbot.com/premium", dateAccessed: "2026-12-28" },
    { name: "QuillBot homepage", url: "https://quillbot.com/", dateAccessed: "2026-12-09" },
    { name: "QuillBot blog posts (WordPress API)", url: "https://quillbot.com/blog/wp-json/wp/v2/posts", dateAccessed: "2026-12-28" },
    { name: "QuillBot official site", dateAccessed: "2026-04-02" },
    { name: "Reddit r/QuillBot", dateAccessed: "2026-04-02" },
    { name: "Trustpilot reviews", dateAccessed: "2026-04-02" },
    { name: "Chrome Web Store reviews", dateAccessed: "2026-04-02" },
  ],
  affiliateUrl: "https://quillbot.com",
  status: "active",
  metaTitle: "QuillBot Review 2026: Is It Worth Premium for Paraphrasing?",
  metaDescription: "Honest QuillBot review with real scores, pricing, pros, cons. Free vs Premium compared. Premium base price $99.95/yr or $19.95/mo. Updated December 2026.",
};
