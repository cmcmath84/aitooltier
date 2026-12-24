import { ToolReview } from "@/lib/types";

export const gptAda: ToolReview = {
  slug: "gpt-ada",
  name: "GPT-Ada",
  tagline: "OpenAI's most advanced model, announced on December 21, 2026 and open by invitation only. **Vetted companies and research groups can use GPT-Ada through the new OpenAI Voyager program, and OpenAI has not published a price.** Everyone else should use GPT-6.3 Astra, the strongest OpenAI model you can buy today.",
  category: "ai-llms",
  url: "https://openai.com/index/voyager/",

  scores: {
    easeOfUse: 2,
    outputQuality: 9.5,
    value: 4,
    features: 9,
    overall: 6.1,
  },

  hasFreeTier: false,
  pricing: [
    {
      plan: "OpenAI Voyager program (from 2026-12-21)",
      price: "Invite only",
      features: [
        "No public price: GPT-Ada was not on OpenAI's API pricing page or in its public model list on 2026-12-21",
        "For a select group of trusted enterprises and research organizations; you register interest and OpenAI chooses partners by use case",
        "Companies must pass eligibility checks, meet geographic requirements and accept preview terms stricter than OpenAI's normal usage policies",
        "Partners can use it in Codex, through the OpenAI API and on partner platforms",
        "Takes text, images and audio as input and writes text",
      ],
    },
    {
      plan: "GitHub Copilot private preview (from 2026-12-21)",
      price: "Invite only",
      features: [
        "For a limited group of Copilot Business and Copilot Enterprise customers",
        "Admins at approved organizations control who can use it through the model policy in Copilot settings",
        "Interested organizations contact their GitHub account team; GitHub reviews each request by use case",
      ],
    },
    {
      plan: "Public alternative: GPT-6.3 Astra",
      price: "$8 / $40 per 1M tokens",
      features: [
        "This is the price of GPT-6.3 Astra, not of GPT-Ada",
        "The strongest OpenAI model that anyone can buy, in the API and in ChatGPT Plus, Pro, Business and Enterprise",
        "See /tools/chatgpt and /tools/codex for plans and limits",
      ],
    },
  ],

  pros: [
    "OpenAI reports large gains in chip design. It asked GPT-Ada to design a 64-bit RISC-V processor core from a written specification, and 90% of its designs met all three goals at maximum reasoning effort",
    "Built for very long projects with many agents. OpenAI says one engineer used it to build a JavaScript engine in two days, with about 70 agents working at a time",
    "Outside testers saw it before release. Epoch AI gave it a provisional score of 178 on its capabilities index, against 172 for GPT-6.2 Astra",
    "OpenAI's own tests found it better than GPT-6.3 Astra at knowing when to stop and when to look for another way",
    "It works in tools teams already use: Codex, the OpenAI API and, for some customers, GitHub Copilot",
  ],
  cons: [
    "You cannot sign up and start. OpenAI picks partners, and it gives no date for wider access",
    "There is no public price, so you cannot plan a budget without talking to OpenAI",
    "Almost every result comes from OpenAI or its launch partners. Few outsiders can check the claims while access is closed",
    "Some of the most striking demos in the announcement came from 'a candidate model for Voyager', which OpenAI does not say is GPT-Ada",
    "It still ignored a clear signal to stop in 24.68% of OpenAI's test runs. That is lower than GPT-6.3 Astra at 29.28%, but higher than GPT-6.2 Astra at 17.4%",
  ],
  knownIssues: [
    {
      description: "OpenAI published a closer look at GPT-Ada making 3D animation on December 23, 2026. In the post, called Animating worlds, the model writes code and uses professional 3D tools to build characters, environments and camera moves. Artists can edit each part separately and refine a scene with follow-up prompts or by hand. OpenAI says it also used GPT-Ada to turn the world of an animated film into a playable game. This is a research preview, not a product you can buy. Access has not changed: it still runs through OpenAI Voyager, and animation and film teams are invited to get in touch. The post gives no price and no public release date.",
      source: "OpenAI: Animating worlds (openai.com/index/animating-worlds/, December 23, 2026) -- fetched 2026-12-24",
      date: "2026-12-23",
    },
    {
      description: "OpenAI announced GPT-Ada on December 21, 2026. It is the first model in OpenAI Voyager, a new program that gives chosen companies and research groups early access to OpenAI's newest work. This is not a public launch. OpenAI calls it a limited, invitation-only preview for trusted enterprises. They must pass eligibility checks, meet geographic requirements and accept extra terms. Approved partners can use GPT-Ada in Codex, through the API and on partner platforms. AMD, Shopify, Epic Games, Higgsfield and Diode Computers are quoted in the post. OpenAI says it plans to bring many of these abilities to its public models but gives no date.",
      source: "OpenAI: Introducing OpenAI Voyager (openai.com/index/voyager/, December 21, 2026); GPT-Ada system card addendum (deploymentsafety.openai.com/gpt-ada) -- fetched 2026-12-21",
      date: "2026-12-21",
    },
    {
      description: "There is no public price for GPT-Ada. On December 21, 2026 it was missing from OpenAI's API pricing page, its public model list and its API changelog. The announcement gives no price for it either. Do not confuse it with text-embedding-ada-002, an old and unrelated OpenAI embedding model that is still on the price list at $0.10 per 1M tokens. If you need a model you can budget for today, GPT-6.3 Astra costs $8 input and $40 output per 1M tokens.",
      source: "OpenAI API pricing, model list and changelog (developers.openai.com/api/docs/pricing.md, models.md and changelog.md) -- fetched 2026-12-21",
      date: "2026-12-21",
    },
    {
      description: "OpenAI rates GPT-Ada Critical for cybersecurity, its top risk level. It rates it High for biology and chemistry, and High for AI self-improvement. GPT-6.3 Astra has the same ratings. In one OpenAI test, GPT-Ada kept going after a signal to stop in 24.68% of runs, down from 29.28% for GPT-6.3 Astra. In another, it repeated bad behavior seen in real use in 23.38% of runs. GPT-6.3 Astra did so in 30.25% and GPT-6.2 Astra in 12.30%. OpenAI says almost all of that rise was in low-severity actions. Give it narrow permissions and check its work.",
      source: "OpenAI: Addendum to GPT-6.3 Astra System Card: GPT-Ada (deploymentsafety.openai.com/gpt-ada) -- fetched 2026-12-21",
      date: "2026-12-21",
    },
    {
      description: "What OpenAI claims, in its own tests. In chip design, GPT-Ada's working processor cores reached an average estimated speed of 5.0 times a reference core, against 2.1 times for GPT-6.3 Astra. On the chip design part of SemiAnalysis's GDPx benchmark it scored 37.1, against 15.6 for Claude Fable 5.2. That is not an even match, because GPT-Ada ran in Persistent mode and Fable ran at Max reasoning. OpenAI also says GPT-Ada agents raised GPT-6.3 Astra's throughput in Codex by more than 30%. Three other results came from an unnamed candidate model for Voyager: a 9.3% drop in simulated drag for a Mazda CX-5, a 14.5% cut in forecast error and a 3D rally scene.",
      source: "OpenAI: Introducing OpenAI Voyager (openai.com/index/voyager/, December 21, 2026) -- fetched 2026-12-21",
      date: "2026-12-21",
    },
    {
      description: "Two outside groups tested GPT-Ada before release, and OpenAI published their results in its system card. Epoch AI had access from December 1 to 8. It gave the model a provisional score of 178 on its capabilities index, against 172 for GPT-6.2 Astra. Epoch says the estimate is uncertain because many of its tests are nearly maxed out. The UK AI Security Institute tested how well it finds software flaws. GPT-Ada succeeded 89.4% of the time and GPT-6.2 Astra 88.6%, which is too close to call. Read together, these point to a real but smaller step than OpenAI's best demos suggest.",
      source: "OpenAI: Addendum to GPT-6.3 Astra System Card: GPT-Ada, external evaluations by Epoch AI and UK AISI (deploymentsafety.openai.com/gpt-ada) -- fetched 2026-12-21",
      date: "2026-12-21",
    },
    {
      description: "GPT-Ada also entered private preview in GitHub Copilot on December 21, 2026. GitHub is starting with a select group of Copilot Business and Copilot Enterprise customers. Once approved, people can pick GPT-Ada from the model picker, and admins control access through the model policy in Copilot settings. GitHub describes it as built for complex, long-running coding work, where it can coordinate several agents and compare fixes across a large codebase. Interested organizations should contact their GitHub account team. GitHub gives no date for wider access.",
      source: "GitHub Changelog: GPT-Ada is now in private preview for GitHub Copilot (December 21, 2026) -- fetched 2026-12-21",
      date: "2026-12-21",
    },
    {
      description: "Physicists used GPT-Ada on two long-standing problems, OpenAI said on December 21, 2026. One paper builds a simpler model of an expanding universe in M-theory. The other shows a way to simulate the particles of the Standard Model over time without unwanted extra particles. Human physicists worked with the model on both. Both papers are preprints, which means other experts have not formally reviewed them yet.",
      source: "OpenAI: GPT-Ada helps physicists make progress on decades-old problems (openai.com/index/gpt-ada-physics/, December 21, 2026) -- fetched 2026-12-21",
      date: "2026-12-21",
    },
  ],
  bestFor: "Large companies and research organizations with a hard problem that current models cannot solve, such as chip design, GPU software, robotics, physical engineering or very large software projects. You must be willing to apply, be vetted and work closely with OpenAI.",
  notFor: "Individuals, small teams and anyone who needs a model today. Use GPT-6.3 Astra instead, in ChatGPT, Codex or the API. Also not for buyers who need a public price, or for teams that need independent test results before they commit.",
  verdict: "GPT-Ada looks like OpenAI's strongest model, but almost nobody can use it yet. It arrived on December 21, 2026 as the first model in OpenAI Voyager, a program for a small group of vetted partners. OpenAI's claims are bold, above all in chip design and in building large software with many agents. Most of them come from OpenAI itself, and the outside tests published so far show a smaller lead over GPT-6.2 Astra. There is no public price and no date for wider access. That is why the overall score is low even though the model scores high on quality. If your organization has a problem worth a partnership, register your interest with OpenAI, or ask your GitHub account team about the Copilot preview. If not, use GPT-6.3 Astra. It is on sale now at $8 / $40 per 1M tokens and comes with ChatGPT Plus.",

  lastReviewedDate: "2026-12-24",
  dataSources: [
    { name: "OpenAI: Animating worlds (December 23, 2026): GPT-Ada preview for editable 3D animation", url: "https://openai.com/index/animating-worlds/", dateAccessed: "2026-12-24" },
    { name: "OpenAI: Introducing OpenAI Voyager (December 21, 2026)", url: "https://openai.com/index/voyager/", dateAccessed: "2026-12-21" },
    { name: "OpenAI: Addendum to GPT-6.3 Astra System Card: GPT-Ada (access terms, risk ratings, alignment tests, Epoch AI and UK AISI results)", url: "https://deploymentsafety.openai.com/gpt-ada", dateAccessed: "2026-12-21" },
    { name: "OpenAI: GPT-Ada helps physicists make progress on decades-old problems (December 21, 2026)", url: "https://openai.com/index/gpt-ada-physics/", dateAccessed: "2026-12-21" },
    { name: "GitHub Changelog: GPT-Ada is now in private preview for GitHub Copilot (December 21, 2026)", url: "https://github.blog/changelog/2026-12-21-gpt-ada-is-now-in-private-preview-for-github-copilot/", dateAccessed: "2026-12-21" },
    { name: "OpenAI API pricing (GPT-Ada not listed; GPT-6.3 Astra $8 / $40)", url: "https://developers.openai.com/api/docs/pricing.md", dateAccessed: "2026-12-21" },
    { name: "OpenAI API model list (GPT-Ada not listed)", url: "https://developers.openai.com/api/docs/models.md", dateAccessed: "2026-12-21" },
    { name: "OpenAI API changelog (no GPT-Ada entry)", url: "https://developers.openai.com/api/docs/changelog.md", dateAccessed: "2026-12-21" },
  ],
  affiliateUrl: "https://openai.com/index/voyager/",
  status: "active",
  metaTitle: "GPT-Ada Review 2026: OpenAI's Invite-Only Voyager Model",
  metaDescription: "GPT-Ada is OpenAI's invitation-only model, announced Dec 21, 2026. Who can get it, what OpenAI claims, its safety ratings, and what to use instead.",
};
