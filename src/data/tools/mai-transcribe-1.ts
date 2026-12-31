import { ToolReview } from "@/lib/types";

export const maiTranscribe1: ToolReview = {
  slug: "mai-transcribe-1",
  name: "Microsoft MAI Transcribe 2.5",
  tagline: "**Microsoft's model page no longer calls the $0.10 per hour price for MAI Transcribe 2.5 a limited-time price (page updated 2026-12-21).** The model covers 65 languages and accepts up to 10,000 custom keywords. Azure's price page still marks the MAI Transcribe-2 rate as a promotion until December 31, 2026, so check the Azure price again in January.",
  category: "ai-business-productivity",
  url: "https://microsoft.ai/models/mai-transcribe-2-5/",

  scores: {
    easeOfUse: 6,
    outputQuality: 9.5,
    value: 9,
    features: 7,
    overall: 7.9,
  },

  hasFreeTier: true,
  pricing: [
    {
      plan: "MAI Transcribe 2.5 (launched 2026-12-03)",
      price: "$0.10",
      period: "per hour of audio (Microsoft launch post and model page)",
      features: [
        "65 languages, speaker labels, word-level timestamps and up to 10,000 custom keywords per request",
        "Microsoft's model page dropped its 'limited time' label from this price (page updated 2026-12-21). Azure's price page has no 2.5 row yet (checked 2026-12-31) and still marks the MAI Transcribe-2 price as a promotion until 12/31/2026",
        "Available through Microsoft Foundry, OpenRouter, Microsoft Labs and Vercel",
        "No. 1 on FLEURS across 64 languages, with a 4.5% average word error rate (Microsoft)",
      ],
    },
    {
      plan: "MAI-Transcribe-2 (launched 2026-09-03)",
      price: "$0.10",
      period: "per hour of audio -- Azure marks it as a promotion until 2026-12-31",
      features: [
        "Azure's price page says: 'Limited-time promotional offer till 12/31/2026'. On 2026-12-07 Microsoft removed the limited-time wording from its own launch post, and by 2026-12-21 from its model page",
        "60 languages, speaker labels, word-level timestamps and adjustable transcript styles",
        "Available through Microsoft Foundry, OpenRouter and MAI Labs (free to try, personal use only)",
        "No. 1 on the FLEURS benchmark at launch, with a 5.2% average word error rate across 60 languages (Microsoft)",
      ],
    },
    {
      plan: "MAI-Transcribe-2-Streaming (launched 2026-10-01)",
      price: "$0.54",
      period: "per hour of audio -- introductory price through the end of 2026",
      features: [
        "Real-time streaming transcripts in 60 languages with automatic, continuous language detection",
        "Ranked No. 1 for accuracy on both final and partial transcripts on Artificial Analysis (vendor claim, dated 2026-10-01)",
        "First partial hypotheses in just over 100 ms of audio; revised as context arrives, then committed",
        "Microsoft internal evaluation: words appear 2x faster than its closest competitor for dictation and subtitling",
        "5.4x the per-hour price of the batch MAI-Transcribe-2 ($0.10/hr) -- the premium is for latency",
      ],
    },
    {
      plan: "MAI-Transcribe-1.5 (Azure Foundry, launched 2026-06-02)",
      price: "$0.36",
      period: "per hour of audio (Azure Speech price page, checked 2026-12-31)",
      features: [
        "43 supported languages (up from 25)",
        "Best-in-class FLEURS WER; #3 on Artificial Analysis at 2.4% WER",
        "Transcribes 1 hour of audio in under 15s (was 53s)",
        "Keyword biasing: ~30% WER reduction on FLEURS for domain terms",
        "Microsoft: 'most cost-effective transcription model of any hyperscaler'",
      ],
    },
    {
      plan: "MAI-Transcribe-1 (original, 2026-04-02)",
      price: "$0.36",
      period: "per hour of audio",
      features: [
        "25 supported languages",
        "~3.8% average WER across FLEURS benchmark",
        "2.5x faster than Azure Fast transcription",
      ],
    },
    {
      plan: "MAI Labs (free to try, limited preview)",
      price: "$0",
      features: [
        "Formerly MAI Playground",
        "For personal, non-commercial use only; you must be 18 or older",
      ],
    },
  ],

  pros: [
    "Accurate. Microsoft says MAI Transcribe 2.5 ranks No. 1 on FLEURS across 64 languages, ahead of Scribe v3, Gemini 3.5 Transcribe and GPT-Transcribe",
    "Fast. Microsoft says MAI Transcribe 2.5 turns one hour of audio into text in under 6 seconds",
    "Handles jargon. MAI Transcribe 2.5 takes up to 10,000 custom keywords in one request, such as a drug list or a product catalog",
    "Handles noise, overlapping speech, and accented / code-switched audio noticeably better than Whisper in Microsoft's published evaluations -- the real-world robustness story matters more than the headline WER for meeting transcription and IVR workflows",
    "Very cheap: $0.10 per hour of audio for MAI Transcribe 2.5 and 2, compared with $0.36 for MAI-Transcribe-1.5",
    "Already used at scale: Microsoft says Dragon Copilot Transcribe, built on MAI-Transcribe-2, handles 10 million patient visits a month",
  ],
  cons: [
    "The price for 2027 is not confirmed. Microsoft's model page now lists $0.10 as a plain price, but Azure still marks the MAI Transcribe-2 rate as a promotion until December 31, 2026. The $0.54 streaming price is still labelled 'limited time'",
    "Competes with the raw-model tier (Whisper, gpt-4o-transcribe, Scribe v2, Gemini Flash-Lite) -- NOT with meeting apps like Otter, Fireflies, or Descript, which sit higher in the stack and would likely adopt MAI Transcribe as a backend option rather than compete with it. If you want a meeting UX, stay with your current app",
    "Built for developers. You call it through Microsoft Foundry or OpenRouter, so expect some engineering work. Otter.ai, Fireflies, and Descript remain the right answer for end-user transcription",
    "The FLEURS numbers come from Microsoft's own tests",
    "The free MAI Labs site is for personal, non-commercial use only, so you cannot use it for school or work",
  ],
  knownIssues: [
    {
      description: "Microsoft dropped the 'limited time' label from the $0.10 price (model page updated 2026-12-21). On December 14 the model page showed 'Pricing (limited time)' next to $0.10 per hour for MAI Transcribe 2.5 and 2. It now shows a plain 'Pricing' label for both. The $0.54 streaming price still carries the limited-time label. Azure's price page had not changed on December 31, 2026. It still listed MAI Transcribe-2 at $0.10 with the note 'Limited-time promotional offer till 12/31/2026', and it had no row for 2.5. Microsoft's year-end post on December 30 says it can transcribe an hour of audio in under six seconds for 10 cents, and it names no price change. Recheck the Azure page in January before you budget.",
      source: "microsoft.ai/models/mai-transcribe-2-5/ via Firecrawl (page modifiedTime 2026-12-21, compared with the copy fetched 2026-12-14); Azure Speech pricing page; microsoft.ai/news/mai-2026-year-in-review/ (JSON-LD datePublished 2026-12-30) -- all fetched 2026-12-31",
      date: "2026-12-21",
    },
    {
      description: "Microsoft shares results from MAI Transcribe in Dragon Copilot (2026-12-14). Dragon Copilot is its tool that writes notes for doctors. Since November, a medical version called MAI Transcribe for Dragon has handled every visit it records, more than 10 million a month in 59 languages. Microsoft says it gets medical terms right 20% more often than the model it replaced. It also says it had the lowest error rate on three public medical tests, ahead of ElevenLabs' Scribe v2 Medical and Gemini 3.5 Transcribe. Microsoft ran those tests itself and does not mention ElevenLabs' newer Scribe v3 Live Medical. Doctors who dictate notes will get it next, with no date given. The post does not offer this version to other developers.",
      source: "Microsoft AI (microsoft.ai/news/mai-transcribe-in-dragon-copilot/, JSON-LD datePublished 2026-12-14) -- fetched 2026-12-14",
      date: "2026-12-14",
    },
    {
      description: "MAI Transcribe 2.5 released (2026-12-03). Microsoft says it beats MAI Transcribe 2 on speed and accuracy at the same $0.10 per hour of audio. It covers 65 languages, up from 60. It accepts up to 10,000 custom keywords in one request, such as drug names or product codes. Microsoft says word errors fall 23% versus version 2, and speaker mix-ups fall 66% in complex meetings. It transcribes an hour of audio in under 6 seconds. It is on Microsoft Foundry, OpenRouter, Microsoft Labs and Vercel. On December 7 Microsoft removed the limited-time wording from its MAI Transcribe 2 post. Azure's price page still marks that price as a promotion until December 31, 2026.",
      source: "Microsoft AI (microsoft.ai/news/mai-transcribe-2-5/, JSON-LD datePublished 2026-12-03); microsoft.ai/models/mai-transcribe-2-5/; MAI Transcribe 2 post (dateModified 2026-12-07, compared with the copy fetched 2026-12-03); Azure Speech pricing page via Firecrawl -- fetched 2026-12-07",
      date: "2026-12-03",
    },
    {
      description: "Correction (checked 2026-12-03): the $0.10 price is temporary. This page listed MAI-Transcribe-2 at a plain $0.10 per hour of audio. Microsoft's launch post calls it 'a limited-time offer until the end of the year', and Azure's price page says the promotion runs until 12/31/2026. Microsoft has not published the price after that. This page also said the MAI-Transcribe-1.5 price was not disclosed. Azure lists it at $0.36 per hour. MAI-Transcribe-2-Streaming is still $0.54 per hour, and that price is also promised only through the end of 2026.",
      source: "Azure Speech pricing page; microsoft.ai/models/mai-transcribe-2/; MAI-Transcribe-2 launch post (2026-09-03); streaming post (2026-10-01) -- all fetched 2026-12-03",
      date: "2026-12-03",
    },
    {
      description: "Dragon Copilot now runs on MAI-Transcribe-2. At Ignite on November 17, 2026, Microsoft announced Dragon Copilot Transcribe, a medical version built on MAI-Transcribe-2. Microsoft says it now handles every doctor and patient conversation in Dragon Copilot, about 10 million visits a month. It says errors in visits with more than one language were cut in half. There was no new general transcription model at Ignite. Microsoft's web test site, MAI Playground, is now called MAI Labs and is limited to personal, non-commercial use.",
      source: "Microsoft AI: Microsoft Ignite 2026 (microsoft.ai/news/microsoft-ignite-2026/, 2026-11-17); microsoft.ai/models/mai-transcribe-2/ (fetched 2026-12-03)",
      date: "2026-11-17",
    },
    {
      description: "MAI-TRANSCRIBE-2-STREAMING -- MICROSOFT'S FIRST STREAMING ASR, NO. 1 ON ARTIFICIAL ANALYSIS FOR PARTIALS AND FINALS, $0.54 PER HOUR INTRO (2026-10-01, vendor-primary): Microsoft AI launched **MAI-Transcribe-2-Streaming**, which 'delivers low-latency, real-time transcripts in 60 languages, all while supporting automatic, continuous language detection'. **Leaderboard claim, as a dated snapshot:** 'It ranks no. 1 for accuracy for both final and partial transcripts on Artificial Analysis', and on the accuracy-versus-latency evaluation Microsoft says it 'sit[s] on the Pareto frontier'. **Mechanics:** rather than waiting for the speaker to finish, it 'produces its first hypotheses (known as partials) in just over 100ms of receiving audio', revises them, and commits a stable transcript; Microsoft's internal evaluation says words appear 'in the transcript 2x faster than with our closest competitor' for dictation and subtitling, and voice agents 'can start reasoning or calling tools mid-sentence'. **Price: 'available at an introductory price of $0.54 per hour of audio through the end of the year'** -- a dated flip (post-2026 rate unstated) and 5.4x the batch MAI-Transcribe-2 rate of $0.10/hr recorded below. **Launched alongside MAI-Voice-2.1 ($22 per 1M characters, 23 languages / 26 locales, one voice across languages with a native accent) and MAI-Voice-2.1-Flash ($15 per 1M characters, 45 s of audio at 150 ms end-to-end latency)**, which Microsoft positions as the other half of a voice-agent loop; a 'Chatter' demo in the MAI Playground shows them together. The voice models are on OpenRouter; the post's distribution list for all three was cut off in our extract, so Azure Foundry availability is assumed from the Transcribe-2 precedent rather than verified. Comparison for this page: Grok Voice Transcribe 2.0 is $0.10/$0.20 per hour (streaming), Gemini 3.5 Transcribe about $0.005/min ($0.30/hr) -- so $0.54/hr is a premium streaming price justified by the accuracy claim, not a price lead.",
      source: "Microsoft AI (microsoft.ai/news/our-first-streaming-transcription-model/, JSON-LD datePublished 2026-10-01T16:00Z; listed first on microsoft.ai/blog/ via Firecrawl) -- fetched 2026-10-02 via curl with browser UA",
      date: "2026-10-01",
    },
    {
      description: "MAI-TRANSCRIBE-2 SUPERSEDES THIS MODEL -- AND THE PRICE IS THE HEADLINE, NOT THE ACCURACY (2026-09-03, vendor-primary): Microsoft launched **MAI-Transcribe-2**, calling it 'not only our most capable transcription model yet, but the most capable and efficient amongst our competitors'. **THE NUMBER THAT MATTERS: $0.10 per hour of audio**, which Microsoft calls 'the best price on the market'. **NEW CAPABILITIES OVER 1.5:** **diarization** (speaker separation), **configurable transcription styles**, and **word-level timestamps** -- the diarization addition is the significant one, because its absence is what pushed transcription buyers toward competitors regardless of raw WER. **ACCURACY, VENDOR-PUBLISHED:** ranks **first on the FLEURS benchmark across 60 languages with an average Word-Error-Rate of 5.2%**, defines the Pareto frontier for accuracy and latency on **Artificial Analysis**, and ranks **second on the Artificial Analysis WER leaderboard**. Microsoft names the models it says it beats: **Gemini 3.5 Transcribe, GPT-Transcribe, Whisper V3-Large and ScribeV2**. **READ THE TWO WER FIGURES CAREFULLY BEFORE COMPARING THEM TO THIS PAGE'S 1.5 NUMBERS -- THEY ARE DIFFERENT BENCHMARKS.** The 5.2% is a **60-language FLEURS average**; the 2.4% recorded on this page for MAI-Transcribe-1.5 is an **Artificial Analysis** figure. A higher headline number across sixty languages is not a regression against a narrower English-weighted benchmark, and Microsoft claims a rank improvement on Artificial Analysis (No. 3 for 1.5, No. 2 for 2) rather than a decline. **Language coverage also expands: 43 languages on 1.5, 60 evaluated on 2.** **STATUS OF THIS PAGE'S MODEL:** Microsoft's own model index now lists MAI-Transcribe-2 as the current transcription model; **no retirement date has been published for MAI-Transcribe-1.5**, so this page is not marking it deprecated -- but new deployments should be evaluated against 2, and the 1.5 integrations into Copilot, Teams, GitHub and Dynamics 365 Contact Center should be expected to migrate.",
      source: "Microsoft AI (microsoft.ai/news/mai-transcribe-2-is-the-fastest-most-accurate-and-cheapest-speech-recognition-model-in-the-world/, JSON-LD datePublished 2026-09-03) -- fetched 2026-09-05 via curl with browser UA",
      date: "2026-09-03",
    },
    {
      description: "VERSION BUMP (2026-06-02, Microsoft Build): MAI-Transcribe-1.5 launched in the 'seven new MAI models' wave. Vendor-published changes vs 1.0: language coverage expanded from 25 to 43; speed improved to under 15 seconds per hour of audio (from 53s); new keyword-biasing feature delivers a ~30% WER reduction on the FLEURS multilingual benchmark by applying domain terminology intelligently (context-aware, not blind keyword forcing). Microsoft claims 'best-in-class Word Error Rate across 43 languages' and #3 on the Artificial Analysis leaderboard at 2.4% WER, describing it as 'the fastest, most efficient and most cost-effective transcription model of any hyperscaler.' Now being integrated into Copilot, Teams, GitHub, and Dynamics 365 Contact Center; available through Foundry. Per-hour pricing not disclosed at launch.",
      source: "Microsoft AI (microsoft.ai/news/mai-transcribe-1-5more-accurate-context-aware-and-built-for-production/, microsoft.ai/news/building-a-hillclimbing-machine-launching-seven-new-mai-models/)",
      date: "2026-06-02",
    },
    {
      description: "Public preview in US only for MAI Playground. Foundry API works globally but you need an Azure subscription to evaluate",
      source: "Microsoft AI launch post",
      date: "2026-04",
    },
    {
      description: "Competitor positioning on the site: MAI-Transcribe-1 is a backend model, not a meeting-transcription product. Do not position it as an Otter.ai competitor -- it competes with Whisper and would typically be adopted BY meeting apps, not replace them",
      source: "Microsoft model card + tech analysis",
      date: "2026-04",
    },
  ],
  bestFor: "Developers and enterprises who need best-in-class multilingual speech-to-text for high-volume use cases (meeting recording pipelines, call-center transcription, accessibility captioning at scale, multilingual audio indexing). Especially relevant for Azure shops already on Microsoft infrastructure.",
  notFor: "End-user meeting transcription -- use Otter.ai, Fireflies, or Descript for that. Also not the right answer for on-device / edge transcription -- use Whisper-tiny or a compressed local model there. MAI-Transcribe is a cloud service. Teams that need a fixed price into 2027 should check first, because Azure still marks the MAI Transcribe-2 price as a promotion that ends with 2026.",
  verdict: "MAI Transcribe 2.5 is a strong and very cheap way for developers to turn speech into text. It costs $0.10 per hour of audio, covers 65 languages, labels speakers, adds word-level timestamps and takes up to 10,000 custom keywords. If you need live text, MAI-Transcribe-2-Streaming costs $0.54 per hour. Check the price before you plan for 2027: Microsoft's model page now shows $0.10 as a plain price, but Azure still calls the MAI Transcribe-2 rate a promotion that ends with 2026. The accuracy claims are mostly Microsoft's own, but a medical version of the model already handles every patient visit recorded in Dragon Copilot, more than 10 million a month. If you just want meeting notes, use Otter, Fireflies or Descript instead.",

  lastReviewedDate: "2026-12-31",
  dataSources: [
    { name: "Microsoft AI: MAI Transcribe 2.5 model page (plain 'Pricing' $0.10/hr for 2.5 and 2; streaming still 'limited time' $0.54/hr; modified 2026-12-21)", url: "https://microsoft.ai/models/mai-transcribe-2-5/", dateAccessed: "2026-12-31" },
    { name: "Microsoft Azure: Azure Speech pricing (MAI Transcribe-2 $0.10 with promotion note till 12/31/2026, MAI Transcribe-1.5 $0.36, no 2.5 row)", url: "https://azure.microsoft.com/en-us/pricing/details/speech/", dateAccessed: "2026-12-31" },
    { name: "Microsoft AI: Frontier intelligence, without the frontier price tag -- MAI 2026 year in review (2026-12-30)", url: "https://microsoft.ai/news/mai-2026-year-in-review/", dateAccessed: "2026-12-31" },
    { name: "Microsoft Learn: MAI-Transcribe in Azure Speech (2.5 and 2 both supported; page updated 2026-12-16)", url: "https://learn.microsoft.com/en-us/azure/ai-services/speech-service/mai-transcribe", dateAccessed: "2026-12-31" },
    { name: "Microsoft AI: MAI Transcribe in Dragon Copilot (2026-12-14)", url: "https://microsoft.ai/news/mai-transcribe-in-dragon-copilot/", dateAccessed: "2026-12-14" },
    { name: "Microsoft AI: MAI Transcribe 2.5 model page ('Pricing (limited time)', $0.10 per hour; streaming $0.54)", url: "https://microsoft.ai/models/mai-transcribe-2-5/", dateAccessed: "2026-12-14" },
    { name: "Microsoft Azure: Azure Speech pricing (MAI Transcribe-2 promotion until 12/31/2026, no 2.5 row)", url: "https://azure.microsoft.com/en-us/pricing/details/speech/", dateAccessed: "2026-12-14" },
    { name: "Microsoft AI: MAI Transcribe 2.5 -- the new frontier of speech recognition (2026-12-03)", url: "https://microsoft.ai/news/mai-transcribe-2-5/", dateAccessed: "2026-12-07" },
    { name: "Microsoft AI: MAI Transcribe 2.5 model page ($0.10 per hour of audio)", url: "https://microsoft.ai/models/mai-transcribe-2-5/", dateAccessed: "2026-12-07" },
    { name: "Microsoft Azure: Azure Speech pricing (MAI Transcribe-2 promotion footnote, MAI Transcribe-1.5)", url: "https://azure.microsoft.com/en-us/pricing/details/speech/", dateAccessed: "2026-12-07" },
    { name: "Microsoft AI: MAI-Transcribe-2 model page (now shows MAI Transcribe 2.5)", url: "https://microsoft.ai/models/mai-transcribe-2/", dateAccessed: "2026-12-07" },
    { name: "Microsoft AI: Microsoft Ignite 2026 (2026-11-17)", url: "https://microsoft.ai/news/microsoft-ignite-2026/", dateAccessed: "2026-12-03" },
    { name: "Microsoft AI: Our first streaming transcription model debuts at no. 1 on Artificial Analysis (2026-10-01) -- MAI-Transcribe-2-Streaming $0.54/hr intro, MAI-Voice-2.1 $22/1M chars, Voice-2.1-Flash $15/1M chars", url: "https://microsoft.ai/news/our-first-streaming-transcription-model/", dateAccessed: "2026-12-03" },
    { name: "Microsoft AI: MAI-Transcribe-2 (2026-09-03) -- $0.10/hr audio, FLEURS No. 1 across 60 languages at 5.2% WER, adds diarization and word-level timestamps; edited 2026-12-07", url: "https://microsoft.ai/news/mai-transcribe-2-is-the-fastest-most-accurate-and-cheapest-speech-recognition-model-in-the-world/", dateAccessed: "2026-12-07" },
    { name: "Microsoft AI: MAI-Transcribe-1.5 -- more accurate, context-aware, built for production (2026-06-02)", url: "https://microsoft.ai/news/mai-transcribe-1-5more-accurate-context-aware-and-built-for-production/", dateAccessed: "2026-06-02" },
    { name: "Microsoft AI: Launching seven new MAI models (2026-06-02)", url: "https://microsoft.ai/news/building-a-hillclimbing-machine-launching-seven-new-mai-models/", dateAccessed: "2026-06-02" },
    { name: "Microsoft AI: State-of-the-art speech recognition with MAI-Transcribe-1", url: "https://microsoft.ai/news/state-of-the-art-speech-recognition-with-mai-transcribe-1/", dateAccessed: "2026-04-17" },
    { name: "Microsoft AI: 3 new MAI models in Foundry", url: "https://microsoft.ai/news/today-were-announcing-3-new-world-class-mai-models-available-in-foundry/", dateAccessed: "2026-04-17" },
    { name: "MAI-Transcribe-1 model card PDF", url: "https://microsoft.ai/pdf/MAI-Transcribe-1-Model-Card.pdf", dateAccessed: "2026-04-17" },
  ],
  affiliateUrl: "https://microsoft.ai/models/mai-transcribe-2-5/",
  status: "active",
  metaTitle: "MAI Transcribe 2.5 Review: $0.10 an Hour, 65 Languages",
  metaDescription: "Microsoft MAI Transcribe 2.5 review. Released Dec 3, 2026 at $0.10 per hour of audio, with 65 languages, speaker labels and 10,000 custom keywords.",
};
