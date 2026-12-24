import { ToolReview } from "@/lib/types";

export const fireflies: ToolReview = {
  slug: "fireflies",
  name: "Fireflies.ai",
  tagline: "**Fireflies Scheduler went live for all users on December 9, with a booking link and unlimited bookings free on every plan.** Fireflies is an AI meeting notetaker whose assistant, Fred, also handles email, Slack and voice calls. Pro is $10 a seat billed yearly or $18 monthly, Business $19 or $29, and Enterprise $39 a seat, yearly only.",
  category: "ai-business-productivity",
  url: "https://fireflies.ai",

  scores: {
    easeOfUse: 7.5,
    outputQuality: 7,
    value: 7.5,
    features: 9,
    overall: 7.8,
  },

  hasFreeTier: true,
  pricing: [
    {
      plan: "Free (verified 2026-12-24)",
      price: "$0",
      features: ["Unlimited transcription (asterisked on the vendor page) and limited AI summaries", "400 min of storage per team", "20 AI credits", "Zoom, Google Meet, Teams; transcription in 100+ languages", "Fireflies Talk dictation is free and unlimited", "Scheduler booking link with unlimited bookings (free on every plan since December 9, 2026)"],
    },
    {
      plan: "Pro (verified 2026-12-24)",
      price: "$10",
      period: "per seat/month billed annually ($18 month-to-month)",
      features: ["Unlimited transcription and AI summaries", "8,000 min of storage per seat", "20 AI credits", "Video recording and downloads", "Personal Assistant, Email Assistant, AI Skills and Voice Agents", "Unlimited integrations"],
    },
    {
      plan: "Business (verified 2026-12-24)",
      price: "$19",
      period: "per seat/month billed annually ($29 month-to-month)",
      features: ["Unlimited storage", "30 AI credits", "Multi-language mode", "Team analytics for admins", "Conversation intelligence", "Public meeting access and user groups"],
    },
    {
      plan: "Enterprise (verified 2026-12-24)",
      price: "$39",
      period: "per seat/month, annual billing only",
      features: ["50 AI credits", "Everything in Business", "Rules engine, SSO and SCIM, audit logs API", "HIPAA-ready with a BAA, private storage, custom data retention"],
    },
  ],

  pros: [
    "Fred connects to 240+ apps, including more than 100 MCP connectors, so it plugs into most workflows you already have",
    "Transcription in 100+ languages, per the pricing page, makes it one of the most globally accessible meeting tools available",
    "One subscription now covers meeting notes, an email assistant, a Slack assistant and Voice Agents that can run screening or discovery calls",
    "Action item extraction and meeting summaries save real time -- you can skip re-watching recordings",
    "Conversation intelligence features on Business plan are genuinely useful for sales teams tracking deal progress",
  ],
  cons: [
    "Transcription accuracy drops noticeably with heavy accents, background noise, or multiple people talking at once",
    "The free tier's storage cap was halved to 400 minutes per team, so it fills up within a couple of weeks of regular meetings -- and AI features are metered in 'AI credits' on every plan, including paid ones",
    "The bot occasionally fails to join meetings -- you show up expecting notes and get nothing",
    "Per-seat pricing adds up quickly for larger teams compared to alternatives like Otter.ai",
    "Several parts of the November 2026 relaunch were waitlist-only or 'coming soon' at launch. Scheduler has since gone live, on December 9. Clips, Knowledge Base, Fireflies Call and the Fly phone-call device had no launch post in the vendor's product updates list as of December 24, 2026",
  ],
  knownIssues: [
    {
      description: "Fireflies Scheduler is live for all users (2026-12-09, vendor blog). You get a booking link, and guests pick a time that lands on your calendar. It works with Google Calendar and Outlook. You set your rules in plain English, such as no calls before 10 AM. The link and unlimited bookings are free on every plan. Guests can chat with Fred or call a voice agent on your booking page on Pro plans and up. Asking Fred to manage your calendar uses AI credits. Later December updates added a Scheduler widget for iOS and Android, custom branding for booking links, and Command Mode in Fireflies Talk. Command Mode lets you tell Fred what to do with what is on your screen, and it uses AI credits. Prices were checked on December 24, 2026 and have not changed.",
      source: "Fireflies blog (fireflies.ai/blog/fireflies-scheduler, JSON-LD 2026-12-09); Fireflies product updates (fireflies.circle.so/c/fireflies-product-updates/, posts 'Fireflies Scheduler is live for everyone' dated Dec 9 and 'New in Fireflies Talk: Command Mode', via Firecrawl); fireflies.ai/pricing -- fetched 2026-12-24",
      date: "2026-12-09",
    },
    {
      description: "Pricing check, plus two corrections to this page (2026-12-07, vendor pages): Prices have not changed since October. Free is $0 with 400 minutes of storage per team. Pro is $10 a seat billed yearly or $18 monthly. Business is $19 or $29. Enterprise is $39 a seat, yearly only. This page used to say Fireflies has '6,000+ integrations'. The vendor now says 240+ apps, up from 100+ before November 2026. This page also said 60+ languages. The pricing page now says transcription works in 100+ languages. Free now lists 'limited AI summaries'. Paid plans list the Email Assistant, Personal Assistant, AI Skills and Voice Agents.",
      source: "Fireflies (fireflies.ai/pricing plan cards and comparison table; fireflies.ai homepage; fireflies.ai/blog/meet-fred-your-AI-teammate) -- fetched 2026-12-07",
      date: "2026-12-07",
    },
    {
      description: "Fred moved from notetaker to AI teammate (2026-11-11, vendor blog): Fireflies calls this its 'biggest announcement in years'. Fred still takes meeting notes. He now also sorts your inbox, drafts replies, sums up busy Slack channels and answers questions across meetings, docs, email and Slack. Voice Agents can run screening, discovery, support and interview calls. Connected apps rose to 240+, including more than 100 MCP connectors. Paid plans start at $10 a user a month billed yearly and include the email and Slack assistants, subject to usage credits. Some parts were not live on day one. FredBots began a gradual rollout. Scheduler, Clips, Knowledge Base and Fireflies Call were due within weeks. Fly, a device that records phone calls, is expected early next year.",
      source: "Fireflies blog (fireflies.ai/blog/meet-fred-your-AI-teammate, JSON-LD 2026-11-11) -- fetched 2026-12-07",
      date: "2026-11-11",
    },
    {
      description: "ISO/IEC 42001 certification and smaller updates (2026-10-13, vendor product updates): Fireflies says it is now certified to ISO/IEC 42001, the international standard for managing AI responsibly. That means an outside auditor reviewed how it governs its AI. The pricing page also says Fireflies does not train AI models on your meeting data. Other product updates since October: Slack events can trigger AI Skills (October 7), the Email Assistant gained rules and custom labels (October 22), the mobile app gained dark mode and AskFred (October 26), and mobile now shows live transcripts while you record (November 27).",
      source: "Fireflies product updates (fireflies.circle.so/c/fireflies-product-updates/, posts dated Oct 7 to Nov 27); fireflies.ai/pricing security section -- fetched 2026-12-07",
      date: "2026-10-13",
    },
    {
      description: "PRICING PAGE REFRESH -- FREE STORAGE HALVED TO 400 MINUTES PER TEAM, MONTHLY AND ANNUAL PRICES SPLIT, A $39 ENTERPRISE SEAT, AND 'AI CREDITS' ON EVERY PLAN (verified 2026-10-06, vendor pricing page): fireflies.ai/pricing now lists **Free** at $0 with 'Unlimited transcription*', **400 mins of storage/team** and 20 AI credits; **Pro** at **$18 month-to-month or $10 per seat/month billed annually** with 8,000 minutes of storage per seat and 20 AI credits; **Business** at **$29 or $19 annual** with unlimited storage, 30 AI credits and team analytics; and **Enterprise at $39 per seat/month, 'ANNUAL ONLY'**, with 50 AI credits. Against the March 2026 version of this page: the free storage allowance dropped from 800 to 400 minutes, the headline Pro and Business prices hold only if you pay annually (monthly is 80% and 53% higher), and the AI-credit meter is new to this page. The page also promotes **Fireflies Talk**, 'free, unlimited dictation wherever you type'. The asterisk on unlimited transcription is not expanded on the page. Scores unchanged; the value score already assumed annual pricing.",
      source: "Fireflies (fireflies.ai/pricing, plan cards and comparison table) -- fetched 2026-10-06 via curl with browser UA",
      date: "2026-10-06",
    },
    {
      description: "Bot sometimes doesn't join Zoom meetings when the meeting link format is non-standard or uses a passcode",
      source: "G2 Reviews",
      date: "2026-02",
    },
    {
      description: "Speaker identification frequently misattributes dialogue when more than 4-5 people are on a call",
      source: "Reddit r/sales",
      date: "2026-01",
    },
  ],
  bestFor: "Sales teams that need CRM-integrated call recording, remote teams that want searchable meeting archives, and managers who sit in too many meetings to take notes manually.",
  notFor: "Small teams on a budget who just need basic transcription -- Otter.ai is cheaper. Also not ideal if your meetings regularly involve heavy crosstalk or non-English speakers with strong accents.",
  verdict: "Fireflies wins on breadth -- the integration count and language support are hard to beat, and since November 2026 the same seat also covers email and Slack assistants. Where it falls short is transcription accuracy in less-than-ideal conditions, which is exactly when you need a notetaker most. The Pro plan at $10/seat is fair for what you get, but check whether the accuracy is good enough for your specific accent and meeting style before committing a whole team. The free tier is worth testing first.",

  lastReviewedDate: "2026-12-24",
  dataSources: [
    { name: "Fireflies blog: Introducing Fireflies Scheduler: Free Booking Links (2026-12-09)", url: "https://fireflies.ai/blog/fireflies-scheduler", dateAccessed: "2026-12-24" },
    { name: "Fireflies product updates: Fireflies Scheduler is live for everyone (Dec 9, 2026)", url: "https://fireflies.circle.so/c/fireflies-product-updates/fireflies-scheduler-is-live-for-everyone", dateAccessed: "2026-12-24" },
    { name: "Fireflies product updates: New in Fireflies Talk: Command Mode", url: "https://fireflies.circle.so/c/fireflies-product-updates/command-mode-fireflies-talk", dateAccessed: "2026-12-24" },
    { name: "Fireflies product updates (community changelog index)", url: "https://fireflies.circle.so/c/fireflies-product-updates/", dateAccessed: "2026-12-24" },
    { name: "Fireflies.ai pricing page -- Free 400 min/team, Pro $18/$10, Business $29/$19, Enterprise $39 annual only; unchanged (verified 2026-12-24)", url: "https://fireflies.ai/pricing", dateAccessed: "2026-12-24" },
    { name: "Fireflies.ai homepage (footer: Fireflies.ai Corp.; 240+ apps)", url: "https://fireflies.ai/", dateAccessed: "2026-12-24" },
    { name: "Fireflies.ai pricing page -- Free 400 min/team, Pro $18/$10, Business $29/$19, Enterprise $39 annual only; 100+ languages (verified 2026-12-07)", url: "https://fireflies.ai/pricing", dateAccessed: "2026-12-07" },
    { name: "Fireflies blog: Introducing Fred, Your All-in-One AI Teammate (2026-11-11)", url: "https://fireflies.ai/blog/meet-fred-your-AI-teammate", dateAccessed: "2026-12-07" },
    { name: "Fireflies product updates (community changelog)", url: "https://fireflies.circle.so/c/fireflies-product-updates/", dateAccessed: "2026-12-07" },
    { name: "Fireflies.ai homepage -- 'AI Teammate for Meetings, Email & Slack', 240+ apps", url: "https://fireflies.ai/", dateAccessed: "2026-12-07" },
    { name: "Fireflies.ai pricing page -- Free 400 min/team, Pro $18/$10, Business $29/$19, Enterprise $39 annual only (verified 2026-10-06)", url: "https://fireflies.ai/pricing", dateAccessed: "2026-10-06" },
    { name: "Fireflies.ai official site", dateAccessed: "2026-03-31" },
    { name: "G2 Reviews", dateAccessed: "2026-03-31" },
    { name: "Reddit r/sales", dateAccessed: "2026-03-31" },
    { name: "Capterra reviews", dateAccessed: "2026-03-31" },
  ],
  affiliateUrl: "https://fireflies.ai",
  status: "active",
  metaTitle: "Fireflies.ai Review 2026: Fred, the AI Meeting Teammate",
  metaDescription: "Fireflies.ai review, December 2026: meeting notes, email and Slack assistants and a free Scheduler. Pro $10 a seat yearly or $18 monthly, Business $19/$29.",
};
