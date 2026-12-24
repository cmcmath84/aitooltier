import { ToolReview } from "@/lib/types";

export const synthesia: ToolReview = {
  slug: "synthesia",
  name: "Synthesia",
  tagline: "Create talking-head videos with AI avatars, with no camera, actors or studio. Its AI agent, Syren, can also turn one prompt into a finished video. Plans are Basic (free), Starter ($19 a month), Pro ($89), and a new Team plan for up to five people ($99).",
  category: "ai-marketing-tools",
  url: "https://synthesia.io",

  scores: {
    easeOfUse: 9,
    outputQuality: 7,
    value: 6,
    features: 8,
    overall: 7.5,
  },

  hasFreeTier: true,
  pricing: [
    {
      plan: "Basic",
      price: "$0",
      features: [
        "Free allowance: 10 minutes of Studio video creation or dubbing, 3 survey responses, 500 credits/month",
        "1 Syren video (limited promo), up to 3 minutes long",
        "9 AI avatars; works inside ChatGPT and Claude",
        "Pre-built libraries, templates, roleplays, surveys",
        "Videos carry a Synthesia watermark",
      ],
    },
    {
      plan: "Starter",
      price: "$19",
      period: "month",
      features: [
        "$9 first month; $14/month billed yearly ($168/year, 15,000 credits/year)",
        "1,250 credits/month on top of the free allowance (up to ~12 min video)",
        "Download your content, remove Synthesia logo, AI Video Assistant",
        "Syren videos longer than 3 minutes, with premium video models such as Seedance 2.6",
        "125+ Synthesia AI Avatars, 3 Personal Avatars, 3 guests",
      ],
    },
    {
      plan: "Pro",
      price: "$89",
      period: "month",
      features: [
        "$49 first month; $59/month billed yearly ($708/year); 2x to 8x credit tiers available",
        "6,000 credits/month on top of the free allowance (up to ~60 min video)",
        "5 Personal Avatars, 180+ Synthesia AI Avatars, branded video pages, interactive videos",
        "5 guests, priority chat/email support",
      ],
    },
    {
      plan: "Team",
      price: "$99",
      period: "month",
      features: [
        "1 member included; each extra member is $20/month, up to 5 in total; guests are free",
        "$79/month billed yearly ($948/year)",
        "6,000 credits/month shared by the whole team",
        "1-Click Translations into 140+ languages, Brand Kits, SCORM export, live collaboration",
        "Unlimited Personal Avatars, 180+ Synthesia AI Avatars",
      ],
    },
    {
      plan: "Enterprise",
      price: "Custom",
      features: [
        "Everything in Team, plus unlimited Studio video minutes and custom credit volumes",
        "6 or more members, multiple workspaces, 240+ Synthesia AI Avatars",
        "SAML/SSO, SCIM, credit limits per user",
        "Customer Success Manager, implementation services",
      ],
    },
  ],

  pros: [
    "Dead simple workflow -- paste a script, pick an avatar, choose a language, and you have a video in minutes. Syren, Synthesia's AI video agent, goes further: describe the video and it builds an on-brand draft from a prompt plus docs, decks, or links",
    "Language support is outstanding -- 1-Click Translations on Team and Enterprise cover 140+ languages, with lip-sync that actually matches the audio",
    "Perfect for internal training and onboarding videos where production quality matters less than speed, now with interactive Roleplay and Survey Sessions",
    "Personal avatars (3 on Starter, 5 on Pro, unlimited on Team and Enterprise) let you clone your own likeness, which is huge for personal branding",
    "Small teams no longer need a sales call. The Team plan has brand kits, translation and SCORM export at $99/month",
    "You can make videos without leaving ChatGPT or Claude",
  ],
  cons: [
    "Avatars still have that uncanny valley feel -- viewers can tell it's AI, especially around eye movement and gestures",
    "Credit-based pricing is harder to predict: one credit pool covers video, dubbing, surveys, and Syren, and Synthesia says a 1-minute Syren video 'typically uses 1,000-2,000 credits' -- most of a Starter month's 1,250 credits",
    "Videos look formulaic -- avatar talking to camera with slides behind them gets repetitive quickly",
    "In standard Studio videos, avatars tend to deliver everything in the same neutral tone. Syren avatars can now move and talk to each other, but that uses up credits quickly",
  ],
  knownIssues: [
    {
      description: "Synthesia replaced its holiday offer with a New Year offer. The holiday offer ended on December 21, 2026 at 10:00 GMT, as its terms said. The new offer runs from 10:00 GMT on December 22, 2026 to 10:00 GMT on January 11, 2027. It is for new customers and for free users who move to a paid plan. The discount covers the first billing period only. After that the plan renews at the standard rate. The regular prices on this page are unchanged: Starter $19, Pro $89 and Team $99 a month. Check the first-period price on the pricing page before you pay.",
      source: "Synthesia pricing page (synthesia.io/pricing, offer terms: 'Offer valid from 10:00 GMT on 22 December 2026 to 10:00 GMT on 11 January 2027') -- fetched 2026-12-24",
      date: "2026-12-22",
    },
    {
      description:
        "Synthesia videos now remember where you stopped, and Syren got easier to share (2026-12-14 to 2026-12-18). Signed-in viewers can leave a training video and pick it up at the same spot, with their quiz answers saved. This also works for videos used in a learning system through SCORM. In ChatGPT, you can pin Synthesia Home to your sidebar to reuse or share recent Syren videos. Syren videos now get a public link as soon as you publish. You can also turn on a visible 'AI Generated' label for them. Developers can pull quiz and survey results through the Analytics API. Enterprise admins can set monthly credit limits per person, starting at 5,000. Regular plan prices have not changed.",
      source: "Synthesia product updates (synthesia.io/updates, entries dated 12/14, 12/15, 12/17 and 12/18/2026); synthesia.io/pricing -- fetched 2026-12-21",
      date: "2026-12-18",
    },
    {
      description:
        "Synthesia now sells a Team plan for 1 to 5 people, with no sales call needed. It costs $99 a month, or $79 a month billed yearly. Each extra member is $20 a month. The team shares 6,000 credits a month. It adds brand kits, one-click translation, SCORM export and unlimited Personal Avatars. A holiday offer for new customers and free users started on Dec 9 2026. It cut Team to $29 and Pro to $19 for the first month. By its own terms it ended on Dec 21 at 10:00 GMT, though the pricing page still showed the banner later that day. Synthesia does not say when the Team plan first launched.",
      source: "Synthesia pricing page; Synthesia Help Center: What is the Team plan",
      date: "2026-12-09",
    },
    {
      description:
        "Synthesia launched a free tool that checks whether a video was made with Synthesia. Anyone can use it without an account. Videos downloaded from Synthesia now carry two marks: a signed label called C2PA Content Credentials and a hidden watermark. The watermark can survive edits that remove the label. Synthesia says this supports its approach to new AI labeling rules in the EU and California.",
      source: "Synthesia blog: Free AI Video Detector",
      date: "2026-12-09",
    },
    {
      description:
        "Synthesia now has an official plugin in ChatGPT (2026-11-03) and a connector in Claude (2026-11-18). You describe a video or share a document in the chat, and Syren builds the video there. An earlier version had been available since September. The pricing page lists both on every plan, including the free one. Syren videos made in Claude use credits, just as they do in Synthesia.",
      source: "Synthesia blog: ChatGPT plugin and Claude connector; synthesia.io/updates; pricing page",
      date: "2026-11-18",
    },
    {
      description:
        "Synthesia's avatars got more lifelike in November 2026. In Syren videos, avatars can move around a scene, and two of them can hold a conversation in one shot. A cinematic mode uses the Seedance video model for more realistic scenes. You can also build an Interactive Avatar that answers questions from your own content and put it on your website.",
      source: "Synthesia product updates (synthesia.io/updates)",
      date: "2026-11-10",
    },
    {
      description:
        "Synthesia moved its plans to shared credits on 2026-10-01. One pool of credits now pays for video, dubbing, surveys and avatars. The Creator plan was renamed Pro at the same price. Basic is free with 500 credits a month and 10 minutes of Studio video. Starter is $19 a month with 1,250 credits on top. Pro is $89 a month with 6,000 on top, and bigger Pro tiers go up to 48,000. Standard Studio video uses about 100 credits a minute. A custom Studio Express-1 avatar costs $1,000 a year extra and needs an annual plan. We checked prices again on 2026-12-14 and they had not changed.",
      source: "Synthesia Help Center: What's changing in Synthesia plans on October 1, 2026; pricing page",
      date: "2026-10-01",
    },
    {
      description:
        "Syren is Synthesia's AI video agent. You write a prompt and add a document, slide deck, YouTube link or sample video, and Syren makes the video for you. It uses far more credits than a normal avatar video. Synthesia says a 1-minute Syren video typically uses 1,000 to 2,000 credits. For now, each user gets some free Syren-only credits that last one month. On the free Basic plan, Syren videos stop at 3 minutes. The pricing page says paid plans allow up to 60 minutes, though the Syren page itself still says three. Syren carries a beta label. Synthesia gives no launch date, but its product updates mention Syren from October 2026.",
      source: "Synthesia pricing page; synthesia.io/syren; synthesia.io/updates",
      date: "2026-10",
    },
    {
      description:
        "Synthesia 3.0 launched 2025-10-01 as a major platform redesign. New AI Playground brings Veo 3.1 and Sora into Synthesia (universal generative-video access from one place). Express-2 engine adds natural gestures and expressions. Customizable avatars with generated outfits/settings. 240+ avatars in 160+ languages. Note: launch date corrected from prior reviewer error (was logged as 2026-04 in earlier sweeps; vendor blog byline 'Victor Riparbelli, October 1, 2025' is canonical)",
      source: "Synthesia blog (synthesia.io/post/synthesia-3-0-the-next-era-of-video, byline 2025-10-01)",
      date: "2025-10-01",
    },
    {
      description:
        "Custom avatars sometimes exhibit noticeable lip-sync drift on longer scripts (5+ minutes)",
      source: "Synthesia Community Forum",
      date: "2026-03",
    },
    {
      description:
        "Some users report render times spiking to 30+ minutes during peak hours for videos over 5 minutes",
      source: "G2 Reviews",
      date: "2026-02",
    },
  ],
  bestFor:
    "Corporate teams producing training, onboarding, internal comms, and roleplay or survey sessions at scale across multiple languages.",
  notFor:
    "Anyone making customer-facing marketing videos where authentic human presence matters, or anyone who needs predictable per-video costs -- the shared credit pool makes heavy Syren use expensive on Starter.",
  verdict:
    "Synthesia is the best tool for a very specific job: creating lots of talking-head videos quickly, especially in multiple languages. For corporate training and internal comms, it's a no-brainer, and the new Syren agent plus Roleplay and Survey Sessions widen what you can make. Pricing runs on shared credits: Basic is free, Starter is $19, Pro is $89 and Team is $99 a month. That is cheap to start but harder to forecast once you lean on Syren. The Team plan is the one to look at if two to five people make videos together. The uncanny valley problem is still real, and for anything customer-facing, the AI-generated look can actually hurt your brand more than help it. Know what you're using it for before you commit.",

  lastReviewedDate: "2026-12-24",
  dataSources: [
    { name: "Synthesia pricing page (New Year offer, 22 December 2026 to 11 January 2027; regular prices unchanged)", url: "https://www.synthesia.io/pricing", dateAccessed: "2026-12-24" },
    { name: "Synthesia pricing page (regular prices unchanged; holiday terms end 21 December 10:00 GMT)", url: "https://www.synthesia.io/pricing", dateAccessed: "2026-12-21" },
    { name: "Synthesia product updates (entries to 2026-12-18)", url: "https://www.synthesia.io/updates", dateAccessed: "2026-12-21" },
    { name: "Synthesia pricing page", url: "https://www.synthesia.io/pricing", dateAccessed: "2026-12-14" },
    { name: "Synthesia Help Center: What is the Team plan", url: "https://help.synthesia.io/en/articles/18297472-what-is-the-team-plan-and-who-is-it-for", dateAccessed: "2026-12-14" },
    { name: "Synthesia Help Center: What's changing in Synthesia plans on October 1, 2026", url: "https://help.synthesia.io/en/articles/17217419-what-s-changing-in-synthesia-plans-on-october-1-2026", dateAccessed: "2026-12-14" },
    { name: "Synthesia blog: Free AI Video Detector (2026-12-09)", url: "https://www.synthesia.io/post/synthesia-free-ai-video-detector", dateAccessed: "2026-12-14" },
    { name: "Synthesia blog: Claude connector (2026-11-18)", url: "https://www.synthesia.io/post/synthesia-connector-claude", dateAccessed: "2026-12-14" },
    { name: "Synthesia blog: ChatGPT plugin (2026-11-03)", url: "https://www.synthesia.io/post/synthesia-launches-in-chatgpt", dateAccessed: "2026-12-14" },
    { name: "Synthesia product updates", url: "https://www.synthesia.io/updates", dateAccessed: "2026-12-14" },
    { name: "Synthesia: Introducing Syren", url: "https://www.synthesia.io/syren", dateAccessed: "2026-12-14" },
    { name: "Synthesia homepage", url: "https://www.synthesia.io/", dateAccessed: "2026-12-14" },
    { name: "Synthesia blog", url: "https://www.synthesia.io/blog", dateAccessed: "2026-12-14" },
    { name: "Synthesia: Synthesia 3.0 next era of video (2025-10-01)", url: "https://www.synthesia.io/post/synthesia-3-0-the-next-era-of-video", dateAccessed: "2026-12-14" },
    { name: "Synthesia: Avatars that take action", url: "https://www.synthesia.io/post/synthesia-new-avatars-dont-just-talk-they-take-action", dateAccessed: "2026-04-18" },
    { name: "G2 Reviews", dateAccessed: "2026-04-18" },
    { name: "Trustpilot", dateAccessed: "2026-04-18" },
  ],
  affiliateUrl: "https://synthesia.io",
  status: "active",
  metaTitle: "Synthesia Review 2026: AI Avatar Videos, Plans and Pricing",
  metaDescription:
    "Synthesia review: AI avatar videos, the Syren video agent and plans from free to $19, $89 and $99 (Team) a month. Great for training, uncanny for marketing.",
};
