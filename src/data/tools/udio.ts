import { ToolReview } from "@/lib/types";

export const udio: ToolReview = {
  slug: "udio",
  name: "Udio",
  tagline: "AI music generator known for detailed, realistic sound. Since 2025-10-29 you cannot download your songs or use them commercially, so it only suits making and sharing music on udio.com. The new licensed version planned for summer 2026 had still not appeared on 2026-12-21.",
  category: "ai-music-generators",
  url: "https://udio.com",

  scores: {
    easeOfUse: 7,
    outputQuality: 8,
    value: 5,
    features: 7,
    overall: 6.8,
  },

  hasFreeTier: true,
  pricing: [
    {
      plan: "Free",
      price: "$0",
      features: [
        "10 credits/day and 100 credits/month (no rollovers)",
        "Up to 4 songs generating at the same time",
        "Limit of 3 full-length (2:10) song generations per day",
        "Personal, non-commercial use only; downloads disabled",
      ],
    },
    {
      plan: "Standard",
      price: "$10",
      period: "month",
      features: [
        "$8/month billed annually ($96/year)",
        "2,400 credits/mo (monthly credit limit, no rollovers)",
        "2-minute generations without the 3-per-day limit; up to 6 songs at the same time",
        "Voice Control, music and lyric editing, songs from uploaded audio, style references, custom cover art",
        "Personal, non-commercial use only; no downloads (transition terms)",
      ],
    },
    {
      plan: "Pro",
      price: "$30",
      period: "month",
      features: [
        "$24/month billed annually ($288/year)",
        "6,000 credits/mo (monthly credit limit, no rollovers)",
        "Up to 10 songs generating at the same time",
        "All features from other plans",
        "Personal, non-commercial use only; no downloads (transition terms)",
      ],
    },
  ],

  pros: [
    "Audio quality is noticeably better than Suno -- instruments sound more realistic and the mix is cleaner",
    "Handles complex genres like jazz, classical, and prog rock better than any other AI music tool",
    "The inpainting feature lets you regenerate just a section of a song instead of starting over",
    "Vocal clarity and pronunciation are a step above the competition, especially on English lyrics",
    "Licensed footing: partnerships with Universal Music Group (2025-10-29) and Warner Music Group (2025-11-19, which also resolved WMG's copyright litigation), and paid credit limits were raised at the UMG switch-over (Standard 1,200 to 2,400; Pro 4,800 to 6,000)",
  ],
  cons: [
    "You cannot download what you make: Udio disabled downloading of audio, video, and stems on 2025-10-29, and its terms limit Output to 'personal and non-commercial purposes'. Songs can only be shared via udio.com links -- a dealbreaker for anyone who wants tracks for videos, streaming, or client work",
    "The interface is less intuitive than Suno -- more options but also more confusing for beginners",
    "Generation times are slower, especially during peak hours when the queue backs up",
    "Still no real mixing controls -- you can't adjust individual instrument levels or pan",
    "The licensed next-generation platform promised alongside the label deals had not appeared on udio.com as of 2026-12-21. The service still runs the older v1, v1.5, and v1.5 Allegro models",
    "Sony Music is still suing Udio, so not every major label is on board",
  ],
  knownIssues: [
    {
      description:
        "Sony Music is still suing Udio over copyright in a New York federal court. Universal and Warner dropped their parts of the case in November 2025, after they signed deals with Udio. Sony Music Entertainment, Arista Music and Arista Records did not. On 2026-12-01 the court ordered Udio to hand over a sample of its prompt and output logs by December 18 2026. Those logs are records of what users typed and what Udio made. On December 18 the judge moved the deadline. A neutral statistician must now pick the sample by January 15 2027, and Udio must hand it over by February 19 2027. The order does not say anything about changes for users.",
      source: "CourtListener: UMG Recordings, Inc. v. Uncharted Labs, Inc. (S.D.N.Y. 1:24-cv-04777), docket entries 193 and 196",
      date: "2026-12-18",
    },
    {
      description:
        "Udio made a licensing deal with the National Music Publishers' Association (NMPA), the US trade group for music publishers. Its head announced the deal on 2026-06-10 and called it one of the first industry-wide AI licences for publishers. The NMPA made a similar deal with another AI music firm, KLAY. This helps Udio get permission from songwriters as well as record labels. It did not bring back downloads or commercial use.",
      source: "NMPA: NMPA Inks Deals With Udio and KLAY",
      date: "2026-06-10",
    },
    {
      description:
        "You cannot download your songs or use them commercially. Udio turned off downloads of audio, video and stems on 2025-10-29, when it signed its deal with Universal Music Group. Its terms say 'you may use Output solely for your personal and non-commercial purposes'. This applies to the paid plans too. You can still share songs through udio.com links. We checked the terms again on 2026-12-21, and the latest version is still dated November 12 2025. On 2026-11-02 we lowered this page's value score from 7 to 5, because it had assumed that paid plans included downloads and commercial use.",
      source: "Udio Help Center: Changes associated with the UMG partnership (modified 2026-02-17); Udio Terms of Service (last revised 2025-11-12); Udio Help Center: Udio-WMG partnership",
      date: "2025-10-29",
    },
    {
      description:
        "Udio raised its paid credit limits when it signed the Universal deal in October 2025. Standard went from 1,200 to 2,400 credits a month. Pro went from 4,800 to 6,000. Prices stayed at $10 and $30 a month, or $96 and $288 a year. The free plan gives 10 credits a day, up to 100 a month. Unused monthly credits do not roll over. When we last saw add-on prices on 2026-11-02, extra credits cost $3 for 100 or $25 for 1,000. We checked the plan prices again on 2026-12-21 and they had not changed.",
      source: "Udio Help Center: Changes associated with the UMG partnership; udio.com/pricing",
      date: "2025-10-29",
    },
    {
      description:
        "Udio signed a licensing deal with the publisher Kobalt on 2026-04-10, after deals with Universal, Warner and Merlin. At the time, a new platform built on licensed music was planned for summer 2026, with stem separation but no raw downloads. That has not happened in public yet. On 2026-12-21, the newest post on Udio's blog was still from 2025-11-19. On 2026-12-14, Udio's help center still described the older v1, v1.5 and v1.5 Allegro models.",
      source: "Music Ally, CBC News (Kobalt deal); udio.com/blog and Udio Help Center (status checks 2026-12-14 and 2026-12-21)",
      date: "2026-04-10",
    },
    {
      description:
        "Extend feature occasionally produces a jarring transition where the tempo shifts unexpectedly",
      source: "Reddit r/udio",
      date: "2026-02",
    },
    {
      description:
        "Some users report generations getting stuck in queue for 10+ minutes during peak usage",
      source: "Udio Discord",
      date: "2026-03",
    },
  ],
  bestFor:
    "Hobbyists and music enthusiasts who want higher audio fidelity and nuanced genre handling for personal listening and sharing via udio.com links -- not for anything you need to download or use commercially.",
  notFor:
    "Creators who need downloadable audio, stems, or commercial rights (YouTube background music, client work, releases) -- Udio's transition terms allow personal, non-commercial use only with downloads disabled. Also not for casual users who just want the simplest path to a finished song without tweaking settings.",
  verdict:
    "Udio still trades ease of use for better output quality, and the inpainting feature is a genuine differentiator. But since 2025-10-29 it has been a personal, non-commercial, on-platform service: downloads of audio, video, and stems are disabled and the terms bar commercial use, while the licensed next-gen platform tied to its UMG and WMG deals has not shown up on udio.com as of December 2026. Sony Music is also still suing. The paid plans now include more credits (2,400 on Standard, 6,000 on Pro) at the same $10 and $30 prices, but if you need files you can actually use outside Udio, look elsewhere.",

  lastReviewedDate: "2026-12-21",
  dataSources: [
    { name: "Udio pricing page", url: "https://www.udio.com/pricing", dateAccessed: "2026-12-21" },
    { name: "CourtListener: UMG Recordings, Inc. v. Uncharted Labs, Inc. docket", url: "https://www.courtlistener.com/docket/68878697/umg-recordings-inc-v-uncharted-labs-inc/", dateAccessed: "2026-12-21" },
    { name: "NMPA: NMPA Inks Deals With Udio and KLAY (2026-06-10)", url: "https://www.nmpa.org/nmpa-inks-deals-with-udio-klay-marking-first-industry-wide-licensing-pacts-with-major-ai-music-firms/", dateAccessed: "2026-12-14" },
    { name: "Udio Help Center: Changes associated with the UMG partnership", url: "https://help.udio.com/en/articles/12683565-changes-associated-with-the-universal-music-group-umg-partnership", dateAccessed: "2026-12-21" },
    { name: "Udio Help Center: Udio-WMG partnership", url: "https://help.udio.com/en/articles/12874375-udio-warner-music-group-wmg-partnership", dateAccessed: "2026-12-14" },
    { name: "Udio Terms of Service (last revised 2025-11-12)", url: "https://www.udio.com/terms-of-service", dateAccessed: "2026-12-21" },
    { name: "Udio Help Center: Credits and credit limits", url: "https://help.udio.com/en/articles/10739134-credits-and-credit-limits", dateAccessed: "2026-12-14" },
    { name: "Udio blog", url: "https://www.udio.com/blog", dateAccessed: "2026-12-21" },
    { name: "Music Ally: Udio Kobalt deal 2026-04-10", url: "https://musically.com/2026/04/10/udio-signs-its-latest-ai-music-licensing-deal-with-kobalt/", dateAccessed: "2026-04-18" },
    { name: "CBC: Warner/Udio AI music", url: "https://www.cbc.ca/news/entertainment/warner-udio-ai-music-9.6986740", dateAccessed: "2026-04-18" },
    { name: "Reddit r/udio", dateAccessed: "2026-04-18" },
  ],
  affiliateUrl: "https://udio.com",
  status: "active",
  metaTitle: "Udio Review 2026: Higher-Fidelity AI Music, No Downloads",
  metaDescription:
    "Udio review: rich sound and section editing, but no downloads and no commercial use since Oct 2025. Free plan, Standard $10 and Pro $30 a month.",
};
