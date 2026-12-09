import { ToolReview } from "@/lib/types";

export const lyria: ToolReview = {
  slug: "lyria",
  name: "Lyria 3.5 (Google)",
  tagline: "Google's AI music maker, which turns a text prompt or a picture into a song of up to 3 minutes. **Lyria 3.5 is free to try in the Gemini app and costs $0.08 per song in the Gemini API.** Every track carries a hidden SynthID watermark. Lyria RealTime, the live streaming API, ends on December 15, 2026.",
  category: "ai-music-generators",
  url: "https://deepmind.google/models/lyria/",

  scores: {
    easeOfUse: 8,
    outputQuality: 8,
    value: 7,
    features: 8,
    overall: 7.8,
  },

  hasFreeTier: true,
  pricing: [
    { plan: "Free (Gemini app)", price: "$0", features: ["Music generation is included without a paid plan", "Standard usage limits, which refresh every 5 hours up to a weekly limit", "Google gives no daily song count"] },
    { plan: "Google AI Plus", price: "$4.99", period: "month", features: ["2x the usage limits of Free", "Music uses up your shared Gemini limit"] },
    { plan: "Google AI Pro", price: "$19.99", period: "month", features: ["4x the usage limits of Free", "AI credits can be bought when you run out"] },
    { plan: "Google AI Ultra", price: "From $99.99", period: "month ($99.99 for 5x AI Pro limits, $199.99 for 20x)", features: ["Highest usage limits", "AI credits can be bought when you run out"] },
    { plan: "Gemini API", price: "$0.08", period: "per song (Lyria 3.5 or Lyria 3 Pro Preview)", features: ["Lyria 3 Clip Preview (30 seconds) costs $0.04 per song", "Model id lyria-3.5, open to all developers since 2026-09-03; paid tier only", "Text or image input, 44.1 kHz stereo MP3 output"] },
  ],

  pros: [
    "Generates full 3-minute songs with real structural awareness -- intro, verse, chorus, bridge, outro all positioned correctly",
    "Lets you specify individual song elements (e.g., 'add a guitar solo at the bridge') unlike Suno's all-or-nothing approach",
    "API pricing at $0.08 per song is dramatically cheaper than Suno's credit system for high-volume use",
    "Tightly integrated with Google Vids, Google Workspace, and Gemini app for video soundtrack workflows",
    "Backed by Google DeepMind research -- audio quality is on par with Suno and Udio for most genres",
  ],
  cons: [
    "There is no free API tier for Lyria",
    "Google does not say how many songs each plan includes, because music shares one usage limit with the rest of Gemini",
    "Songs stop at about 3 minutes",
    "Vocal quality is decent but not as expressive as Suno v4 or Udio for pop and rock genres",
    "Locked into the Google ecosystem -- you need a Google account and probably a Workspace/Gemini subscription to use it productively",
  ],
  knownIssues: [
    {
      description: "Lyria RealTime leaves the Gemini API on December 15, 2026. On December 8 Google marked `lyria-realtime-exp` as deprecated. It is the only model on the Live Music API, and that API and the SDK's `live.music.connect` methods end on the same date. Calls will not be rerouted. Live Music sessions will close with errors and REST calls will return 4xx errors. Google says there is no drop-in real-time replacement. For songs that do not need to stream live, it points to `lyria-3.5` or `lyria-3-clip-preview`. Separately, Google DeepMind released Magenta RealTime 3 the same week. It is an open-weights live accompaniment model with 2.3B parameters that runs on your own device and plays along with live audio. Its weights are under CC BY 4.0 and its code under Apache 2.0.",
      source: "Gemini API changelog 'December 8, 2026' and deprecations page (aistudio.google.com/docs); Magenta blog 'Magenta RealTime 3' (dated Dec 8, 2026) and Hugging Face model card google/magenta-realtime-3 (created 2026-12-07) -- fetched 2026-12-09",
      date: "2026-12-08",
    },
    {
      description: "Lyria 3.5 price, length and watermark confirmed; old plan prices removed (checked 2026-12-03): This page used to say Google had published no price for Lyria 3.5. It has. The Gemini API lists **$0.08 per song**, and the API release notes date its general release to September 3, 2026. Google's Lyria page says tracks run up to 3 minutes and that every track carries a SynthID watermark. We also removed two plans that Google does not list, a $29.99 'Gemini Pro' and a $99.99 'Gemini Ultra', along with their daily song counts. Google now uses one shared usage limit per plan and gives no song count. Lyria 3 Pro Preview is now labeled a legacy model, and Google suggests lyria-3.5 in its place.",
      source: "Gemini API pricing, release notes 'September 3, 2026' and deprecations (aistudio.google.com/docs); deepmind.google/models/lyria; Gemini Apps Help limits page; gemini.google/subscriptions -- fetched 2026-12-03",
      date: "2026-12-03",
    },
    {
      description: "LYRIA 3 INSIDE LOVABLE APPS, AND FLOW MUSIC SPACES EXPORT AS VST3/AU PLUGINS (2026-10-05 and 2026-10-06, vendor-primary for both): **Lovable (10/05):** Lovable's changelog says apps' AI features 'can now generate music with two Google models, from a text prompt or an image, with vocals or as an instrumental: Lyria 3 Clip Preview, for clips of about 30 seconds; Lyria 3 Pro Preview, for full tracks up to 184 seconds' -- the first third-party app builder to expose the Lyria 3 line, and the first vendor statement of a 184-second ceiling for Lyria 3 Pro Preview (this page has carried a '3-minute' figure from the launch). Billing is Lovable credits 'charged per finished track and only when a generation succeeds'; no credit price is published, so the API rate-card gap this page tracks is still open. **Flow Music (10/06):** Google says producers 'can now export their custom Spaces as VST3/AU plugins, to run inside their Digital Audio Workstations' -- Spaces are the natural-language-built instruments and effects in Flow Music, so this moves Google's music tooling from a browser destination into Ableton, Logic and similar hosts; the post cites a producer-built plugin called 'No Chaser'. Google's post does not say which Lyria model backs Spaces or state any pricing beyond existing plans. Both items are distribution, not a new model; the Lyria 3.5 API rate card, track-length spec and commercial-rights statement remain unpublished.",
      source: "Lovable changelog (lovable.dev/changelog, 'Oct 5, 2026') -- fetched 2026-10-06 via curl; Google (blog.google/innovation-and-ai/models-and-research/google-labs/create-music-production-plugins-google-flow/, root RSS pubDate Tue, 06 Oct 2026, on-page 'Oct 06, 2026') -- fetched 2026-10-06 via curl",
      date: "2026-10-06",
    },
    {
      description: "LYRIA 3.5 REACHES THE GEMINI APP AND API -- THIS IS A DISTRIBUTION EXPANSION, NOT A LAUNCH, AND IT CLOSES THIS PAGE'S JULY CAVEAT (2026-09-04, vendor-primary): **Lyria 3.5 itself shipped on 2026-07-29** (see the entry below), but into **Google Flow Music only** -- and this page explicitly flagged at the time that the announcement made 'no mention of the Gemini app, the Gemini API, Vertex AI, or MusicFX, so do not assume you can call it.' **That caveat is now resolved:** Google says Lyria 3.5, 'our best-sounding music generation model', is 'now available in the Gemini app and the Gemini API'. **Anyone reporting 2026-09-04 as the Lyria 3.5 launch date is wrong by five weeks** -- the model is unchanged; what changed is who can reach it. Google describes '**more expressive vocals and richer musical arrangements**', allowing tracks 'with higher fidelity' -- phrasing that describes 3.5 against the older Lyria line, not a new model against 3.5. **AVAILABILITY IS THE HEADLINE, AND IT IS A BIG ONE.** Google states Lyria 3.5 is '**available to all users globally on the web and in the mobile app**' -- not gated behind Google AI Pro or Ultra, unlike Gemini 3.8 Flash which shipped two days earlier to paid tiers only. **A frontier-vendor music model reaching every Gemini user worldwide at no stated cost is direct pressure on the paid-subscription music generators**, which is the context this page's Suno and Udio comparisons should now be read in. **WHAT IS NEW IN THE GEMINI APP:** select or describe a genre and choose **vocal or instrumental**; **templates** to start from (Google names background music and custom birthday tracks); and the ability to **choose short or longer tracks** -- a change from the fixed-length generation this page has documented on the Lyria 3 Pro line. **OTHER SURFACES:** **Google Flow Music** for 'artists and AI creatives', and **Google AI Studio** and **Google Vids** for developers and technologists. **WHAT GOOGLE DID NOT PUBLISH:** no API rate card in this post, no maximum track length in seconds, no benchmark or listener-preference data, and no statement on commercial usage rights or SynthID watermarking for 3.5 specifically. **Do not assume the Lyria 3 Pro terms carry over** -- they are not restated here, and this page should not extend them to 3.5 until Google does. **The July entry's SynthID question also remains open: neither the 7/29 nor the 9/04 post mentions watermarking for 3.5, which is a real gap now that the model is reachable by every Gemini user rather than by Flow Music subscribers.**",
      source: "Google (blog.google/innovation-and-ai/products/gemini-app/better-tracks-lyria-gemini/, root-RSS pubDate 'Fri, 04 Sep 2026 16:00:00 +0000', on-page 'Sep 04, 2026') -- fetched 2026-09-05 via curl with browser UA",
      date: "2026-09-04",
    },
    {
      description: "LYRIA 3.5 SHIPPED (2026-07-29, vendor post): Google released **Lyria 3.5**, '**our newest music generation model**', which it says '**delivers significant advancements across musicality, lyrics, and vocal quality**'. Google's specifics: '**improved musicality: create richer, more complex melodic structures**', better lyric prompt-adherence and structural awareness, more realistic and emotionally nuanced vocals with improved pronunciation, and greater creative control over tempo and duration. **AVAILABILITY IS THE CATCH: it is rolling out in Google Flow Music.** The announcement makes **no mention of the Gemini app, the Gemini API, Vertex AI, or MusicFX**, so do not assume you can call it -- and it says nothing about SynthID watermarking, which prior Lyria material did document. Re-check API availability before planning around it",
      source: "Google (blog.google/innovation-and-ai/models-and-research/google-labs/lyria-3-5/, fetched 2026-08-03)",
      date: "2026-07-29",
    },
    {
      description: "Lyria 3 Pro is in preview on Vertex AI -- pricing for Vertex API access has not been officially disclosed as of April 2026",
      source: "Google Cloud blog, OpenRouter",
      date: "2026-04",
    },
    {
      description: "Daily track limits on the Google AI Pro plan (10 tracks/day) feel restrictive for active producers",
      source: "Reddit r/musicproduction",
      date: "2026-04",
    },
  ],
  bestFor: "Content creators who already pay for a Gemini or Google AI subscription and want longer, more structured AI music. Also great for developers building music features into their own apps via the $0.08/song API.",
  notFor: "Standalone music creators who don't use Google's ecosystem -- Suno or Udio give you a simpler workflow without subscription bundling.",
  verdict: "Lyria 3.5 is Google's serious entry into AI music. It makes songs of up to 3 minutes, and you can direct the parts of the song. The $0.08 per song API price is the best part for developers. Free Gemini users can try it too. But Google does not say how many songs each plan includes, and you need a Google account. It is worth using if you already pay for a Google AI plan. Otherwise, Suno is still the easier path.",

  lastReviewedDate: "2026-12-09",
  dataSources: [
    { name: "Gemini API deprecations: lyria-realtime-exp shuts down 2026-12-15", url: "https://aistudio.google.com/docs/deprecations", dateAccessed: "2026-12-09" },
    { name: "Gemini API changelog: December 8, 2026", url: "https://aistudio.google.com/docs/changelog", dateAccessed: "2026-12-09" },
    { name: "Magenta blog: Magenta RealTime 3 (2026-12-08)", url: "https://magenta.withgoogle.com/magenta-realtime-3", dateAccessed: "2026-12-09" },
    { name: "Hugging Face: google/magenta-realtime-3 model card", url: "https://huggingface.co/google/magenta-realtime-3", dateAccessed: "2026-12-09" },
    { name: "Gemini API pricing: Lyria 3.5 and Lyria 3 (read 2026-12-03)", url: "https://aistudio.google.com/docs/pricing", dateAccessed: "2026-12-03" },
    { name: "Gemini API release notes: Lyria 3.5 GA (2026-09-03)", url: "https://aistudio.google.com/docs/changelog", dateAccessed: "2026-12-03" },
    { name: "Gemini API deprecations: Lyria models (read 2026-12-03)", url: "https://aistudio.google.com/docs/deprecations", dateAccessed: "2026-12-03" },
    { name: "Google DeepMind: Lyria 3.5 page", url: "https://deepmind.google/models/lyria/", dateAccessed: "2026-12-03" },
    { name: "Gemini Apps Help: limits and features by plan", url: "https://support.google.com/gemini/answer/16275805?hl=en", dateAccessed: "2026-12-03" },
    { name: "Google: Gemini subscriptions and plan prices", url: "https://gemini.google/subscriptions/", dateAccessed: "2026-12-03" },
    { name: "Google: Producers can now vibe code their own music production tools using Google Flow Music -- Spaces export as VST3/AU plugins (2026-10-06)", url: "https://blog.google/innovation-and-ai/models-and-research/google-labs/create-music-production-plugins-google-flow/", dateAccessed: "2026-10-06" },
    { name: "Lovable changelog -- Lyria 3 Clip Preview and Lyria 3 Pro Preview in app AI features (2026-10-05)", url: "https://lovable.dev/changelog", dateAccessed: "2026-10-06" },
    { name: "Google: Create your best tracks yet with Lyria 3.5 in Gemini (2026-09-04) -- global availability in the Gemini app and Gemini API, vocal/instrumental and length control", url: "https://blog.google/innovation-and-ai/products/gemini-app/better-tracks-lyria-gemini/", dateAccessed: "2026-09-05" },
    { name: "Google DeepMind Lyria page", dateAccessed: "2026-04-08" },
    { name: "Google blog: Lyria 3 Pro launch", dateAccessed: "2026-04-08" },
    { name: "TechCrunch coverage", dateAccessed: "2026-04-08" },
    { name: "Gemini AI music page", dateAccessed: "2026-04-08" },
  ],
  affiliateUrl: "https://deepmind.google/models/lyria/",
  status: "active",
  metaTitle: "Lyria 3.5 Review 2026: Google's AI Music Generator vs Suno",
  metaDescription: "Lyria 3.5 review. Google's AI music model is free to try in the Gemini app and costs $0.08 per song in the API. Plans, limits and how it compares to Suno.",
};
