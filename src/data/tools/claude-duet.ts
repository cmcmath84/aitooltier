import { ToolReview } from "@/lib/types";

export const claudeDuet: ToolReview = {
  slug: "claude-duet",
  name: "Claude Duet (Anthropic)",
  tagline: "An AI assistant app that does not wait for you to ask. It checks your email, calendar and chats, sends a brief every morning, and starts tasks in the background. **It left research preview on December 10, 2026, so anyone on a paid Claude plan from $20 a month can use it, with no waitlist.** It is not available in the UK, Switzerland or most of Europe yet.",
  category: "ai-personal-agents",
  url: "https://claude.com/product/claude-duet",

  scores: {
    easeOfUse: 8.5,
    outputQuality: 8.5,
    value: 7.5,
    features: 8,
    overall: 8.1,
  },

  hasFreeTier: false,
  pricing: [
    {
      plan: "Claude Pro",
      price: "$20",
      period: "month ($17 a month if you pay for a year)",
      features: ["Claude Duet included at no extra cost", "Shares the same usage limits as Claude and Claude Code", "Runs on Claude Opus 5.5; you cannot pick the model", "Purchases with Link (US, Brazil, Canada, Japan, Mexico and Singapore) or Shop Pay (US only)", "Saved logins for browser tasks (beta, US, since 2026-12-18)"],
    },
    {
      plan: "Claude Max",
      price: "$100",
      period: "month",
      features: ["Claude Duet included", "5x the usage of Pro", "You can switch to Claude Fable 5.2 or set the effort level, which uses limits faster"],
    },
    {
      plan: "Claude Ultra",
      price: "$200",
      period: "month",
      features: ["Claude Duet included", "10x the weekly usage of Pro", "Model and effort choice"],
    },
    {
      plan: "Claude Team",
      price: "$20",
      period: "per Standard seat per month billed yearly ($25 monthly); Premium seats $100 ($125 monthly)",
      features: ["Due to turn on by itself on 2026-12-17 unless an owner turned it on sooner or chose to keep it off (not confirmed as done on the help page as of 2026-12-21)", "Owners choose whether it can work with members' chats, projects, Claude Code sessions and Cowork tasks", "Model choice on most Premium seats only"],
    },
    {
      plan: "Claude Enterprise",
      price: "Contact sales",
      features: ["Private beta, by request"],
    },
  ],

  pros: [
    "It starts the work for you. Most chatbots wait for a question, while Claude Duet watches your connected apps and suggests or begins the next step",
    "No extra fee on paid Claude plans, and it already knows your Claude memory, skills and connected apps from the first message",
    "It has its own computer and browser in the cloud, so it keeps going after you close the app",
    "It is designed to ask before it pays for something or takes other higher-risk steps, and some actions, such as trading stocks or moving money between accounts, are blocked even if you approve",
    "Works on iPhone, Android, Mac and the web, with more than 15,000 connectors and plugins",
  ],
  cons: [
    "It uses the same weekly limit as the rest of your Claude plan. Background work counts too, so you can hit the limit sooner than with chat alone",
    "Not available if your plan is billed in the UK, Switzerland or the EEA. There is no date for those countries",
    "No Free plan access, no Windows app, and the Mac app needs Apple silicon and macOS 26.5 or later",
    "It will not always ask first. Scheduled routines run on their own, and small changes such as saving a draft can happen without approval",
    "You have to give it access to your email, calendar and files for it to be useful, which is a lot of trust for a new product",
  ],
  knownIssues: [
    {
      description: "Claude Duet can save logins, and it can pay in more countries (December 18, 2026). When you sign in to a site during a browser task, you can now save that login for next time. This beta is rolling out on Pro, Max and Ultra plans in the US. By default the password is locked with your passkey and you approve each sign-in. If you choose 'Always allow', Anthropic holds the key and can open that password. Deleting your Claude Duet data does not delete saved logins, so remove those in Settings. You can now pay with Link in the US, Brazil, Canada, Japan, Mexico and Singapore. Shop Pay still works only in the US. Claude Duet is designed to ask before each purchase.",
      source: "Claude changelog: 'Saved logins for Claude's browser tasks' (claude.com/changelog/saved-logins-for-browser-tasks, Dec 18, 2026); Claude Help Center: Get started with Claude Duet (support.claude.com/en/articles/17631495, dateModified 2026-12-18), compared with the 2026-12-16 version -- fetched 2026-12-21",
      date: "2026-12-18",
    },
    {
      description: "Two dated changes came due in mid-December, and neither is confirmed yet. Claude Duet was due to turn on for Team plans in supported countries on December 17, 2026. Anthropic's help article, updated December 18, still describes this in the future tense, so we cannot confirm it happened as of December 21. Organizations whose owner chose 'Keep disabled' stay off. Some others, such as those with trusted devices turned on, are not switched on automatically. Owners can change the setting at any time under Organization settings, Products, Claude Duet. Separately, limit resets that Anthropic added during the preview were due to expire on December 15. The same article still lists that date without saying they are gone.",
      source: "Claude Help Center: Get started with Claude Duet (support.claude.com/en/articles/17631495, dateModified 2026-12-18) -- fetched 2026-12-21",
      date: "2026-12-17",
    },
    {
      description: "Claude Duet left research preview on December 10, 2026. The waitlist is gone, and it now works in 153 countries on Pro, Max, Ultra and Team plans. Anthropic says the new version finishes more of the work by itself. It also asks for approval about a third less often on email, calendar and document tasks. New features include a Tasks tab, a view of its browser that you can take over at any time, and sign-in through 1Password in some countries. On Team plans it was due to switch on by itself on December 17, unless an owner chose to keep it off.",
      source: "Claude blog: 'Work has a new rhythm with Claude Duet' (claude.com/resources/articles/claude-duet-waitlist-lifted); Claude changelog 'Claude Duet is out of research preview' (Dec 10, 2026); Claude Help Center article 17631495 -- fetched 2026-12-14",
      date: "2026-12-10",
    },
    {
      description: "Watch your usage limits. Claude Duet costs nothing extra, but it draws from the same limits as Claude and Claude Code. The morning brief and its regular check-ins count toward your weekly limit, though not your five-hour limit. Big jobs, such as a financial model or a slide deck, use more. When you reach a limit, the brief and check-ins stop until it resets, and other work continues only if you turned on paid usage credits. To use less, turn off the morning brief or pause background work in settings.",
      source: "Claude Help Center: Get started with Claude Duet (support.claude.com/en/articles/17631495) -- fetched 2026-12-14",
      date: "2026-12-10",
    },
    {
      description: "Privacy limits to know about. Claude Duet reads email and web pages written by other people, and those can hide instructions meant to trick it. Anthropic calls this prompt injection and says no defense is perfect. Claude Duet is designed not to see passwords you type into its sign-in form. But if you take over its browser and then hand it back, it can read what is on the page and keep using accounts you signed in to. Disconnecting an app stops new access, but what it already learned stays until you delete your Claude Duet data.",
      source: "Claude Help Center: Get started with Claude Duet (support.claude.com/en/articles/17631495); Claude Duet Safety, Privacy, and Security (claude.com/resources/articles/claude-duet-safety-privacy-and-security, updated Dec 10, 2026) -- fetched 2026-12-14",
      date: "2026-12-10",
    },
    {
      description: "Claude Duet first opened on October 21, 2026 as a research preview with a waitlist. By early December the waitlist covered Pro, Max and Ultra users in the US, India, Indonesia, Brazil and Japan. If Anthropic added limit resets to your account during the preview, they were due to expire on December 15, 2026.",
      source: "Claude blog: Introducing Claude Duet (claude.com/resources/articles/claude-duet, 2026-10-21); Claude Help Center article 17631495 -- fetched 2026-12-14",
      date: "2026-10-21",
    },
  ],
  bestFor: "Busy people who already pay for Claude and live in email, calendar and Slack. It suits managers, founders and small business owners who lose time to follow-ups, meeting prep and scheduling.",
  notFor: "Anyone in the UK, Switzerland or the EEA, since it is not offered there. Also skip it if you use Claude Free, if you often hit your Claude limits already, or if you are not comfortable giving an AI access to your inbox.",
  verdict: "Claude Duet is Anthropic's answer to the always-on assistant, and leaving the waitlist behind makes it easy to try. If you already pay for Claude, it costs nothing extra, so connect your email and calendar and see if the morning brief earns its place. The main catch is the shared usage limit: a helper that works all day also spends your limit all day. ChatGPT Work offers something close with its dots, and Google's new Gemini agent is free but only in four countries for now. Pick Claude Duet if your work already runs through Claude. This review is based on Anthropic's own documentation, not on long-term hands-on use, so treat the scores as a starting point.",

  lastReviewedDate: "2026-12-21",
  dataSources: [
    { name: "Claude changelog: Saved logins for Claude's browser tasks (2026-12-18)", url: "https://claude.com/changelog/saved-logins-for-browser-tasks", dateAccessed: "2026-12-21" },
    { name: "Claude Help Center: Get started with Claude Duet (modified 2026-12-18; Link countries, saved logins, Team date still in future tense)", url: "https://support.claude.com/en/articles/17631495-get-started-with-claude-duet", dateAccessed: "2026-12-21" },
    { name: "Claude pricing (Pro, Max, Ultra and Team seats; prices unchanged)", url: "https://claude.com/pricing", dateAccessed: "2026-12-21" },
    { name: "Claude Help Center: Get started with Claude Duet (modified 2026-12-16; Team default-on date still in future tense)", url: "https://support.claude.com/en/articles/17631495-get-started-with-claude-duet", dateAccessed: "2026-12-17" },
    { name: "Claude: Work has a new rhythm with Claude Duet (2026-12-10)", url: "https://claude.com/resources/articles/claude-duet-waitlist-lifted", dateAccessed: "2026-12-14" },
    { name: "Claude changelog: Claude Duet is out of research preview (2026-12-10)", url: "https://claude.com/changelog/claude-duet-out-of-research-preview", dateAccessed: "2026-12-14" },
    { name: "Claude Help Center: Get started with Claude Duet (countries, limits, controls)", url: "https://support.claude.com/en/articles/17631495-get-started-with-claude-duet", dateAccessed: "2026-12-14" },
    { name: "Claude Help Center: Install and use Claude Duet for Mac", url: "https://support.claude.com/en/articles/18942477-install-and-use-claude-duet-for-mac", dateAccessed: "2026-12-14" },
    { name: "Claude: Claude Duet Safety, Privacy, and Security (updated 2026-12-10)", url: "https://claude.com/resources/articles/claude-duet-safety-privacy-and-security", dateAccessed: "2026-12-14" },
    { name: "Claude: Claude Duet product page", url: "https://claude.com/product/claude-duet", dateAccessed: "2026-12-14" },
    { name: "Claude: Introducing Claude Duet (2026-10-21)", url: "https://claude.com/resources/articles/claude-duet", dateAccessed: "2026-12-14" },
    { name: "Claude pricing (Pro, Max, Ultra and Team seats)", url: "https://claude.com/pricing", dateAccessed: "2026-12-14" },
  ],
  affiliateUrl: "https://claude.com/product/claude-duet",
  status: "active",
  poweredBy: "Claude Opus 5.5 by default; Claude Fable 5.2 can be chosen on Max, Ultra and most Team Premium seats",
  metaTitle: "Claude Duet Review 2026: Price, Limits and Countries",
  metaDescription: "Claude Duet review: Anthropic's proactive agent app left preview on Dec 10, 2026. Included in paid Claude plans from $20 a month. Limits, privacy, countries.",
};
