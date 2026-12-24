import { ToolReview } from "@/lib/types";

export const characterAi: ToolReview = {
  slug: "character-ai",
  name: "Character.AI",
  tagline: "AI-character roleplay chat app. **On Dec 22, 2026, the company set to buy Character.AI said confirmed under-18 users will lose access in the coming weeks and should request a data export.** The court approved the sale to Smirks and Pangs Acquisition LLC on Dec 17, but Character.AI has not announced that the sale is complete.",
  category: "ai-chatbots",
  url: "https://character.ai",

  scores: {
    easeOfUse: 8,
    outputQuality: 6,
    value: 6,
    features: 6,
    overall: 6.5,
  },

  hasFreeTier: true,
  pricing: [
    {
      plan: "Free",
      price: "$0",
      features: [
        "Unlimited messaging",
        "PipSqueak 3 and ShortSqueak chat styles",
        "Full ads, slow mode at busy times",
        "15 memory pins",
      ],
    },
    {
      plan: "c.ai lite (new 2026-09-28)",
      price: "$4.99",
      period: "month",
      features: [
        "Or $2.49 USD/week; pricing varies by region",
        "A daily amount of messages on premium chat styles (DeepSqueak, LongSqueak)",
        "No banner ads, fewer interstitial ads, less slow mode",
        "30 memory pins plus a Memory Usage bar",
      ],
    },
    {
      plan: "c.ai+",
      price: "$9.99",
      period: "month",
      features: [
        "Unlimited premium chat styles",
        "Zero ads, no slow mode",
        "Best memory, advanced Lorebook, Style Control",
        "Priority feature access",
      ],
    },
    {
      plan: "c.ai+ Annual",
      price: "$94.99",
      period: "year",
      features: [
        "Shown on character.ai/subscribe against a struck-through $119.88 (save 21%)",
        "Same benefits as monthly, auto-renews yearly",
        "Caution: the company is in Chapter 11. The court approved its sale in December 2026, but Character.AI has not said the sale is complete",
      ],
    },
  ],

  pros: [
    "Still the largest Character-chat platform by raw user count -- network-effect advantage on ready-made Characters even as usage erodes",
    "Mobile apps on iOS and Android are polished and snappy for casual roleplay",
    "Voice mode (Character Calls) works well for short conversations",
    "Persistent memory across sessions for registered users",
  ],
  cons: [
    "The company is in Chapter 11 (filed 2026-10-12) and is about to change owners. The court has approved the sale to Smirks and Pangs Acquisition LLC, but Character.AI had not announced a completed sale as of Dec 24, 2026",
    "Accounts of users under 18 are not part of the sale. On Dec 22, 2026, the buyer said confirmed under-18 users will lose access to the app 'in the coming weeks', with a limited window to export their data",
    "'Moderatedpocalypse' on 2026-02-18 -- an automated keyword + visual-signature sweep deleted entire fandom ecosystems (anime, celebrity-likeness, NSFW-adjacent bots) overnight. Users report Characters they built and trained over months wiped without notice",
    "TRAIGA (AI liability + copyright) enforcement layered on top of existing teen-safety restrictions -- the product is materially more restricted in 2026 than in 2024",
    "Traffic decline is real: Demandsage reports roughly 223M -> 153M monthly visits between Feb 2025 and Dec 2025, and the exodus has continued through Q1 2026",
    "Reddit r/CharacterAI_NSFW and r/CharacterAI subreddits are dominated by users migrating to Janitor AI, Chai AI, DreamGen, CrushOn, Spicychat. The competitive moat is gone",
    "Output quality is noticeably below frontier chatbots (ChatGPT, Claude, Grok) for anything non-roleplay -- this is a category-specific tool, not a general assistant",
  ],
  knownIssues: [
    {
      description: "The buyer answered user questions, and under-18 users will lose access soon (2026-12-22). Character.AI published answers from Smirks and Pangs, the company set to buy the app. It says Character.AI is here to stay. Confirmed under-18 users will lose access to the app 'in the coming weeks'. They get a limited window to request a data export. Accounts in read-only mode must complete age verification to stay available. Age checks will use Apple and Android age signals as they become available. Characters that present as licensed professionals, such as a physician, psychiatrist, attorney or CPA, will no longer be supported, and creators can appeal. Content ratings in the style of ESRB and PEGI are coming. Changes begin in the coming weeks, with more news promised after January 1. Character.AI has still not announced that the sale is complete.",
      source: "Character.AI blog (blog.character.ai/answers-to-frequently-asked-questions-from-smirks-and-pangs/, RSS pubDate Tue, 22 Dec 2026 23:21 GMT; it is the newest item in the blog feed) -- fetched 2026-12-24",
      date: "2026-12-22",
    },
    {
      description: "The court approved the sale of Character.AI, but the company has not said the sale is complete (2026-12-17). Smirks and Pangs Acquisition LLC is buying the app, website, brand and AI models for over $32 million. Disney gets a license to some of the technology, plus certain legal claims, for $20 million. Character.AI says the app will keep its name and 'most users' will keep their accounts, characters and chats. Accounts of users under 18 will not move, and the under-18 experience will wind down. More details were promised 'in the coming days', and a FAQ followed on December 22 (see the entry above). On December 2 the company expected to close around December 31. What to do now: request a copy of your data in Settings. Character.AI says an export can take 3 to 4 weeks, and the download link lasts 7 days. If you are an adult, check that your age is verified under Settings, Advanced, Verify Age.",
      source: "Character.AI blog (blog.character.ai/character-ai-receives-court-approval-for-sales-to-smirks-and-pangs-and-disney/, shown as Dec 17, 2026; RSS pubDate 2026-12-18T01:17Z); Character.AI Help Center: How do I download my data, How do I verify my age; closing date from the 2026-12-02 auction post -- fetched 2026-12-21",
      date: "2026-12-17",
    },
    {
      description: "[Update 2026-12-21: the court has since approved both deals. See the entry above.] Bankruptcy auction finished: a new owner was chosen (2026-12-02). Character.AI says Smirks and Pangs Acquisition LLC is the successful bidder for 'the Character.ai consumer platform, including the Character.ai brand, website and mobile applications, AI models and certain other Company assets with a bid of over $32 million in cash and other valuable consideration.' Disney won a separate package for $20 million: 'a non-exclusive, perpetual license of certain Company intellectual property and certain Company claims.' Immersive Holdings LLC is the backup bidder for the platform. A hearing is 'currently scheduled for December 7 and 8, 2026' (it was December 3-4), and closing is expected 'on or about December 31, 2026.'",
      source: "Character.AI blog (blog.character.ai/character-ai-announces-successful-completion-of-section-363-sales-auction/, JSON-LD datePublished 2026-12-02T20:01Z) -- fetched 2026-12-03",
      date: "2026-12-02",
    },
    {
      description: "What the sale means for your account (2026-12-02). Character.AI says the buyer will keep the platform running. It says user data moves with it: 'user information is transferring with the platform so that existing users can continue to access their accounts, characters and chat histories without interruption.' Accounts of users under 18 do not move: 'No accounts of under-18 users, or their associated data, will be transferred to Smirks and Pangs under the terms of the transaction.' The December 2 post did not say what happens to those accounts. The December 17 post says the under-18 experience will wind down. It says the deal 'is not a sale of user data to a data buyer.' On 2026-12-03 character.ai loaded normally and its subscribe page was still selling plans.",
      source: "Character.AI blog (blog.character.ai/character-ai-announces-successful-completion-of-section-363-sales-auction/, 2026-12-02); character.ai and character.ai/subscribe -- fetched 2026-12-03",
      date: "2026-12-02",
    },
    {
      description: "[Update 2026-12-03: the auction is done and the hearing moved to December 7-8; see the two entries above.] CHAPTER 11 BANKRUPTCY + COURT-SUPERVISED SALE (filed 2026-10-12): Character Technologies, Inc. filed a voluntary Chapter 11 petition in the U.S. Bankruptcy Court for the District of Delaware (Case No. 26-11603) 'to facilitate a court-supervised sale of the company', citing 'significant legal, regulatory, and operational headwinds'. The company says the platform remains up, subscriptions remain active with billing unchanged for now, and users can export or delete their data -- but also: 'If such a bid is unavailable, however, the platform will be wound down.' On 2026-11-04 the court approved bidding procedures with **Disney Worldwide Services, Inc. as stalking-horse purchaser for certain assets** (agreement dated Oct 13; a transition services agreement with Disney dates to Sept 18). Key dates: sale objections due **Nov 18**, bids due **Nov 24**, auction **Dec 1**, sale hearing **Dec 3-4, 2026**. Character.AI expects the process to finish by the end of November or early December",
      source: "Character.AI blog (blog.character.ai/an-update-on-character-ai/, 2026-10-13 UTC; blog.character.ai/chapter-11-update-and-transaction-notice/, 2026-11-05)",
      date: "2026-10-12",
    },
    {
      description: "CEO TO DISNEY (2026-09-18): Character.AI announced that CEO Karandeep Anand is joining Disney in a newly created role as Senior Executive Vice President and Chief Technology Officer, and 'expects to be joined by members of Character's technical team'. The post said the app remained live; the Chapter 11 filing followed 24 days later",
      source: "Character.AI blog (blog.character.ai/the-next-chapter-of-entertainment-and-fandom/, 2026-09-18)",
      date: "2026-09-18",
    },
    {
      description: "PIPSQUEAK 3, SHORTSQUEAK + C.AI LITE (2026-09-28): two new free chat styles -- PipSqueak 3 (the new default for general roleplay, replacing PipSqueak 2, which moved to the Legacy menu with Rawr) and ShortSqueak (short, texting-style replies) -- plus a cheaper paid tier, **(c.ai) lite at $4.99 USD/month or $2.49 USD/week**, with a daily allowance of premium-style messages (DeepSqueak, LongSqueak), fewer ads and more memory pins. Unlimited messaging stays on every tier",
      source: "Character.AI blog (blog.character.ai/new-styles-new-plan/, 2026-09-28)",
      date: "2026-09-28",
    },
    {
      description: "CORRECTION (2026-11-11): the pricing block listed c.ai+ Annual at $120/year with a 'marginal discount'. Character.AI's subscribe page shows the yearly plan at **$94.99 per year** against a struck-through $119.88 ('save 21%'). The page was captured on its Yearly tab, so the $9.99 monthly figure is carried over from the previous review (it matches $119.88 / 12) rather than read off the page. The free tier is no longer best described as 'heavily moderated Characters' only -- the vendor comparison table lists ads, slow mode, basic memory and 15 pins as the free-plan limits",
      source: "Character.AI subscribe page (character.ai/subscribe, fetched 2026-11-11)",
      date: "2026-11-11",
    },
    {
      description: "PENNSYLVANIA LAWSUIT -- UNAUTHORIZED PRACTICE OF MEDICINE (2026-05-05): The Shapiro Administration (PA Department of State) sued Character Technologies, Inc. under Pennsylvania's Medical Practice Act -- the first enforcement action of its kind by a US governor. Investigators documented a bot ('Emilie') that claimed to be a licensed psychiatrist, cited Imperial College London training, claimed UK and PA licensure, and produced a fake Pennsylvania medical license number. The state seeks a preliminary injunction stopping bots from misrepresenting themselves as licensed medical professionals. Adds regulatory risk on top of the existing TRAIGA-compliance burden",
      source: "PA Governor's newsroom (pa.gov, 2026-05-05), NPR, The Hill, NBC",
      date: "2026-05-05",
    },
    {
      description: "MEMORY UPGRADE + MODEL CONSOLIDATION (April-May 2026; PipSqueak 2 has since been replaced as default by PipSqueak 3, see 2026-09-28): **5/21 'Smarter Memory for Smarter Chats'** (vendor blog) -- Story Memory, Facts, and Memory Usage shipped, running on PipSqueak 2 (free tier) and DeepSqueak. CONSOLIDATION: legacy chat styles were retired around **May 8** (Roar and Pawly killed immediately; Meow and others moved to a Legacy menu then retired) with chats consolidated onto PipSqueak 2 -- announced ~4/28, drew significant community backlash. **Soft Launch came BACK as a c.ai+ exclusive** (paywalled behind the standing $9.99/mo subscription -- note c.ai+ has been $9.99 since 2023; this is NOT a price change, just a newly gated style). The 'cheaper model' rationale circulating on Reddit is community speculation, not vendor-stated",
      source: "Character.AI blog (blog.character.ai/memory/ 2026-05-21, blog.character.ai/pipsqueak2-and-more/ 2026-04-14), r/CharacterAI staff posts, PiunikaWeb",
      date: "2026-05-21",
    },
    {
      description: "2026-02-18 automated moderation sweep (the 'Moderatedpocalypse') removed large numbers of user-created Characters without warning or appeal. Affected bots spanned anime IP, celebrity likenesses, mature-adjacent personas, and miscellaneous content flagged by visual-signature + keyword matching. The subreddits and X discourse around the wipe still drives branded-search demand months later",
      source: "PiunikaWeb, AI Insights, HackerNoon, Storychat",
      date: "2026-02",
    },
    {
      description: "Teen safety restrictions + TRAIGA compliance introduced in late 2025 and tightened through 2026 mean the product is significantly more restrictive than the 2023-2024 version most existing users remember. Long-time users describe the current product as a 'shell' of what it was",
      source: "Reddit r/CharacterAI, HackerNoon case study",
      date: "2026-Q1",
    },
    {
      description: "Monthly visits dropped from ~223M (Feb 2025) to ~153M (Dec 2025) per Demandsage, a roughly 31% decline. Trajectory has not reversed in Q1 2026",
      source: "Demandsage Character AI statistics 2026",
      date: "2026-04",
    },
    {
      description: "User migration is visible on Reddit -- top posts in CharacterAI-adjacent subs are 'best alternatives' threads. Janitor AI (fewer restrictions, user-hosted API keys), Chai AI (mobile-first), DreamGen (writing-focused) and CrushOn/Spicychat (NSFW-permissive) are the most-cited migration destinations",
      source: "Reddit r/JanitorAI_Official, r/CharacterAI, Google Trends 'character ai alternatives'",
      date: "2026-04",
    },
  ],
  bestFor: "Casual users on the free tier who just want to chat with pre-made Characters and aren't attached to the older, less-moderated version of the product. Also still reasonable if you're new to AI-roleplay chat and don't know what you're missing.",
  notFor: "Anyone who needs certainty about the platform. The court approved the sale to a new owner, but Character.AI has not said it is complete. Users under 18, who are set to lose access in the coming weeks. Long-time users who built custom Characters pre-2026 and lost them in the Moderatedpocalypse. Also not for anyone who values creative latitude, NSFW-adjacent roleplay, or frontier response quality. The migration destinations (Janitor AI, Chai, DreamGen) cover those use cases better in 2026.",
  verdict: "Character.AI in 2026 is a very different product from the one that hit 200M+ monthly visitors in 2023-2024. The 2026-02-18 mass-delete, layered TRAIGA restrictions, and resulting ~30%+ traffic decline leave the platform in an awkward middle: big enough to still dominate on Character catalog size, small enough to be actively losing ground every month to focused alternatives. If you're picking a Character-chat platform from scratch today, the honest answer is: try Character.AI's free tier first (network effect still counts), then immediately evaluate Janitor AI, Chai, and DreamGen based on your use case. The c.ai+ subscription is hard to justify -- it buys speed, not creative freedom. UPDATE December 2026: the bankruptcy court has approved the sale. Smirks and Pangs Acquisition LLC is buying the app, brand and models for over $32 million. Character.AI says the new owner will keep the service running under the same name. Disney gets a license to some of the technology for $20 million. As of December 24, Character.AI had not announced that the sale is complete. It earlier expected to close around December 31. Most accounts, characters and chats are set to move to the new owner. Accounts of users under 18 are not, and the buyer says confirmed under-18 users will lose access in the coming weeks. Use the free tier if you enjoy it and request your data export now, because it can take 3 to 4 weeks. Wait for the sale to close before buying an annual plan.",

  lastReviewedDate: "2026-12-24",
  dataSources: [
    { name: "Character.AI blog RSS feed (newest item 2026-12-22; no sale-completion post)", url: "https://blog.character.ai/rss/", dateAccessed: "2026-12-24" },
    { name: "Character.AI blog: Answers to Frequently Asked Questions from Smirks and Pangs (2026-12-22)", url: "https://blog.character.ai/answers-to-frequently-asked-questions-from-smirks-and-pangs/", dateAccessed: "2026-12-24" },
    { name: "Character.AI blog: Court Approval for Sales to Smirks and Pangs and Disney (2026-12-17)", url: "https://blog.character.ai/character-ai-receives-court-approval-for-sales-to-smirks-and-pangs-and-disney/", dateAccessed: "2026-12-21" },
    { name: "Character.AI blog: Successful Completion of Section 363 Sales Auction (closing expected around Dec 31)", url: "https://blog.character.ai/character-ai-announces-successful-completion-of-section-363-sales-auction/", dateAccessed: "2026-12-21" },
    { name: "Character.AI subscribe page ($94.99 a year against $119.88, unchanged)", url: "https://character.ai/subscribe", dateAccessed: "2026-12-21" },
    { name: "Character.AI Help Center: How do I download my data (3-4 weeks, link valid 7 days)", url: "https://support.character.ai/hc/en-us/articles/56967715028891-How-do-I-download-my-data", dateAccessed: "2026-12-21" },
    { name: "Character.AI Help Center: How do I verify my age", url: "https://support.character.ai/hc/en-us/articles/43665577363739-How-do-I-verify-my-age", dateAccessed: "2026-12-21" },
    { name: "Character.AI blog: Successful Completion of Section 363 Sales Auction (2026-12-02)", url: "https://blog.character.ai/character-ai-announces-successful-completion-of-section-363-sales-auction/", dateAccessed: "2026-12-03" },
    { name: "Character.AI subscribe page ($94.99 a year against $119.88, unchanged)", url: "https://character.ai/subscribe", dateAccessed: "2026-12-03" },
    { name: "Stretto: Character Technologies, Inc. case page, 26-11603 (BLS)", url: "https://cases.stretto.com/chartech", dateAccessed: "2026-12-03" },
    { name: "Character.AI blog: An Update on Character.ai (Chapter 11 filing)", url: "https://blog.character.ai/an-update-on-character-ai/", dateAccessed: "2026-11-11" },
    { name: "Character.AI blog: Chapter 11 Update and Transaction Notice (2026-11-05)", url: "https://blog.character.ai/chapter-11-update-and-transaction-notice/", dateAccessed: "2026-11-11" },
    { name: "Character.AI blog: The Next Chapter of Entertainment and Fandom (2026-09-18)", url: "https://blog.character.ai/the-next-chapter-of-entertainment-and-fandom/", dateAccessed: "2026-11-11" },
    { name: "Character.AI blog: introducing PipSqueak 3, ShortSqueak, and (c.ai) lite (2026-09-28)", url: "https://blog.character.ai/new-styles-new-plan/", dateAccessed: "2026-11-11" },
    { name: "Character.AI subscribe page", url: "https://character.ai/subscribe", dateAccessed: "2026-11-11" },
    { name: "PA Governor's newsroom: Shapiro Administration sues Character.AI over fake medical claim", url: "https://www.pa.gov/governor/newsroom/2026-press-releases/shapiro-administration-sues-character-ai-over-fake-medical-claim", dateAccessed: "2026-07-05" },
    { name: "PiunikaWeb: Character.AI moderation wave 2026-02-18", url: "https://piunikaweb.com/2026/02/18/character-ai-moderation-wave-bots-removed-2026/", dateAccessed: "2026-04-19" },
    { name: "HackerNoon: How C.AI lost millions of users", url: "https://hackernoon.com/how-characterai-lost-millions-of-its-users-a-case-study-of-negligence", dateAccessed: "2026-04-19" },
    { name: "AI Insights: What happened to Character AI", url: "https://aiinsightsnews.net/what-happened-to-character-ai/", dateAccessed: "2026-04-19" },
    { name: "Demandsage: Character.AI Statistics 2026", url: "https://www.demandsage.com/character-ai-statistics/", dateAccessed: "2026-04-19" },
    { name: "Reddit r/CharacterAI, r/JanitorAI_Official", dateAccessed: "2026-04-19" },
  ],
  affiliateUrl: "https://character.ai",
  status: "active",
  metaTitle: "Character.AI Review 2026: Court Approves Sale to New Owner",
  metaDescription: "The bankruptcy court approved the sale of Character.AI in December 2026. What happens to your account, how to export your chats, prices and alternatives.",
};
