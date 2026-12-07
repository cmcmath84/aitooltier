import { ToolReview } from "@/lib/types";

export const midjourney: ToolReview = {
  slug: "midjourney",
  name: "Midjourney",
  tagline: "**Midjourney says its V9 image model is getting its finishing touches and asked users to rate test images on Dec 4.** Niji 8, a new anime model, launched on Nov 24. Midjourney is a paid AI image generator known for artistic quality, with plans from $10 to $120 a month. The default model is still V8.2.",
  category: "ai-image-generators",
  url: "https://midjourney.com",

  scores: {
    easeOfUse: 6,
    outputQuality: 10,
    value: 7,
    features: 8,
    overall: 7.8,
  },

  hasFreeTier: false,
  pricing: [
    {
      plan: "Basic",
      price: "$10",
      period: "month",
      features: ["200 minutes of fast GPU time / month", "3 concurrent jobs", "$8/month if you pay yearly", "General commercial terms"],
    },
    {
      plan: "Standard",
      price: "$30",
      period: "month",
      features: ["15hr fast generations", "Unlimited relaxed", "$24/month if you pay yearly", "General commercial terms"],
    },
    {
      plan: "Pro",
      price: "$60",
      period: "month",
      features: ["30hr fast generations", "Stealth mode", "12 concurrent jobs", "$48/month if you pay yearly", "Pro or Mega is required for companies with more than $1M in yearly revenue"],
    },
    {
      plan: "Mega",
      price: "$120",
      period: "month",
      features: ["60hr fast generations", "Stealth mode", "$96/month if you pay yearly"],
    },
  ],

  pros: [
    "Best-in-class image quality, especially for artistic and photorealistic styles",
    "Huge active community for prompt inspiration",
    "Consistent improvements with each version update",
    "Strong upscaling and variation controls",
    "The V8.2 edit model (Aug 2026) finally gives Midjourney instruction-based editing, four-image references, inpainting and outpainting inside its own UI, closing the gap with Nano Banana and FLUX for edits",
  ],
  cons: [
    "No free tier -- you have to pay to try it",
    "Tools are spread across midjourney.com, the alpha website and Discord, and new features often reach the alpha site first",
    "No API access for developers on lower plans",
  ],
  knownIssues: [
    {
      description: "V9 is coming but has not launched. On December 4 Midjourney wrote that it is putting the finishing touches on its V9 image model and asked users to rate pairs of test images at midjourney.com/rank-v9. This is the first V9 rating party, called Round 0. Midjourney says the test images are not representative of the model it will release soon. No release date or price was given. Until V9 ships, V8.2 stays the default model.",
      source: "Midjourney updates: V9 Rating Party! (Round 0) (midjourney.com/updates/v9-rating-party-round-0, December 04, 2026)",
      date: "2026-12-04",
    },
    {
      description: "Niji 8 launched on November 24. Niji is the anime model Midjourney makes with Spellbrush. Midjourney says it follows prompts more precisely, keeps characters consistent, and has its own editing model. You use it by adding --niji 8 in Discord or picking Niji 8 in the Version menu on the web. One change to know: the same words no longer give you the same character each time, as they did in Niji 7. The team says to use the edit feature with a reference picture to keep a character the same. Neither post mentions a price change.",
      source: "Midjourney updates (midjourney.com/updates/niji-8), niji journey blog (nijijourney.com/blog/niji-8), both 2026-11-24",
      date: "2026-11-24",
    },
    {
      description: "Midjourney improved its edit model on November 17. Style references and moodboards now have a stronger effect when you edit an image. You can drag in any image, pick a style, and press enter with no text prompt. The alpha website also has a new 'change style' menu. Midjourney did not mention any price change.",
      source: "Midjourney updates (midjourney.com/updates/better-style-references-and-moodboards-for-edit, 2026-11-17)",
      date: "2026-11-17",
    },
    {
      description: "Midjourney moved its update posts to midjourney.com/updates. The old address, updates.midjourney.com, now sends visitors to a private page, so the links on this page were changed to the new ones. This page also left out the Mega plan and had an old figure for Basic. Midjourney's plan page lists Basic at $10, Standard at $30, Pro at $60 and Mega at $120 a month, with 20% off if you pay for a year up front. Basic includes 200 minutes of fast GPU time. We also removed lines that called Midjourney mainly a Discord tool, because its website now offers the same models.",
      source: "Midjourney updates page (midjourney.com/updates), Midjourney docs (Comparing Midjourney Plans, Version), read 2026-12-03",
      date: "2026-12-03",
    },
    {
      description: "ALPHA: SHARED FOLDERS AND A THINKING MODE FOR V8.2 (Alpha Changelog 10/7/26 and 'Testing Thinking Mode', both posted 2026-10-08, vendor-primary): **Thinking mode** -- 'You can now rerun jobs made with 8.2 (standard and edit) with thinking. Midjourney looks at your image, finds where it missed your prompt (wrong objects, layout, anatomy, text) and generates again.' Run it from the lightbox via 'Rerun (Thinking)'; Midjourney says it helps 'prompt accuracy, typography, and coherence' and may later ship as a broader thinking mode or an 'add more thinking' step. **Alpha site only (alpha.midjourney.com), described as an early version; no GPU-time cost stated.** **Shared folders** -- folders can be shared with Collaborators (who can generate straight into the folder) or Viewers, by username or by link (private, anyone-with-link view, or open to any Midjourney member); the owner can delete a shared folder for everyone; images stay in each creator's own history. **Privacy caveat from Midjourney: sharing does not change image privacy -- non-stealth images made inside a private folder can still appear on Explore and on profiles.** This is the 'better ways to create together' the 10/1 changelog teased. Same changelog: stalled edit submits now fail cleanly within two minutes, older Firefox works again, Live Style Previews work on custom styles, draft mode on V8.1/V8.2 always makes a 24-image grid.",
      source: "Midjourney updates (midjourney.com/updates/alpha-changelog-10-7-26/ and /testing-thinking-mode/, both datetime 2026-10-08) -- fetched 2026-10-12 via curl with full browser UA",
      date: "2026-10-08",
    },
    {
      description: "THE EDIT MODEL IS THE STORY SINCE V8.2 -- COMMUNITY TESTING OPENED 2026-08-27, AND THE 2026-09-24 UPDATE MADE EDITS PIXEL-PRECISE (vendor-primary; this page was last reviewed 2026-07-29). On 2026-08-27 Midjourney said 'today we're gonna start letting everyone test our first V8.2 image edit model': editing images with instructions, generating from other images with **up to 4 image references at once, replacing omni-reference**, changing specific areas (inpainting) or expanding the canvas (outpainting), with personalization, moodboards and srefs supported (the last two 'may work best with some extra prompt direction'). Ways in: drag images into the prompt bar, the edit button in the lightbox, the edit tab, or --edit on Discord; both midjourney.com and alpha.midjourney.com got new UIs. **2026-09-24 update**: 'Making targeted edits to the image will change only the pixels that you've selected', so repeated edits no longer degrade the image; the Styles sidebar gained **Live previews** of your current prompt across liked and featured styles (click a thumbnail to generate with it); **--tile now blends invisibly on V8.1/8.2** where seams used to show; and Midjourney is 'experimenting with fast models in the interface' on alpha. The alpha changelog of 9/23 added saved default parameters (Settings > Advanced > Your defaults), a full-width masonry Create feed with hover prompts and in-place Organize mode, and Archive across all projects; 9/16 added Korean. No pricing change; the tiers on this page were unchanged as of this pass.",
      source: "Midjourney updates: 'Edit Model for V8' (midjourney.com/updates/edit-model-for-v8/, 2026-08-27), 'Edit updates, thumbnail previews, and more' (midjourney.com/updates/edit-updates-thumbnail-previews-and-more/, 2026-09-24), 'Alpha Changelog - 9/23/26' and '9/16/26' (fetched 2026-09-28)",
      date: "2026-09-24",
    },
    {
      description: "FIRST ACQUISITION -- CO-STAR (2026-07-23): Midjourney bought **Co-Star**, its first acquisition ever, to build out its Product and Design organization; Co-Star founder Banu will lead that effort. The strategic signal matters more than the deal: the post describes 'the slow blossoming of a very unusual research lab' and promises 'the announcement of half a dozen similarly ambitious projects over the next 6 months,' citing **Midjourney Medical** as the first example. Read: Midjourney is deliberately widening past image generation, which is worth watching if you evaluate it purely as an image tool",
      source: "Midjourney updates (midjourney.com/updates/midjourneys-first-acquisition/, fetched 2026-07-29)",
      date: "2026-07-23",
    },
    {
      description: "MODEL RELEASE -- V8.2 IS NOW THE DEFAULT (2026-07-24): Midjourney shipped V8.2 as its live image model, ending the preview-only period that started with the `--preview` flag on 6/25. The vendor post is an aesthetics-and-quality release rather than an architecture change: images should be 'more creative, bold, sophisticated, edgy and fresh', occurrences of a 'low quality image' are 'dramatically reduced', and Personalization understands preferences better for accounts with long rating histories, with a larger image pool available for building personalization profiles. **No pricing change accompanied the release** -- the vendor post mentions none. Supersedes the two entries below that state V8.2 does not exist / remains preview-only",
      source: "Midjourney updates (midjourney.com/updates/version-8-2/, fetched 2026-07-29)",
      date: "2026-07-24",
    },
    {
      description: "LAWSUIT UPDATE (2026-07-09 coverage; motion filed 6/29): in the Disney/Universal/Warner Bros. copyright case, Midjourney went on offense -- after a mid-June ruling denied its initial discovery request, it filed a renewed motion demanding the studios **reveal their own internal use of generative AI**. Midjourney's argument: if the studios are 'training generative-AI models on third-party copyrighted works' themselves, that conduct supports the industry treating AI training as fair use -- 'The studios are engaging in the very conduct they complained about.' No ruling yet on the renewed motion. Meanwhile **v8.2 remains preview-only** (`--preview` flag on v8.1; no GA date; updates.midjourney.com has no posts since 6/25). The case outcome remains the biggest structural risk/catalyst for the product",
      source: "The Art Newspaper (theartnewspaper.com/2026/07/09/midjourney-demands-hollywood-AI-secrets)",
      date: "2026-07-09",
    },
    {
      description: "WEB UPDATE (2026-05-27, vendor changelog 'Web Updates 5'): conversational/voice sessions gained **Image Prompts and Style References** plus sidebar settings and recent-jobs access; Image Prompts now work from the tray/sidebar; tray images persist across voice submissions; new **'Rerun as HD' button upgrades V8.1 standard-res images** in one click; folder hidden-item counts and mobile settings cleanup. NOTE: 'V8.2 imminent' claims circulate in aggregators but the vendor changelog's newest version entries remain V8.1 Updates (4/30) and V8.1 Alpha (4/14) -- no V8.2 exists yet",
      source: "Midjourney updates (midjourney.com/updates/web-updates-5/)",
      date: "2026-05-27",
    },
    {
      description: "Midjourney V8.1 Alpha opened on 2026-04-14 at alpha.midjourney.com -- default HD/2K output, roughly 3x faster than V8, meaningfully better prompt adherence. SUPERSEDED -- V8.1 later became the default and was itself replaced by V8.2 on 2026-07-24 (see the V8.2 entry above); retained for version history",
      source: "Midjourney docs (docs.midjourney.com/hc/en-us/articles/32199405667853-Version)",
      date: "2026-04",
    },
    {
      description: "Hands and text in images still inconsistent, though improved in v6",
      source: "Reddit r/midjourney",
      date: "2026-03",
    },
    {
      description: "Discord bot occasionally slow during peak hours",
      source: "Midjourney community forum",
      date: "2026-02",
    },
  ],
  bestFor: "Artists, designers, and content creators who need the highest quality AI-generated images.",
  notFor: "Anyone who wants to try before paying, or developers who need API access on a budget.",
  verdict: "Midjourney is still the gold standard for AI image quality. The output is consistently stunning. It now works on the web as well as Discord, but the lack of a free tier means you can't test it before committing. If image quality is your top priority, it's worth the price. If you want something simpler, look at DALL-E or Leonardo AI.",

  lastReviewedDate: "2026-12-07",
  dataSources: [
    { name: "Midjourney updates: V9 Rating Party! (Round 0) (2026-12-04)", url: "https://www.midjourney.com/updates/v9-rating-party-round-0", dateAccessed: "2026-12-07" },
    { name: "Midjourney updates: Niji 8 (2026-11-24)", url: "https://www.midjourney.com/updates/niji-8", dateAccessed: "2026-12-03" },
    { name: "niji journey blog: Welcome to Niji 8 (2026-11-24)", url: "https://nijijourney.com/blog/niji-8", dateAccessed: "2026-12-03" },
    { name: "Midjourney updates: Better style references and moodboards for edit (2026-11-17)", url: "https://www.midjourney.com/updates/better-style-references-and-moodboards-for-edit", dateAccessed: "2026-12-03" },
    { name: "Midjourney updates index", url: "https://www.midjourney.com/updates", dateAccessed: "2026-12-03" },
    { name: "Midjourney: Alpha Changelog 10/7/26 -- Thinking mode, shared folders", url: "https://www.midjourney.com/updates/alpha-changelog-10-7-26", dateAccessed: "2026-12-03" },
    { name: "Midjourney: Testing Thinking Mode (2026-10-08)", url: "https://www.midjourney.com/updates/testing-thinking-mode", dateAccessed: "2026-12-03" },
    { name: "Midjourney updates: Edit Model for V8 (2026-08-27) -- instruction edits, 4 image references, inpainting and outpainting", url: "https://www.midjourney.com/updates/edit-model-for-v8", dateAccessed: "2026-12-03" },
    { name: "Midjourney updates: Edit updates, thumbnail previews, and more (2026-09-24) -- pixel-precise edits, live style previews, --tile fix", url: "https://www.midjourney.com/updates/edit-updates-thumbnail-previews-and-more", dateAccessed: "2026-12-03" },
    { name: "Midjourney updates: Version 8.2 (2026-07-24, new default model)", url: "https://www.midjourney.com/updates/version-8-2", dateAccessed: "2026-12-03" },
    { name: "Midjourney updates: Midjourney's First Acquisition (Co-Star, 2026-07-23)", url: "https://www.midjourney.com/updates/midjourneys-first-acquisition", dateAccessed: "2026-12-03" },
    { name: "The Art Newspaper: Midjourney demands Hollywood AI secrets (2026-07-09)", url: "https://www.theartnewspaper.com/2026/07/09/midjourney-demands-hollywood-AI-secrets", dateAccessed: "2026-07-18" },
    { name: "Midjourney docs: Version page", url: "https://docs.midjourney.com/hc/en-us/articles/32199405667853-Version", dateAccessed: "2026-12-03" },
    { name: "Midjourney docs: Comparing Midjourney Plans", url: "https://docs.midjourney.com/hc/en-us/articles/27870484040333-Comparing-Midjourney-Plans", dateAccessed: "2026-12-03" },
    { name: "Reddit r/midjourney", dateAccessed: "2026-04-21" },
  ],
  affiliateUrl: "https://midjourney.com",
  status: "active",

  metaTitle: "Midjourney Review Dec 2026: V9 Coming, Niji 8, V8.2",
  metaDescription: "Midjourney review. V9 image model in final testing (Dec 4 rating party). Niji 8 anime model launched Nov 24. V8.2 is the default. Plans $10 to $120 a month.",
};
