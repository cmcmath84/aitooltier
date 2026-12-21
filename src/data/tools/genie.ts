import { ToolReview } from "@/lib/types";

export const genie: ToolReview = {
  slug: "genie",
  name: "Google Genie 4",
  tagline: "**Open to any paying developer since 2026-11-19: type a sentence or add a picture and Google's Genie 4 streams a live world you walk through with the keyboard, for about $0.10 per second.** Each session lasts up to 120 seconds at 720p with sound. Without code, you need a Google AI Ultra plan (from $99.99 a month) to use it in Project Genie",
  category: "ai-video-generators",
  url: "https://deepmind.google/models/genie/",

  scores: {
    easeOfUse: 7,
    outputQuality: 8,
    value: 6.5,
    features: 8,
    overall: 7.4,
  },

  hasFreeTier: false,
  pricing: [
    {
      plan: "Gemini API / Google AI Studio (genie-4)",
      price: "$17.50 per 1M video tokens",
      period: "about $0.10 per second (about $6.05 per minute), sound included",
      features: [
        "Input: $1.50 per 1M tokens (text and reference image)",
        "Text output: $9.00 per 1M tokens",
        "Billed at 5,760 video tokens per second (240 per frame at 24 frames per second)",
        "Paid tier only: no free tier, and no Batch, Flex or Priority pricing",
        "Closing the browser tab does not stop billing right away -- your app must call complete() to end the session",
      ],
    },
    {
      plan: "Google AI Ultra 5x (Project Genie website)",
      price: "$99.99",
      period: "month",
      features: [
        "Genie 4 in Project Genie, rolling out to eligible Ultra subscribers from 2026-11-18",
        "Genie 3 stays in the model picker for longer runs (up to 3 minutes) and 360-degree photo starting points",
        "Project Genie agent that helps build a world by chatting, plus a community gallery to publish and remix worlds",
        "Project Genie is available in more than 140 countries, on Ultra plans only; AI Pro members can join a waitlist",
      ],
    },
    {
      plan: "Google AI Ultra 20x",
      price: "$199.99",
      period: "month",
      features: ["Same Project Genie access", "20x higher usage limits than AI Pro across Google's AI apps (the $99.99 plan is 5x)"],
    },
  ],

  pros: [
    "It is live, not a clip: you steer the scene with WASD and the arrow keys while it is being made",
    "You can type changes while you are inside the world, such as new weather or a new character, and they appear in about 1-2 seconds",
    "Sound is built in and included in the price: background noise, effects and character speech",
    "Any developer with a paid Gemini API key can use it, so you no longer need an Ultra subscription to try it",
    "Google lists its limits clearly in the developer docs, which makes it easier to plan around them",
  ],
  cons: [
    "Short sessions: 120 seconds is the hard cap, and Google says the picture holds together best in the first 45-90 seconds",
    "Poor memory: look away from something for 8 seconds or more, or turn all the way around, and it may move or change",
    "No free tier, and at about $6 a minute a careless test session adds up quickly",
    "720p widescreen only. No vertical video, and no choice of frame rate",
    "Signs, clocks and other readable text warp, and exact object counts drift",
    "Works best near Google's data centers in the US, Western Europe and Japan. Elsewhere the controls lag more",
  ],
  knownIssues: [
    {
      description: "GENIE 4 OPENS TO DEVELOPERS (2026-11-19): Google made Genie 4 (model name genie-4) generally available in the Gemini API and Google AI Studio. Worlds start from text, one widescreen reference image, or both, and stream at 720p and 24 frames per second with stereo sound. Price: $1.50 per 1M input tokens, $9.00 per 1M text output tokens and $17.50 per 1M video output tokens, which Google works out to about $0.10 per second. Every output carries Google's invisible SynthID watermark",
      source: "Google (blog.google developers post; Gemini API changelog November 19, 2026; Gemini API pricing page)",
      date: "2026-11-19",
    },
    {
      description: "PROJECT GENIE ROLLOUT (2026-11-18): Google began giving Genie 4 to eligible Google AI Ultra subscribers on the Project Genie website, along with a chat-based world-building agent and a community gallery. Genie 3 stays available for longer runs. Google still calls both models research, and says it is working on camera delay, complex physical contact, sound accuracy and keeping scenes stable over time. Google's subscriptions page used to say Project Genie ran on Genie 3. The redesigned page no longer names a Genie version (checked 2026-12-21)",
      source: "Google (blog.google, Project Genie post; gemini.google/subscriptions)",
      date: "2026-11-18",
    },
    {
      description: "LIMITS GOOGLE PUBLISHES: no microphone or webcam input, no tool use or web search, no resuming a finished session, and no portrait video. Keyboard moves register in about 0.2-0.5 seconds. Prompts or images with recognizable real people or copyrighted brands can be blocked at the start or cut off mid-session",
      source: "Gemini API docs (aistudio.google.com/docs/genie), fetched 2026-12-03",
      date: "2026-11-19",
    },
    {
      description: "FIRST ANNOUNCED (2026-10-27): Google DeepMind introduced Genie 4 to a small group of trusted testers before the November rollout",
      source: "Google (blog.google/innovation-and-ai/models-and-research/google-deepmind/introducing-genie-4/)",
      date: "2026-10-27",
    },
  ],
  bestFor: "Developers and designers who want to prototype a playable scene in minutes, test a game or building idea, or make short interactive demos. Also useful for robotics and agent teams that need lots of varied practice scenes.",
  notFor: "Anyone who needs a finished game or a long, stable video. Worlds end after two minutes and forget things you stop looking at. For normal clips, Google itself points to Gemini Omni 1.2 Flash, which is cheaper and can be edited.",
  verdict: "Genie 4 is the first model of its kind from Google that anyone with a paid API key can use: you describe a place and then walk around in it while it is drawn live. That is new and fun, and the published price is easy to understand. But it is closer to a two-minute dream than a game engine. The world does not remember what is behind you, text warps, and you pay about $6 a minute with no free tier to practice on. Use it to sketch ideas, not to ship a product. We have not tested it ourselves: this page and its scores are based on Google's own posts and documentation, and will be adjusted when independent testing is available.",

  lastReviewedDate: "2026-12-21",
  dataSources: [
    { name: "Gemini API pricing: Genie 4 (read 2026-12-21, unchanged)", url: "https://aistudio.google.com/docs/pricing", dateAccessed: "2026-12-21" },
    { name: "Gemini API docs: Genie 4 guide and limits (read 2026-12-21, limits unchanged)", url: "https://aistudio.google.com/docs/genie", dateAccessed: "2026-12-21" },
    { name: "Google AI subscriptions (read 2026-12-21; Project Genie still on AI Ultra only, $99.99 and $199.99)", url: "https://gemini.google/subscriptions/", dateAccessed: "2026-12-21" },
    { name: "Google DeepMind: Genie 4 (read 2026-12-21)", url: "https://deepmind.google/models/genie/", dateAccessed: "2026-12-21" },
    { name: "Google: Genie 4 now available through the Gemini API (2026-11-19)", url: "https://blog.google/innovation-and-ai/technology/developers-tools/genie-4-in-gemini-api/", dateAccessed: "2026-12-03" },
    { name: "Google: A new Project Genie experience with Genie 4 (2026-11-18)", url: "https://blog.google/innovation-and-ai/models-and-research/google-deepmind/genie-4-now-available-project-genie/", dateAccessed: "2026-12-03" },
    { name: "Google: We are announcing Genie 4 (2026-10-27)", url: "https://blog.google/innovation-and-ai/models-and-research/google-deepmind/introducing-genie-4/", dateAccessed: "2026-12-03" },
    { name: "Gemini API changelog (November 19, 2026)", url: "https://aistudio.google.com/docs/changelog", dateAccessed: "2026-12-03" },
    { name: "Gemini API pricing: Genie 4", url: "https://aistudio.google.com/docs/pricing", dateAccessed: "2026-12-03" },
    { name: "Gemini API docs: Genie 4 model page", url: "https://aistudio.google.com/docs/models/genie-4", dateAccessed: "2026-12-03" },
    { name: "Gemini API docs: Interactive world generation with Genie 4 (limitations)", url: "https://aistudio.google.com/docs/genie", dateAccessed: "2026-12-03" },
    { name: "Google DeepMind: Genie 4", url: "https://deepmind.google/models/genie/", dateAccessed: "2026-12-03" },
    { name: "Google AI subscriptions (AI Ultra $99.99 and $199.99)", url: "https://gemini.google/subscriptions/", dateAccessed: "2026-12-03" },
  ],
  affiliateUrl: "https://deepmind.google/models/genie/",
  status: "active",
  poweredBy: "Genie 4 (Google DeepMind)",
  metaTitle: "Google Genie 4 Review 2026: Live AI Worlds at $0.10/sec",
  metaDescription: "Google Genie 4 review: walk through AI-made worlds in real time. API open since Nov 19, 2026 at about $0.10 a second, 120-second limit, 720p, no free tier.",
};
