import { ToolReview } from "@/lib/types";

export const otterAi: ToolReview = {
  slug: "otter-ai",
  name: "Otter.ai",
  tagline: "Joins your meetings, transcribes everything, and gives you a summary so you can actually pay attention. **Since October 27, Work Mode writes pre-meeting briefs and follow-ups for every paid user, and on November 10 Otter added 13 transcription languages, with 14 more promised.** Basic is free at 300 minutes a month; Pro is $16.99 a month or $8.33 billed yearly, and Business is $30 or $19.99.",
  category: "ai-business-productivity",
  url: "https://otter.ai",

  scores: {
    easeOfUse: 9,
    outputQuality: 7,
    value: 7,
    features: 7,
    overall: 7.5,
  },

  hasFreeTier: true,
  pricing: [
    {
      plan: "Basic (free, verified 2026-12-28)",
      price: "$0",
      features: [
        "300 monthly transcription minutes",
        "30-minute per conversation limit",
        "3 lifetime audio/video file imports",
        "AI Chat: 20 queries per user (3 per conversation)",
        "Otter MCP server, so ChatGPT, Claude and other assistants can read your meeting notes",
      ],
    },
    {
      plan: "Pro (verified 2026-12-28)",
      price: "$16.99",
      period: "user/month billed monthly ($8.33/user/month billed annually, 51% off)",
      features: [
        "1,200 in-app recording minutes per month",
        "90-minute per meeting cap; 2 concurrent meetings; up to 5 workspace members",
        "10 monthly audio/video file imports",
        "Unlimited storage; AI Chat: 50 queries per user",
        "Advanced AI workflows and meeting templates; Salesforce, HubSpot and Zapier integrations",
        "AI Chat with Gmail, Google Drive, Notion and Jira",
        "Students and teachers with a .edu email: $13.59 monthly or $6.67 a month billed $79.99 yearly",
      ],
    },
    {
      plan: "Business (verified 2026-12-28)",
      price: "$30",
      period: "user/month billed monthly ($19.99/user/month billed annually, 33% off); first-time subscribers pay $24 a month for the first 3 months on monthly billing",
      features: [
        "Unlimited meetings and in-app recordings",
        "Unlimited audio/video file imports, but imported-file transcription is capped at 6,000 minutes per user a month",
        "4-hour per meeting cap; join up to 3 concurrent meetings",
        "Up to 25 workspace members",
        "AI Chat: 200 queries per user; admin activity logs and usage analytics",
      ],
    },
    {
      plan: "Enterprise",
      price: "Custom",
      features: [
        "Everything in Business, with unlimited workspace members",
        "Unlimited custom AI workflows and Otter Sales Notetaker",
        "AI Chat with Salesforce, centralized customer calls and Live Assist coaching",
        "SSO and SCIM (100-user minimum), HIPAA add-on",
        "API and webhooks access; video replay for Zoom and Google Meet",
      ],
    },
  ],

  pros: [
    "Auto-joins Zoom, Google Meet, and Teams calls -- no manual recording or setup needed",
    "Speaker identification works surprisingly well, even in meetings with 5+ participants",
    "Post-meeting summaries with action items are accurate enough to replace manual note-taking for most meetings",
    "Search across all your transcripts is powerful -- find that thing someone said three months ago in seconds",
    "Annual Pro at $8.33/user/month is one of the cheapest paid meeting-transcription tiers around",
    "Work Mode (October 27, 2026) drafts pre-meeting briefs, follow-up emails and CRM updates from past calls and connected apps for all paid users",
    "Transcribes 17 languages on every plan at no extra cost, up from 4 before November 10, 2026",
  ],
  cons: [
    "Transcription accuracy drops noticeably with accents, crosstalk, or poor audio quality",
    "The free tier's 30-minute limit per conversation makes it nearly useless for real meetings, and the 3-lifetime-import cap means you cannot even test it on old recordings",
    "Monthly billing costs roughly twice the annual rate (Pro $16.99 vs $8.33), so the headline price depends entirely on committing for a year",
    "Having an AI bot visibly join your meeting can be awkward, especially with external clients",
    "Editing transcripts after the fact is clunky -- the editor feels like an afterthought",
    "Business 'unlimited' covers live meetings and recordings only: imported files are still capped at 6,000 minutes per user a month, and a Business workspace tops out at 25 members",
  ],
  knownIssues: [
    {
      description: "Year-end check: prices unchanged and two promises are still open (2026-12-28, vendor pricing page). Pro is still $16.99 a month or $8.33 billed yearly. Business is still $30 or $19.99, with $24 a month for the first 3 months for new monthly subscribers. Otter still lists 17 transcription languages, so the 14 more promised on November 10 have not arrived. Live Assist was due to reach all paid users within a few weeks of October 27. The comparison table still shows it on Enterprise only. One correction: AI Chat with Gmail, Google Drive, Notion and Jira is a Pro feature. We had listed it under Enterprise. Otter's press page shows no new release since our December 7 check.",
      source: "Otter.ai pricing page (otter.ai/pricing, plan cards and comparison table; text identical to our 2026-12-07 copy), press page (otter.ai/press) and blog index (otter.ai/blog) -- fetched 2026-12-28",
      date: "2026-12-28",
    },
    {
      description: "Pricing check: same prices, but Business is not fully unlimited (2026-12-07, vendor pricing page): Pro is still $16.99 a month or $8.33 billed yearly. Business is still $30 a month or $19.99 billed yearly. New first-time Business subscribers on monthly billing see $24 a month for the first 3 months. The comparison table corrects an earlier note on this page. Business has unlimited live meetings and recordings, but imported files are still capped at 6,000 minutes per user a month. Business workspaces allow up to 25 members, Pro and Basic up to 5. AI Chat allows 20, 50 or 200 queries a month on Basic, Pro and Business. SSO and SCIM require a license of at least 100 users.",
      source: "Otter.ai pricing page (otter.ai/pricing, plan cards and comparison table) -- Firecrawl render with US location and curl copy, fetched 2026-12-07",
      date: "2026-12-07",
    },
    {
      description: "27 new languages, 13 live now (2026-11-10, vendor press release): Otter added 13 transcription languages, including German, Mandarin Chinese, Korean, Portuguese and Russian. That brings it to 17 with English, French, Spanish and Japanese. Otter says 14 more are 'coming soon', including Arabic, Hindi and Swedish, for 31 in total. It also promised a multilingual mode that follows speakers as they switch languages in one meeting. That mode is not live yet. The languages come at no extra cost on every plan. Otter says it builds its own speech models and does not send audio to third parties. It also claims 96% average accuracy on the Open ASR Leaderboard in English.",
      source: "Otter.ai press release (otter.ai/blog/otter-ai-announces-its-biggest-multilingual-leap-yet-27-new-languages-and-multilingual-capabilities, dateline November 10, 2026); otter.ai/pricing language list -- fetched 2026-12-07",
      date: "2026-11-10",
    },
    {
      description: "Work Mode and Live Assist, a week after a $320M raise (2026-10-27, vendor press release): Work Mode writes a pre-meeting brief from past calls, open action items and files in connected apps such as Google Drive. After the call it drafts follow-up emails, proposals and CRM updates for you to review. Otter said Work Mode was available that day for all paid users. Live Assist shows private coaching tips inside the Zoom, Teams or Google Meet window during a call. It launched for Enterprise customers first, and Otter said it would reach all paid users within a few weeks. As of 2026-12-28 the pricing table still lists Assist for Enterprise only. On October 20, Otter announced $320 million in growth financing from General Catalyst's Customer Value Fund and said it has more than 40 million users.",
      source: "Otter.ai press releases (otter.ai/blog/otter-rethinks-the-meeting-new-ai-preps-you-coaches-you-and-follows-through, dateline October 27, 2026; otter.ai/blog/general-catalyst-backs-otter-ais-voice-ai-ambitions-with-320m-growth-investment, dateline October 20, 2026) -- fetched 2026-12-07",
      date: "2026-10-27",
    },
    {
      description: "PRICING RE-VERIFIED (2026-10-05, vendor-primary): otter.ai/pricing lists Basic (free: 300 monthly transcription minutes, 3 lifetime audio/video imports, AI Chat 20 queries/user, 30-minute conversations), Pro ($16.99/user/month monthly or $8.33/user/month annual, 'save 51%'; 1,200 in-app recording minutes, 10 monthly imports, 90 minutes per meeting, unlimited storage), Business ('Best Value', $30/user/month monthly or $19.99 annual, 'save 33%'; unlimited meetings and in-app recordings, unlimited imports, 4 hours per meeting, 3 concurrent meetings) and Enterprise (custom; unlimited custom AI workflows, SSO, SCIM, HIPAA add-on, API/webhooks). All paid plans include 'Advanced AI workflows' and Salesforce, HubSpot and Zapier integrations. Versus this page's March 2026 review: Pro moved from a flat $17 to a $16.99 monthly / $8.33 annual split, and Business dropped its 6,000-minute cap for 'unlimited'. No rename or ownership change on the vendor page.",
      source: "Otter.ai pricing page (otter.ai/pricing) -- fetched 2026-10-05 via WebFetch",
      date: "2026-10-05",
    },
    {
      description:
        "OtterPilot occasionally fails to join scheduled meetings, requiring manual recording instead",
      source: "Reddit r/productivity",
      date: "2026-03",
    },
    {
      description:
        "Transcripts sometimes merge two speakers into one when they talk at similar volumes",
      source: "G2 Reviews",
      date: "2026-02",
    },
  ],
  bestFor:
    "Remote teams who live in meetings and want automatic transcription, summaries, searchable records and pre-meeting briefs -- especially on the $8.33 annual Pro tier or the Business tier with unlimited live meetings.",
  notFor:
    "People in industries with strict confidentiality requirements who can't send meeting audio to a third party, or anyone expecting the free tier to cover real meetings.",
  verdict:
    "Otter.ai solves a real problem -- nobody wants to take meeting notes. The auto-join and summary features work well enough that you can stop worrying about capturing everything, and the annual Pro price is hard to beat. Work Mode now pushes it toward an assistant that preps you, not just a scribe, and Enterprise customers also get Live Assist coaching. But the accuracy isn't perfect, the free tier is too limited, monthly billing doubles the cost, and you'll want to double-check important action items rather than blindly trusting the AI summary.",

  lastReviewedDate: "2026-12-28",
  dataSources: [
    { name: "Otter.ai pricing page -- prices unchanged; 17 languages; Assist on Enterprise only; AI Chat connectors on Pro (fetched 2026-12-28)", url: "https://otter.ai/pricing", dateAccessed: "2026-12-28" },
    { name: "Otter.ai press page (no new release since 2026-12-07)", url: "https://otter.ai/press", dateAccessed: "2026-12-28" },
    { name: "Otter.ai homepage (text unchanged since 2026-12-07)", url: "https://otter.ai/", dateAccessed: "2026-12-28" },
    { name: "Otter.ai blog index (only guides since 2026-12-07, no product posts)", url: "https://otter.ai/blog", dateAccessed: "2026-12-28" },
    { name: "Otter.ai pricing page -- Basic free, Pro $16.99/$8.33, Business $30/$19.99 ($24 for 3 months for new monthly subscribers), Enterprise custom; 6,000-minute import cap on Business (fetched 2026-12-07)", url: "https://otter.ai/pricing", dateAccessed: "2026-12-07" },
    { name: "Otter.ai: 27 new languages and multilingual capabilities (2026-11-10)", url: "https://otter.ai/blog/otter-ai-announces-its-biggest-multilingual-leap-yet-27-new-languages-and-multilingual-capabilities", dateAccessed: "2026-12-07" },
    { name: "Otter.ai: Otter Rethinks the Meeting -- Work Mode and Live Assist (2026-10-27)", url: "https://otter.ai/blog/otter-rethinks-the-meeting-new-ai-preps-you-coaches-you-and-follows-through", dateAccessed: "2026-12-07" },
    { name: "Otter.ai: General Catalyst backs Otter.ai with $320M (2026-10-20)", url: "https://otter.ai/blog/general-catalyst-backs-otter-ais-voice-ai-ambitions-with-320m-growth-investment", dateAccessed: "2026-12-07" },
    { name: "Otter.ai press page (press release index)", url: "https://otter.ai/press", dateAccessed: "2026-12-07" },
    { name: "Otter.ai homepage (MCP server, desktop app)", url: "https://otter.ai/", dateAccessed: "2026-12-07" },
    { name: "Otter.ai pricing page -- Basic free, Pro $16.99/$8.33, Business $30/$19.99, Enterprise custom (fetched 2026-10-05)", url: "https://otter.ai/pricing", dateAccessed: "2026-10-05" },
    { name: "Otter.ai official site", dateAccessed: "2026-03-27" },
    { name: "G2 Reviews", dateAccessed: "2026-03-27" },
    { name: "Reddit r/productivity", dateAccessed: "2026-03-27" },
  ],
  affiliateUrl: "https://otter.ai",
  status: "active",
  metaTitle: "Otter.ai Review 2026: Work Mode, 17 Languages, Pro $8.33",
  metaDescription:
    "Otter.ai review, December 2026: auto-joins meetings, transcribes 17 languages, drafts briefs with Work Mode. Pro $16.99 or $8.33 yearly; Business $30 or $19.99.",
};
