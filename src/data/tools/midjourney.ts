import { ToolReview } from "@/lib/types";

export const midjourney: ToolReview = {
  slug: "midjourney",
  name: "Midjourney",
  tagline: "**Midjourney released V9 on December 9 and made it the default model for everyone.** V9 follows longer prompts, renders longer text, and adds a Thinking mode and a 4K upscaler. A Dec 16 website update added shared folders and a live preview as you type. Plans run from $10 to $120 a month.",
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
      features: ["200 minutes of fast GPU time / month", "3 concurrent jobs", "$8/month if you pay yearly", "SD video only", "Extra fast GPU time is $4 an hour on every plan", "General commercial terms"],
    },
    {
      plan: "Standard",
      price: "$30",
      period: "month",
      features: ["15hr fast generations", "Unlimited relaxed images", "SD and HD video", "$24/month if you pay yearly", "General commercial terms"],
    },
    {
      plan: "Pro",
      price: "$60",
      period: "month",
      features: ["30hr fast generations", "Unlimited relaxed images and SD video", "Stealth mode", "12 concurrent jobs", "$48/month if you pay yearly", "Pro or Mega is required for companies with more than $1M in yearly revenue"],
    },
    {
      plan: "Mega",
      price: "$120",
      period: "month",
      features: ["60hr fast generations", "Unlimited relaxed images and SD video", "Stealth mode", "12 concurrent jobs", "$96/month if you pay yearly"],
    },
  ],

  pros: [
    "V9 (Dec 9, 2026) reads much longer prompts, renders longer text and simple diagrams, and adds a Thinking mode and a 4K upscaler at no change in plan price",
    "Best-in-class image quality, especially for artistic and photorealistic styles",
    "Huge active community for prompt inspiration",
    "Consistent improvements with each version update",
    "Strong upscaling and variation controls",
    "The V8.2 edit model (Aug 2026) finally gives Midjourney instruction-based editing, four-image references, inpainting and outpainting inside its own UI, closing the gap with Nano Banana and FLUX for edits",
  ],
  cons: [
    "On V9 an HD image uses 2 minutes of fast GPU time (1.3 on V8.2) and a 4K upscale uses 2.5, so fast hours go further on older models",
    "No free tier -- you have to pay to try it",
    "Tools are spread across midjourney.com, legacy.midjourney.com, the alpha website and Discord, and new features often reach the alpha site first",
    "No API access for developers on lower plans",
  ],
  knownIssues: [
    {
      description: "Prices and limits rechecked on December 31, 2026. Midjourney has posted no update since December 16, so V9 is still the newest model and the default. Plans are still $10, $30, $60 and $120 a month, with 20% off if you pay for a year. Three details were missing from this page. Extra fast GPU time costs $4 an hour on every plan. Basic makes video in SD only, while Standard, Pro and Mega add HD video. Relax mode gives unlimited images on Standard, and unlimited images and SD video on Pro and Mega.",
      source: "Midjourney docs: Comparing Midjourney Plans and Version page ('The current default Midjourney version is V9'); Midjourney updates index (midjourney.com/updates, newest entry December 16, 2026), plans page and index read via Firecrawl -- fetched 2026-12-31",
      date: "2026-12-31",
    },
    {
      description: "Website update: shared folders, a new prompt bar and one 4K upscale button (2026-12-16). Midjourney says everyone is now on the refreshed website that arrived with V9. A rough live preview appears as you type on V9 and V8.2, and you can turn it off in Settings. The prompt bar now has one row of buttons for Image, Attachments, Styles, Personalization and Settings. You can mix several styles with a weight slider for each. Folders can be shared with people as Collaborators, who can generate into the folder, or as Viewers. Sharing does not make images private: non-stealth images can still appear on Explore. On V8.1, V8.2 and V9, Upscale is now a single 4K button. Uploads can be up to 32MB. You can still pick 'Go back to previous UI' in your account menu. The post mentions no price change.",
      source: "Midjourney updates: Website Changelog - 12/16/26 (midjourney.com/updates/website-changelog-12-16-26, 'December 16, 2026 4:57 PM'), read via Firecrawl -- fetched 2026-12-17",
      date: "2026-12-16",
    },
    {
      description: "V9 costs more GPU time for big images, and edits still run on the older model. Midjourney's docs list an HD image at 2 minutes of fast GPU time on V9, up from 1.3 minutes on V8.2, and a 4K upscale at 2.5 minutes. Fast time is what each plan rations, so heavy HD users will run out sooner. Editing a V9 image uses the V8.2 edit model, so the edited result is a V8.2 image. Midjourney says that edit model was improved with the V9 release and keeps faces and characters more consistent. V9 does not support Niji, Turbo mode or the quality parameter.",
      source: "Midjourney docs: Version page, feature compatibility chart (docs.midjourney.com/hc/en-us/articles/32199405667853-Version, read 2026-12-10)",
      date: "2026-12-09",
    },
    {
      description: "V9 is out and is now the default model. Midjourney moved every user to V9 on December 9, together with a redesigned website. Midjourney says V9 handles prompts up to four times longer than V8.2, writes longer passages of text more reliably, and can draw simple diagrams. A new Thinking mode (--thinking, or a switch in the Image menu) puts more effort into hard prompts. A new 4K upscaler replaces the old Subtle and Creative upscalers and takes SD and HD images to 4096px. V9 also adds --tile x and --tile y for patterns that repeat in one direction. The website now shows a live preview in the prompt bar as you type, and shared folders and workspaces let friends work together. Midjourney says old personalization codes, style reference codes and moodboards should work with V9. You can switch back to V8.2 or to the old site at legacy.midjourney.com. Plan prices did not change.",
      source: "Midjourney updates: Version 9 (midjourney.com/updates/version-9, 'December 09, 2026 3:26 PM'); Midjourney docs Version page ('V9 released as the default version on December 9, 2026'); Comparing Midjourney Plans (prices unchanged) -- all read 2026-12-10",
      date: "2026-12-09",
    },
    {
      description: "[V9 shipped on December 9; see the entries above.] On December 4 Midjourney wrote that it is putting the finishing touches on its V9 image model and asked users to rate pairs of test images at midjourney.com/rank-v9. This is the first V9 rating party, called Round 0. Midjourney says the test images are not representative of the model it will release soon. No release date or price was given. Until V9 ships, V8.2 stays the default model.",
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
  verdict: "Midjourney is still the gold standard for AI image quality, and V9 (December 2026) closes its old gaps in long prompts and readable text. The output is consistently stunning. It works on the web as well as Discord, but the lack of a free tier means you cannot test it before committing. If image quality is your top priority, it is worth the price. If you want something simpler, look at DALL-E or Leonardo AI.",

  lastReviewedDate: "2026-12-31",
  dataSources: [
    { name: "Midjourney updates index (newest entry still December 16, 2026)", url: "https://www.midjourney.com/updates", dateAccessed: "2026-12-31" },
    { name: "Midjourney docs: Comparing Midjourney Plans ($10 / $30 / $60 / $120, extra GPU time $4/hr, video resolution by plan)", url: "https://docs.midjourney.com/hc/en-us/articles/27870484040333-Comparing-Midjourney-Plans", dateAccessed: "2026-12-31" },
    { name: "Midjourney docs: Version page (V9 still the default; HD 2 min and 4K upscale 2.5 min GPU cost)", url: "https://docs.midjourney.com/hc/en-us/articles/32199405667853-Version", dateAccessed: "2026-12-31" },
    { name: "Midjourney updates index (newest entry December 16, 2026; no other entry after December 9)", url: "https://www.midjourney.com/updates", dateAccessed: "2026-12-17" },
    { name: "Midjourney updates: Website Changelog - 12/16/26 (live preview, new prompt bar, shared folders, single 4K upscale)", url: "https://www.midjourney.com/updates/website-changelog-12-16-26", dateAccessed: "2026-12-17" },
    { name: "Midjourney updates: Version 9 (2026-12-09) -- V9 default, Thinking mode, 4K upscaler, website refresh", url: "https://www.midjourney.com/updates/version-9", dateAccessed: "2026-12-10" },
    { name: "Midjourney docs: Version page (V9 default since 2026-12-09, feature and GPU-cost chart)", url: "https://docs.midjourney.com/hc/en-us/articles/32199405667853-Version", dateAccessed: "2026-12-10" },
    { name: "Midjourney updates: V9 Rating Party! (Round 0) (2026-12-04)", url: "https://www.midjourney.com/updates/v9-rating-party-round-0", dateAccessed: "2026-12-07" },
    { name: "Midjourney updates: Niji 8 (2026-11-24)", url: "https://www.midjourney.com/updates/niji-8", dateAccessed: "2026-12-03" },
    { name: "niji journey blog: Welcome to Niji 8 (2026-11-24)", url: "https://nijijourney.com/blog/niji-8", dateAccessed: "2026-12-03" },
    { name: "Midjourney updates: Better style references and moodboards for edit (2026-11-17)", url: "https://www.midjourney.com/updates/better-style-references-and-moodboards-for-edit", dateAccessed: "2026-12-03" },
    { name: "Midjourney updates index", url: "https://www.midjourney.com/updates", dateAccessed: "2026-12-10" },
    { name: "Midjourney: Alpha Changelog 10/7/26 -- Thinking mode, shared folders", url: "https://www.midjourney.com/updates/alpha-changelog-10-7-26", dateAccessed: "2026-12-03" },
    { name: "Midjourney: Testing Thinking Mode (2026-10-08)", url: "https://www.midjourney.com/updates/testing-thinking-mode", dateAccessed: "2026-12-03" },
    { name: "Midjourney updates: Edit Model for V8 (2026-08-27) -- instruction edits, 4 image references, inpainting and outpainting", url: "https://www.midjourney.com/updates/edit-model-for-v8", dateAccessed: "2026-12-03" },
    { name: "Midjourney updates: Edit updates, thumbnail previews, and more (2026-09-24) -- pixel-precise edits, live style previews, --tile fix", url: "https://www.midjourney.com/updates/edit-updates-thumbnail-previews-and-more", dateAccessed: "2026-12-03" },
    { name: "Midjourney updates: Version 8.2 (2026-07-24, new default model)", url: "https://www.midjourney.com/updates/version-8-2", dateAccessed: "2026-12-03" },
    { name: "Midjourney updates: Midjourney's First Acquisition (Co-Star, 2026-07-23)", url: "https://www.midjourney.com/updates/midjourneys-first-acquisition", dateAccessed: "2026-12-03" },
    { name: "The Art Newspaper: Midjourney demands Hollywood AI secrets (2026-07-09)", url: "https://www.theartnewspaper.com/2026/07/09/midjourney-demands-hollywood-AI-secrets", dateAccessed: "2026-07-18" },
    { name: "Midjourney docs: Comparing Midjourney Plans", url: "https://docs.midjourney.com/hc/en-us/articles/27870484040333-Comparing-Midjourney-Plans", dateAccessed: "2026-12-10" },
    { name: "Reddit r/midjourney", dateAccessed: "2026-04-21" },
  ],
  affiliateUrl: "https://midjourney.com",
  status: "active",

  metaTitle: "Midjourney Review Dec 2026: V9 Released, Niji 8",
  metaDescription: "Midjourney review. V9 became the default model on Dec 9 with Thinking mode, a 4K upscaler and longer prompts. Niji 8 for anime. Plans $10 to $120 a month.",
};
