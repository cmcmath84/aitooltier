import { ToolReview } from "@/lib/types";

export const deepl: ToolReview = {
  slug: "deepl",
  name: "DeepL",
  tagline: "**DeepL launched Aure v2 on Nov 26, 2026. The new speech-to-speech voice model halves translation delay versus the first Aure and covers six languages at launch.** DeepL is a translation service known for European-language quality. It now also does real-time voice translation for meetings, in-person conversations and an API.",
  category: "ai-translation",
  url: "https://www.deepl.com",

  scores: {
    easeOfUse: 8.5,
    outputQuality: 9.5,
    value: 8,
    features: 7.5,
    overall: 8.4,
  },

  hasFreeTier: true,
  pricing: [
    {
      plan: "Free",
      price: "$0",
      features: ["50,000 characters per month", "1 file translation per month, up to 5 MB", "1 glossary", "Basic web translator"],
    },
    {
      plan: "Individual",
      price: "EUR 7.49",
      period: "month, billed annually (EUR list price as served on deepl.com/en/pro; USD not shown to our fetch)",
      features: ["300,000 characters per month", "3 file translations per month, up to 30 MB per file", "1 glossary", "30 min of DeepL Voice per month", "No data training", "30-day free trial", "Write Pro add-on: EUR 6.99 per user/month, billed annually"],
    },
    {
      plan: "Team",
      price: "EUR 24.99",
      period: "user/month, billed annually",
      features: ["1,000,000 characters per user/month", "20 file translations per month, up to 30 MB per file", "5 glossaries", "Team administration, analytics and reporting", "Single sign-on (SSO)"],
    },
    {
      plan: "Business",
      price: "EUR 49.99",
      period: "user/month, billed annually",
      features: ["Unlimited characters (fair usage policy)", "100 file translations per month, up to 100 MB per file", "Unlimited glossaries and translation memory", "User provisioning (SCIM)", "Write Pro included", "99.0% availability", "Translation Flow add-on available"],
    },
    {
      plan: "Enterprise",
      price: "Custom",
      features: ["Custom file translation limits", "Bring your own key", "99.9% availability", "Dedicated account team"],
    },
  ],

  pros: [
    "Translation quality for European languages is noticeably better than Google Translate -- it captures nuance and tone",
    "The glossary feature lets you lock in specific terminology, which is a must for professional translation work",
    "Browser extensions and Office integration make it frictionless to use in your existing workflow",
    "API is well-documented and reasonably priced for developers building translation into their products",
  ],
  cons: [
    "Asian language accuracy (Chinese, Japanese, Korean) still lags behind its European language performance",
    "The free tier is capped at 50,000 characters and one file a month -- you'll hit it fast if you're translating anything longer than emails",
    "Document translation can mangle complex formatting, especially tables and multi-column layouts",
    "Voice is still young (launched 2026-04-16, generally available September 2026) -- the fastest model, Aure v2, covers only six languages at launch, and every paid plan includes only 30 minutes of DeepL Voice per user per month",
  ],
  knownIssues: [
    {
      description: "Status check, December 31, 2026. DeepL's only new post since mid-December is a leadership change. On December 18 it named Gavin Mee, until then its Chief Operating Officer, as Chief Commercial Officer. The same post says more than 200,000 business teams use DeepL. Plans and prices are unchanged: Individual EUR 7.49, Team EUR 24.99 and Business EUR 49.99 per user per month on annual billing, as served to our fetch. The API changelog has no entry after December 16. One earlier entry we had not recorded: since December 9, a translation request can skip a glossary that has no dictionary for the language pair, instead of failing.",
      source: "DeepL blog 'Gavin Mee appointed Chief Commercial Officer at DeepL' (deepl.com/en/blog/gavin-mee-cco, 2026-12-18); DeepL Pro pricing page (deepl.com/en/pro); DeepL press page; DeepL API changelog (developers.deepl.com/docs/resources/roadmap-and-release-notes) -- fetched 2026-12-31",
      date: "2026-12-18",
    },
    {
      description: "Aure v2 voice model (2026-11-26). DeepL launched Aure v2 at its Unmute Summit in Tokyo, two weeks after the first Aure. It translates directly from speech to speech in one step instead of three. In DeepL's internal benchmarks it had 50% lower median translation delay than Aure and 32% fewer English-Japanese errors than Google Gemini 3.5 Live Translate. Those are vendor tests on 1-minute recordings across 10 language pairs, not independent results. Aure v2 supports six languages at launch: English, German, French, Spanish, Japanese and Korean. It is on by default for those languages in DeepL Voice for meetings, in-person conversations and the Voice API. The release gives no separate price",
      source: "DeepL press release (deepl.com/en/press-release/aure-v2, 2026-11-26)",
      date: "2026-11-26",
    },
    {
      description: "TaskUs partnership (2026-12-10). DeepL and outsourcing firm TaskUs announced a partnership that puts DeepL Voice into TaskUs customer service, so human agents can support customers in languages they do not speak. Live pilots are running in the US and Europe in on-demand delivery and hospitality, in languages including English, German and Mandarin. TaskUs estimates the approach could cut support costs by up to 50% in certain operating environments. This is a customer deal, not a product change",
      source: "DeepL press release (deepl.com/en/press-release/taskus, 2026-12-10)",
      date: "2026-12-10",
    },
    {
      description: "API changes, November 30 to December 16, 2026. December 4: the Voice API now uses Aure v2 automatically in qualifying sessions. A session qualifies when source and target are each English, French, German, Japanese, Korean or Spanish, the voice is set to match the speaker, and no glossary is applied. Other sessions get standard translated speech. November 30: a new Example Documents API lets you upload a finished document so translations copy its style and terms, and API Workspaces entered private beta for grouping keys by team. December 1 and 7: text translation can report translation memory matches and use several translation memories at once. December 16: Voice API output now names the model family, such as aure_v2",
      source: "DeepL API changelog (developers.deepl.com/docs/resources/roadmap-and-release-notes)",
      date: "2026-12-16",
    },
    {
      description: "AURE VOICE MODEL (2026-11-11): DeepL unveiled **Aure**, which it calls its most dynamic and lifelike Voice AI model yet. Powering DeepL Voice, Aure analyzes incoming speech continuously -- using both the translated words and the source audio -- so the translated voice follows changes in tone, emotion, emphasis and pace instead of a fixed snapshot taken from the opening moments of a conversation. It builds on the September voice-preservation launch. The press release gives no separate price or language list for Aure",
      source: "DeepL press release (deepl.com/en/press-release/aure-voice-ai-model, 2026-11-11)",
      date: "2026-11-11",
    },
    {
      description: "CORRECTION (2026-11-11): this page listed 'Starter' at $8.74/month and 'Advanced' at $28.74/month. DeepL's live Pro page no longer uses those plan names. The plans are **Individual** (300,000 characters and 3 file translations a month, 1 glossary), **Team** (1,000,000 characters per user, 20 file translations, 5 glossaries, SSO), **Business** (unlimited characters under a fair usage policy, 100 file translations, translation memory, SCIM) and **Enterprise** (custom). The page served EUR prices to every fetch we made (7.49 / 24.99 / 49.99 per user per month, billed annually) and no USD figures, so the old dollar prices are unverified and were removed; each paid plan now includes 30 minutes of DeepL Voice per user per month. Do not restore the Starter / Advanced rows without a vendor page that shows them",
      source: "DeepL Pro pricing page (deepl.com/en/pro, fetched 2026-11-11)",
      date: "2026-11-11",
    },
    {
      description: "VOICE GA + MCP + TRANSLATION FLOW (July-October 2026, vendor blog): **Sept 15** -- new Voice models preserve each speaker's own voice and delivery across languages (initially 12 languages), a DeepL Voice desktop app for Windows and Mac works across Zoom, Microsoft Teams and Google Meet, and voice-to-voice translation became generally available. **Sept 22** -- a DeepL-hosted MCP server makes DeepL usable inside Microsoft Copilot, ChatGPT and Claude for text and whole-document translation with company glossaries and style rules. **July 7** -- Translation Flow, which automates localization workflows end-to-end from tools such as Google Drive and Contentful (sold as an add-on on Business and Enterprise). **Oct 6** -- DeepL for Sovereign Markets, hosted and operated entirely in the EU under EU jurisdiction",
      source: "DeepL blog (deepl.com/en/blog/deepl-voice-preserves-your-voice-across-languages, /deepl-available-in-microsoft-copilot-chatgpt-claude-mcp, /discover-translation-flow, /building-for-europes-sovereignty-needs)",
      date: "2026-09-22",
    },
    {
      description: "ACQUISITION (2026-06-17): **DeepL acquired Mixhalo**, a live-event low-latency audio-streaming company (founded 2016 by Incubus guitarist Mike Einziger), to push its Voice-to-Voice translation into live-event and in-venue settings -- real-time translated audio streamed to attendees' phones at conferences, sports, and shows. Mixhalo was already a DeepL customer before the deal. Pairs with DeepL's April Voice launch and a broader push beyond text, including opening a San Francisco office. Signals DeepL is serious about owning real-time spoken translation, not just document/text.",
      source: "TechCrunch (techcrunch.com/2026/06/17/deepl-acquires-mixhalo-for-live-event-audio-streaming-and-translation/)",
      date: "2026-06-17",
    },
    {
      description: "DeepL Voice-to-Voice launched 2026-04-16 as a full real-time spoken translation suite -- Zoom and Microsoft Teams add-ons for meetings, a conversation mode for group settings, and an enterprise Voice API. 40+ languages including EU languages plus Vietnamese, Thai, Arabic, Hebrew, Bengali, Tagalog. DeepL reports 96% linguist preference over Google/Microsoft/Zoom in blind evaluation. Major strategic expansion beyond text-only translation",
      source: "DeepL press release, TechCrunch, The Next Web",
      date: "2026-04",
    },
    {
      description: "PDF translations sometimes drop footnotes and headers, producing incomplete output",
      source: "Reddit r/TranslationStudies",
      date: "2026-02",
    },
    {
      description: "Glossary enforcement is inconsistent -- custom terms are sometimes ignored in longer documents",
      source: "ProZ.com forums",
      date: "2026-01",
    },
  ],
  bestFor: "Professional translators working with European languages, businesses localizing content, and anyone who needs translation quality a clear step above Google Translate.",
  notFor: "Casual users who just need quick gist translations (Google Translate is free and good enough), or teams needing Asian language pairs as their primary use case.",
  verdict: "DeepL earned its reputation honestly -- for European language pairs, the translation quality is measurably better than the competition. It reads like a human translated it, not a machine. The gap narrows significantly for Asian languages, though, where Google has invested more heavily. The entry-level Individual plan (EUR 7.49 a month on annual billing, 300,000 characters) is reasonable, but the free tier is too limited to be useful for regular work. If you translate European languages professionally, DeepL is the obvious choice.",

  lastReviewedDate: "2026-12-31",
  dataSources: [
    { name: "DeepL blog: Gavin Mee appointed Chief Commercial Officer at DeepL (2026-12-18)", url: "https://www.deepl.com/en/blog/gavin-mee-cco", dateAccessed: "2026-12-31" },
    { name: "DeepL Pro plans and pricing (read 2026-12-31; EUR 7.49 / 24.99 / 49.99, unchanged)", url: "https://www.deepl.com/en/pro", dateAccessed: "2026-12-31" },
    { name: "DeepL API changelog (read 2026-12-31; newest entry December 16, plus the December 9 glossary change)", url: "https://developers.deepl.com/docs/resources/roadmap-and-release-notes", dateAccessed: "2026-12-31" },
    { name: "DeepL blog index (read 2026-12-31)", url: "https://www.deepl.com/en/blog", dateAccessed: "2026-12-31" },
    { name: "DeepL press page (read 2026-12-31; newest release still TaskUs, 2026-12-10)", url: "https://www.deepl.com/en/press", dateAccessed: "2026-12-31" },
    { name: "DeepL home page (read 2026-12-31)", url: "https://www.deepl.com", dateAccessed: "2026-12-31" },
    { name: "DeepL press release: Aure v2 (2026-11-26)", url: "https://www.deepl.com/en/press-release/aure-v2", dateAccessed: "2026-12-17" },
    { name: "DeepL press release: TaskUs partnership (2026-12-10)", url: "https://www.deepl.com/en/press-release/taskus", dateAccessed: "2026-12-17" },
    { name: "DeepL API changelog (entries Nov 30 to Dec 16, 2026)", url: "https://developers.deepl.com/docs/resources/roadmap-and-release-notes", dateAccessed: "2026-12-17" },
    { name: "DeepL Pro plans and pricing", url: "https://www.deepl.com/en/pro", dateAccessed: "2026-12-17" },
    { name: "DeepL press release: Aure Voice AI model (2026-11-11)", url: "https://www.deepl.com/en/press-release/aure-voice-ai-model", dateAccessed: "2026-12-17" },
    { name: "DeepL blog: DeepL Voice now preserves your voice (2026-09-15)", url: "https://www.deepl.com/en/blog/deepl-voice-preserves-your-voice-across-languages", dateAccessed: "2026-11-11" },
    { name: "DeepL blog: DeepL in Microsoft Copilot, ChatGPT and Claude via MCP (2026-09-22)", url: "https://www.deepl.com/en/blog/deepl-available-in-microsoft-copilot-chatgpt-claude-mcp", dateAccessed: "2026-11-11" },
    { name: "DeepL blog: Discover Translation Flow (2026-07-07)", url: "https://www.deepl.com/en/blog/discover-translation-flow", dateAccessed: "2026-11-11" },
    { name: "DeepL blog: Building for Europe's sovereignty needs (2026-10-06)", url: "https://www.deepl.com/en/blog/building-for-europes-sovereignty-needs", dateAccessed: "2026-11-11" },
    { name: "TechCrunch: DeepL acquires Mixhalo (2026-06-17)", url: "https://techcrunch.com/2026/06/17/deepl-acquires-mixhalo-for-live-event-audio-streaming-and-translation/", dateAccessed: "2026-07-04" },
    { name: "DeepL: Voice-to-Voice press release", url: "https://www.deepl.com/en/press-release/deepl-unveils-real-time-spoken-translation-breaking-the-next-language-barrier-with-voice-to-voice", dateAccessed: "2026-04-18" },
    { name: "DeepL Voice product page", url: "https://www.deepl.com/en/products/voice", dateAccessed: "2026-04-18" },
    { name: "TechCrunch: DeepL voice translation", url: "https://techcrunch.com/2026/04/16/deepl-known-for-text-translation-now-wants-to-translate-your-voice/", dateAccessed: "2026-04-18" },
    { name: "G2 Reviews", dateAccessed: "2026-04-18" },
    { name: "Reddit r/TranslationStudies", dateAccessed: "2026-04-18" },
  ],
  affiliateUrl: "https://www.deepl.com",
  status: "active",
  metaTitle: "DeepL Review 2026: Aure v2 Voice Model, Plans, MCP Access",
  metaDescription: "DeepL review. Aure v2 voice model (Nov 26, 2026) halves translation delay. Voice-to-voice translation, MCP access in Copilot, ChatGPT and Claude. Plans.",
};
