import { ToolReview } from "@/lib/types";

export const dalle: ToolReview = {
  slug: "dall-e",
  name: "DALL-E (Shut Down)",
  tagline: "OpenAI's DALL-E 2 and DALL-E 3 APIs shut down on 2026-05-12. Two of the replacements OpenAI named then are gone too: gpt-image-1 in October and gpt-image-1-mini on 2026-12-01, with gpt-image-2 due to follow on 2027-02-10. New work should use gpt-image-2.6, or an alternative such as Nano Banana 3, Midjourney, FLUX 3 Image Klein or Ideogram.",
  category: "ai-image-generators",
  url: "https://openai.com/dall-e-3",

  scores: {
    easeOfUse: 9,
    outputQuality: 8,
    value: 1,
    features: 3,
    overall: 5.0,
  },

  hasFreeTier: false,
  pricing: [
    {
      plan: "DEPRECATED",
      price: "N/A",
      features: [
        "OpenAI notified API developers on 2025-11-14",
        "DALL-E 3 removed from ChatGPT December 2025 (replaced by native GPT Image inside GPT-5.x)",
        "DALL-E 2 + DALL-E 3 API both shut down 2026-05-12",
        "Deprecation reminder posted 2026-04-09 by OpenAI",
        "Follow-on: gpt-image-1 shut down 2026-10-23; gpt-image-1.5, gpt-image-1-mini and chatgpt-image-latest shut down 2026-12-01 (announced 2026-06-02)",
        "gpt-image-2 and gpt-image-2-2026-04-21 deprecated 2026-11-10 with removal 2027-02-10 (replacement: gpt-image-2.6-sunburst or gpt-image-2.6-flare)",
        "Re-checked on 2026-12-28: the OpenAI model list shows four image models, GPT-Image-2.5 and GPT-Image-2.6 in Sunburst and Flare versions. gpt-image-2 still has a price but is set for removal on 2027-02-10",
      ],
    },
    {
      plan: "Alternatives (recommended)",
      price: "$0 - $249.99",
      period: "month",
      features: [
        "ChatGPT Images (inside ChatGPT) -- OpenAI's consumer replacement; the archived DALL-E 3 page now points to ChatGPT Images 2.5",
        "API: gpt-image-2.6 (Sunburst or Flare), the pair OpenAI names as the replacement -- $8 input / $30 output per 1M image tokens, $4 / $15 in Batch; gpt-image-2.5 costs the same",
        "Nano Banana 3 -- best text-in-image, with layers and transparent backgrounds since 2026-12-08 (see /tools/nano-banana)",
        "Midjourney -- best artistic quality (see /tools/midjourney)",
        "FLUX 3 Image Klein -- best open-weight model, which replaced FLUX.2 [klein] on 2026-10-15; free for commercial use below $5M revenue (see /tools/flux)",
        "Ideogram -- strong text rendering (see /tools/ideogram)",
      ],
    },
  ],

  pros: [
    "Was the default mainstream AI image generator through 2024-2025 -- the ChatGPT integration set the UX bar for everyday access",
    "DALL-E 3 introduced best-in-class text rendering in images (mostly-correct spelling) in its era -- a capability competitors took a full year to match",
    "Research contributions (diffusion scaling, alignment techniques, prompt understanding) shaped the entire image-generation field through 2024",
    "Seamless in-ChatGPT integration while it lasted -- you could generate images from inside a chat with no separate tool or account",
  ],
  cons: [
    "DEPRECATED -- DALL-E 2 and DALL-E 3 APIs both sunset May 12, 2026. DALL-E 3 was already pulled from the consumer ChatGPT product in December 2025 in favor of GPT Image native multimodal generation",
    "Image quality lagged Midjourney on artistic styles and Nano Banana 2 on text-heavy commercial work during the product's last 12 months",
    "OpenAI replaced standalone DALL-E with the GPT Image line, which keeps turning over itself: GPT Image 2 (2026-04-21), GPT Image 2.5 Sunburst / Flare (2026-09-08), GPT Image 2.6 Sunburst / Flare (2026-11-04) -- the DALL-E deprecation was telegraphed well in advance",
    "API users had to migrate before 2026-05-12 -- existing DALL-E integrations now fail hard, and anyone who moved to gpt-image-1.5 or gpt-image-1-mini had to migrate again, because OpenAI shut those down on 2026-12-01",
  ],
  knownIssues: [
    {
      description: "Three more OpenAI image models were removed on schedule on 2026-12-01: gpt-image-1.5, gpt-image-1-mini and chatgpt-image-latest. OpenAI's model page says it 'shut down gpt-image-1.5' that day, and the rows moved to the past deprecations table. The named replacement is gpt-image-2.6-sunburst or gpt-image-2.6-flare. The next image removal is gpt-image-2 on 2027-02-10. Batch pricing is no longer an open question: the 2.5 and 2.6 pairs both cost $4 per 1M image input tokens and $15 per 1M output tokens in Batch, half the normal rate.",
      source: "OpenAI model pages for gpt-image-1.5 and gpt-image-1-mini, deprecations page and API pricing, all fetched 2026-12-03",
      date: "2026-12-01",
    },
    {
      description: "GPT IMAGE 2 DEPRECATED, REMOVAL 2027-02-10 -- THE LAST OF THE THREE ORIGINAL DALL-E REPLACEMENTS NOW HAS AN END DATE (2026-11-10, vendor-primary): OpenAI's deprecations page added a section headed '2026-11-10: GPT Image 2': 'The gpt-image-2 model and gpt-image-2-2026-04-21 snapshot are deprecated and will be removed from the API on February 10, 2027.' Recommended replacement: 'gpt-image-2.6-sunburst or gpt-image-2.6-flare'. That is three months of notice for a model released on 2026-04-21, and the same edit changed the page's notice policy to read 'Specialized variants of generally available models and image generation models: At least 3 months' -- image models are now on the short notice tier, not the 6-month one. For anyone who left DALL-E in May: OpenAI listed gpt-image-2, gpt-image-1 and gpt-image-1-mini as replacements; gpt-image-1 is gone (2026-10-23), gpt-image-1-mini was removed on 2026-12-01 and gpt-image-2 goes 2027-02-10. The only OpenAI image models without a removal date on the page are the 2.5 and 2.6 Sunburst / Flare pairs. One practical loss to check before migrating: an earlier entry on our ChatGPT page noted the Batch price table listed gpt-image-2 but not the 2.5 pair; we have not re-read Batch pricing for 2.6. Update: the Batch table now lists the 2.5 and 2.6 pairs, as the entry above explains.",
      source: "OpenAI API deprecations page (platform.openai.com/docs/deprecations.md, section '2026-11-10: GPT Image 2', diffed against the 2026-11-05 copy) -- fetched 2026-11-11",
      date: "2026-11-10",
    },
    {
      description: "CORRECTION (2026-11-05): from 2026-05-13 this page said 'Migration target per OpenAI is gpt-image-1.5 / gpt-image-1-mini' and attributed it to OpenAI's deprecations page. That page, and OpenAI's 2026-05-12 changelog entry, actually list the DALL-E replacements as '`gpt-image-2`, `gpt-image-1`, or `gpt-image-1-mini`'. The gpt-image-1.5 wording came from a 2026-04-09 community-forum reminder post ('explore gpt-image-1.5 or gpt-image-1- mini'). GPT Image 2 had been released on 2026-04-21, before our May review. Also removed: our claim that the 6-month notice window was the longest OpenAI had given for an image API -- the deprecations page states a standard minimum of 'At least 6 months' for generally available models.",
      source: "OpenAI deprecations page + API changelog (developers.openai.com/api/docs/deprecations, developers.openai.com/api/docs/changelog), community.openai.com/t/1378754 (vendor-primary)",
      date: "2026-11-05",
    },
    {
      description: "GPT IMAGE 2.6 RELEASED -- THE CURRENT DALL-E MIGRATION TARGET (2026-11-04, vendor-primary): OpenAI's API changelog for Nov 4 lists GPT-Image-2.6 Sunburst and GPT-Image-2.6 Flare 'for image generation and editing, with adjustable complexity, SVG generation, and animated GIF generation', plus markup-guided editing for supported GPT Image 2.5 and 2.6 models. API pricing matches GPT Image 2 and 2.5: $8.00 input / $30.00 output / $2.00 cached input per 1M image tokens (standard tier). GPT Image 2.5 Sunburst and Flare shipped on 2026-09-08 ('Use Sunburst for workflows where editing precision matters most, or Flare for fast, high-quality everyday image generation'), and the image generation guide's examples still use 2.5. For consumers, OpenAI's archived DALL-E 3 page now ends 'Explore ChatGPT Images 2.5.'",
      source: "OpenAI API changelog (developers.openai.com/api/docs/changelog), API pricing (developers.openai.com/api/docs/pricing), image generation guide, openai.com/index/dall-e-3/ (vendor-primary)",
      date: "2026-11-04",
    },
    {
      description: "GPT-IMAGE-1 SHUT DOWN (2026-10-23, vendor-primary): OpenAI's image generation guide: '`gpt-image-1` was shut down on October 23, 2026.' It was part of the 2026-04-22 legacy-snapshot batch, and OpenAI's recommended replacement is gpt-image-2.5-sunburst or gpt-image-2.5-flare. One of the three DALL-E replacements OpenAI listed in May is therefore already gone.",
      source: "OpenAI image generation guide + deprecations page (developers.openai.com/api/docs), vendor-primary",
      date: "2026-10-23",
    },
    {
      description: "GPT IMAGE 1.5 AND 1-MINI DEPRECATED, REMOVAL 2026-12-01 (announced 2026-06-02, vendor-primary): OpenAI's deprecations page: 'On June 2, 2026, we notified developers using older GPT Image models of their deprecation and removal from the API on December 1, 2026.' Affected: gpt-image-1-mini, gpt-image-1.5 (gpt-image-1.5-2025-12-16) and chatgpt-image-latest; the recommended replacement for each is gpt-image-2.5-sunburst or gpt-image-2.5-flare. Anyone who followed this page's earlier advice and moved DALL-E traffic to gpt-image-1.5 or gpt-image-1-mini must migrate again. Update: OpenAI carried out the removal on 2026-12-01, and its page now names gpt-image-2.6-sunburst or gpt-image-2.6-flare as the replacement.",
      source: "OpenAI API deprecations page (developers.openai.com/api/docs/deprecations), vendor-primary",
      date: "2026-06-02",
    },
    {
      description: "DALL-E 2 and DALL-E 3 APIs were SHUT DOWN on 2026-05-12. OpenAI's deprecations page now lists both `dall-e-2` and `dall-e-3` past their retirement date. API calls to either endpoint now fail. No extension was granted. OpenAI's deprecations page lists the replacements as gpt-image-2, gpt-image-1, or gpt-image-1-mini (gpt-image-1 and gpt-image-1-mini have both since been shut down -- see the newer entries above); request shape differs (not a drop-in swap, response format and parameters changed). DALL-E 3 was already removed from the consumer ChatGPT product in December 2025 in favor of GPT Image native multimodal. This closes out the first wave of standalone AI image APIs.",
      source: "OpenAI API deprecations page (developers.openai.com/api/docs/deprecations)",
      date: "2026-05-12",
    },
    {
      description: "Pre-shutdown timeline: OpenAI notified API developers 2025-11-14, posted a reminder 2026-04-09, and stuck to the 2026-05-12 retirement date. Six months matches OpenAI's stated minimum notice for generally available models ('At least 6 months').",
      source: "OpenAI Community / Developer Deprecations page",
      date: "2026-04",
    },
    {
      description: "During product life: content filter regularly blocked non-offensive prompts (especially involving people), sending legitimate commercial users to Midjourney or Flux",
      source: "Reddit r/ChatGPT",
      date: "2026-03",
    },
  ],
  bestFor: "Historical context only. If you still have a DALL-E integration, it is failing now -- migrate to OpenAI's gpt-image-2.5 or gpt-image-2.6 (Sunburst for editing precision, Flare for fast everyday generation), ChatGPT Images for consumer use, Nano Banana 3 (best text-in-image), Midjourney (best artistic), FLUX 3 Image Klein (best open-weight), or Ideogram (strong text). Do not migrate to gpt-image-2, which OpenAI removes on 2027-02-10. The older gpt-image-1, gpt-image-1.5 and gpt-image-1-mini are already gone.",
  notFor: "Any active production workload. The endpoints are dead. Existing API users have been forced to migrate; there is no path back.",
  verdict: "DALL-E's shutdown on 2026-05-12 marks the end of the first wave of standalone AI image APIs. OpenAI quietly removed DALL-E 3 from ChatGPT in December 2025, moved image generation to its GPT Image models, and ended both DALL-E 2 and DALL-E 3 APIs on the scheduled date. For developers caught with live DALL-E integrations, the in-ecosystem path is now gpt-image-2.5 or gpt-image-2.6 (Sunburst or Flare) -- not gpt-image-2, which OpenAI removes on 2027-02-10. OpenAI already shut down gpt-image-1 on 2026-10-23, and gpt-image-1.5 and gpt-image-1-mini on 2026-12-01. Nano Banana 3 (Google) and FLUX 3 Image Klein (Black Forest Labs) remain better on specific axes -- text-in-image and open-weight self-hosting respectively. For most consumer use, ChatGPT Images inside ChatGPT is how OpenAI wants you to generate images.",

  lastReviewedDate: "2026-12-28",
  dataSources: [
    { name: "OpenAI API deprecations (re-read 2026-12-28: Dec 1 image removals under past deprecations; gpt-image-2 on Feb 10, 2027)", url: "https://platform.openai.com/docs/deprecations.md", dateAccessed: "2026-12-28" },
    { name: "OpenAI API pricing (image rates re-read 2026-12-28: $8 / $30, Batch $4 / $15)", url: "https://developers.openai.com/api/docs/pricing.md", dateAccessed: "2026-12-28" },
    { name: "OpenAI API models list (GPT-Image-2.5 and 2.6, Sunburst and Flare)", url: "https://developers.openai.com/api/docs/models.md", dateAccessed: "2026-12-28" },
    { name: "OpenAI API changelog (no image-model entry after Nov 4, 2026)", url: "https://developers.openai.com/api/docs/changelog.md", dateAccessed: "2026-12-28" },
    { name: "OpenAI DALL-E 3 page (still resolves to openai.com/index/dall-e-3/)", url: "https://openai.com/dall-e-3", dateAccessed: "2026-12-28" },
    { name: "Google blog: Nano Banana 3 (2026-12-08)", url: "https://blog.google/innovation-and-ai/models-and-research/gemini-models/nano-banana-3/", dateAccessed: "2026-12-09" },
    { name: "Black Forest Labs release notes: FLUX 3 Image Klein", url: "https://docs.bfl.ai/release-notes", dateAccessed: "2026-12-09" },
    { name: "OpenAI API docs: gpt-image-1.5 model page (shut down December 1, 2026)", url: "https://developers.openai.com/api/docs/models/gpt-image-1.5.md", dateAccessed: "2026-12-03" },
    { name: "OpenAI API docs: gpt-image-1-mini model page (shut down)", url: "https://developers.openai.com/api/docs/models/gpt-image-1-mini.md", dateAccessed: "2026-12-03" },
    { name: "OpenAI API deprecations (Dec 1, 2026 image rows under past deprecations; gpt-image-2 on Feb 10, 2027)", url: "https://platform.openai.com/docs/deprecations.md", dateAccessed: "2026-12-03" },
    { name: "OpenAI API pricing (GPT-Image-2.5 and 2.6 standard and Batch rates)", url: "https://developers.openai.com/api/docs/pricing.md", dateAccessed: "2026-12-03" },
    { name: "OpenAI deprecations ('2026-11-10: GPT Image 2' -- gpt-image-2 removed 2027-02-10; Dec 1, 2026 image removals point to gpt-image-2.6-sunburst / -flare)", url: "https://platform.openai.com/docs/deprecations", dateAccessed: "2026-11-11" },
    { name: "OpenAI API changelog (GPT Image 2 / 2.5 / 2.6 releases)", url: "https://developers.openai.com/api/docs/changelog", dateAccessed: "2026-11-05" },
    { name: "OpenAI API pricing (image generation models)", url: "https://developers.openai.com/api/docs/pricing", dateAccessed: "2026-11-05" },
    { name: "OpenAI image generation guide", url: "https://developers.openai.com/api/docs/guides/image-generation", dateAccessed: "2026-11-05" },
    { name: "OpenAI: Introducing ChatGPT Images 2.5 (2026-09-08)", url: "https://openai.com/index/introducing-chatgpt-images-2-5/", dateAccessed: "2026-11-05" },
    { name: "OpenAI API deprecations page", url: "https://developers.openai.com/api/docs/deprecations", dateAccessed: "2026-11-05" },
    { name: "OpenAI Community: DALL-E deprecation reminder", url: "https://community.openai.com/t/deprecation-reminder-dall-e-will-be-shut-down-on-may-12-2026/1378754", dateAccessed: "2026-11-05" },
    { name: "OpenAI DALL-E 3 product page (archival; redirects to openai.com/index/dall-e-3/)", url: "https://openai.com/index/dall-e-3/", dateAccessed: "2026-11-05" },
    { name: "Hands-on comparison: DALL-E 3 vs Nano Banana 2 vs FLUX.2 [klein]", dateAccessed: "2026-04-17" },
  ],
  affiliateUrl: "https://openai.com/dall-e-3",
  status: "deprecated",
  metaTitle: "DALL-E Shut Down (May 2026): What to Use Instead",
  metaDescription: "DALL-E 2 and 3 shut down May 12, 2026. gpt-image-1.5 and 1-mini followed on Dec 1. Migrate to gpt-image-2.6, or Midjourney, FLUX 3 or Ideogram.",
};
