import { ToolReview } from "@/lib/types";

export const runway: ToolReview = {
  slug: "runway",
  name: "Runway",
  tagline: "Professional AI video generator and editing suite, now at runway.com. **Runway sells four personal plans: Free, Standard at $15, Pro at $35 and Max at $95 a month.** **Its apps now also run other companies' models, including Kling 4.0 and Seedance 2.5.** Its own main video model is still Gen-4.5.",
  category: "ai-video-generators",
  url: "https://runway.com",

  scores: {
    easeOfUse: 7,
    outputQuality: 9,
    value: 6,
    features: 9,
    overall: 7.8,
  },

  hasFreeTier: true,
  pricing: [
    {
      plan: "Free",
      price: "$0",
      features: ["125 credits, one time only", "A selection of models to test", "5GB storage"],
    },
    {
      plan: "Standard",
      price: "$15",
      period: "month",
      features: ["$12/month billed yearly", "625 credits/mo, about 52 seconds of Gen-4.5", "All AI video and image models, no watermarks, 4K upscaling", "Up to 3 projects; credits do not roll over"],
    },
    {
      plan: "Pro",
      price: "$35",
      period: "month",
      features: ["$28/month billed yearly", "2,250 credits/mo, about 187 seconds of Gen-4.5", "Runway MCP, 1 custom voice clone, unlimited 4K video upscaling", "Up to 5 projects; credits do not roll over"],
    },
    {
      plan: "Max",
      price: "$95",
      period: "month",
      features: ["$76/month billed yearly", "9,500 credits/mo, about 791 seconds of Gen-4.5; unused credits roll over 1 month", "HDR, ProRes and image sequence output", "Up to 10 projects and 3 custom voice clones"],
    },
    {
      plan: "Team (since 2026-09-04)",
      price: "$69",
      period: "seat/month",
      features: ["$55/seat/month billed yearly", "6,900 credits per seat each month in one shared pool", "Up to nine people, 1TB of storage"],
    },
  ],

  pros: [
    "Gen-4.5 was #1 on the Artificial Analysis text-to-video leaderboard (1,247 Elo as of 2026-04) -- ahead of Kling, Pika, Runway Gen-4, and Veo 3.0",
    "Gen-4 Turbo ships native 4K output (Gen-3 topped out at 720p native / 4K upscale)",
    "Full creative suite -- not just text-to-video but also inpainting, motion brush, image-to-video, video-to-video",
    "Motion and physics are substantially improved over Gen-3 -- fewer hand/face distortions",
    "The web editor is professional-grade with timeline, layers, masking",
    "Available on all paid plans (Standard / Pro / Max) -- Gen-4.5 isn't gated to top tier",
  ],
  cons: [
    "Credits still burn fast at premium resolutions -- a 4K Gen-4.5 clip can cost 100+ credits",
    "Generation times are longer at 4K; lower-resolution output is much faster",
    "Free tier is still basically a demo -- 125 one-time credits is about 10 seconds of Gen-4.5 at 12 credits per second",
    "Generated videos max out at about 10 seconds before quality degrades, same as Gen-3",
    "Competition is closing -- Kling 3.0 and Veo 3.1 are both credible alternatives at similar price points",
  ],
  knownIssues: [
    {
      description: "Correction: Runway's plans and web address (checked 2026-12-03). This page listed only Free, Standard and Pro, and said Standard had unlimited projects. Runway's pricing page now shows Standard at $15 ($12 yearly) with up to 3 projects, Pro at $35 ($28 yearly) with up to 5, and Max at $95 ($76 yearly) with 9,500 credits. Free's 125 credits are one time only. A self-serve Team plan started on Sept 4, with 6,900 credits per seat. It costs $69 a seat per month, or $55 billed yearly. Runwayml.com now redirects to runway.com.",
      source: "Runway pricing (runway.com/pricing) and changelog (runwayml.com/changelog, Sep 4, 2026) -- fetched 2026-12-03",
      date: "2026-12-03",
    },
    {
      description: "November additions: more outside models, and Praxis-1 on smaller machines (2026-11-12 to 2026-11-25, vendor-primary). Runway added Seedance 2.5 Flash (Nov 12), Kling 4.0 Image (Nov 17), Ideogram 4.6 (Nov 19) and Minimax H3 Image (Nov 20) to paid plans. On Nov 18 it added 3D model generation to Runway MCP for ChatGPT and Claude, and publishing to Google Display and Performance Max ads. On Nov 25 it said its robot model Praxis-1 runs on ExecuTorch 'up to 1.7x faster than our reference code' on NVIDIA H100 and A100 GPUs.",
      source: "Runway changelog (runwayml.com/changelog) and runwayml.com/news/company-news/runway-meta-praxis-1-executorch (JSON-LD datePublished 2026-11-25) -- fetched 2026-12-03",
      date: "2026-11-25",
    },
    {
      description: "PRAXIS-1 RELEASED AS OPEN WEIGHTS UNDER APACHE 2.0 (2026-11-11, vendor-primary; supersedes the 'not released' status in the 9/30 entry below): 'Praxis-1, our state-of-the-art world action model, is now available to everyone with open weights under the Apache 2.0 license.' **What it is:** 'a 27B-parameter mixture-of-experts diffusion transformer that predicts video and actions together'. **Where:** 'available today on GitHub, on Hugging Face with native LeRobot support, and in vLLM-Omni, with hosted inference on Reactor', and Runway says you can also try it on Runway Dev. **Licence scope:** 'Everything you need to run and adapt it on your own hardware is released under Apache 2.0, including for commercial use. That covers the weights and the inference and fine-tuning code, with support for both full fine-tuning and LoRA.' **Hardware:** runs 'across NVIDIA hardware, from data center GPUs like H100 and B200, to workstation GPUs like RTX 5090 and RTX PRO 6000, to Jetson Thor on the robot itself'. **Vendor-reported results:** on NVIDIA's RoboLab-120 leaderboard 'Praxis-1 reaches 46.2% success across 1,200 episodes, compared with 42.9% for FLUX 3 Action, 36.8% for Cosmos3 Nano and 28.0% for pi0.5' ('Data as of November 2026'); fine-tuned on Google's RT-1 robot, which was not in its training data, it 'reaches 80.0% success on SimplerEnv, well above the original RT-1 policy at 52.4%'. The launch partners from September (Noble Machines, Standard Bots, Ultra) ran it on a legged humanoid, a six-axis industrial arm and a dual-arm warehouse robot. No price is given for the hosted inference. **What it means for this page:** nothing changes for Gen-4.5 users, plans or credits -- this is Runway's Robotics line, and it is the first Runway model anyone can download.",
      source: "Runway (runwayml.com/news/company-news/praxis-1-is-now-available, JSON-LD datePublished 2026-11-11T15:00Z, on-page 'November 11, 2026') -- fetched 2026-11-11",
      date: "2026-11-11",
    },
    {
      description: "PRAXIS-1 -- RUNWAY'S FIRST OPEN-WEIGHT ROBOT POLICY MODEL, ANNOUNCED 9/30 (RELEASED 2026-11-11 -- see the entry above; the status below is as of the announcement) (2026-09-30, vendor-primary):Runway Research announced **Praxis-1**, 'our first open-weight world action model', 'built on the same large-scale video pretraining behind our general world models' and positioned as 'a generalist policy model for robotics developers and researchers that works across any embodiment or environment'. **Status: 'We're actively testing Praxis-1 with early partners across a variety of embodiments, and will release it publicly in the coming months'** -- named partners are **Noble Machines, Standard Bots and Ultra**, each running it on their own hardware, with more partners getting pre-launch access. **No weights, licence, model size or pricing yet.** The research claims are vendor-reported: policy performance 'improves as we scale third-person video'; a chart puts final placement error after fine-tuning on web video at **16.1 cm vs 16.0 cm for teleoperated robot video** (error bars +/- 1 SEM over 93 evaluation pairs, 'differences smaller than a bar are not significant'), i.e. web video matches teleop data; simulating policies inside Runway's world model 'predicts real-world results with 0.95 correlation'. Failure cases Runway highlights as targets: repeated near-identical objects, clutter and occlusion, transparent objects, deformable cloth. **Why it is on this page:** it is the third Runway model in a month with no consumer surface (GWM Worlds 2 on 9/03, now Praxis-1), and the first Runway model promised as open weights. Nothing changes for Gen-4.5 users, plans or credits. Watch for the public release post and the licence; this is Runway's Robotics line, not video.",
      source: "Runway Research (runwayml.com/research/introducing-praxis-1, JSON-LD datePublished 2026-09-30T17:00Z, on-page 'Research - September 2026') -- fetched 2026-10-02 via curl with browser UA",
      date: "2026-09-30",
    },
    {
      description: "GWM WORLDS 2 -- RUNWAY'S REAL-TIME WORLD MODEL GAINS AUDIO AND SUBJECT/SCENE CONTROL, STILL A RESEARCH PREVIEW (2026-09-03, vendor-primary; recorded 2026-09-14 on a staleness check -- this page was last reviewed 8/06 and had only the May GWM-1 note): Runway published **GWM Worlds 2**, 'the next iteration of our research to create interactive environments.' **What it does:** 'continuous **720p video at 24 fps and audio at 48,000 Hz**, responding to your inputs as you explore'; built 'on top of our foundational audio-video generation model', it turns generation into real-time simulation where you 'steer the world with text actions addressed to any subject or to the scene itself, alongside continuous camera motion' -- a sword slash, a spoken reply, a dust storm -- with no preset session length. **The input format is the research contribution:** **WorldPrompt**, which splits world state into a persistent 'genesis' layer (scene description, subjects with attributes, 'laws' from gravity to character abilities, plus a first frame) and a time-varying action stream. Demos show first-person play, director-style scene prompts, and both at once. **Stated targets:** interactive entertainment, virtual characters, robotics/embodied-agent simulation, generative interfaces. **STATUS: research preview, published under runwayml.com/research, not a product feature and not in the Gen-4.5 app or API.** This extends the December GWM Worlds and the May GWM-1 family; it does not change pricing, plans or the Gen-4.5 leaderboard position. Watch for productisation at Runway's AI Summit (9/30, San Francisco), which the page promotes.",
      source: "Runway Research (runwayml.com/research/introducing-gwm-worlds-2, JSON-LD datePublished 2026-09-03T10:00:00.000Z, on-page 'September 3, 2026') -- fetched 2026-09-14 via curl",
      date: "2026-09-03",
    },
    {
      description: "STALENESS FIX -- RUNWAY AGENT IS ON 2.0, AND IT IS NOW A MARKETING TOOL (2026-06-25, vendor; this page still described only the 5/13 Agent 1.0 launch): Runway shipped **Agent 2.0**, and the repositioning is the story. Agent 1.0 (5/13) was pitched as a general 'conversational AI creative partner' for planning and iterating video projects. **Agent 2.0 is explicitly aimed at marketers** -- vendor framing: 'Agent 2.0 helps marketers make more of what works: ads, videos and full campaigns that drive revenue.' Four named workflows: **performance marketers** upload existing creative plus ad metrics from **Meta, YouTube, TikTok or Google**, and Agent analyses what converted and generates the next set of ads to test; **social marketers** hand over a week of engagement data and get the next week of posts, auto-cut to **9:16 for Reels and Stories, 16:9 for YouTube, 1:1 for feed**; **brand marketers** develop campaign concepts conversationally and get localised copy and swapped visuals for new markets rather than rebuilding assets per region; **product marketers** work out positioning angles and then build campaign assets around the strongest messages. Read: Runway is moving Agent from 'creative tool' toward 'performance-marketing loop', which puts it against ad-creative platforms rather than only against other video models. Availability and pricing were not restated in the launch post -- Agent 1.0 was on all plans, and we have not found a first-party statement changing that, so do not assume 2.0 carries the same entitlement without checking",
      source: "Runway (runwayml.com/news/introducing-agent-2, datePublished 2026-06-25T10:00:00Z, fetched 2026-08-06)",
      date: "2026-06-25",
    },
    {
      description: "PLATFORM LAUNCH -- RUNWAY DEV + MEDIA ROUTER (2026-07-23, vendor; DATE CORRECTED 2026-08-03 -- this entry previously carried 2026-07-08, which was wrong: the vendor post is dated July 23, 2026). Alongside Dev, Runway shipped **Runway Media Router**, described by the vendor as 'the world's first model router for generative media models' -- it automatically picks the best video, image or audio model per request against user-defined preferences for cost, quality and latency. Runway launched **Runway Dev**, 'the AI media platform for developers: one API to integrate the best image, video, audio and real-time character models.' Four surfaces: **Models** (first-party Gen-4.5, Aleph 2.0, Act-Two PLUS third-party models incl. Seedance, GPT Image 2, ElevenLabs -- 'swap between them by changing one line of code'), **Recipes** (prebuilt endpoints: Ad Localization, Product Ad, Product Swap, Multi-Shot Video, Marketing Stock Image), **Workflows** (custom multi-model pipelines behind private API endpoints), and **Characters** (interactive avatars with voice, tool calling, knowledge bases). Enterprise posture: SOC 2 Type II, IP indemnification, no-training terms, 99.9% uptime, per-model cost visibility. Named customers: Adobe, ElevenLabs, Shutterstock, Figma Weave, Gamma. Pricing not in the launch post",
      source: "Runway news (runway.com/news/introducing-runway-dev, fetched 2026-08-03 -- publication date on page reads July 23, 2026)",
      date: "2026-07-23",
    },
    {
      description: "MODEL SUNSETS -- ALL EXECUTED, THE API CALLS NOW FAIL (updated 2026-08-03): the sunsets are done, not upcoming. **Gen-3 Alpha went offline July 8, 2026** and **Gen-3 Alpha Turbo (`gen3a_turbo`) + Gen-4 Aleph (`gen4_aleph`) were removed on July 30, 2026** -- these are two separate dates, don't collapse them. Runway's API changelog, verbatim: 'July 30th, 2026 - Gen-3 Alpha Turbo (`gen3a_turbo`) and Gen-4 Aleph (`gen4_aleph`) are no longer available via the Runway API. Requests that use these model identifiers will fail.' The help center confirms: 'Gen-3 Alpha was retired on July 8, 2026, and Gen-3 Alpha Turbo was retired on July 30, 2026.' Both identifiers are now absent from Runway's live model list (verified 2026-08-03). Migration targets per vendor: **Gen-3 Alpha Turbo -> Gen-4.5** and **Gen-4 Aleph -> Aleph 2.0 (`aleph2`)** -- note there is **no 'Gen-5'** in Runway's docs, so ignore any source claiming one. If you still have pipelines pinned to Gen-3-era model ids, they are already broken",
      source: "Runway API changelog (docs.dev.runwayml.com/api-details/api_changelog/, fetched 2026-08-03), Runway help center (help.runwayml.com/hc/en-us/articles/30266515017875), Runway dev docs model list (docs.dev.runwayml.com)",
      date: "2026-07-30",
    },
    {
      description: "LATE-MAY/JUNE CLUSTER (all vendor-primary, runwayml.com/news): **5/26 Project Luxo** ('Crossing the Uncanny Valley of AI Media' -- research direction post), **5/27 Runway MCP** (drive Runway generation/editing from Claude, Cursor, and other MCP clients -- significant for agentic video pipelines), **6/1 Cosmos Coalition** launch, and **6/1 London HQ** opening as a world-model research hub for the UK/Europe. The MCP ship is the practical one: Runway becomes scriptable from inside coding agents, which no other major video platform offered as of early June",
      source: "Runway news (runwayml.com/news/project-luxo, /mcp, /introducing-cosmos-coalition, /runway-opens-london-hq)",
      date: "2026-06-01",
    },
    {
      description: "PRODUCT (2026-05-13 + 2026-05-21 TODAY): Runway shipped two material features in 8 days. **5/13 Runway Agent**: conversational AI creative partner inside the Runway app -- chat with the agent in natural language to plan, generate, edit, and iterate video projects across multiple Runway models (Gen-4.5, Aleph). All plans get access. Mirrors the agentic-app pattern Gemini Omni + ChatGPT image/video flows opened up. **5/21 (TODAY) Aleph 2.0 + Edit Studio**: upgraded Aleph video-editing model paired with a new Edit Studio surface (paid plans only). Closes the editing-vs-generation gap that **Gemini Omni's** in-conversation editing put pressure on (5/19 Google I/O reveal -- see gemini.ts entry). Runway's response is to make editing a first-class agentic surface inside Aleph rather than splitting gen+edit across separate models.",
      source: "Runway changelog (runwayml.com/changelog) -- 2026-05-13 Agent + 2026-05-21 Aleph 2.0 + Edit Studio",
      date: "2026-05-21",
    },
    {
      description: "PRODUCT (May 2026): Runway announced **GWM-1** -- the General World Model family for Worlds / Avatars / Robotics, built on top of Gen-4.5. GWM-1 expands Runway from a pure video-generation tool to a broader world-model platform (3D environment synthesis, embodied-agent training, robotics simulation). Same window: **Gen-4.5 gained native audio generation + native audio editing** -- previously audio had to be added post-gen via third-party tools; now Gen-4.5 outputs synchronized audio in the same generation pass and lets you edit it without re-rendering video. Material because (a) audio-native generation closes a known gap vs Veo 3 (which has had native audio since launch), (b) GWM-1 positions Runway against world-model entrants like Genie / Cosmos for the spatial AI use case rather than just T2V leaderboard competition.",
      source: "Runway changelog (runwayml.com/changelog)",
      date: "2026-05",
    },
    {
      description: "Gen-4.5 released 2025-12-01 (replacing Gen-3 Alpha as flagship). Native 4K output via Gen-4 Turbo, substantially improved motion/physics, #1 on Artificial Analysis T2V leaderboard at 1,247 Elo. If your stack was pinned to specific Gen-3 behaviors, audit before upgrading -- some generation quirks have changed",
      source: "runwayml.com/research, CNBC, Artificial Analysis",
      date: "2025-12",
    },
    {
      description: "Gen-4.5 still struggles with multi-character scenes where characters interact -- tends to blend features or lose one character mid-shot. Single-character clips are where it shines",
      source: "Reddit r/runwayml, hands-on testing",
      date: "2026-04",
    },
    {
      description: "Credit costs for 4K generation are meaningfully higher than 720p -- a 10-second 4K Gen-4.5 clip can cost 100+ credits vs ~50 credits at 720p. Budget for resolution accordingly",
      source: "Runway pricing docs, community reports",
      date: "2026-04",
    },
  ],
  bestFor: "Video creators, filmmakers, and agencies who need top AI video quality with the full creative suite (inpainting, motion brush, video-to-video). Gen-4.5 was #1 on the Artificial Analysis leaderboard as of April 2026, and outside models such as Kling 4.0 and Seedance 2.5 are in the same app.",
  notFor: "Casual users or anyone on a tight budget. Credits disappear fast (especially at 4K), and the free tier barely lets you try it. For experimentation, Pika or Kling at similar price points are more forgiving.",
  verdict: "Runway remains the professional-tier pick for AI video in 2026. Gen-4.5 (shipped 2025-12-01) was #1 on Artificial Analysis's text-to-video leaderboard at 1,247 Elo as of April 2026, with native 4K via Gen-4 Turbo and meaningful improvements in motion and physics over Gen-3. The creative suite -- inpainting, motion brush, video-to-video -- is still the widest in the market. Downsides are unchanged from Gen-3: credits burn fast (worse at 4K), 10-second clip cap, competition from Kling 3.0 and Veo 3.1 is tightening. If you need the best available quality or the full creative toolset, Runway. If you're budget-conscious or experimenting, Pika or Kling first.",

  lastReviewedDate: "2026-12-03",
  dataSources: [
    { name: "Runway pricing (Free, Standard, Pro, Max)", url: "https://runway.com/pricing", dateAccessed: "2026-12-03" },
    { name: "Runway product changelog (entries to Nov 20, 2026)", url: "https://runwayml.com/changelog", dateAccessed: "2026-12-03" },
    { name: "Runway and Meta bring Praxis-1 to ExecuTorch (2026-11-25)", url: "https://runwayml.com/news/company-news/runway-meta-praxis-1-executorch", dateAccessed: "2026-12-03" },
    { name: "Runway: Praxis-1 is now available (2026-11-11) -- Apache 2.0 open weights, 27B MoE diffusion transformer, RoboLab-120 46.2%", url: "https://www.runwayml.com/news/company-news/praxis-1-is-now-available", dateAccessed: "2026-11-11" },
    { name: "Runway Research: Introducing Praxis-1 (2026-09-30) -- open-weight world action model for robots, early partners, public release in coming months", url: "https://runwayml.com/research/introducing-praxis-1", dateAccessed: "2026-10-02" },
    { name: "Runway Research: Introducing GWM Worlds 2 -- real-time 720p/24fps + 48kHz audio interactive worlds, WorldPrompt (2026-09-03)", url: "https://runwayml.com/research/introducing-gwm-worlds-2", dateAccessed: "2026-09-14" },
    { name: "Runway: Introducing Agent 2.0 (2026-06-25)", url: "https://runwayml.com/news/introducing-agent-2", dateAccessed: "2026-08-06" },
    { name: "Runway news: Introducing Runway Dev (2026-07-08)", url: "https://runwayml.com/news/company-news/introducing-runway-dev", dateAccessed: "2026-07-18" },
    { name: "Runway help center: Gen-3 Alpha / Turbo availability dates", url: "https://help.runwayml.com/hc/en-us/articles/30266515017875-Creating-with-Gen-3-Alpha-and-Gen-3-Alpha-Turbo", dateAccessed: "2026-07-18" },
    { name: "Runway Research: Introducing Runway Gen-4.5", url: "https://runwayml.com/research/introducing-runway-gen-4.5", dateAccessed: "2026-04-24" },
    { name: "CNBC: Runway Gen-4.5 video model (2025-12-01)", url: "https://www.cnbc.com/2025/12/01/runway-gen-4-5-video-model-google-open-ai.html", dateAccessed: "2026-04-24" },
    { name: "Artificial Analysis text-to-video leaderboard", url: "https://artificialanalysis.ai/text-to-video/arena", dateAccessed: "2026-04-24" },
    { name: "Runway official site + pricing", dateAccessed: "2026-04-24" },
    { name: "Reddit r/runwayml", dateAccessed: "2026-04-24" },
    { name: "Hands-on testing", dateAccessed: "2026-04-24" },
  ],
  affiliateUrl: "https://runwayml.com",
  status: "active",
  metaTitle: "Runway Review 2026: Gen-4.5 Video, Praxis-1 Open Weights",
  metaDescription: "Runway review, December 2026. Gen-4.5 video plus outside models like Kling 4.0 and Seedance 2.5 in one app. Plans run from $15 to $95 a month.",
};
