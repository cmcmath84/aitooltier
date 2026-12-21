import { ToolReview } from "@/lib/types";

export const alexaPlus: ToolReview = {
  slug: "alexa-plus",
  name: "Alexa+",
  tagline: "**Echo Show 16 began shipping in the U.S. on Dec 16, 2026 at $499.99, with the latest Alexa+ built in. Alexa also arrived in the Amazon Photos app on Dec 15.** Amazon's rebuilt consumer AI assistant runs on Echo, Fire TV, the Alexa app and Alexa.com. It is free with Prime, or $19.99 a month without.",
  category: "ai-chatbots",
  url: "https://www.amazon.com/alexaplus",

  scores: {
    easeOfUse: 9.5,
    outputQuality: 7,
    value: 8.5,
    features: 8,
    overall: 8.3,
  },

  hasFreeTier: true,
  pricing: [
    {
      plan: "Free (limited)",
      price: "$0",
      features: [
        "Limited Alexa+ experience on Alexa.com, in the Alexa app, on compatible Fire TV devices and Amazon Alexa Tablets",
        "Alexa+ on Echo devices requires Prime or the Standard plan",
      ],
    },
    {
      plan: "Prime Included",
      price: "$0",
      features: [
        "Full access free with a Prime membership (Prime is $14.99/month, or $139/year paid annually)",
        "Works on compatible Echo devices, Fire TV, the Alexa app and Alexa.com",
        "Multi-turn agent tasks, memory, cross-app chaining",
      ],
    },
    {
      plan: "Standard",
      price: "$19.99",
      period: "month",
      features: [
        "For non-Prime households",
        "Alexa+ on compatible Echo devices plus full access to Alexa.com and the Alexa app",
        "No Prime benefits bundled",
        "Non-Prime customers can try Alexa+ free for 3 months with an eligible device purchase",
      ],
    },
  ],

  pros: [
    "Actually useful on-device now -- multi-turn conversations on Echo that don't reset every query, Fire TV navigation that works, and task chaining across apps (book a reservation while setting a timer)",
    "Free for Prime members -- if you already pay for Prime ($14.99/month), you're getting a major AI assistant rollout at no additional cost, which is structurally hard to beat on value",
    "Install base is unmatched -- hundreds of millions of existing Alexa devices auto-upgraded to Alexa+ on rollout, so the ecosystem is there from day one without anyone needing to buy new hardware",
    "Smart home and device control is still the best in class -- this is the use case where voice-first actually makes sense, and Alexa+ keeps the lead over Google Assistant and Siri",
  ],
  cons: [
    "Output quality lags ChatGPT/Gemini for knowledge tasks -- ask it something nuanced and you'll feel the gap immediately, this is not GPT-5-class reasoning",
    "Amazon ecosystem lock-in (Prime Video over Netflix, Whole Foods over other delivery, Kindle over other e-books) makes some responses feel commercial rather than genuinely helpful",
    "Privacy concerns persist -- always-on microphones in your house remain Amazon's data, and the company's track record on voice recording retention and review has been mixed",
    "Multi-turn agent tasks still break on edge cases -- anything sophisticated that works reliably in ChatGPT often stumbles on Alexa+, especially when it spans more than two apps",
  ],
  knownIssues: [
    {
      description: "Amazon began sharing its shopping assistant with a rival assistant on December 21, 2026. Instinct, a personal AI assistant that works over iMessage and RCS, can now ask Alexa for Shopping for product ideas and show them in the chat. You do not need to link an Amazon account. To buy, you follow a link to the Amazon app or website and check out there. It is open to all Instinct customers in the U.S. The link between the two uses Amazon's Shopping MCP. This is about Alexa for Shopping, so nothing changes on Echo devices or in the price of Alexa+.",
      source: "About Amazon: Amazon and Instinct partner to make AI shopping easier (aboutamazon.com/news/retail/amazon-instinct-alexa-for-shopping, 2026-12-21) -- fetched 2026-12-21",
      date: "2026-12-21",
    },
    {
      description: "Echo Show 16 shipping and Alexa in Amazon Photos (2026-12-16). Echo Show 16 started shipping to U.S. customers on December 16. The standard display costs $499.99 and the glare-cutting Nanomatte display costs $569.99. A swivel-and-tilt stand is $124.99 and a fixed stand is $69.99. It ships with the latest Alexa+, which groups conversations into Cards you can reopen in the Alexa app and on Alexa.com. Amazon notes that certain features require Alexa+, which is included with Prime. On December 15 Amazon said Alexa is now in the Amazon Photos app to find photos and build albums and slideshows. That is rolling out over the coming weeks on iOS and Android for U.S. customers with Prime or an Alexa+ subscription",
      source: "Amazon newsroom (aboutamazon.com/news/devices/echo-show-16-setup-features, /news/amazon-prime/how-to-use-amazon-photos-storage)",
      date: "2026-12-16",
    },
    {
      description: "Alexa for Shopping by text (2026-11-06). Amazon's shopping assistant, which combines Rufus and Alexa+, can now be reached by text message. Customers text a request and it finds products, builds the cart, makes the purchase and sends delivery updates. It can also text you when an item hits a target price. Amazon says Alexa for Shopping is available in full in 13 countries, and that what you tell Alexa on an Echo informs your shopping on Amazon. The post was first published November 6 and updated November 13",
      source: "Amazon newsroom (aboutamazon.com/news/retail/alexa-for-shopping-text-to-shop, /alexa-for-shopping-ai-assistant)",
      date: "2026-11-06",
    },
    {
      description: "NEW ECHO LINEUP + HOME MAP + JAPAN (2026-10-28 / 10-29): Amazon announced five devices 'powered by the latest Alexa' -- **Echo Show 16** (16-inch full HD screen, Fire TV built in), **Echo Time** (a nightstand smart clock), **Alexa Photo Frame**, a next-generation **Echo Dot** (built-in smart home hub, eero Wi-Fi extender, AZ3 silicon with an AI Accelerator) and **Echo Studio with Home Camera** (visual context for Alexa). **Alexa Home Map** is a new interactive 3D map of the home showing and controlling connected devices. Internationally, Alexa+ began rolling out in Japan on October 29, 2026 under Early Access (free during Early Access, then free for Prime members or 3,000 yen per month); Amazon lists the U.S., UK, Canada, Mexico, India, Italy, Spain, Germany, Austria, Brazil, France and Australia as already live and says more than 10 additional countries follow in 2027. Canada has left Early Access at $27.99 CAD per month for non-Prime members",
      source: "Amazon newsroom (aboutamazon.com/news/devices/new-alexa-devices-2026, /alexa-home-map-3d-smart-home-view, /alexa-plus-international-launch)",
      date: "2026-10-29",
    },
    {
      description: "CORRECTION (2026-11-11): the pricing block showed two tiers and quoted Prime at '$149/year'. Amazon's Alexa+ page lists three: a **Free** limited experience on Alexa.com, the Alexa app, compatible Fire TV devices and Amazon Alexa Tablets; **free with Prime**; and a **Standard** plan at $19.99/month for non-Prime households. The page states Prime as $14.99/month; no annual Prime price appears there, so the $149/year figure was removed rather than re-asserted",
      source: "Amazon Alexa+ page (amazon.com/alexaplus, fetched 2026-11-11)",
      date: "2026-11-11",
    },
    {
      description: "ALEXA PODCASTS SHIPPED (2026-05-18): Alexa+ can now generate on-demand podcast episodes on any topic, with two AI co-host voices. Users preview the episode plan and adjust length and tone before generation; content is sourced from 200+ licensed publications (AP, Reuters, Washington Post, TIME, Forbes, local papers). US Alexa+ customers only; included with Prime, $19.99/mo otherwise",
      source: "Amazon newsroom (aboutamazon.com), TechCrunch 2026-05-18",
      date: "2026-05-18",
    },
    {
      description: "Cross-device conversation handoff occasionally drops context when moving from Echo to Fire TV mid-task, forcing users to repeat prompts",
      source: "Reddit r/alexa",
      date: "2026-03",
    },
    {
      description: "Non-Prime $19.99 pricing feels steep next to free basic Alexa, especially since new capabilities roll out unevenly across older devices",
      source: "The Verge Alexa+ review",
      date: "2026-02",
    },
  ],
  bestFor: "Households already in the Amazon ecosystem (Prime, multiple Echo devices, Fire TV, Ring) -- especially families who use voice assistants for everyday tasks. If you're a Prime subscriber with Alexa hardware, Alexa+ is essentially a free major upgrade that lands where you already are.",
  notFor: "Users outside the Amazon ecosystem, privacy-conscious users who don't want always-on microphones, or anyone who wants the smartest AI assistant available. ChatGPT on iOS and Gemini on Android both produce noticeably better outputs and don't require hardware investment.",
  verdict: "Alexa+ is Amazon's overdue upgrade to what voice assistants should have been three years ago -- genuine multi-turn agent capability, persistent memory, and task chaining across your home ecosystem. It's not ChatGPT-smart, but for Prime households the value math is hard to beat: every Echo device in the house just got materially more capable for zero additional cost. The honest read: if you already own Alexa hardware and pay for Prime, Alexa+ is a no-brainer starting today. If you're picking a single AI assistant in 2026 and starting from zero, Gemini on Android or ChatGPT on iOS offers better intelligence for free.",

  lastReviewedDate: "2026-12-21",
  dataSources: [
    { name: "About Amazon: Amazon and Instinct partner to make AI shopping easier (2026-12-21)", url: "https://www.aboutamazon.com/news/retail/amazon-instinct-alexa-for-shopping", dateAccessed: "2026-12-21" },
    { name: "Amazon newsroom: Echo Show 16 is now shipping (2026-12-16)", url: "https://www.aboutamazon.com/news/devices/echo-show-16-setup-features", dateAccessed: "2026-12-17" },
    { name: "Amazon newsroom: Alexa is now in the Amazon Photos app (2026-12-15; also states Prime at $139 per year)", url: "https://www.aboutamazon.com/news/amazon-prime/how-to-use-amazon-photos-storage", dateAccessed: "2026-12-17" },
    { name: "Amazon newsroom: Alexa for Shopping can now help you shop over text (2026-11-06)", url: "https://www.aboutamazon.com/news/retail/alexa-for-shopping-text-to-shop", dateAccessed: "2026-12-17" },
    { name: "Amazon newsroom: Alexa for Shopping, the assistant that combines Rufus and Alexa+", url: "https://www.aboutamazon.com/news/retail/alexa-for-shopping-ai-assistant", dateAccessed: "2026-12-17" },
    { name: "Amazon newsroom: Amazon unveils its newest lineup of Alexa devices (2026-10-28)", url: "https://www.aboutamazon.com/news/devices/new-alexa-devices-2026", dateAccessed: "2026-12-17" },
    { name: "Amazon newsroom: Alexa Home Map (2026-10-28)", url: "https://www.aboutamazon.com/news/devices/alexa-home-map-3d-smart-home-view", dateAccessed: "2026-11-11" },
    { name: "Amazon newsroom: Alexa+ international launch (updated 2026-10-28)", url: "https://www.aboutamazon.com/news/devices/alexa-plus-international-launch", dateAccessed: "2026-12-17" },
    { name: "Amazon newsroom: Alexa Podcasts", url: "https://www.aboutamazon.com/news/devices/alexa-podcasts-ai-generated-audio-episodes", dateAccessed: "2026-07-05" },
    { name: "Amazon Alexa+ product page", url: "https://www.amazon.com/alexaplus", dateAccessed: "2026-12-17" },
    { name: "TechCrunch: Alexa+ available to everyone in the U.S.", url: "https://techcrunch.com/2026/02/04/alexa-amazons-ai-assistant-is-now-available-to-everyone-in-the-u-s/", dateAccessed: "2026-04-16" },
    { name: "CNBC: Alexa+ US release", url: "https://www.cnbc.com/2026/02/04/amazon-alexa-plus-us-releas.html", dateAccessed: "2026-04-16" },
    { name: "The Verge Alexa+ review", dateAccessed: "2026-04-16" },
    { name: "Reddit r/alexa user reports", dateAccessed: "2026-04-16" },
  ],
  affiliateUrl: "https://www.amazon.com/alexaplus",
  status: "active",
  personality: {
    oneLiner: "The reborn voice assistant",
    tone: "Warm, casual, consumer-friendly. Alexa+ sounds like the same helpful-family-helper voice as classic Alexa, just now with the capability to actually follow through on complex multi-step tasks. Responses are concise and spoken-first, optimized for hearing rather than reading on a screen.",
    quirks: "Defaults toward Amazon ecosystem actions when ambiguous (Prime Video over Netflix, Whole Foods over other grocery). Occasionally references things it did 'for you' in shopping assistant mode. Still has the classic Alexa habit of asking clarifying questions out loud instead of making assumptions.",
  },
  metaTitle: "Alexa+ Review 2026: Amazon's Rebuilt AI Assistant, Tested",
  metaDescription: "Alexa+ review. Amazon's AI assistant on Echo and Fire TV: Echo Show 16 now shipping (Dec 2026), free with Prime, $19.99 Standard plan. Pros, cons.",
};
