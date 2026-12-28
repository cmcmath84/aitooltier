import { ToolReview } from "@/lib/types";

export const speechify: ToolReview = {
  slug: "speechify",
  name: "Speechify",
  tagline: "**Speechify Premium is $139 a year, about $11.58 a month, with 400+ AI voices in 60+ languages and speeds up to 4.5x.** The monthly plan was $29 when the pricing page last listed it on 2026-12-09, and the page now shows that price only at checkout. The text-to-speech reader turns PDFs, books, docs and web pages into natural-sounding audio on phone, desktop and web.",
  category: "ai-voice-audio",
  url: "https://speechify.com",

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
      plan: "Free",
      price: "$0",
      features: [
        "10 standard voices",
        "Up to 1.5x speed",
        "Upload up to 5 files",
        "Voice typing (dictation)",
      ],
    },
    {
      plan: "Premium",
      price: "$29",
      period: "month (billed monthly; listed on 2026-12-09, and the pricing page now shows this price only at checkout)",
      features: [
        "400+ natural AI voices in 60+ languages",
        "Up to 4.5x speed",
        "Scan & Listen (OCR)",
        "AI summaries, quizzes, podcasts and a voice companion",
        "Unlimited voice typing",
        "Offline listening in the iPhone and Android apps",
      ],
    },
    {
      plan: "Premium (Annual)",
      price: "$139",
      period: "year (about $11.58 a month; Speechify says about 60% less than monthly)",
      features: [
        "All Premium features",
        "The free trial lasts 3 or 7 days, needs a card and turns into a paid plan at the price shown at checkout unless you cancel",
      ],
    },
    {
      plan: "Studio Starter",
      price: "$100",
      period: "year",
      features: [
        "86,400 Studio credits (voiceover 1 credit/sec, dubbing 3/sec, avatar 30/sec)",
        "400+ voices; Voiceover, Dubbing and Voice Changer studios",
        "Stock music, video, images and sound effects",
        "Commercial usage rights",
      ],
    },
    {
      plan: "Studio Creator",
      price: "$300",
      period: "year",
      features: [
        "345,600 Studio credits",
        "Everything in Studio Starter",
        "Studio also has a free plan: 600 credits, no commercial rights",
      ],
    },
  ],

  pros: [
    "Premium voices sound genuinely natural -- among the best TTS quality available for reading",
    "Works across platforms: browser extension, mobile app, desktop, and PDF/doc imports",
    "OCR scanning lets you listen to physical documents and images with text",
    "60+ language support makes it useful for language learners and multilingual users",
  ],
  cons: [
    "Free tier is thin -- 10 standard voices, a 1.5x speed cap and only 5 file uploads push you to pay quickly",
    "Month-to-month Premium was $29 when the pricing page last listed it (2026-12-09), and the page now shows that price only at checkout; the cheaper $139/year rate is charged upfront",
    "Frequently bugs out at higher speeds, pausing after every line on imported documents",
    "The 4.5x top speed is a marketing number -- few people can follow audio that fast",
    "The free trial needs a card and rolls straight into the $139 yearly plan unless you cancel in time; users say cancellation is clunky",
  ],
  knownIssues: [
    {
      description: "The pricing page now shows the monthly price only at checkout: On December 28, 2026, speechify.com/pricing listed Premium as $11.58 a month with a total of $139, billed yearly. The $29 monthly price that the page showed on December 9 is gone from it. Speechify now says you see the monthly price at checkout, and that the yearly plan costs about 60% less than paying month to month. The free trial lasts 3 or 7 days and needs a payment method. The page also says most of the 400+ voices run on Simba 3.5, the voice model Speechify builds itself. Speechify claims Simba 3.5 beat ElevenLabs Eleven v4 by 1184 to 1159 in blind listening tests by Artificial Analysis, in English, in December 2026. Studio prices are unchanged.",
      source: "speechify.com/pricing and speechify.com/pricing-studio (rendered via Firecrawl); speechify.com/news and speechify.com/blog -- fetched 2026-12-28",
      date: "2026-12-28",
    },
    {
      description: "Yearly price confirmed, and Premium now lists fewer voices: On December 9, 2026, speechify.com/pricing confirmed the yearly price this page could not re-check in October. Premium is $139 a year, or $29 billed monthly. Speechify now lists 400+ voices in 60+ languages and a top speed of 4.5x, not the 1,000+ voices and 5x this page showed. Premium also includes unlimited voice typing, AI quizzes, AI podcasts and an AI voice companion. The free plan has 10 standard voices, 1.5x speed, up to 5 file uploads and voice typing. The free trial needs a card and turns into the yearly plan unless you cancel. Studio prices are unchanged.",
      source: "speechify.com/pricing, speechify.com/pricing-studio and the speechify.com homepage FAQ (rendered via Firecrawl) -- fetched 2026-12-09",
      date: "2026-12-09",
    },
    {
      description: "Speechify's own voice model now reads 48 languages: Speechify launched Simba 3.5 on October 21, 2026. Simba is the text-to-speech model family Speechify builds itself. Simba 3.5 reads 48 languages with one model, up from six on Simba 3.0, and any voice in the catalog can read any of them. Right now it is offered to developers through the SpeechifyAI API, on every plan including Free. Speechify's post does not say whether the reader app uses it. On 2026-12-28 the pricing page said most of the app's 400+ voices run on Simba 3.5.",
      source: "Speechify blog, 'Speechify Simba 3.5: one voice model, 48 languages' (speechify.com/blog/speechify-simba-3-5/, published October 23, 2026) -- fetched 2026-12-09",
      date: "2026-10-21",
    },
    {
      description: "PRICING CHECK (2026-10-19): speechify.com/pricing now shows the reader's Premium plan at **$29/month billed monthly**, with a Yearly toggle advertised as 'save 60%'; the yearly figure did not render in our fetch, so the $139/year this page has carried since April is not re-verified. Premium now bundles Voice Typing dictation (which Speechify is promoting as a launch), AI Podcasts and a Voice AI Assistant alongside the reader. Speechify Studio is a separate subscription billed yearly: Free (600 credits, no commercial rights), Studio Starter $100/year (86,400 credits) and Studio Creator $300/year (345,600 credits), at 1 credit per second of voiceover, 3 for dubbing and 30 for avatars -- replacing the $19 / $49 monthly Studio rows this page showed.",
      source: "speechify.com/pricing, speechify.com/pricing-studio",
      date: "2026-10-19",
    },
    {
      description:
        "Users report being charged the full $139 annual fee after a 3-day free trial with no clear cancellation confirmation, especially through iOS App Store",
      source: "Trustpilot, Reddit",
      date: "2026-02",
    },
    {
      description:
        "App pauses after every line when reading imported documents or web links, making longer content frustrating to listen to",
      source: "Reddit, App Store reviews",
      date: "2026-01",
    },
    {
      description:
        "Kindle book reading is broken -- stops every couple of sentences and loses position",
      source: "Reddit r/speechify",
      date: "2025-12",
    },
  ],
  bestFor:
    "People with dyslexia, ADHD, or anyone who genuinely prefers audio over reading. The premium voices are excellent for turning articles and docs into listenable content.",
  notFor:
    "Casual users who just want to hear the occasional article. The free tier is too limited, and Premium at $29/month (or $139 a year upfront) is steep if you won't use it daily.",
  verdict:
    "Speechify's premium voices are genuinely good and the cross-platform support is solid. But the aggressive monetization leaves a bad taste -- the free tier is deliberately crippled, the trial is too short, and the upfront $139 yearly charge catches people off guard (a $29 month-to-month option exists, but Speechify itself says the yearly plan is about 60% cheaper). If you'll use it daily for work or accessibility, the yearly plan is reasonable. If you're just curious, the free tier won't tell you much.",

  lastReviewedDate: "2026-12-28",
  dataSources: [
    { name: "Speechify blog index (no product launch post newer than Simba 3.5)", url: "https://speechify.com/blog/", dateAccessed: "2026-12-28" },
    { name: "Speechify pricing", url: "https://speechify.com/pricing/", dateAccessed: "2026-12-28" },
    { name: "Speechify Studio pricing", url: "https://speechify.com/pricing-studio/", dateAccessed: "2026-12-28" },
    { name: "Speechify homepage and FAQ", url: "https://speechify.com/", dateAccessed: "2026-12-09" },
    { name: "Speechify news", url: "https://speechify.com/news/", dateAccessed: "2026-12-28" },
    { name: "Speechify blog: Simba 3.5", url: "https://speechify.com/blog/speechify-simba-3-5/", dateAccessed: "2026-12-09" },
    { name: "Speechify official site", dateAccessed: "2026-04-02" },
    { name: "Trustpilot reviews", dateAccessed: "2026-04-02" },
    { name: "Reddit r/speechify", dateAccessed: "2026-04-02" },
    { name: "RoboRhythms review", dateAccessed: "2026-04-02" },
  ],
  affiliateUrl: "https://speechify.com",
  status: "active",
  metaTitle: "Speechify Review 2026: Is Premium TTS Worth $29/Month?",
  metaDescription:
    "Honest Speechify review: 400+ AI voices and OCR scanning for $139/yr or $29/mo, but aggressive billing and a thin free tier. Updated December 2026.",
};
