import { ToolReview } from "@/lib/types";

export const murfAi: ToolReview = {
  slug: "murf-ai",
  name: "Murf AI",
  tagline: "**Murf's Finch speech-to-text model left beta on Nov 23, 2026, at $0.12 per hour of audio, and Murf On-Prem became generally available on Dec 7 for companies that want to run Murf's models on their own servers.** Text-to-speech that actually sounds like a real person read your script -- not a robot trying its best",
  category: "ai-voice-audio",
  url: "https://murf.ai",

  scores: {
    easeOfUse: 8,
    outputQuality: 7,
    value: 6,
    features: 7,
    overall: 7,
  },

  hasFreeTier: true,
  pricing: [
    {
      plan: "Studio Free",
      price: "$0",
      features: ["10 minutes of voice generation, 10 projects, 1 editor", "Try Business features with no downloads", "No commercial rights"],
    },
    {
      plan: "Studio Creator",
      price: "$19",
      period: "month, billed annually ($228/yr)",
      features: ["24 hours/year of voice generation, 100 projects", "200+ voices, styles and tonalities; unlimited downloads", "Commercial rights, Canva integration"],
    },
    {
      plan: "Studio Business",
      price: "$66",
      period: "month, billed annually ($792/yr)",
      features: ["96 hours/year of voice generation, 500 projects", "Business licence, emphasis, variability, Say It My Way", "48 hours transcription, PowerPoint and Google Slides plugins"],
    },
    {
      plan: "Studio Enterprise",
      price: "Custom",
      features: ["Unlimited generation, 5+ editors, unlimited viewers", "SSO, AI translation, MSA, no training on your data", "Custom voice clones as an add-on"],
    },
    {
      plan: "Murf API (pay as you go)",
      price: "$0.01",
      period: "per 1,000 characters (Falcon 2.1)",
      features: [
        "Falcon 2.1 TTS for real-time voice agents (under 100 ms to first audio) $0.01 / 1K chars; Gen3 studio-quality TTS $0.03 / 1K chars",
        "Finch speech-to-text $0.12 per hour of audio, live or uploaded files; voice changer $0.10 / minute; translation $0.02 / 1K chars",
        "$10 free API credit on the trial, no credit card; purchased credit never expires",
        "Enterprise API adds data residency, on-premise deployment, professional voice cloning and an SLA",
      ],
    },
  ],

  pros: [
    "Voice quality is genuinely impressive -- most listeners can't tell it's AI on the first listen",
    "The editor is simple and intuitive, you paste text and start tweaking pitch and pacing right away",
    "Good selection of accents and languages -- useful if you're producing content for different markets",
    "Emphasis and pause controls let you fine-tune delivery so it doesn't sound flat or monotone",
    "For developers, the API now covers both sides of a voice agent: Falcon 2.1 speech at $0.01 per 1,000 characters and Finch transcription at $0.12 per hour, with an on-premises option",
  ],
  cons: [
    "Generation is capped by the year, not the month: Creator's 24 hours and Business's 96 hours per year run out fast for weekly producers, and the advertised $19 and $66 prices assume annual billing",
    "Some voices still have an uncanny quality, especially with technical jargon or unusual names",
    "Free tier is basically a demo -- no downloads means you can't actually use the output for anything",
    "Voice cloning is not on any self-serve plan -- custom voice clones are an Enterprise add-on in Studio, and the API pricing page lists professional voice cloning under Enterprise too, so small creators who need their own voice should look at ElevenLabs",
  ],
  knownIssues: [
    {
      description: "Murf changed an API error code on December 28, 2026. A missing, invalid, inactive or expired API key or token now returns 401. Most of these cases used to return 403. If your code looks for 403 before it gets a new token and retries, check for 401 instead. A 403 now means the key is valid but is not allowed to do that action, for example on an Enterprise-only region. Dubbing and Speech to Text are unchanged.",
      source: "Murf API changelog, 'December 28, 2026 -- Breaking change: bad credentials now return 401' (murf.ai/api/docs/changelog.md) -- fetched 2026-12-28",
      date: "2026-12-28",
    },
    {
      description: "Murf can now transcribe each channel of a recording separately (2026-12-23, API changelog). This matters to developers who transcribe phone calls. Set multichannel to true on file transcription and every word comes back with its channel. That tells you who said what when a phone system records the agent on one channel and the customer on the other. It works with Finch-Indic and Finch-Global on files with up to 20 channels. Every channel is billed, so a 10-minute stereo file is billed as 20 minutes. Streaming still mixes stereo down to mono.",
      source: "Murf API changelog (murf.ai/api/docs/changelog, entry dated 'December 23, 2026') -- fetched 2026-12-24",
      date: "2026-12-23",
    },
    {
      description: "Murf's Gen 3 voices now send word timings by default (2026-12-17). This matters to developers, not Studio users. Every answer from the /v1/speech/generate endpoint now includes a wordDurations list. If your code does not expect it, send wordTimestamps set to false. Requests that already set that option behave as before. Live audio streams also got a small fix. After you clear a stream, new text sent in the same context keeps the same voice, so you do not have to send the voice settings again. No price changed in this entry.",
      source: "Murf API changelog (murf.ai/api/docs/changelog, entry dated 'December 17, 2026') -- fetched 2026-12-21",
      date: "2026-12-17",
    },
    {
      description: "API updates: word timestamps in every language and formatted transcripts by default (2026-12-13 and 2026-12-16). These changes matter to developers, not Studio users. Since Dec 13, Murf's speech to text writes numbers in written form by default, so a spoken amount comes back as digits with a currency sign. Apps that expect the spoken words must set text_formatting=false. Keyterms now fix words that sound like a requested term, and streaming accepts keyterms. A new background voice model cut the word error rate on Hindi calls with bystanders from 31.6% to 25.7%, by Murf's count. On Dec 16, Falcon word timestamps began working in every locale, including Japanese, Chinese, Korean and Arabic, where timings are approximate. They also map back to the text you sent through a new original_words field. No price changed in these entries.",
      source: "Murf API changelog (murf.ai/api/docs/changelog, entries dated 'December 16, 2026' and 'December 13, 2026') -- fetched 2026-12-17",
      date: "2026-12-16",
    },
    {
      description: "Murf On-Prem is generally available (2026-12-07). Murf's API changelog says companies can now run Falcon text to speech and Finch speech to text on their own GPUs, so text and audio stay inside their network. There are three modes. Online stays connected to Murf, Auto keeps serving if that link drops, and Offline runs fully air-gapped. Access is by request in the API dashboard, and Murf must approve it. The Gen 3 voice model is hosted only, so it is not part of On-Prem. Earlier, on Nov 14 and Nov 19, Murf listed Falcon 2.1 and Finch on AWS Marketplace, where they run inside a customer's own AWS account and AWS bills the usage.",
      source: "Murf API changelog (murf.ai/api/docs/changelog, entries dated 'Dec 7, 2026', 'Nov 19, 2026' and 'Nov 14, 2026') and Murf On-Prem docs (murf.ai/api/docs/on-premise/overview) -- fetched 2026-12-07",
      date: "2026-12-07",
    },
    {
      description: "Speech to text left beta, and Falcon 2.1 launched (2026-11-23). Murf launched Speech to Text in beta on Oct 22 and made it generally available on Nov 23. It uses two Finch models. Finch-Indic covers English (India) and 11 Indian languages, and Finch-Global covers English, German, Spanish, French, Italian, Portuguese and Dutch. It costs $0.12 per hour of audio, live or uploaded. On Oct 19, Murf launched Falcon 2.1, its low-latency voice model for agents, with more natural voices. The pricing page now lists Falcon 2.1 at $0.01 and Gen3 at $0.03 per 1,000 characters. Since Nov 19, making a voice clone through the API needs a recorded consent statement from the speaker.",
      source: "Murf API changelog (murf.ai/api/docs/changelog, entries dated Oct 19, Oct 22, Nov 19, Nov 20, Nov 23 and Dec 1, 2026) and Murf pricing page (murf.ai/pricing, API tab) -- fetched 2026-12-07 via curl and Firecrawl",
      date: "2026-11-23",
    },
    {
      description: "PRICING REFRESH -- STUDIO PRICES LOWER BUT ANNUAL, CLONING MOVED TO ENTERPRISE, AND A PAY-AS-YOU-GO API (murf.ai/pricing checked 2026-10-12, vendor-primary; this page was last reviewed 2026-03-27): the pricing page now has API, Studio and Dub tabs and Murf brands itself a 'Voice and Conversational Agent Platform'. **Studio:** Free (10 minutes, 10 projects, no downloads, no commercial rights); **Creator $19 per month billed annually ($228/year)**, 24 hours/year of generation, 100 projects, 200+ voices, commercial rights; **Business $66 per month billed annually ($792/year)**, 96 hours/year, 500 projects, business licence, 48 hours of transcription, PowerPoint/Slides plugins; Enterprise custom with SSO, AI translation and **custom voice clones as an add-on**. This page previously listed Creator $29 and Business $79 per month and said cloning came with Business; the monthly-billing prices were not rendered on the page (a 'Saved 33%' toggle implies higher month-to-month rates), so only the annual figures are quoted here. **API:** $10 free trial credit; pay as you go at **$0.01 per 1,000 characters for Falcon** (built for voice agents, under 100 ms to first audio) and **$0.03 per 1,000 for Gen2**; voice changer $0.10/minute; translation $0.02 per 1,000 characters; credit never expires; Enterprise adds data residency and on-premise deployment. No ownership change found.",
      source: "Murf pricing page (murf.ai/pricing, API tab and Studio tab) -- fetched 2026-10-12 via Firecrawl, Studio tab rendered with a scripted tab click (plain curl returns a client-rendered shell)",
      date: "2026-10-12",
    },
    {
      description: "Long-form scripts (10+ minutes) sometimes produce audio with inconsistent pacing between sections",
      source: "G2 Reviews",
      date: "2026-02",
    },
    {
      description: "Exported audio occasionally has slight clipping at the beginning of sentences after pauses",
      source: "Reddit r/voiceover",
      date: "2026-01",
    },
  ],
  bestFor: "Content creators and course builders who need professional voiceovers without hiring voice talent.",
  notFor: "Anyone who needs truly emotional or nuanced delivery -- AI voice still can't match a skilled human narrator.",
  verdict: "Murf AI delivers solid text-to-speech that's good enough for explainer videos, e-learning, and podcasts. The voices are natural-sounding and the editor is easy to use. But the pricing feels aggressive for the generation limits you get, and the free tier is too restricted to properly evaluate the product. If you're producing a lot of audio content, the per-hour cost adds up quickly compared to alternatives like ElevenLabs. Murf is also becoming a voice-agent platform. Its API now covers fast speech (Falcon 2.1), transcription (Finch) and on-premises hosting, which matters more to developers than to Studio users.",

  lastReviewedDate: "2026-12-28",
  dataSources: [
    { name: "Murf API changelog (2026-12-28: bad credentials now return 401)", url: "https://murf.ai/api/docs/changelog.md", dateAccessed: "2026-12-28" },
    { name: "Murf API changelog (newest entry 2026-12-23: multichannel file transcription)", url: "https://murf.ai/api/docs/changelog.md", dateAccessed: "2026-12-24" },
    { name: "Murf API changelog (newest entry 2026-12-17)", url: "https://murf.ai/api/docs/changelog", dateAccessed: "2026-12-21" },
    { name: "Murf API changelog (December 13 and December 16, 2026 entries: text formatting default, keyterms, word timestamps in all locales)", url: "https://murf.ai/api/docs/changelog", dateAccessed: "2026-12-17" },
    { name: "Murf AI: Pricing -- API tab (Falcon 2.1, Gen3, Finch) and Studio tab (Creator $19, Business $66 billed annually)", url: "https://murf.ai/pricing", dateAccessed: "2026-12-07" },
    { name: "Murf API changelog (Falcon 2.1 Oct 19, Speech to Text GA Nov 23, On-Prem GA Dec 7, 2026)", url: "https://murf.ai/api/docs/changelog", dateAccessed: "2026-12-07" },
    { name: "Murf API docs: Murf On-Prem", url: "https://murf.ai/api/docs/on-premise/overview", dateAccessed: "2026-12-07" },
    { name: "Murf API docs: Speech to Text (Finch-Indic and Finch-Global)", url: "https://murf.ai/api/docs/speech-to-text", dateAccessed: "2026-12-07" },
    { name: "Murf AI official site", dateAccessed: "2026-03-27" },
    { name: "G2 Reviews", dateAccessed: "2026-03-27" },
    { name: "Reddit r/voiceover", dateAccessed: "2026-03-27" },
  ],
  affiliateUrl: "https://murf.ai",
  status: "active",
  metaTitle: "Murf AI Review 2026: Studio From $19/mo, Falcon 2.1 API",
  metaDescription: "Murf AI review: Studio from $19/mo billed annually, Falcon 2.1 voice API at $0.01 per 1,000 characters, Finch speech-to-text at $0.12/hour. Checked Dec 2026.",
};
