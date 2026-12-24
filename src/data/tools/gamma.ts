import { ToolReview } from "@/lib/types";

export const gamma: ToolReview = {
  slug: "gamma",
  name: "Gamma",
  tagline: "AI presentation maker that turns a prompt, document or old deck into a finished deck in minutes. **New on December 23, 2026: Gamma can build a brand kit from your website, and the agent can save a repeat job as a skill.** Gamma 5 also makes image slides and webpages. Paid plans start at $9 a month billed yearly, or $12 month to month.",
  category: "ai-design-tools",
  url: "https://gamma.app",

  scores: {
    easeOfUse: 9,
    outputQuality: 7.5,
    value: 8,
    features: 7,
    overall: 7.9,
  },

  hasFreeTier: true,
  pricing: [
    {
      plan: "Free",
      price: "$0",
      features: ["400 credits at signup (do not refill)", "Create up to 10 slides per prompt", "Import from PDF & PPTX; export to PDF, PPTX, PNG & Google Slides", "Gamma branding"],
    },
    {
      plan: "Plus",
      price: "$9",
      period: "month (billed annually, $108/yr)",
      features: ["$12 a month if you pay monthly", "1,500 monthly credits", "Create up to 100 slides per prompt", "Remove Gamma branding", "Advanced AI image models"],
    },
    {
      plan: "Pro",
      price: "$18",
      period: "month (billed annually, $216/yr)",
      features: ["$25 a month if you pay monthly", "4,000 monthly credits", "Premium AI image models", "Custom branding", "Detailed analytics & advanced sharing", "Publish up to 10 custom domains"],
    },
    {
      plan: "Ultra",
      price: "$90",
      period: "month (billed annually, $1,080/yr)",
      features: ["$100 a month if you pay monthly", "20,000 monthly credits", "Access to the most advanced AI models (text, image, video)", "Publish up to 100 custom domains", "Early access to new features"],
    },
  ],

  pros: [
    "Fastest way to go from idea to finished presentation -- type a prompt, get a full deck in under two minutes",
    "Gamma 5 now makes image slides and webpages as well as normal decks (Dec 2, 2026), and you can edit decks from inside ChatGPT",
    "Web-native format means your slides are interactive, responsive, and easy to share via link",
    "The design quality out of the box is genuinely good -- better than most people could do manually in PowerPoint",
    "Still cheap at $9/mo (annual billing, $12 month to month) for 1,500 monthly credits and no branding -- way cheaper than hiring a designer for one-off decks",
  ],
  cons: [
    "Export options are limited -- PDF and PowerPoint exports lose the interactive elements that make Gamma special",
    "For complex, highly customized presentations, the templates start to feel constraining pretty quickly",
    "Free tier credits burn fast -- the 400 signup credits do not refill, and paid plans are metered too (Plus 1,500 a month, Pro 4,000), so no tier is unlimited any more",
    "Not a PowerPoint replacement for corporate environments that need specific slide master templates",
  ],
  knownIssues: [
    {
      description: "Gamma's December 2026 update adds brand import and skills (2026-12-23, vendor changelog). Give Gamma your website, your brand files, or both. It pulls your colors, fonts, logos and imagery into a brand board for you to confirm, then builds on-brand templates and decks. That is on Free, Plus, Pro, Ultra and Team plans. Skills let you save a repeat job and run it by typing a slash. They are rolling out to Free, Plus, Pro and Ultra workspaces. One click now converts a Classic gamma or template to Gamma 5, and you can revert. The agent can work through open comments, search the web for images and show each source, and take a new instruction while it is still working. Workspace admins get a Content Center, with most actions on Business and Enterprise plans. Enterprise customers can buy Gamma through AWS Marketplace.",
      source: "Gamma changelog: What's new in Gamma, December 2026 (meetgamma.canny.io, entry publishedAt 2026-12-23) -- fetched 2026-12-24",
      date: "2026-12-23",
    },
    {
      description: "Image slides and webpages arrive in Gamma 5, plus a ChatGPT sidebar (2026-12-02, vendor changelog). Image slides used to be called Studio mode. 'Each slide is one AI-generated image, with text you can still edit.' Webpages lets the agent build landing pages and personal sites through chat. The November round-up, published the same day, adds three things. You can build and edit decks in the ChatGPT sidebar. Gamma keeps Aptos, Arial, Calibri, Cambria and Times New Roman when you import a PowerPoint. Plus now includes '1,500 credits a month, up from 1,000', and unused credits can build up to 3,000.",
      source: "Gamma changelog (meetgamma.canny.io/changelog, entries publishedAt 2026-12-02T00:39Z and 2026-12-02T04:24Z) -- fetched 2026-12-03",
      date: "2026-12-02",
    },
    {
      description: "The extra 30% discount on annual plans is over. Gamma's pricing page showed it on December 3, 2026, when Plus was $6.30 a month. It was gone when we checked again on December 21. Yearly prices are back to normal: Plus $9 a month ($108 for the year), Pro $18 ($216) and Ultra $90 ($1,080). If you pay month to month, Plus is $12, Pro is $25 and Ultra is $100. Credits are the same either way: 1,500, 4,000 and 20,000 a month. If you bought at the discount, check what your plan will cost when it renews.",
      source: "Gamma pricing page (gamma.app/pricing) -- fetched 2026-12-03 and 2026-12-21 via Firecrawl",
      date: "2026-12-03",
    },
    {
      description: "CORRECTION (2026-11-11): this page listed Plus at $8/month with 'Unlimited AI credits' and Pro at $15/month. Gamma's live pricing page shows no unlimited tier: Plus is $9/month ($108 billed annually) with 1,500 monthly credits, Pro is $18/month ($216 billed annually) with 4,000, and a new Ultra plan is $90/month ($1,080 billed annually) with 20,000; Business is 10,000 credits per seat per month. Unused credits roll over up to 2x the monthly amount and paid users can buy more. Prices shown are the annual-billing rates -- the page says annual saves up to 28%, and the pay-monthly prices were added on 2026-12-21 (see the entry above)",
      source: "Gamma pricing page (gamma.app/pricing, fetched 2026-11-11)",
      date: "2026-11-11",
    },
    {
      description: "GAMMA 5 + JUNE-OCTOBER UPDATES (vendor changelog): the **Sept-Oct 2026 entry (published 2026-10-26)** introduces **Gamma 5** -- 'We rebuilt how Gamma thinks, designs, and edits' -- an agent that takes a sentence, doc, PDF, image or old deck and brainstorms, researches and designs the presentation, imports PDF and PPT designs for ongoing use, and pulls context from Slack, Notion, Granola and 20+ other tools; the same entry adds clearer credit-balance displays and better PowerPoint font fidelity. **Aug 28** -- native apps in the App Store and Google Play, a Slack app, API additions (engagement analytics, comments, multi-page gammas, exports, OAuth), tables that stay editable in PowerPoint and Google Slides, and Smart Charts that sync one-way from Google Sheets. **Jun 12** -- mobile web editing for everyone and SVG images that embed correctly in Google Slides and Keynote exports",
      source: "Gamma changelog (meetgamma.canny.io/changelog -- entries published 2026-06-12, 2026-08-28, 2026-10-26)",
      date: "2026-10-26",
    },
    {
      description: "FEATURE BATCH (2026-05-15 + 2026-05-29, vendor changelog): 5/15 -- 6-column layouts, **custom typefaces fully embedded in PowerPoint exports** (addresses the long-standing PPTX-fidelity complaint below), remix imported/pasted content, consistent styled image generation with topic-based style suggestions, chat-based image brainstorming/editing, dark mode for the theme panel. 5/29 -- **smarter Claude/ChatGPT connectors** (better instruction-following + plan checking), API delete endpoint, export improvements across PPTX/PDF/Google Slides",
      source: "Gamma changelog (meetgamma.canny.io/changelog)",
      date: "2026-05-29",
    },
    {
      description: "PowerPoint exports sometimes have layout shifts and broken formatting compared to the web version",
      source: "Reddit r/presentations",
      date: "2026-02",
    },
    {
      description: "Image generation within slides can be hit-or-miss, occasionally producing irrelevant or low-quality visuals",
      source: "Product Hunt reviews",
      date: "2026-01",
    },
  ],
  bestFor: "Startup founders pitching investors, marketers building quick client presentations, and anyone who needs a solid deck fast without touching PowerPoint.",
  notFor: "Corporate teams locked into PowerPoint/Google Slides workflows, or designers who need pixel-perfect control over every element.",
  verdict: "Gamma is the best AI presentation tool right now, and it's not particularly close. The speed from prompt to polished deck is impressive, and the web-native format genuinely adds value over traditional slides. The catch is that it's a different format -- if your audience expects a .pptx file, the export quality drops noticeably. For web-shared presentations, it's excellent. For traditional slide decks, you'll still want PowerPoint.",

  lastReviewedDate: "2026-12-24",
  dataSources: [
    { name: "Gamma changelog: What's new in Gamma, December 2026 (published 2026-12-23)", url: "https://meetgamma.canny.io/announcements/whats-new-in-gamma-december-2026", dateAccessed: "2026-12-24" },
    { name: "Gamma help center: paid plans and credits", url: "https://help.gamma.app/en/articles/8077107-about-upgrading-your-workspace-to-gamma-s-paid-plans", dateAccessed: "2026-12-21" },
    { name: "Gamma changelog (entries published 2026-12-02)", url: "https://meetgamma.canny.io/changelog", dateAccessed: "2026-12-21" },
    { name: "Gamma plans and pricing (yearly and monthly prices; 30% offer gone)", url: "https://gamma.app/pricing", dateAccessed: "2026-12-21" },
    { name: "Gamma plans and pricing", url: "https://gamma.app/pricing", dateAccessed: "2026-11-11" },
    { name: "Gamma changelog (June 12 - October 26, 2026 entries)", url: "https://meetgamma.canny.io/changelog", dateAccessed: "2026-11-11" },
    { name: "Gamma home page", url: "https://gamma.app/", dateAccessed: "2026-11-11" },
    { name: "Gamma official site", dateAccessed: "2026-03-31" },
    { name: "G2 Reviews", dateAccessed: "2026-03-31" },
    { name: "Reddit r/presentations", dateAccessed: "2026-03-31" },
    { name: "Product Hunt reviews", dateAccessed: "2026-03-31" },
  ],
  affiliateUrl: "https://gamma.app",
  status: "active",
  metaTitle: "Gamma Review 2026: AI Decks, Image Slides and Webpages",
  metaDescription: "Gamma review, December 2026. The Gamma 5 agent now makes image slides and webpages. Plans from $9 a month on annual billing. Can it replace PowerPoint?",
};
