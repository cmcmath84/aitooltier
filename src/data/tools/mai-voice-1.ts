import { ToolReview } from "@/lib/types";

export const maiVoice1: ToolReview = {
  slug: "mai-voice-1",
  name: "Microsoft MAI-Voice-2.1",
  tagline: "**Microsoft added its first live voice-to-voice model, MAI Realtime 1, on November 17, 2026, starting at $0.01 per audio minute in a limited preview.** For turning text into speech, MAI-Voice-2.1 costs $22 per 1M characters and the faster Flash version costs $15. One voice can speak 23 languages.",
  category: "ai-voice-audio",
  url: "https://microsoft.ai/news/today-were-announcing-3-new-world-class-mai-models-available-in-foundry/",

  scores: {
    easeOfUse: 6,
    outputQuality: 8,
    value: 8,
    features: 7,
    overall: 7.3,
  },

  hasFreeTier: true,
  pricing: [
    {
      plan: "MAI Realtime 1 (limited-access preview, 2026-11-17)",
      price: "$0.01",
      period: "per audio minute, plus reasoning",
      features: [
        "Live speech-to-speech model for voice agents",
        "Reasoning is billed separately at $1 per 1M input tokens and $5 per 1M output tokens",
        "Preview customers on Microsoft Foundry are not billed until public preview begins",
        "Works with the OpenAI Realtime API format",
      ],
    },
    {
      plan: "MAI-Voice-2.1 (launched 2026-10-01)",
      price: "$22",
      period: "per 1M characters",
      features: [
        "23 languages and 26 locales; a single voice speaks every language with a native accent (English, then Mandarin, then German, same speaker)",
        "Voice cloning across all supported languages from a few seconds of reference audio, with built-in consent guardrails",
        "Microsoft's strongest multilingual TTS to date per the launch post",
        "Available through OpenRouter; price confirmed on Microsoft's model page on 2026-12-21",
      ],
    },
    {
      plan: "MAI-Voice-2.1-Flash (launched 2026-10-01)",
      price: "$15",
      period: "per 1M characters",
      features: [
        "Same languages and cross-language speakers as 2.1, tuned for high-volume, latency-sensitive workloads",
        "Generates 45 seconds of audio with 150 ms end-to-end latency; the model page lists about 45 ms for the model alone, against about 550 ms for 2.1",
        "Microsoft claims 55% faster inference and about 60% cheaper than comparable models",
        "Positioned as the speech half of a voice agent next to MAI-Transcribe-2-Streaming ($0.54/hr)",
      ],
    },
    {
      plan: "MAI-Voice-2 (Azure, launched 2026-06-02)",
      price: "$22",
      period: "per 1M characters (Azure Speech lists one 'MAI-Voice' rate, checked 2026-12-21)",
      features: [
        "15 languages with code-switching (Hindi-English, Spanish-English)",
        "Granular emotion control via tags (sad, whispered, excited, etc.)",
        "Zero-shot voice prompting from a 5-60s reference clip",
        "Preferred over MAI-Voice-1 72% of the time; speaker similarity rated 'indistinguishable' from real recordings",
        "Integrated into VS Code + Dynamics 365 Contact Center",
      ],
    },
    {
      plan: "MAI-Voice-1 (original, 2026-04-02)",
      price: "$22",
      period: "per 1M characters",
      features: [
        "English-only expressive TTS",
        "~60s of audio generated in ~1s on a single GPU",
      ],
    },
    {
      plan: "MAI Labs (free to try, limited preview)",
      price: "$0",
      features: [
        "Formerly MAI Playground",
        "Try MAI Voice in the browser, up to 800 characters at a time",
        "Try MAI Realtime 1 in two-minute sessions",
        "For personal, non-commercial use only",
      ],
    },
    {
      plan: "Bundled (Copilot / Bing / PowerPoint / Azure Speech)",
      price: "Included",
      features: [
        "Existing Microsoft 365 Copilot subscriptions use MAI-Voice-1 under the hood",
        "No separate configuration or pricing required for existing Microsoft customers",
      ],
    },
  ],

  pros: [
    "One voice speaks 23 languages with a native accent. In a Microsoft test with 4,000 listeners, 50.3% rated MAI Voice as equally or more human-like than human recordings",
    "Clear prices: $22 per 1M characters for MAI-Voice-2.1 and $15 for Flash",
    "Speed is the real headline -- 60 seconds of audio generated in about 1 second on a single GPU. That is a different class from ElevenLabs or Voxtral for high-volume workflows where throughput beats the last ~5% of expressiveness",
    "First-party Azure Foundry integration means Microsoft customers get a TTS option that doesn't involve an OpenAI dependency. For enterprises managing AI vendor concentration, this is a real unlock",
    "Already in production at scale -- powers Copilot, Bing voice, PowerPoint narration, and Azure Speech as of launch. Not a research preview that might never ship",
    "Custom voice cloning from a few seconds of input is competitive with ElevenLabs, inside an Azure-native security and compliance envelope that enterprise buyers actually need",
  ],
  cons: [
    "Not available as a consumer subscription. API-only pay-as-you-go on Foundry means you need an Azure account and engineering work to use it -- no claude.ai-style website for casual use",
    "The free MAI Labs site is for personal, non-commercial use only, so you cannot use its audio for school or work",
    "MAI Realtime 1 is not open to everyone yet. You have to register for a limited-access preview, and the score behind its claim to beat GPT Realtime 2.1 comes from Microsoft's own test",
    "MAI-Voice-2 narrowed the expressiveness gap with emotion tags and 15-language support, but ElevenLabs v3 still has the deeper preset library, finer style controls, and a polished consumer UI",
    "Voice cloning raises the same policy concerns as ElevenLabs -- Microsoft has enterprise guardrails but you should still be careful about consent and deepfake risk",
  ],
  knownIssues: [
    {
      description: "Nothing new in Microsoft's voice line in December, and we are fixing one mistake (checked 2026-12-21). MAI-Voice-2.1 is still $22 per 1M characters and Flash is still $15. MAI Realtime 1 is still a limited preview, and preview customers are not billed yet. **Correction:** this page said Microsoft gave no exact scores for MAI Realtime 1. Its launch post does. It lists 98.9% on Big Bench Audio at $1.35 per hour of input audio, against 95.8% and $10.75 for GPT-Realtime-2.1 High. Microsoft ran its own model's test, so treat it as a vendor claim. For transcription, Microsoft released MAI Transcribe 2.5 on December 3 at $0.10 per hour in 65 languages.",
      source: "Microsoft AI: MAI Voice 2 model page, MAI Realtime 1 post (2026-11-17), MAI Transcribe 2.5 post (2026-12-03) and blog index (newest post 2026-12-14); Azure Speech pricing -- fetched 2026-12-21",
      date: "2026-12-21",
    },
    {
      description: "Microsoft announced MAI Realtime 1, a live voice model. Announced at Ignite on November 17, 2026, it listens and talks back directly, so developers can build voice agents. It starts at $0.01 per audio minute. Reasoning costs extra: $1 per 1M input tokens and $5 per 1M output tokens. It handles interruptions and works with the OpenAI Realtime API format. Developers must register for a limited-access preview on Microsoft Foundry, which is free until public preview begins. Anyone can try it in MAI Labs. It is coming to Dynamics 365 Contact Center and Dragon Copilot. Microsoft says it beats GPT Realtime 2.1. [Corrected 2026-12-21: the post does give scores. See the top entry.]",
      source: "Microsoft AI: MAI Realtime 1 (microsoft.ai/news/introducing-mai-realtime-1/) and Microsoft Ignite 2026, both 2026-11-17 (fetched 2026-12-03)",
      date: "2026-11-17",
    },
    {
      description: "Correction (checked 2026-12-03): prices that this page called undisclosed. Azure's Speech price page lists MAI-Voice at $22 per 1M characters, and Microsoft's model page confirms $22 for MAI-Voice-2.1 and $15 for MAI-Voice-2.1-Flash. We removed a row that said MAI-Voice-2-Flash was still to come. It launched in July 2026, and the model page now sells MAI-Voice-2.1-Flash instead. MAI Playground, the free test site, is now called MAI Labs.",
      source: "Azure Speech pricing page; microsoft.ai/models/mai-voice-2/; playground.microsoft.ai (page title MAI Labs), all fetched 2026-12-03",
      date: "2026-12-03",
    },
    {
      description: "MAI-VOICE-2.1 AND 2.1-FLASH -- 23 LANGUAGES ON ONE VOICE, $22 AND $15 PER 1M CHARACTERS, AND THE FIRST PUBLISHED PRICES FOR THIS LINE (2026-10-01, vendor-primary): alongside MAI-Transcribe-2-Streaming, Microsoft AI announced 'two new voice models: MAI-Voice-2.1 and our blazing-fast variant, MAI-Voice-2.1-Flash'. **MAI-Voice-2.1** is 'our strongest multilingual text-to-speech model yet', expanded to **23 languages and 26 locales** 'while enabling one single voice to use all languages with a truly native accent' -- the same speaker stays recognisable when switching from English to Mandarin to German -- and is **'priced at $22 per 1M characters'**. **MAI-Voice-2.1-Flash** keeps the languages and cross-language speakers but is 'leveled up for high-volume, latency-sensitive workloads': **45 s of audio at 150 ms end-to-end latency**, '55% faster model inference and ~60% cheaper than comparable models', **'best-in-class pricing of $15 per 1M characters'** (comparable-model claims are Microsoft's, unnamed). Both support **voice cloning across all supported languages 'using just a few seconds of reference audio'** with 'built-in consent guardrails'. Distribution: 'You can get to work with MAI-Voice-2.1 and MAI-Voice-2.1-Flash through OpenRouter, and all three models through' a list our extract truncated -- Azure Foundry is likely from precedent but not verified here. **Price context for this page:** this is the first dollar figure Microsoft has published for MAI-Voice (the June MAI-Voice-2 entry below says 'Not disclosed'); ElevenLabs' Eleven v4 is sold by plan credits, Gemini 3.8 Flash TTS is $0.50/$9.00 per 1M tokens (not characters), and xAI's grok-tts is $15 per 1M characters -- so Flash matches xAI's rate and 2.1 sits above it. **Staleness note:** Microsoft's blog index also lists 'Introducing MAI-Image-2.5-Pro and MAI-Voice-2-Flash' (July 2026), which this page never recorded; 2.1-Flash now supersedes it, so the July post was not separately opened this sweep.",
      source: "Microsoft AI (microsoft.ai/news/our-first-streaming-transcription-model/, JSON-LD datePublished 2026-10-01T16:00Z) + microsoft.ai/blog/ index via Firecrawl (lists the July MAI-Voice-2-Flash post) -- fetched 2026-10-02",
      date: "2026-10-01",
    },
    {
      description: "VERSION BUMP (2026-06-02, Microsoft Build): MAI-Voice-2 launched in the 'seven new MAI models' wave. Vendor-published changes vs 1.0: expanded from English-only to 15 languages (incl. code-switching for Hindi-English and Spanish-English); granular emotion control via inline tags (sad, whispered, excited, etc.); zero-shot voice prompting from a 5-60s reference clip; improved speaker consistency across long-form content. Preference testing: listeners preferred MAI-Voice-2 over MAI-Voice-1 72% of the time, and in speaker-similarity evaluation its output was rated 'indistinguishable from recordings of the same voice' -- across 11 languages 45.5% of listeners preferred the synthetic speech vs 44% for human recordings. Now on Azure Foundry and being integrated into VS Code and the Dynamics 365 Contact Center. A lower-cost MAI-Voice-2-Flash is coming soon. Per-character pricing not disclosed at launch.",
      source: "Microsoft AI (microsoft.ai/news/mai-voice-2expressive-speech-in-10-languages/, microsoft.ai/news/building-a-hillclimbing-machine-launching-seven-new-mai-models/)",
      date: "2026-06-02",
    },
    {
      description: "Public preview in US only for MAI Playground. International Foundry API access works but you need an Azure subscription to test",
      source: "Microsoft AI launch post, Tech Community blog",
      date: "2026-04",
    },
    {
      description: "Prior-sweep research incorrectly attributed a FLEURS WER #1 claim to MAI-Voice-1. That claim applies to MAI-Transcribe-1 (transcription), not Voice-1 (TTS). Voice-1's headline is speed, not WER",
      source: "Microsoft model card corrections",
      date: "2026-04",
    },
  ],
  bestFor: "Microsoft shops already on Azure who want a TTS option without an OpenAI dependency. Also good for any high-volume TTS workflow (audiobook batch generation, voicemail systems, IVR, bulk narration) where the 60x-faster-than-realtime speed beats ElevenLabs v3's slightly more expressive output.",
  notFor: "Consumer creators who want a polished web UI with presets and style controls -- use ElevenLabs. Also not ideal if top-quartile emotional expressiveness (laughter, sighs, dramatic reading) is your requirement -- v3 still wins there.",
  verdict: "MAI-Voice-2.1 is a good text-to-speech choice for teams already on Microsoft Azure. One voice covers 23 languages, it can copy a voice from a few seconds of audio, and the price is clear: $22 per 1M characters, or $15 for the faster Flash version. Microsoft's new MAI Realtime 1 adds live voice conversations from $0.01 per audio minute, but it is a limited preview, and its claim to beat GPT Realtime 2.1 rests on Microsoft's own test. ElevenLabs still has more ready-made voices and a better app for everyday creators. Pick MAI-Voice if you are a developer on Azure. Pick ElevenLabs if you want to make audio in a browser for work.",

  lastReviewedDate: "2026-12-21",
  dataSources: [
    { name: "Microsoft AI: MAI Voice 2 model page (2.1 at $22, Flash at $15; re-checked)", url: "https://microsoft.ai/models/mai-voice-2/", dateAccessed: "2026-12-21" },
    { name: "Microsoft AI: MAI Realtime 1 (benchmark table and preview terms re-read)", url: "https://microsoft.ai/news/introducing-mai-realtime-1/", dateAccessed: "2026-12-21" },
    { name: "Microsoft Azure: Azure Speech pricing (MAI-Voice still $22 per 1M characters)", url: "https://azure.microsoft.com/en-us/pricing/details/speech/", dateAccessed: "2026-12-21" },
    { name: "Microsoft AI: Blog index (no new voice post since 2026-11-17)", url: "https://microsoft.ai/blog/", dateAccessed: "2026-12-21" },
    { name: "Microsoft AI: MAI Transcribe 2.5 (2026-12-03)", url: "https://microsoft.ai/news/mai-transcribe-2-5/", dateAccessed: "2026-12-21" },
    { name: "Microsoft AI: MAI Realtime 1 (2026-11-17)", url: "https://microsoft.ai/news/introducing-mai-realtime-1/", dateAccessed: "2026-12-03" },
    { name: "Microsoft AI: MAI Voice 2 model page (2.1 and 2.1 Flash prices)", url: "https://microsoft.ai/models/mai-voice-2/", dateAccessed: "2026-12-03" },
    { name: "Microsoft Azure: Azure Speech pricing (MAI-Voice)", url: "https://azure.microsoft.com/en-us/pricing/details/speech/", dateAccessed: "2026-12-03" },
    { name: "Microsoft AI: Microsoft Ignite 2026 (2026-11-17)", url: "https://microsoft.ai/news/microsoft-ignite-2026/", dateAccessed: "2026-12-03" },
    { name: "Microsoft AI: Our first streaming transcription model debuts at no. 1 on Artificial Analysis (2026-10-01) -- MAI-Voice-2.1 at $22/1M characters, MAI-Voice-2.1-Flash at $15/1M characters, cloning with consent guardrails", url: "https://microsoft.ai/news/our-first-streaming-transcription-model/", dateAccessed: "2026-12-03" },
    { name: "Microsoft AI: Introducing MAI-Image-2.5-Pro and MAI-Voice-2-Flash (2026-07-23)", url: "https://microsoft.ai/news/introducing-mai-image-2-5-pro-and-mai-voice-2-flash/", dateAccessed: "2026-12-03" },
    { name: "Microsoft AI: MAI-Voice-2 -- expressive speech in 15 languages (2026-06-02)", url: "https://microsoft.ai/news/mai-voice-2expressive-speech-in-10-languages/", dateAccessed: "2026-06-02" },
    { name: "Microsoft AI: Launching seven new MAI models (2026-06-02)", url: "https://microsoft.ai/news/building-a-hillclimbing-machine-launching-seven-new-mai-models/", dateAccessed: "2026-06-02" },
    { name: "Microsoft AI: 3 new MAI models in Foundry", url: "https://microsoft.ai/news/today-were-announcing-3-new-world-class-mai-models-available-in-foundry/", dateAccessed: "2026-04-17" },
    { name: "Microsoft Community Hub: MAI models in Foundry", url: "https://techcommunity.microsoft.com/blog/azure-ai-foundry-blog/introducing-mai-transcribe-1-mai-voice-1-and-mai-image-2-in-microsoft-foundry/4507787", dateAccessed: "2026-04-17" },
    { name: "MAI-Voice-1 Foundry model card", url: "https://aka.ms/mai-voice-1-foundrycard", dateAccessed: "2026-04-17" },
  ],
  affiliateUrl: "https://microsoft.ai/news/today-were-announcing-3-new-world-class-mai-models-available-in-foundry/",
  status: "active",
  metaTitle: "MAI-Voice Review 2026: Voice 2.1 Prices and MAI Realtime 1",
  metaDescription: "Microsoft MAI-Voice review. MAI-Voice-2.1 costs $22 per 1M characters, Flash $15. MAI Realtime 1 (Nov 17, 2026) adds live voice from $0.01 per audio minute.",
};
