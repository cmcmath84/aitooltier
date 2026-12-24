import { ToolReview } from "@/lib/types";

export const cohereTranscribe: ToolReview = {
  slug: "cohere-transcribe",
  name: "Cohere Transcribe",
  tagline: "**Cohere released Transcribe 2 and the smaller Transcribe 2 Nano on 2026-12-07 as open weights under Apache 2.0.** The 2B model adds word timestamps and automatic language detection, and Cohere says it is the most accurate open model on the Open ASR Leaderboard. The 450M Nano model is built for laptops, phones and edge devices.",
  category: "ai-voice-audio",
  url: "https://huggingface.co/CohereLabs/cohere-transcribe-2.0",

  scores: {
    easeOfUse: 7,
    outputQuality: 9,
    value: 9,
    features: 7,
    overall: 8.0,
  },

  hasFreeTier: true,
  pricing: [
    {
      plan: "Open-weights (Apache 2.0)",
      price: "$0",
      features: [
        "Self-host Transcribe 2 (2B) or Transcribe 2 Nano (450M) from Hugging Face. The first model (03-2026) is still available",
        "Commercial use allowed, no license fee",
        "vLLM production-serving support (merged upstream)",
        "3x higher offline throughput vs. similarly-sized models",
        "Arabic fine-tune (cohere-transcribe-arabic-07-2026) also Apache 2.0",
      ],
    },
    {
      plan: "Cohere API (trial key)",
      price: "$0",
      features: [
        "Hosted inference via the V2 Audio Transcriptions API (model names cohere-transcribe-2.0 and cohere-transcribe-2.0-nano)",
        "Trial limit for Audio Transcriptions: 20 requests/min and 1,000 requests/month (docs checked 2026-12-24)",
        "Trial keys may not be used for production or commercial purposes",
        "Production keys are pay-as-you-go; production transcription limits via Cohere sales",
      ],
    },
    {
      plan: "Cohere Model Vault (production)",
      price: "Per GPU-hour",
      features: [
        "Dedicated deployment, priced by GPU type and number of replicas. Transcribe 2 runs on one H100 80GB per replica in a Standard Vault and is not yet offered in Encrypted Vaults",
        "Published on-demand rates, e.g. H100 80GB $6.25/GPU-hr (promotional $4.25 through 2027-03-31)",
        "Fixed or Flex plans; monthly and annual commit pricing via sales",
        "Cohere North enterprise platform integration",
      ],
    },
  ],

  pros: [
    "Transcribe 2 (2026-12-07) scores 4.39% English WER on the Open ASR Leaderboard's 7 public sets, the best open model there per Cohere as of December 4. The 450M Nano model scores 5.22%, better than the original 2B model's 6.26%",
    "#1 on Hugging Face Open ASR Leaderboard as of 2026-03-26 -- 5.42 average WER across 8 English benchmarks, beating IBM Granite 4.0 1B Speech (5.52), NVIDIA Canary Qwen 2.5B (5.63), ElevenLabs Scribe v2 (5.83), and OpenAI Whisper Large v3 (7.44) -- a launch-date snapshot; the leaderboard has since changed its default datasets and added newer models",
    "Apache 2.0 open weights mean you can self-host without license fees -- rare for production-grade ASR at this accuracy tier. vLLM integration was contributed upstream so production serving works out of the box",
    "Encoder-heavy architecture (90%+ of parameters in encoder, lightweight decoder) is explicitly optimized for serving efficiency -- offline throughput is 3x higher than comparable open-source models at similar WER",
    "Trained on 14 enterprise-critical languages: English, German, French, Italian, Spanish, Portuguese, Greek, Dutch, Polish, Arabic, Vietnamese, Mandarin, Japanese, Korean -- positioned squarely for European and APAC enterprise transcription",
  ],
  cons: [
    "No speaker diarization, custom vocabulary or streaming WebSocket API. Transcribe 2 added word-level timestamps, but it is still a transcription-only model, not a full ASR platform like Grok Speech or Deepgram",
    "The first model (03-2026) expects a language tag and audio in one language. Transcribe 2 detects the language itself and handles mixed-language speech better, but Cohere says to pass the language for clips under 4 seconds",
    "The first model (03-2026) is 'eager to transcribe', so noise and silence can turn into made-up text without a VAD front-end. Cohere says Transcribe 2 writes nothing on silence, at 0.00% on its HushBench test versus 48.71% for the first model",
    "Text-to-speech is NOT in this release -- Cohere Transcribe is STT only. If you need both, pair with Grok TTS, ElevenLabs, or Microsoft MAI-Voice-1",
  ],
  knownIssues: [
    {
      description: "Cohere and Aleph Alpha completed their combination, and trial limits changed (2026-12-23). Cohere says the deal 'has officially completed following all required regulatory approvals'. The combined company operates under the Cohere brand. The post announces no change to Transcribe, its prices or its Apache 2.0 licence. We rechecked this page on December 24. Cohere's docs now give trial keys 20 transcription requests a minute and 1,000 a month. This page said 5 a minute before. Model Vault rates are unchanged, with an H100 80GB at $6.25 an hour, or $4.25 on the promotional rate through March 31, 2027. Pay-as-you-go access on OpenRouter is still listed as coming soon. The changelog has no Transcribe entry after December 7.",
      source: "Cohere blog (cohere.com/blog/cohere-and-aleph-alpha-complete-business-combination, JSON-LD datePublished 2026-12-23); docs.cohere.com/docs/rate-limits; docs.cohere.com/docs/transcribe; cohere.com/pricing (Model Vault table, read via Firecrawl); docs.cohere.com/changelog; Hugging Face API for CohereLabs/cohere-transcribe-2.0 (apache-2.0, not gated) -- fetched 2026-12-24",
      date: "2026-12-23",
    },
    {
      description: "Transcribe 2 and Transcribe 2 Nano launched (2026-12-07). Cohere released two new open speech-to-text models under Apache 2.0. Transcribe 2 has 2B parameters and Nano has 450M. Both cover the same 14 languages. Both now return word timestamps, detect the language on their own, and offer verbatim or clean transcripts. Cohere says Transcribe 2 is the most accurate open model on the Open ASR Leaderboard as of December 4, with 4.39% English WER. Speaker diarization and custom vocabulary are still missing. Both models are on the Cohere API, Model Vault and Hugging Face. Cohere says OpenRouter per-minute pricing is coming soon.",
      source: "Cohere blog (cohere.com/blog/transcribe-2, JSON-LD 2026-12-07); Cohere release notes (changelog slug 2026-12-07-transcribe-2); docs.cohere.com/docs/transcribe; Hugging Face model cards CohereLabs/cohere-transcribe-2.0 and -2.0-nano (createdAt 2026-12-04, apache-2.0); cohere.com/pricing -- fetched 2026-12-07",
      date: "2026-12-07",
    },
    {
      description: "CORRECTION (2026-11-05): this page stated the leaderboard rank in the present tense -- '#1 Open ASR Model' (metaTitle) and accuracy 'now best-in-class for open models' (bestFor). Cohere's own model card dates the ranking: 'English ASR Leaderboard (as of 03.26.2026)'. The leaderboard has since changed its default datasets and added newer models, and we could not read the current results, so this page now states the rank as at launch.",
      source: "Hugging Face model card CohereLabs/cohere-transcribe-03-2026 (vendor-primary)",
      date: "2026-11-05",
    },
    {
      description: "PRICING: MODEL VAULT RATES PUBLISHED, TRIAL API LIMITS (checked 2026-11-05, vendor-primary): cohere.com/pricing says of Model Vault 'Pricing is based on the GPUs your model runs on and the number of replicas.' and lists on-demand hourly rates per GPU (e.g. A100 80GB $3.50, H100 80GB $6.25, B200 192GB $9.75) with lower promotional rates through March 31, 2027 (H100 80GB $4.25); 'Fixed or Flex pricing plans available'. Trial keys: 'API calls made from a Trial API key are free. However, trial keys are rate limited and are not permitted to be used for production or commercial purposes.' The rate-limits doc gives Audio Transcriptions a trial limit of '5 req / min'; production limits go through sales. [Update 2026-12-24: the doc now lists '20 req / min, 1,000 req / month' for trial keys.]",
      source: "cohere.com/pricing, docs.cohere.com/docs/rate-limits (vendor-primary)",
      date: "2026-11-05",
    },
    {
      description: "LEADERBOARD CONTEXT: METHOD CHANGED, NEW ENTRANTS (2026-11-02, Hugging Face leaderboard source): the Open ASR Leaderboard's version registry shows the 02-11-2026 version 'Remove Librispeech Clean and Other from default datasets.' and recent additions including 'Add nvidia/Nemotron-3.5-Transcribe-30B-A4B.' and 'Add ibm-granite/granite-speech-5.0-2b.' The 5.42 average WER and #1 rank on this page are the 2026-03-26 snapshot under the older dataset mix. The results dataset requires a login, so Cohere Transcribe's current rank is unconfirmed.",
      source: "huggingface.co/spaces/hf-audio/open_asr_leaderboard (init.py version registry)",
      date: "2026-11-02",
    },
    {
      description: "[Update 2026-12-23: the combination has completed. See the newest entry.] OWNERSHIP: DEFINITIVE COHERE + ALEPH ALPHA AGREEMENT SIGNED, CLOSING PENDING (2026-09-16, vendor-primary): Cohere announced 'the signing of a definitive business combination agreement with Aleph Alpha'. The combined company will operate globally as Cohere and be 'dual-headquartered in Berlin and in Toronto'; 'The transaction remains subject to final regulatory approvals.' and is 'expected to close later this year'. No Transcribe product change has been announced, and the Hugging Face listing still shows license apache-2.0 (checked 2026-11-05).",
      source: "Cohere blog: Cohere and Aleph Alpha sign agreement (cohere.com/blog/cohere-and-aleph-alpha-sign-agreement), vendor-primary",
      date: "2026-09-16",
    },
    {
      description: "PRODUCT: COHERE TRANSCRIBE ARABIC (2026-07-07, vendor-primary): Cohere's release notes: 'This open-source speech-to-text model is a fine-tune of Cohere Transcribe using Arabic speech data.' Model cohere-transcribe-arabic-07-2026: 2B parameters, conformer encoder-decoder, Apache 2.0. Model card: 'It is optimized for Arabic, Arabic Dialects, English, and Arabic-English code-switched speech.' Available through the V2 Audio Transcriptions API, as open weights on Hugging Face, and on Model Vault. Cohere's docs also list the base model on Microsoft Foundry; 'Cohere Transcribe Arabic is not yet available on other platforms.'",
      source: "docs.cohere.com/changelog, Hugging Face CohereLabs/cohere-transcribe-arabic-07-2026, docs.cohere.com/docs/models (vendor-primary)",
      date: "2026-07-07",
    },
    {
      description: "[Update 2026-12-23: the combination has completed. See the newest entry.] OWNERSHIP-CHANGE WATCH (2026-04-24): Cohere announced it is 'joining forces' with Aleph Alpha. Vendor blog (cohere.com/blog/cohere-alephalpha-join-forces) frames this as a merger / strategic combination rather than a clean acquisition, backed by Schwarz Group as lead investor with EUR 500M (USD 600M) Series E structured financing. STACKIT (Schwarz Digits' sovereign cloud) will serve as the 'technical backbone of this transatlantic AI initiative', targeting regulated sectors (public sector, finance, defense, energy, manufacturing, telecom, healthcare). Effective date / closing date not specified; deal announced as planned/pending. No immediate product or pricing changes for Cohere Transcribe customers, but a future combined-entity roadmap may reshape model lineup, support guarantees, and pricing -- worth tracking before any new long-term Cohere Model Vault commitment.",
      source: "Cohere blog: Cohere and Aleph Alpha join forces (cohere.com/blog/cohere-alephalpha-join-forces), TechCrunch, CNBC",
      date: "2026-04-24",
    },
    {
      description: "No speaker diarization or word-level timestamps at launch. If your product needs multi-speaker separation (call centers, meetings) you'll need to add a diarization model on top or choose Grok STT / Deepgram / AssemblyAI",
      source: "Cohere Hugging Face blog",
      date: "2026-03",
    },
    {
      description: "Model 'eagerly' transcribes non-speech audio -- prepend a VAD or noise gate for production use to avoid hallucinations on floor noise",
      source: "Cohere Labs limitations note",
      date: "2026-03",
    },
    {
      description: "Only 14 languages supported -- narrower than Whisper Large v3 (99 languages) or Grok STT (25+). For rare-language workloads, open-source Whisper or proprietary APIs still win",
      source: "Cohere Labs model card",
      date: "2026-03",
    },
  ],
  bestFor: "Enterprise teams transcribing English, European, Arabic and major APAC languages at scale who want open weights they can self-host, fine-tune, or deploy on-prem. The Apache 2.0 license removes a major procurement blocker. Transcribe 2 leads open models on the Open ASR Leaderboard per Cohere, and the 450M Nano model suits local dictation on laptops.",
  notFor: "Call-center and meeting-transcription products that need speaker diarization and streaming out of the box -- Grok STT, Deepgram, or AssemblyAI ship those features. Also not ideal for rare-language workloads (sub-Saharan African languages, indigenous languages) where Whisper Large's 99-language coverage is still hard to beat.",
  verdict: "Cohere Transcribe 2 (December 2026) is one of the best open speech-to-text models you can self-host. Cohere says it leads open models on the Open ASR Leaderboard, and it is Apache 2.0, so you can self-host it with no licence fee. It fixes two big gaps in the first model: it now gives word timestamps and detects the language by itself. Cohere says the 450M Nano model beats the original 2B model, and it runs on a laptop. It still has no speaker diarization, no custom vocabulary and no streaming, so it will not replace full platforms for call centers or meetings. For batch transcription and local dictation it is a strong default. Pair it with a TTS model for a complete voice stack.",

  lastReviewedDate: "2026-12-24",
  dataSources: [
    { name: "Hugging Face API: CohereLabs/cohere-transcribe-2.0 (apache-2.0, not gated, last modified 2026-12-14)", url: "https://huggingface.co/api/models/CohereLabs/cohere-transcribe-2.0", dateAccessed: "2026-12-24" },
    { name: "Cohere release notes (newest entries: Parse 5.1 on 2026-12-16, Transcribe 2 on 2026-12-07)", url: "https://docs.cohere.com/changelog", dateAccessed: "2026-12-24" },
    { name: "Cohere pricing (Model Vault GPU rates unchanged; H100 80GB $6.25, promotional $4.25 through March 31, 2027)", url: "https://cohere.com/pricing", dateAccessed: "2026-12-24" },
    { name: "Cohere docs: Cohere Transcribe models (Standard Vaults only, OpenRouter still coming soon)", url: "https://docs.cohere.com/docs/transcribe.md", dateAccessed: "2026-12-24" },
    { name: "Cohere docs: rate limits (Audio Transcriptions trial limit 20 req / min, 1,000 req / month)", url: "https://docs.cohere.com/docs/rate-limits.md", dateAccessed: "2026-12-24" },
    { name: "Cohere: Cohere and Aleph Alpha complete business combination (2026-12-23)", url: "https://cohere.com/blog/cohere-and-aleph-alpha-complete-business-combination", dateAccessed: "2026-12-24" },
    { name: "Cohere blog: Introducing Transcribe 2 (2026-12-07)", url: "https://cohere.com/blog/transcribe-2", dateAccessed: "2026-12-07" },
    { name: "Cohere docs: Cohere Transcribe models (Transcribe 2, Nano, limits)", url: "https://docs.cohere.com/docs/transcribe", dateAccessed: "2026-12-07" },
    { name: "Hugging Face model card: CohereLabs/cohere-transcribe-2.0 (created 2026-12-04, Apache 2.0)", url: "https://huggingface.co/CohereLabs/cohere-transcribe-2.0", dateAccessed: "2026-12-07" },
    { name: "Hugging Face model card: CohereLabs/cohere-transcribe-2.0-nano (created 2026-12-04, Apache 2.0)", url: "https://huggingface.co/CohereLabs/cohere-transcribe-2.0-nano", dateAccessed: "2026-12-07" },
    { name: "Hugging Face model card: CohereLabs/cohere-transcribe-03-2026", url: "https://huggingface.co/CohereLabs/cohere-transcribe-03-2026", dateAccessed: "2026-11-05" },
    { name: "Hugging Face model card: CohereLabs/cohere-transcribe-arabic-07-2026", url: "https://huggingface.co/CohereLabs/cohere-transcribe-arabic-07-2026", dateAccessed: "2026-11-05" },
    { name: "Cohere release notes (Transcribe 2, 2026-12-07; Transcribe Arabic, 2026-07-07)", url: "https://docs.cohere.com/changelog", dateAccessed: "2026-12-07" },
    { name: "Cohere docs: models overview (Audio)", url: "https://docs.cohere.com/docs/models", dateAccessed: "2026-11-05" },
    { name: "Cohere docs: rate limits", url: "https://docs.cohere.com/docs/rate-limits", dateAccessed: "2026-11-05" },
    { name: "Cohere pricing (Model Vault GPU rates, trial keys)", url: "https://cohere.com/pricing", dateAccessed: "2026-12-07" },
    { name: "Cohere blog: Cohere and Aleph Alpha sign agreement (2026-09-16)", url: "https://cohere.com/blog/cohere-and-aleph-alpha-sign-agreement", dateAccessed: "2026-11-05" },
    { name: "Open ASR Leaderboard version registry (init.py)", url: "https://huggingface.co/spaces/hf-audio/open_asr_leaderboard/raw/main/init.py", dateAccessed: "2026-11-05" },
    { name: "Cohere Labs: Introducing Cohere-transcribe", url: "https://huggingface.co/blog/CohereLabs/cohere-transcribe-03-2026-release", dateAccessed: "2026-04-18" },
    { name: "TechCrunch: Cohere open-source voice transcription", url: "https://techcrunch.com/2026/03/26/cohere-launches-an-open-source-voice-model-specifically-for-transcription/", dateAccessed: "2026-04-18" },
    { name: "MarkTechPost coverage", url: "https://www.marktechpost.com/2026/03/26/cohere-ai-releases-cohere-transcribe-a-sota-automatic-speech-recognition-asr-model-powering-enterprise-speech-intelligence/", dateAccessed: "2026-04-18" },
    { name: "Hugging Face Open ASR Leaderboard", url: "https://huggingface.co/spaces/hf-audio/open_asr_leaderboard", dateAccessed: "2026-11-05" },
  ],
  affiliateUrl: "https://huggingface.co/CohereLabs/cohere-transcribe-2.0",
  status: "active",
  metaTitle: "Cohere Transcribe 2 Review: Open Apache 2.0 Speech Model",
  metaDescription: "Cohere Transcribe review: Transcribe 2 (2B) and Nano (450M) launched Dec 7, 2026 under Apache 2.0 with word timestamps and language detection in 14 languages.",
};
