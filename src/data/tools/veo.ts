import { ToolReview } from "@/lib/types";

export const veo: ToolReview = {
  slug: "veo",
  name: "Google Veo 3.1",
  tagline: "Google's AI video models: Veo 3.1 for 4K clips with sound, and Gemini Omni 1.2 Flash for cheaper 15-second clips you can edit by chatting. **Omni 1.2 Flash costs about $0.07 per second of 720p video in the Gemini API, and anyone with a Google account gets three free 15-second videos a month in Google Vids.** Since December 10, API calls to Omni 1.1 Flash run on Omni 1.2 at the lower 1.2 price.",
  category: "ai-video-generators",
  url: "https://deepmind.google/technologies/veo",

  scores: {
    easeOfUse: 7.5,
    outputQuality: 9.5,
    value: 6.5,
    features: 8,
    overall: 7.9,
  },

  hasFreeTier: true,
  pricing: [
    {
      plan: "Google Vids (Free)",
      price: "$0",
      features: [
        "From 2026-11-05 Google Vids runs on Omni 1.2 Flash: anyone with a Google account or Workspace subscription can generate up to three 15-second videos a month at no cost",
        "Scene extension, exact clip lengths, 1080p scenes, upscaling and templates (added 2026-09-23), with a SynthID watermark",
        "Editing happens inside Google Vids",
      ],
    },
    {
      plan: "Google AI Plus",
      price: "$4.99",
      period: "month",
      features: [
        "Video generation in the Gemini app, with 2x the usage limits of Free",
        "200 Google Flow credits, with access to Gemini Omni Flash and custom tools",
        "400 GB of storage",
      ],
    },
    {
      plan: "Google AI Pro",
      price: "$19.99",
      period: "month",
      features: [
        "Video generation in the Gemini app, with 4x the usage limits of Free",
        "1,000 Google Flow credits, with access to Gemini Omni Flash and custom tools",
        "5 TB of storage",
      ],
    },
    {
      plan: "Google AI Ultra",
      price: "From $99.99",
      period: "month ($99.99 for 5x AI Pro limits, $199.99 for 20x)",
      features: [
        "10,000 or 25,000 Google Flow credits, depending on the plan",
        "15-second Omni 1.2 videos in the Gemini app (rolling out from 2026-11-05)",
        "Project Genie interactive worlds",
        "Storage starting at 20 TB and YouTube Premium Family (varies by country)",
      ],
    },
    {
      plan: "Gemini API (Gemini Omni 1.2 Flash)",
      price: "$12 per 1M video tokens",
      period: "about $0.07 per second at 720p",
      features: [
        "gemini-omni-1.2-flash, GA 2026-11-05 on the paid tier: $1.50 per 1M input tokens, $9.00 text output, $12.00 video output",
        "Billed at 5,792 tokens per second of 720p: about $0.70 for a 10s clip and $1.04 for 15s; 360p $0.023/s, 1080p (upsampled) $0.104/s, 4K (upsampled) $0.209/s",
        "Omni 1.1 Flash was $17.50 per 1M video tokens (about $0.10/s). Google lists 2026-12-03 as the day its calls move to 1.2 at 1.2 prices",
        "Not available on the free tier; SynthID watermark on every output",
      ],
    },
    {
      plan: "Vertex AI (Veo 3.1 Lite API)",
      price: "Usage-based",
      period: "per second of video",
      features: [
        "API access for developers",
        "Gemini API preview IDs veo-3.1-generate-preview, -fast and -lite reached their 2026-10-22 shutdown date; Google now names gemini-omni-1.2-flash as the replacement",
        "Veo upscaling capability",
        "Commercial use licensing",
      ],
    },
  ],

  pros: [
    "Output quality is the clear leader after OpenAI shut down Sora in March 2026 -- native 4K at 60fps, motion coherence, and lighting are a generation ahead of what Kling, Runway, or Pika deliver in pure-quality tests",
    "Synchronized audio in a single pass is genuinely excellent -- dialogue, SFX, and ambient match the scene without post-hoc stitching, rivaling Seedance 2.0 for A/V unity",
    "Free rollout to every Google account via Google Vids (April 2026) is a major accessibility shift -- you no longer need a paid subscription to try best-in-class AI video, just a Google login",
    "Vertex AI API for Veo 3.1 Lite means developers can now build Veo into their own tools, which was a huge gap in the original Veo release",
  ],
  cons: [
    "Free tier limits on Google Vids are modest -- serious iteration or long-form work will push you to Google AI Pro ($19.99/mo) or Ultra (from $99.99/mo) quickly",
    "Generation times are still slow -- expect 1-4 minutes per clip on Pro, which makes rapid iteration painful compared to Seedance 2.0 shipping inside CapCut",
    "Style diversity skews cinematic -- Veo 3.1 has a recognizable 'prestige commercial' look that is hard to push into stylized or experimental territory",
    "Google ecosystem lock-in remains -- your generations live inside Google Vids / Drive, and pulling them into Premiere or DaVinci workflows adds friction that Seedance + CapCut doesn't",
  ],
  knownIssues: [
    {
      description: "The switch from Omni 1.1 Flash to Omni 1.2 Flash happened on December 10, not December 3. Google's API changelog for December 10 says gemini-omni-1.1-flash is deprecated and can no longer be picked in Google AI Studio. From that day, API requests to it go to gemini-omni-1.2-flash and are billed at 1.2 rates. The deprecations page now gives the same date. For most people this is a price cut, from about $0.10 to about $0.07 per second of 720p video. Code that still names 1.1 keeps working.",
      source: "Gemini API release notes 'December 10, 2026' (aistudio.google.com/docs/changelog) and deprecations page ('Effective December 10, 2026, API requests to gemini-omni-1.1-flash route to gemini-omni-1.2-flash') -- fetched 2026-12-10",
      date: "2026-12-10",
    },
    {
      description: "Nano Banana 3 and a new image editor in Google Flow (December 8, 2026). Google Flow now uses Nano Banana 3 for images. It accepts up to 14 reference images to keep characters, products and styles the same across shots. It adds curated Style Packs, transparent PNGs, native 1K or 2K output with upscaling up to 8K, and splitting an image into layers. A new image editor lets you select and move objects, control colors and text, and edit up to 5 images at once. Eight new Flow Tools handle jobs like layer splitting, clean SVG export and text edits. Nano Banana 3 works on web and mobile. The editor and the new tools are web only, with more advanced features for AI Pro and Ultra.",
      source: "Google Labs blog 'Bringing Nano Banana 3 to Google Flow' (RSS pubDate 2026-12-08) -- fetched 2026-12-09",
      date: "2026-12-08",
    },
    {
      description: "[Resolved: the switch took effect on December 10; see the entry above.] Omni 1.1 Flash calls are due to move to 1.2 (2026-12-03): Google's pricing page says that from December 3 all API requests to gemini-omni-1.1-flash automatically go to gemini-omni-1.2-flash, at 1.2 prices. Its deprecations page says the same. That is a price cut, from about $0.10 to about $0.07 per second of 720p video. We read both pages early on December 3 and did not test a call, so treat this as due and not yet confirmed. We checked again on December 7. Both pages had the same wording, and the API changelog had no note that the switch happened, so it is still unconfirmed. We also fixed the AI Ultra price on this page. It is $99.99 or $199.99 a month, not $249.99.",
      source: "Gemini API pricing (aistudio.google.com/docs/pricing), deprecations (aistudio.google.com/docs/deprecations) and gemini.google/subscriptions -- fetched 2026-12-03",
      date: "2026-12-03",
    },
    {
      description: "Five new Google Flow tools from working artists (2026-11-12): **Character Poster** keeps one style across a set of images. **Character Arc** shows the same character at different ages. **Pixel Machine** turns images into ASCII, pixel art and glitch looks. **Lucid Glass** adds light effects such as prisms and halos. **Pocket Studio** takes one phone clip and makes several camera angles while keeping the actor's performance. Google says you can try them, or build your own tool, in Flow now. The post gives no price or plan limits.",
      source: "Google Labs (blog.google/innovation-and-ai/models-and-research/google-labs/new-google-flow-tools/, RSS pubDate 2026-11-12) -- fetched 2026-12-03",
      date: "2026-11-12",
    },
    {
      description: "GOOGLE VIDS MOVES TO OMNI 1.2 FLASH, AND THE FREE ALLOWANCE IS NOW PUBLISHED: THREE 15-SECOND VIDEOS A MONTH (2026-11-05, vendor-primary): 'Google Vids, our video creation and editing tool, now runs on Google's newest video generation model: Omni 1.2 Flash. Starting today, anyone with a Google account or Google Workspace subscription can generate up to three 15-second videos per month in Vids at no cost.' Google highlights single-take product promos, reference images that keep characters and scenes consistent from the first frame to the last, and improved speech narration. **Why it matters for this page:** when Omni 1.1 Flash came to Vids on 2026-09-23 Google gave no free-tier limit; this is the first published number, and it is small -- three clips a month is a trial allowance, not a production free tier. Paid generation still runs through Gemini plans, Flow and the Gemini API (about $0.07/s at 720p, see the GA entry below).",
      source: "Google (blog.google/products-and-platforms/products/workspace/omni-1-2-flash-google-vids/, RSS pubDate Thu, 05 Nov 2026) -- fetched 2026-11-05",
      date: "2026-11-05",
    },
    {
      description: "GEMINI OMNI 1.2 FLASH IS GENERALLY AVAILABLE -- 15-SECOND CLIPS, MULTI-TURN EDITING, 30% CHEAPER, AND OMNI 1.1 AUTO-ROUTES TO IT ON DEC 3 (2026-11-05, vendor-primary): Google says it is 'making it generally available across the Gemini API and Gemini for business', and that 'for the first time, Gemini Omni is now generally available, backed by Google Cloud's enterprise-grade infrastructure and security', with Provisioned Throughput. **What changed:** native video 'up to 15 seconds long, up from 10 seconds with Omni 1.1', durations in one-second steps from 3 to 15; multi-turn conversational editing that 'works across full 15-second clips' (swap a product or background, change lighting or aspect ratio without regenerating); better reference adherence with up to six reference images plus short motion clips and audio cues; clearer multi-speaker lip-sync; fewer unwanted jump cuts on continuous camera moves. Per the API changelog, first-and-last-frame interpolation and per-turn extension stay at 3 to 10 seconds, with extension up to 30 seconds total. **Price (Gemini API rate card, checked 2026-11-05):** $1.50 per 1M input, $9.00 text output, **$12.00 per 1M video output tokens**, which Google converts at 5,792 tokens per second of 720p to about **$0.07/s** (~$0.70 per 10s, ~$1.04 per 15s); 360p $0.023/s, 1080p $0.104/s and 4K $0.209/s with upsampling. Omni 1.1 Flash is $17.50 per 1M (about $0.10/s), and 'effective December 3, 2026, all API requests to gemini-omni-1.1-flash automatically route to gemini-omni-1.2-flash' at 1.2 rates -- a price cut, not a rise, for anyone who does nothing. Paid-tier rate limits doubled. **Apps:** multi-turn edits in Flow, '15-second clips at no additional cost in Google Vids with a Google account or Google Workspace subscription', 15-second videos in the Gemini app 'rolling out to Google AI Ultra subscribers', and Google Ads. Google's own caveat: fast sports action, rapid script changes and complex physics are still being worked on.",
      source: "Google (blog.google/innovation-and-ai/technology/developers-tools/introducing-gemini-omni-1-2-flash/, RSS pubDate Thu, 05 Nov 2026; ai.google.dev Gemini API changelog 'November 5, 2026' and pricing page, via Firecrawl) -- fetched 2026-11-05",
      date: "2026-11-05",
    },
    {
      description: "GEMINI API PREVIEW IDS FOR VEO 3.1 AND OMNI FLASH REACHED THEIR SHUTDOWN DATE (2026-10-22, vendor-primary): Google's deprecations table lists veo-3.1-generate-preview, veo-3.1-fast-generate-preview, veo-3.1-lite-generate-preview and gemini-omni-flash-preview with a shutdown date of October 22, 2026, and names gemini-omni-1.1-flash as the replacement for all four. This supersedes our 2026-06-30 advice below to migrate the old Veo 2.0 and 3.0 IDs onto the 3.1 preview IDs: on the Gemini API, use gemini-omni-1.1-flash, or the GA Veo models on the Gemini Enterprise Agent Platform. Consumer Veo 3.1 in the Gemini app and Omni 1.1 Flash in Google Vids and Flow are not affected.",
      source: "Gemini API deprecations table (ai.google.dev/gemini-api/docs/deprecations, 'Last updated 2026-10-22 UTC', fetched 2026-10-29 via Firecrawl)",
      date: "2026-10-22",
    },
    {
      description: "OMNI 1.1 FLASH IN GOOGLE VIDS AT NO COST FOR ANY GOOGLE ACCOUNT, WITH 1080P, SCENE EXTENSION AND EXACT DURATIONS (2026-09-23, vendor-primary): 'We're bringing the magic of video creation to everyone by expanding access to Google Vids. Now anyone with a Google or Google Workspace account can generate high-quality videos at no cost using our latest Gemini Omni 1.1 Flash model and new creative controls.' Entry point: vids.new on desktop, then 'Create AI videos'. Controls: **extend scenes** with smooth transitions 'while keeping the visual context, lighting, characters' appearance, and the environment consistent'; **set super-specific durations** so a clip aligns with a voiceover; **generate in HD** -- 'brand-new AI video scenes in full 1080p HD, or upscale existing AI clips'; templates for product launches, promo videos from a few photos, landing-page and event-signage clips. Every generated clip includes an imperceptible SynthID watermark. What Google does not state: per-account generation limits for the free tier, whether the Omni output in Vids matches the Flow resolution ladder recorded on 8/27, or any change to Veo 3.1 Lite's role in Vids -- so the pricing rows below keep both models. Related the same day: Gemini 3.8 Flash-Lite TTS is rolling into Google Vids 'for everyone' for voiceover (see gemini.ts).",
      source: "Google (blog.google/products-and-platforms/products/workspace/gemini-omni-in-google-vids/, on-page 'Sep 23, 2026') -- fetched 2026-09-28 via curl with browser UA",
      date: "2026-09-23",
    },
    {
      description: "GOOGLE FLOW TOOLS -- BUILD A CUSTOM WORKFLOW BY DESCRIBING IT, AND SIX CREATOR-BUILT TOOLS TO START FROM (2026-09-23, vendor-primary): Google Labs confirmed the feature the 9/18 fashion-week story only hinted at: 'with Google Flow Tools, you can build custom workflows simply by describing what you need', and 'open Google Flow, describe the task, and build your own tool today'. Six tools built with industry creatives shipped: **Mondo Sonico** (custom background ambiance, foley and contextual sound effects synchronized across separate editable tracks with exportable stems -- Ricardo Villavicencio and Sebastian Carvallo), **CaptionCast** (single-pass multilingual caption transcription, styling and animation -- Jay Pirabakaran), **ThumbnailForge** (photorealistic social thumbnails from one image, headline and prompt), **Surface** (generated architectural textures mapped in real time onto 3D walls, ceilings and floors -- Vojtek Morsztyn), **CollageMotion Pro** (animated mixed-media collages from text -- Hashem Al-Ghaili) and **SwissFlow Studio** (scripts to Swiss-style motion graphics). Any tool can be tried, duplicated and remixed. Why it matters here: Flow is the Veo/Omni creative surface, and 'tools' turns it from a prompt box into a small app platform on top of the video and music models; the sound-design tool is the first Google-shipped audio-stems workflow we have seen on Flow. Pricing and plan gating for Flow Tools are not stated in the post.",
      source: "Google Labs (blog.google/innovation-and-ai/models-and-research/google-labs/six-new-tools-built-by-creatives/, on-page 'Sep 23, 2026') -- fetched 2026-09-28 via curl with browser UA",
      date: "2026-09-23",
    },
    {
      description: "GOOGLE FLOW GETS OMNI 1.1 CREATIVE CONTROLS -- AND NOTE THE RESOLUTION LADDER, IT IS THE PRICING STORY (2026-08-27, vendor-primary): Google rolled Gemini Omni 1.1 Flash into **Google Flow**, its filmmaking front-end, '**starting today**' (i.e. live, not staged). **What creators get:** (1) **start and end frame control**, to keep characters and narrative consistent across a transition; (2) **export in 1080p or 4K** for broadcast/social finishing; (3) a **360p draft tier at explicitly 'lower-credit' cost** to test concepts and compositions before committing to a full render, after which you download at 720p. **THE 360p DRAFT TIER IS THE MOST PRACTICALLY USEFUL PART AND IT IS A COST MECHANIC, NOT A QUALITY ONE** -- Google is telling you iteration was the thing burning credits, and it is now separable from final render. Google calls this out as especially useful in the **Flow mobile app**: draft on a phone, upscale the keepers. **Relationship to this page: Flow is the consumer/creator surface for the same Omni 1.1 Flash model that shipped to developers via the Gemini API the same day** -- one story, two doors.",
      source: "Google (blog.google/innovation-and-ai/models-and-research/google-labs/new-creative-controls-google-flow/, on-page 'Aug 27, 2026', RSS pubDate 'Thu, 27 Aug 2026 16:00:00 +0000'); developer-side counterpart blog.google/innovation-and-ai/technology/developers-tools/build-with-gemini-omni-1-1-flash/ -- both fetched 2026-08-28 via curl",
      date: "2026-08-27",
    },
    {
      description: "NEW SIBLING MODEL (2026-06-30): Google shipped **Gemini Omni Flash** (`gemini-omni-flash-preview`), a natively multimodal video-generation + conversational-editing model, to the Gemini API / AI Studio at **$0.10 per second of video output** (10-second clips at launch, longer coming). It sits alongside Veo 3.1 rather than replacing it -- Omni Flash targets fast, natural-language, in-conversation video editing, while Veo remains the peak-quality 4K/60fps cinematic model. Worth knowing if you're choosing a Google video API by cost vs. fidelity.",
      source: "blog.google (blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-omni-flash-nano-banana-2-lite/)",
      date: "2026-06-30",
    },
    {
      description: "API MODEL-ID SHUTDOWN NOW IN EFFECT (2026-06-30): the older Veo API model IDs announced 6/15 have retired on schedule -- **Veo 2.0 and Veo 3.0 (`veo-2.0-generate-001`, `veo-3.0-generate-001`, `veo-3.0-fast-generate-001`) shut down 2026-06-30**. Pinned calls to these legacy endpoints are now failing; migrate to the 3.1 GA models (the `veo-3.1-generate-preview` / `veo-3.1-fast-generate-preview` IDs suggested at the time were themselves shut down on 2026-10-22; see the newer entry). Only affects direct API callers on the legacy 2.0/3.0 endpoints; consumer Veo 3.1 in Gemini / Google Vids is unaffected. (Separately, Google's older Imagen 4.0 image models shut down 2026-08-17.)",
      source: "Gemini API changelog + deprecations (ai.google.dev/gemini-api/docs/deprecations)",
      date: "2026-06-30",
    },
    {
      description: "Generated humans still occasionally exhibit uncanny-valley effects on micro-expressions, though 3.1 is noticeably better than 3.0 on eye contact and mouth shape",
      source: "Reddit r/aivideo",
      date: "2026-04",
    },
    {
      description: "Veo 3.1 Lite (free tier) defaults to 1080p and shorter clips -- the full 4K/60fps/long-clip experience still requires Pro or Ultra",
      source: "Google Vids help docs",
      date: "2026-04",
    },
    {
      description: "Style diversity concerns persist -- Veo defaults to 'cinematic commercial' aesthetic regardless of prompt, and pushing toward stylized or experimental looks remains hard",
      source: "YouTube creator reviews",
      date: "2026-04",
    },
  ],
  bestFor: "Creators who need the highest-quality AI video available and want free or low-cost access. Google Vids gives any Google account three free 15-second videos a month on Omni 1.2 Flash, so it is an easy place to start. Professional teams get the most Flow credits on Ultra (10,000 or 25,000).",
  notFor: "High-volume TikTok / Reels creators where CapCut + Seedance 2.0 beats Veo on workflow friction. Also not ideal for anyone wanting strong stylistic control -- Veo's cinematic default is hard to escape.",
  verdict: "Update 2026-11-05: Gemini Omni 1.2 Flash (GA on Nov 5) is now the cheaper, more editable half of this stack -- 15-second clips you can revise turn by turn at about $0.07 per second in the API -- while Veo 3.1 remains the 4K/60fps quality option. Veo 3.1 solidified Google's video lead after OpenAI shut down Sora in March 2026. Quality-wise it remains the benchmark -- 4K/60fps with synchronized audio, and the April 2026 free rollout to every Google account is a structural shift that puts best-in-class AI video in front of billions overnight. The remaining weaknesses are workflow friction (generation is slow, Google ecosystem lock-in) and stylistic narrowness. The honest read: for pure quality and accessibility, Veo 3.1 is the 2026 default. For short-form social workflows where speed matters more than peak quality, Seedance 2.0 inside CapCut is the more pragmatic choice.",

  lastReviewedDate: "2026-12-10",
  dataSources: [
    { name: "Gemini API release notes (December 10, 2026: Omni 1.1 Flash now routes to Omni 1.2 Flash)", url: "https://aistudio.google.com/docs/changelog", dateAccessed: "2026-12-10" },
    { name: "Gemini API deprecations (Omni Flash, effective December 10, 2026)", url: "https://aistudio.google.com/docs/deprecations", dateAccessed: "2026-12-10" },
    { name: "Google Labs blog: Bringing Nano Banana 3 to Google Flow (2026-12-08)", url: "https://blog.google/innovation-and-ai/models-and-research/google-labs/google-flow-nano-banana-3/", dateAccessed: "2026-12-09" },
    { name: "Gemini API pricing: Omni 1.2 Flash and Omni 1.1 Flash (read 2026-12-07, routing notice unchanged)", url: "https://aistudio.google.com/docs/pricing", dateAccessed: "2026-12-07" },
    { name: "Gemini API deprecations (read 2026-12-07, routing notice unchanged)", url: "https://aistudio.google.com/docs/deprecations", dateAccessed: "2026-12-07" },
    { name: "Gemini API release notes (no Omni 1.1 routing confirmation through December 4)", url: "https://aistudio.google.com/docs/changelog", dateAccessed: "2026-12-07" },
    { name: "Google Labs: 5 new Google Flow tools designed by visual artists (2026-11-12)", url: "https://blog.google/innovation-and-ai/models-and-research/google-labs/new-google-flow-tools/", dateAccessed: "2026-12-03" },
    { name: "Google: Gemini subscriptions and plan prices (read 2026-12-03)", url: "https://gemini.google/subscriptions/", dateAccessed: "2026-12-03" },
    { name: "Google DeepMind: Veo 3.1 page (read 2026-12-03)", url: "https://deepmind.google/models/veo/", dateAccessed: "2026-12-03" },
    { name: "Google: Create longer AI videos with Omni 1.2 in Google Vids (2026-11-05)", url: "https://blog.google/products-and-platforms/products/workspace/omni-1-2-flash-google-vids/", dateAccessed: "2026-11-05" },
    { name: "Google: Gemini Omni 1.2 Flash -- 15-second video and lower pricing (2026-11-05)", url: "https://blog.google/innovation-and-ai/technology/developers-tools/introducing-gemini-omni-1-2-flash/", dateAccessed: "2026-11-05" },
    { name: "Gemini API changelog (November 5, 2026): Omni 1.2 Flash GA, Omni 1.1 Flash routing from 2026-12-03", url: "https://ai.google.dev/gemini-api/docs/changelog", dateAccessed: "2026-11-05" },
    { name: "Gemini Developer API pricing: Gemini Omni 1.2 Flash and 1.1 Flash rate cards", url: "https://ai.google.dev/gemini-api/docs/pricing", dateAccessed: "2026-11-05" },
    { name: "Gemini API deprecations table (last updated 2026-10-22): Veo 3.1 preview IDs and gemini-omni-flash-preview shutdown 2026-10-22, replacement gemini-omni-1.1-flash", url: "https://ai.google.dev/gemini-api/docs/deprecations", dateAccessed: "2026-10-29" },
    { name: "Google: Anyone can make stunning HD videos with Gemini Omni in Google Vids (2026-09-23) -- Omni 1.1 Flash free for any Google account, 1080p, scene extension, durations, SynthID", url: "https://blog.google/products-and-platforms/products/workspace/gemini-omni-in-google-vids/", dateAccessed: "2026-09-28" },
    { name: "Google Labs: 6 new Google Flow Tools built by industry creatives (2026-09-23) -- describe a workflow to build a tool; six creator-built tools", url: "https://blog.google/innovation-and-ai/models-and-research/google-labs/six-new-tools-built-by-creatives/", dateAccessed: "2026-09-28" },
    { name: "Google: Gemini Omni 1.1 Flash (2026-08-27)", url: "https://blog.google/innovation-and-ai/technology/developers-tools/build-with-gemini-omni-1-1-flash/", dateAccessed: "2026-08-28" },
    { name: "Google: New creative controls in Google Flow (2026-08-27)", url: "https://blog.google/innovation-and-ai/models-and-research/google-labs/new-creative-controls-google-flow/", dateAccessed: "2026-08-28" },
    { name: "Google Blog: Gemini Omni Flash + Nano Banana 2 Lite (2026-06-30)", url: "https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-omni-flash-nano-banana-2-lite/", dateAccessed: "2026-07-04" },
    { name: "Gemini API deprecations: Veo 2.0/3.0 API shutdown took effect 2026-06-30", url: "https://ai.google.dev/gemini-api/docs/deprecations", dateAccessed: "2026-07-04" },
    { name: "Google Cloud: Veo 3.1 Lite on Vertex AI", url: "https://cloud.google.com/blog/products/ai-machine-learning/veo-3-1-lite-and-a-new-veo-upscaling-capability-on-vertex-ai", dateAccessed: "2026-04-16" },
    { name: "Bloomberg: AI Video Generators Replacing Sora", url: "https://www.bloomberg.com/news/articles/2026-04-01/kling-ai-runway-vidu-the-ai-video-generators-set-to-replace-openai-s-sora", dateAccessed: "2026-04-16" },
    { name: "Google Vids / Google One AI Pro pages", dateAccessed: "2026-04-16" },
    { name: "Reddit r/aivideo", dateAccessed: "2026-04-16" },
    { name: "Hands-on testing via Gemini + Google Vids", dateAccessed: "2026-04-16" },
  ],
  affiliateUrl: "https://deepmind.google/technologies/veo",
  status: "active",
  metaTitle: "Google Veo and Omni Review 2026: 15s Clips at $0.07/s",
  metaDescription: "Google Veo 3.1 and Gemini Omni 1.2 Flash review: 15-second clips at about $0.07 per second in the API, three free videos a month in Vids, plans and limits.",
};
