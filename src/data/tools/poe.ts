import { ToolReview } from "@/lib/types";

export const poe: ToolReview = {
  slug: "poe",
  name: "Poe",
  tagline: "One subscription for many AI models, made by Quora. Poe now leads with GPT-6.3 Astra, Claude Opus 5.5, Claude Fable 5.2 and Gemini 4. Plans start at $4.99 a month, and you spend a shared pool of points instead of a set number of messages.",
  category: "ai-chatbots",
  url: "https://poe.com",

  scores: {
    easeOfUse: 8,
    outputQuality: 7,
    value: 8,
    features: 7,
    overall: 7.5,
  },

  hasFreeTier: true,
  pricing: [
    {
      plan: "Free",
      price: "$0",
      features: ["Daily points that reset every 24 hours", "Points do not roll over", "Custom bot creation"],
    },
    {
      plan: "Basic",
      price: "$4.99",
      period: "month ($49.99/yr)",
      features: ["More points than Free", "Access to subscriber-only bots"],
    },
    {
      plan: "Plus",
      price: "$19.99",
      period: "month ($199.99/yr)",
      features: ["A larger pool of points", "Image, video and audio bots", "Full context length on each bot"],
    },
    {
      plan: "Add-on points",
      price: "$30",
      period: "per 1M points (subscribers only)",
      features: ["Usable for one year", "Works for chat and the Poe API"],
    },
  ],

  pros: [
    "GPT, Claude, Gemini, Grok, Kimi, Mistral and others all in one place, which is great for comparing answers side by side",
    "Custom bot builder lets you create specialized AI assistants with system prompts and specific model configs",
    "One subscription is cheaper than paying for ChatGPT Plus and Claude Pro separately if you use both regularly",
    "Clean, fast interface that works well on mobile -- the app is actually pleasant to use unlike some AI chat apps",
  ],
  cons: [
    "Message limits on premium models are tighter than subscribing to those models directly -- top models use up your points quickly",
    "You're always one step removed from the source -- new features hit ChatGPT and Claude before they reach Poe",
    "Custom bots are neat but limited -- you can't do anything close to what OpenAI's GPTs or Claude's Projects offer",
    "The free tier is very restrictive, you'll hit the daily limit within a few conversations",
  ],
  knownIssues: [
    {
      description: "Poe moved to newer models again. On December 21, 2026 its front page led with GPT-6.3 Astra, Claude Opus 5.5, Claude Fable 5.2, Gemini 4 Neon and Gemini Helium. On December 3 it had named GPT-6.2 Astra and Gemini 4 Hydrogen instead. For images it now shows Nano Banana 3 and GPT Image 2.6. Poe does not publish a date for each change, so the date here is the day we checked. Prices are the same: Basic is $4.99 a month and Plus is $19.99.",
      source: "poe.com/about and Apple App Store listing (Quora, Inc.), both checked 2026-12-21",
      date: "2026-12-21",
    },
    {
      description: "Poe's featured models in early December. On December 3, 2026 its front page named GPT-6.2 Astra, Claude Opus 5.5, Claude Fable 5.2, Gemini 4 Neon and Gemini 4 Hydrogen. It also listed Kimi K3.1 Pro, Grok 4.7, Mistral Large 4 and Claude Sonnet 5.5. Poe does not publish a date for each addition, so the date here is the day we checked. Some help pages are older and still mention GPT-5 and o3-mini.",
      source: "poe.com front page and Poe help centre, checked 2026-12-03",
      date: "2026-12-03",
    },
    {
      description: "Poe bills in points, not messages. Every bot draws from one balance at its own rate, which you can see under Rates in a chat. So your real limit depends on which models you pick. Free users get points daily, and unused points do not roll over. Subscribers can buy more, starting at $30 per 1M points, and those last one year. The App Store lists Basic at $4.99 a month and Plus at $19.99. You can also share a plan by invite link, but anyone you add can use all of your points.",
      source: "Poe help centre (Poe FAQs and Poe Purchases FAQs), Apple App Store listing (Quora, Inc.), re-checked 2026-12-21",
      date: "2026-08-03",
    },
    {
      description: "Premium model quotas reset at inconsistent times, and usage tracking in the UI doesn't always match actual remaining messages",
      source: "Reddit r/Poe",
      date: "2026-03",
    },
    {
      description: "Some custom bots break when underlying models are updated, requiring manual system prompt adjustments",
      source: "Poe Community",
      date: "2026-02",
    },
  ],
  bestFor: "AI power users who want to try multiple models without managing separate subscriptions for each one.",
  notFor: "Anyone who primarily uses one model -- just subscribe to that model's native platform for better limits and features.",
  verdict: "Poe's value proposition is simple: pay one price, get access to all the major AI models. And for people who regularly switch between GPT, Claude and Gemini depending on the task, it actually makes financial sense. The $4.99 Basic plan makes it cheap to try. The interface is clean and the custom bot feature is a nice bonus. But you're always getting a slightly diminished version of each model -- fewer messages, delayed feature rollouts, and less integration depth. If you're a model-hopper who likes variety, Poe is great. If you have a favorite model, subscribe to it directly.",

  lastReviewedDate: "2026-12-21",
  dataSources: [
    { name: "Poe front page (current featured models)", url: "https://poe.com/about", dateAccessed: "2026-12-21" },
    { name: "Poe help centre: Purchases FAQs", url: "https://help.poe.com/hc/en-us/articles/19945140063636-Poe-Purchases-FAQs", dateAccessed: "2026-12-21" },
    { name: "Poe help centre: Poe FAQs (points, Memory, group chats)", url: "https://help.poe.com/hc/en-us/articles/19944206309524-Poe-FAQs", dateAccessed: "2026-12-21" },
    { name: "Apple App Store listing (Quora, Inc., Basic and Plus prices)", url: "https://apps.apple.com/us/app/poe-fast-ai-chat/id1640745955", dateAccessed: "2026-12-21" },
    { name: "Reddit r/Poe", dateAccessed: "2026-03-27" },
    { name: "Poe Community", dateAccessed: "2026-03-27" },
  ],
  affiliateUrl: "https://poe.com",
  status: "active",
  personality: {
    oneLiner: "The multi-model switchboard",
    tone: "Whichever personality you picked. Poe is a router, not a model -- the voice depends on which bot you are chatting with (Claude, GPT, Gemini, Llama, or community-built bots).",
    quirks: "Usefulness comes from mid-conversation model-switching and side-by-side chats. Community bots add wildly different personalities, including less-filtered fine-tunes. The platform itself is neutral UX, not a persona.",
  },
  metaTitle: "Poe Review 2026: One Plan for GPT, Claude and Gemini",
  metaDescription: "Poe review: GPT-6.3, Claude Opus 5.5 and Gemini 4 in one app from $4.99 a month. How points work, scores, pros and cons.",
};
