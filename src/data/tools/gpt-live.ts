import { ToolReview } from "@/lib/types";

export const gptLive: ToolReview = {
  slug: "gpt-live",
  name: "GPT-Live (ChatGPT Voice)",
  tagline: "OpenAI's voice models, which listen and talk at the same time and hand hard questions to a stronger model behind the scenes. **GPT-Live-1.1 reached the API on 2026-11-19 at $0.05 per minute, with a new $0.02 standby rate, and developers on GPT-Live-1 must move before 2027-06-01.** In ChatGPT, GPT-Live becomes the only voice you can pick on December 11, 2026, when Advanced and Standard voice retire.",
  category: "ai-voice-audio",
  url: "https://openai.com/index/introducing-gpt-live/",

  scores: {
    easeOfUse: 10,
    outputQuality: 8.5,
    value: 9,
    features: 7.5,
    overall: 8.6,
  },

  hasFreeTier: true,
  pricing: [
    {
      plan: "Included in ChatGPT (no separate price)",
      price: "$0 extra",
      features: [
        "GPT-Live-1: default ChatGPT Voice model for Go, Plus, and Pro users -- GPT-Live-1.1 rolling out in ChatGPT Voice from 2026-10-15",
        "GPT-Live-1 mini: default for Free users -- OpenAI now calls the new mini GPT-Live-1.1 Quip (rolling out from 2026-10-15; tier mapping not stated)",
        "Reasoning-effort choice per conversation: Instant (GPT-5.5 Instant behind the scenes) or Medium/High (GPT-5.5 Thinking)",
        "Rolling out globally 2026-07-08 across iOS, Android, and chatgpt.com",
        "No API at the July launch -- resolved 2026-09-10, see the API plan below",
      ],
    },
    {
      plan: "API -- GPT-Live-1.1 (since 2026-11-19) and GPT-Live-1",
      price: "$0.05",
      period: "per active minute for the front-end voice layer",
      features: [
        "GPT-Live-1.1 (gpt-live-1.1): better transcription and steadier accents than GPT-Live-1, at the same price",
        "Standby: $0.02 per minute on WebRTC sessions while inference is paused, for both models",
        "GPT-Live-1 (gpt-live-1) leaves the API on 2027-06-01; the replacement is gpt-live-1.1",
        "Full-duplex voice model in the API: listens and speaks simultaneously, handles interruptions, backchannels and silence in one model",
        "Delegates reasoning and tool calls to a backend text model you choose -- GPT-6 Astra, Luna, or a third-party model -- so backend token costs are billed separately on top of the per-minute rate",
        "Telephony support for phone-call agents, including outbound SIP calls for every organization (2026-11-02); native ASR transcripts + response text; alphanumeric understanding and keyword biasing; native turn detection for apps built around turn boundaries",
        "Tone, pace and style steerable via the system prompt; expanded voice set across accents, dialects and languages, with more promised over the coming months",
        "Prompt-to-voice (2026-10-16): any API customer can create a custom voice from a text description for free; speech is billed at the normal session rate",
        "Also sold packaged as OpenAI Presence (enterprise voice agents) through account directors",
      ],
    },
  ],

  pros: [
    "Full-duplex architecture is a real generational change -- it processes input while generating output, so it can backchannel ('mhmm'), handle interruptions, wait while you think, and even do live translation instead of rigid turn-taking",
    "Delegation is the clever part: hard questions route to GPT-5.5 (Instant or Thinking) in the background while the voice keeps talking -- frontier-model answers without killing conversational flow",
    "The benchmark deltas over Advanced Voice Mode are enormous: GPQA 84.2% vs 45.3%, BrowseComp (agentic search) 75.2% vs 0.7% at high effort; humans preferred it over AVM in ~70-76% of matched conversations",
    "Visual answer cards (weather, stocks, sports, maps) render while you talk -- voice plus glanceable UI beats voice alone for a lot of everyday queries",
    "Voice-specific safety was built in from day one: real-time steering of unsafe output, adapted crisis-support flows, teen protections with parental notifications",
  ],
  cons: [
    "The API arrived two months after the consumer launch (2026-09-10) and the $0.05/minute rate is only the voice layer -- every delegated reasoning or tool call bills the backend model on top, so real per-minute cost depends heavily on how much you route to Astra-class models",
    "No video or screen-share support at launch -- you have to fall back to legacy Standard/Advanced Voice Mode for those",
    "ChatGPT offers predefined voices only. API customers can describe a new voice in text, but ElevenLabs and Grok Voice remain the simpler choice for cloning a real voice",
    "Optimized for ChatGPT's most popular languages; OpenAI concedes non-native accents and fluency gaps in others",
    "Delegation quality depends on the background model tier you can access -- Free users on mini get the smallest slice of the experience",
  ],
  knownIssues: [
    {
      description: "GPT-Live-1 now has an end date in the API. On 2026-12-01 OpenAI told developers that gpt-live-1 and gpt-realtime-2 will be removed on June 1, 2027. The replacements are gpt-live-1.1 and gpt-realtime-2.1. That is six months of notice for a voice model that reached the API in September. The change does not affect the ChatGPT app. Two older dates still stand: the first gpt-realtime and gpt-audio models leave on January 20, 2027, and whisper-1 and the gpt-4o transcription models leave on February 26, 2027.",
      source: "OpenAI API deprecations page (platform.openai.com/docs/deprecations.md) and gpt-live-1 model page, fetched 2026-12-03",
      date: "2026-12-01",
    },
    {
      description: "GPT-Live-1.1 arrived in the API on 2026-11-19 as gpt-live-1.1. OpenAI says it transcribes speech more accurately than GPT-Live-1 and keeps a steadier accent and voice across languages. Active time costs the same $0.05 per minute. A new standby mode pauses the model when nobody is talking and costs $0.02 per minute, but only on WebRTC connections. Backend model and tool use is still billed separately. OpenAI also said on 2026-12-02 that an upcoming Salesforce feature, Slack Voice, will run on GPT-Live.",
      source: "OpenAI API changelog (developers.openai.com/api/docs/changelog.md, Nov 19, 2026), gpt-live-1.1 model page, and openai.com/index/expanding-our-salesforce-partnership/ (December 2, 2026), fetched 2026-12-03",
      date: "2026-11-19",
    },
    {
      description: "Correction: this page said custom voices were available only by applying through sales. That stopped being true on 2026-10-16. OpenAI's prompt-to-voice feature lets every API customer create a voice by describing it in words, at no charge to create. Speech from that voice is billed at the normal session rate. The same update added nine voices for German, French, Hindi, Japanese and Korean. A day earlier, GPT-Live gained a built-in connection to the Decisions API, so an app can act while someone is still speaking. On 2026-11-02 outbound phone calls over SIP opened to all organizations.",
      source: "OpenAI API changelog (developers.openai.com/api/docs/changelog.md, Oct 15, Oct 16 and Nov 2, 2026), fetched 2026-12-03",
      date: "2026-10-16",
    },
    {
      description: "ADVANCED AND STANDARD VOICE RETIRE ON DECEMBER 11, 2026 -- GPT-LIVE BECOMES THE ONLY VOICE YOU CAN PICK, BUT IT STILL CANNOT DO VIDEO OR SCREEN-SHARING (announced 2026-11-10, vendor-primary): 'We're retiring Advanced and Standard voice from ChatGPT Voice on December 11, 2026.' OpenAI's reasoning: 'In July, we introduced GPT-Live... Since then, voice usage has nearly doubled, and virtually all people using voice in ChatGPT now use GPT-Live. This change will allow us to simplify the voice experience and focus on improving GPT-Live.' **Timeline:** November 10 users are notified; until December 11 'Users can continue using Advanced or Standard voice'; on December 11 'Users will no longer be able to select Advanced or Standard voice from the model picker in Settings > Voice. Users who previously selected these models will be defaulted to Live voice.' **What stays on the old stack:** 'Live video and screen-sharing will continue to be powered by Advanced voice until GPT-Live has this capability' -- so four months after launch GPT-Live still has no video or screen-share, and OpenAI gives no date. 'Voice with custom GPTs will continue using Advanced voice until their deprecation on December 11, 2026.' **What OpenAI admits is not there yet:** it says it is 'bringing those learnings into GPT-Live as we continue to improve areas like the depth and detail of responses, maintaining continuity across conversations, and better personalization', and concedes 'some people are accustomed to Advanced or Standard voice's style or way of responding, and these model transitions can be challenging'. Old voice conversations remain in your history and can be continued in text or voice. The article describes Advanced voice as turn-based native audio and Standard voice as a chain of speech-to-text, a language model and text-to-speech.",
      source: "OpenAI Help Center (help.openai.com/en/articles/20001638 'Retiring Advanced and Standard Voice in ChatGPT'; ChatGPT release notes 'November 10, 2026') -- fetched 2026-11-11",
      date: "2026-11-10",
    },
    {
      description: "GPT-LIVE-1.1 AND GPT-LIVE-1.1 QUIP ROLL OUT IN CHATGPT VOICE, WITH NEW REGIONAL VOICES (2026-10-15, vendor-primary): ChatGPT release notes, October 15: 'We're rolling out GPT-Live-1.1 and GPT-Live-1.1 Quip, a mini version of the model, in ChatGPT Voice, with more natural accents across languages. Live also uses a wider range of short phrases to let you know when it's searching.' New voices: 'options for French, German, Hindi, Japanese, Korean, and Mexican Spanish, plus Bubbie in English'; 'The voices you see may vary by region and account' (Settings > Voice > Voice). **Not stated:** benchmarks, which ChatGPT tiers get 1.1 versus Quip, or any API change -- the API page still lists GPT-Live-1 at $0.05 per minute and no gpt-live-1.1 model id was announced. Same week, SpaceXAI launched Grok Voice 3.0 and claimed 71.6% on tau-Voice, 'comparable with GPT-Live-1 (Astra), but at 40% lower latency' -- a competitor's comparison against the previous GPT-Live version.",
      source: "OpenAI ChatGPT release notes (help.openai.com/en/articles/6825453-chatgpt-release-notes, heading 'October 15, 2026') -- fetched 2026-10-15 via curl with browser UA",
      date: "2026-10-15",
    },
    {
      description: "GEMINI 3.8 LIVE UNDERCUTS THE GPT-LIVE-1 API ON THE VOICE LAYER, FIVE DAYS AFTER IT SHIPPED (2026-09-15, competitor vendor-primary): Google launched **Gemini 3.8 Live and 3.8 Live Extended Thinking** in the Gemini API at **$0.005 per minute of audio in and $0.018 per minute of audio out** (Google's own per-minute conversion of $3 and $12 per 1M audio tokens; text $0.75/$4.50 per 1M; free tier available). GPT-Live-1's API rate is **$0.05 per minute** for the voice layer with delegated backend calls billed separately. **This is not a like-for-like comparison, and the difference matters both ways:** Gemini's audio-out price includes its thinking tokens but text, image and tool tokens are billed on top, while GPT-Live-1's per-minute price covers the full-duplex layer only and every delegated reasoning call is a second bill. On a plain conversational minute with little delegation, Gemini's audio-in is a tenth of GPT-Live-1's flat rate and its audio-out well under half; on delegation-heavy workloads both stacks add a backend line and the gap narrows to whatever the backend costs. **On capability claims, Google published third-party leaderboard positions (#1 on Artificial Analysis' Speech to Speech Quality Index at 82.6 for Extended Thinking, second in Speech Agent Arena for 3.8 Live, 68.6% tau-Voice) where OpenAI published its own Full Duplex Bench delta**; neither vendor has published a head-to-head, and the absolute Tau3/Full Duplex numbers this page has been waiting on for GPT-Live-1 are still missing. Google also lists asynchronous function calling (tools run while audio keeps streaming) and 97-language mid-call switching, the two features closest to GPT-Live's delegation pitch. **Practical read: the API price-to-beat for a full-duplex voice agent is now Google's, and OpenAI's $0.05/min has to be justified on delegation quality and the ChatGPT install base rather than on rate.**",
      source: "Google developers post (blog.google/innovation-and-ai/technology/developers-tools/build-real-time-voice-applications-gemini-audio/, 'Sep 15, 2026') and Gemini API pricing page (ai.google.dev/gemini-api/docs/pricing, 3.8 Live row, rendered via Firecrawl); OpenAI GPT-Live-1 API post (2026-09-10, already on this page) -- all fetched 2026-09-17",
      date: "2026-09-15",
    },
    {
      description: "GPT-LIVE-1 REACHES THE API -- $0.05 PER MINUTE FOR THE VOICE LAYER, BACKEND BILLED SEPARATELY, AND THE 'COMING SOON' THIS PAGE HAS CARRIED SINCE JULY IS CLOSED (2026-09-10, vendor-primary): OpenAI launched **GPT-Live-1 in the API**, bringing the full-duplex model that replaced ChatGPT Voice on 7/08 to developers. **What is new for the API version rather than a port:** (1) **delegation is open** -- GPT-Live-1 'can delegate reasoning and tool calls to a backend text model like GPT-6 Astra **or a third-party model**', so the voice layer is decoupled from OpenAI's reasoning models (OpenAI's own example pairs it with Luna for scheduling/order updates and Astra for complex issues); (2) **telephony support** for phone-call agents; (3) tone, pace and style steerable via the system prompt; (4) native ASR transcripts and response text, alphanumeric understanding, keyword biasing; (5) native **turn detection** despite not being turn-based, so existing turn-boundary architectures still work; (6) a **wider voice set** across accents, dialects and languages, expanding 'over the coming months'; (7) custom voices by application through sales. **PRICING: $0.05 per minute for the front-end voice layer.** Read that carefully -- it excludes the backend: 'Pair it with the backend model and agent harness that fit your product', which means every delegated reasoning call bills the backend at that model's token rates on top of the per-minute charge. There is no bundled all-in rate. **VENDOR BENCHMARKS (first-party):** Full Duplex Bench **+30 percentage points over GPT-Realtime-2.1**; paired with GPT-6 Astra at medium effort it 'ranks #1 on Tau3' (a voice-agent task suite spanning airline, retail, telecom and banking); other evals ran with Terra (low) as the backend. No absolute scores are given in text, only the chart. **CUSTOMER CLAIMS, ALL VENDOR-SELECTED:** Speak says it cut interruptions during thinking pauses by 'almost 80%' vs turn-based systems; an unnamed healthcare CTO says the cascaded build shrank by 80% and 23K lines; Yelp Host reports better call-handling rates; Intercom's Fin and Cognition's Devin are quoted as integrations. **WHY THIS MATTERS FOR THE COMPETITIVE MAP:** this is OpenAI selling directly into the cascaded STT -> LLM -> TTS voice-agent market that ElevenLabs Agents, Deepgram and the realtime-API integrators occupy, with a single-model pitch on latency and interruption handling. **WHAT DID NOT CHANGE:** the consumer ChatGPT product still lacks video/screen-share and custom voices; the July page text saying 'no API' is superseded by this entry and has been corrected in tagline, pricing, cons, notFor and verdict.",
      source: "OpenAI (openai.com/index/introducing-gpt-live-1-in-the-api/, publicationDateText 'September 10, 2026'; checked for 'Originally published on' / 'Update on' blocks -- none, genuine new post) -- fetched 2026-09-14 via curl with browser UA",
      date: "2026-09-10",
    },
    {
      description: "A SECOND TRANSCRIPTION DEPRECATION WAVE -- WHISPER-1 AND THE ENTIRE GPT-4o-TRANSCRIBE FAMILY GO ON 2027-02-26 (announced 2026-08-26, vendor-primary): five weeks after the 7/20 legacy-audio notice below, OpenAI opened a **separate, larger** deprecation. Verbatim: '**On August 26, 2026, we notified developers using `whisper-1`, `gpt-4o-transcribe`, `gpt-4o-mini-transcribe`, and `gpt-4o-transcribe-diarize` of their deprecation and removal from the API on February 26, 2027.**' **Replacements for all four are `gpt-live-transcribe` or `gpt-transcribe`.** **THE HEADLINE IS WHISPER.** `whisper-1` has been OpenAI's speech-to-text endpoint since 2023 and is embedded in an enormous amount of third-party tooling, much of it written by people who have not looked at OpenAI's deprecation ledger since. **This is the retirement of the default answer to 'how do I transcribe audio with OpenAI'**, and it gets six months' notice. Note the open-weight Whisper models on Hugging Face are a separate artefact and are not affected by an API deprecation -- **what is ending is the hosted `whisper-1` endpoint**, and self-hosted Whisper keeps working. **READ THE TWO WAVES TOGETHER, BECAUSE THEY OVERLAP CONFUSINGLY:** the 7/20 notice below retires the legacy realtime/audio families on **2027-01-20** and moves `gpt-4o-mini-transcribe-2025-03-20` to a **December 2025 snapshot of the same model** -- and this 8/26 notice then retires that whole `gpt-4o-*-transcribe` line outright on **2027-02-26**. **So if you migrated in July onto a gpt-4o-mini-transcribe snapshot, you migrated onto something that has now itself been deprecated, and you get five extra weeks for the trouble.** The durable target is the `gpt-transcribe` / `gpt-live-transcribe` pair, not any `gpt-4o` transcription ID. **This was announced two days before our 8/28 sweep and we missed it; caught on the 8/31 pass by reading the deprecations doc rather than the newsroom** -- deprecations frequently never get a blog post at all.",
      source: "OpenAI (platform.openai.com/docs/deprecations, fetched as .md -- section '2026-08-26: Transcription models' plus its four-row shutdown table) -- fetched 2026-08-31 via curl",
      date: "2026-08-26",
    },
    {
      description: "LEGACY AUDIO/REALTIME/TRANSCRIPTION MODELS DEPRECATED (2026-07-20, vendor-primary; removal 2027-01-20): OpenAI notified developers that its legacy audio, realtime, and transcription model families are deprecated and **will be removed from the API on January 20, 2027**. Affected IDs and their replacements: `gpt-realtime` -> `gpt-realtime-2.1`; `gpt-4o-realtime` -> `gpt-realtime-2.1`; `gpt-realtime-mini` / `gpt-4o-mini-realtime` -> `gpt-realtime-2.1-mini`; `gpt-audio`, `gpt-4o-audio`, `gpt-audio-mini`, `gpt-4o-mini-audio` -> `gpt-audio-1.5`; `gpt-4o-mini-transcribe-2025-03-20` -> `gpt-4o-mini-transcribe-2025-12-15`. This is the developer-API voice stack (distinct from the consumer GPT-Live experience below, which has no public API yet). If you build on OpenAI voice/realtime today, plan the migration before the Jan 2027 cutoff -- `gpt-realtime-2.1` / `-mini` are the current GA developer path while the consumer GPT-Live API remains 'coming soon'",
      source: "OpenAI API deprecations (developers.openai.com/api/docs/deprecations)",
      date: "2026-07-20",
    },
    {
      description: "LAUNCH (2026-07-08): OpenAI launched **GPT-Live**, a new generation of full-duplex voice models that replaces the default ChatGPT Voice experience (150M+ weekly voice users). **GPT-Live-1** becomes the default for Go/Plus/Pro; **GPT-Live-1 mini** for Free; rolling out globally across iOS/Android/web. Architecture: continuous listen-while-speaking (interaction decisions many times per second) + **delegation** -- search/reasoning/agentic work is handed to GPT-5.5 (Instant, or Thinking at Medium/High effort) in the background while the conversation continues; OpenAI says the background model will track its latest frontier releases. Vendor benchmarks vs Advanced Voice Mode: **GPQA 76.5-84.2% (by effort) vs 45.3%; BrowseComp 35.1-75.2% vs 0.7%**; preferred over AVM in 75.7% (Live-1) / 69.2% (mini) of matched 5-10 min conversations. Also: visual answer cards (weather/stocks/sports/maps), nine remastered predefined voices (no cloning by design), voice-adapted safety stack (real-time steering, crisis flows, teen protections + parental notifications, system card at deploymentsafety.openai.com/gpt-live). Launch limitations: **no API yet** ('coming soon,' sign-up form live), **no video/screen-share** (legacy Standard/Advanced Voice Mode remain available for those), uneven fluency outside major languages",
      source: "OpenAI (openai.com/index/introducing-gpt-live/), TechCrunch, MacRumors",
      date: "2026-07-08",
    },
  ],
  bestFor: "Anyone who talks to ChatGPT -- commute Q&A, language practice, hands-free help, kids' stories. It's the new default, free with every tier, and the conversational feel is the best shipping voice AI experience right now.",
  notFor: "Anyone needing to clone a real person's voice without an approval process (ElevenLabs and Grok Voice fit better; OpenAI's self-serve option creates voices from text descriptions), video/screen-share workflows in ChatGPT (those keep running on Advanced voice even after it leaves the voice picker on 2026-12-11, until GPT-Live adds them), heavy non-English users in less-supported languages, or developers who need a single-model turn-based stack with predictable per-token pricing rather than per-minute voice plus a separately billed backend.",
  verdict: "GPT-Live is the biggest step-change in consumer voice AI since Advanced Voice Mode shipped: full-duplex conversation that finally stops feeling like walkie-talkie turns, plus a delegation trick that quietly gives your voice assistant frontier-model intelligence without breaking flow. The GPQA and BrowseComp deltas over AVM are not incremental -- they're a different class. What kept it from a higher score at launch was scope: no API, no video/screen-share, no custom voices. The API gap closed on 2026-09-10 at $0.05 per minute for the voice layer, with telephony and delegation to any backend model -- which makes it a direct threat to every cascaded STT-LLM-TTS voice-agent stack, and the customer quotes (Yelp, Speak, Intercom's Fin, Cognition) are exactly that market. Still missing in ChatGPT: video/screen-share and custom voices. The API moved on quickly: GPT-Live-1.1 replaced GPT-Live-1 on 2026-11-19 at the same price, added a cheaper standby rate, and left GPT-Live-1 with a 2027-06-01 end date. The pressure is price: Gemini 3.8 Live (Sept 15) lists at $0.005/min in and $0.018/min out, so OpenAI's $0.05/min now has to earn its premium on delegation quality, not rate.",

  lastReviewedDate: "2026-12-03",
  dataSources: [
    { name: "OpenAI API docs: GPT-Live-1.1 model page ($0.05 active, $0.02 standby per minute)", url: "https://developers.openai.com/api/docs/models/gpt-live-1.1.md", dateAccessed: "2026-12-03" },
    { name: "OpenAI API changelog (Nov 19 GPT-Live-1.1; Nov 2 outbound SIP; Oct 16 prompt-to-voice)", url: "https://developers.openai.com/api/docs/changelog.md", dateAccessed: "2026-12-03" },
    { name: "OpenAI API docs: Custom voices (prompt-to-voice for all API customers)", url: "https://developers.openai.com/api/docs/guides/custom-voices.md", dateAccessed: "2026-12-03" },
    { name: "OpenAI API docs: GPT-Live-1 model page (shuts down on June 1, 2027)", url: "https://developers.openai.com/api/docs/models/gpt-live-1.md", dateAccessed: "2026-12-03" },
    { name: "OpenAI API deprecations (gpt-live-1 and gpt-realtime-2 removed June 1, 2027)", url: "https://platform.openai.com/docs/deprecations.md", dateAccessed: "2026-12-03" },
    { name: "OpenAI Help Center: Retiring Advanced and Standard Voice (December 11, 2026 date re-checked)", url: "https://help.openai.com/en/articles/20001638", dateAccessed: "2026-12-03" },
    { name: "OpenAI: Expanding our Salesforce partnership (December 2, 2026; Slack Voice on GPT-Live)", url: "https://openai.com/index/expanding-our-salesforce-partnership/", dateAccessed: "2026-12-03" },
    { name: "OpenAI Help Center: Retiring Advanced and Standard Voice in ChatGPT (retirement date December 11, 2026; announced 2026-11-10)", url: "https://help.openai.com/en/articles/20001638", dateAccessed: "2026-11-11" },
    { name: "OpenAI ChatGPT release notes -- October 15, 2026: GPT-Live-1.1 and GPT-Live-1.1 Quip in ChatGPT Voice, new voices", url: "https://help.openai.com/en/articles/6825453-chatgpt-release-notes", dateAccessed: "2026-10-15" },
    { name: "Google Developers: Build real-time voice applications with Gemini 3.8 Live and 3.5 Transcribe -- $0.005/min in, $0.018/min out (2026-09-15)", url: "https://blog.google/innovation-and-ai/technology/developers-tools/build-real-time-voice-applications-gemini-audio/", dateAccessed: "2026-09-17" },
    { name: "Google: Gemini API pricing -- Gemini 3.8 Live / Extended Thinking row (verified 2026-09-17)", url: "https://ai.google.dev/gemini-api/docs/pricing", dateAccessed: "2026-09-17" },
    { name: "OpenAI: Build more natural voice experiences with GPT-Live-1 in the API -- $0.05/min voice layer, telephony, backend delegation, Full Duplex Bench +30pts vs GPT-Realtime-2.1 (2026-09-10)", url: "https://openai.com/index/introducing-gpt-live-1-in-the-api/", dateAccessed: "2026-09-14" },
    { name: "OpenAI deprecations: 2026-08-26 Transcription models -- whisper-1, gpt-4o-transcribe, gpt-4o-mini-transcribe, gpt-4o-transcribe-diarize removed from the API 2027-02-26", url: "https://platform.openai.com/docs/deprecations", dateAccessed: "2026-08-31" },
    { name: "OpenAI API deprecations: legacy audio/realtime/transcription removal 2027-01-20 (announced 2026-07-20)", url: "https://developers.openai.com/api/docs/deprecations", dateAccessed: "2026-07-22" },
    { name: "OpenAI: Introducing GPT-Live (2026-07-08)", url: "https://openai.com/index/introducing-gpt-live/", dateAccessed: "2026-07-09" },
    { name: "OpenAI GPT-Live system card", url: "https://deploymentsafety.openai.com/gpt-live", dateAccessed: "2026-07-09" },
    { name: "OpenAI: GPT-Live API notification form", url: "https://openai.com/form/gpt-live-1-in-the-api/", dateAccessed: "2026-07-09" },
  ],
  affiliateUrl: "https://chatgpt.com",
  status: "active",
  poweredBy: "GPT-Live-1.1 / GPT-Live-1.1 Quip in ChatGPT; gpt-live-1.1 in the API (delegating to a backend model you choose, OpenAI or third-party)",
  metaTitle: "GPT-Live Review (2026): Older Voice Modes Retire Dec 11",
  metaDescription: "GPT-Live review: GPT-Live-1.1 is in the API at $0.05 per minute. Advanced and Standard voice retire in ChatGPT on Dec 11, 2026.",
};
