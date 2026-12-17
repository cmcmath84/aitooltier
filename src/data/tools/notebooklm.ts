import { ToolReview } from "@/lib/types";

export const notebookLm: ToolReview = {
  slug: "notebooklm",
  name: "Gemini Notebook (formerly NotebookLM)",
  tagline: "Google's free research assistant, formerly NotebookLM, answers questions from your own documents and can turn them into a podcast, a website or a comic. **Since December 9 its chat runs on Gemini 4 reasoning models for Google AI subscribers, and Google says that cut hallucinations by 93%. Immersive Audio Overviews, with music, sound effects and several voices, were announced on December 16 and roll out in beta over the coming weeks.**",
  category: "ai-chatbots",
  url: "https://notebooklm.google.com",

  scores: {
    easeOfUse: 8,
    outputQuality: 7,
    value: 9.5,
    features: 6.5,
    overall: 7.8,
  },

  hasFreeTier: true,
  pricing: [
    {
      plan: "Free",
      price: "$0",
      features: ["100 notebooks", "50 sources per notebook", "Audio Overviews", "AI chat", "Standard usage limits, which refresh every 5 hours up to a weekly limit"],
    },
    {
      plan: "Google AI Plus",
      price: "$4.99",
      period: "month",
      features: ["200 notebooks", "100 sources per notebook", "2x the standard usage limits"],
    },
    {
      plan: "Google AI Pro",
      price: "$19.99",
      period: "month",
      features: ["500 notebooks", "300 sources per notebook", "4x the standard usage limits"],
    },
    {
      plan: "Google AI Ultra",
      price: "From $99.99",
      period: "month ($99.99 or $199.99)",
      features: ["500 notebooks", "500 sources per notebook (20 TB plan) or 600 (30 TB plan)", "5x or 20x the limits of AI Pro"],
    },
  ],

  pros: [
    "Free to use with the main features included, though there are usage limits",
    "Audio Overview feature is genuinely unique -- it generates surprisingly listenable podcast-style summaries of your sources",
    "Grounded in your documents only, so it doesn't hallucinate from general knowledge -- every answer cites your sources",
    "Great for students and researchers who need to synthesize information from multiple PDFs, articles, or notes",
  ],
  cons: [
    "Limited to your uploaded sources -- it can't pull in general knowledge, so it's useless without documents loaded",
    "Audio Overviews still have a slightly robotic cadence that gives away they're AI-generated",
    "Free notebooks stop at 50 sources each. Paid plans raise that to between 100 and 600",
    "Google does not publish the weekly usage limit for any plan",
    "Collaboration is improving via the new Notebooks-in-Gemini integration but team workflows are still thinner than in dedicated research tools",
  ],
  knownIssues: [
    {
      description: "Immersive Audio Overviews are coming to Gemini Notebook in beta (announced December 16, 2026). Audio Overviews turn your sources into a podcast-style recording. The new immersive format adds music, sound effects and several speakers, languages and accents. Notebook suggests a format based on your sources, such as a language lesson or a documentary. You can also design your own. The classic Deep Dive and Brief formats stay. It rolls out in the coming weeks on web and mobile to eligible consumer, Workspace and Education accounts, for users 18 and older. Google says people have made more than 250 million Audio Overviews. The post names no plan requirement.",
      source: "Google blog: 'Make learning more engaging with Immersive Audio Overviews in Gemini Notebook' (blog.google/innovation-and-ai/products/gemini-notebook/immersive-audio-overviews-gemini-notebook/, JSON-LD datePublished 2026-12-16) -- fetched 2026-12-17",
      date: "2026-12-16",
    },
    {
      description: "Gemini 4 comes to Gemini Notebook chat (December 9, 2026). Google says chat now runs on its Gemini 4 reasoning models for Google AI subscribers. In Google's own NotebookBench tests, people preferred Gemini 4 answers nearly 9 times out of 10 over Gemini 3. Google says total hallucinations fell by 93% and answers cite sources 21% more often. Google says search inside big notebooks, with up to 600 sources, now works better. Notebook also writes and runs code about twice as reliably for sums and averages from spreadsheets. Answers finish 13% faster, and complex ones over 33% faster. A new switch turns off web search so answers come only from your files, and that switch is open to everyone. Faster routing through the Gemini Decisions API is due in the coming weeks. These numbers are Google's own, not independent tests.",
      source: "Google blog: 'Raising the bar on quality in Gemini Notebook' (blog.google/innovation-and-ai/products/gemini-notebook/better-quality-speed-gemini-notebook/, RSS pubDate 2026-12-09) -- fetched 2026-12-10",
      date: "2026-12-09",
    },
    {
      description: "Comics in Gemini Notebook (December 8, 2026). Gemini Notebook can now turn your notes or sources into a comic. It uses Nano Banana 3, Google's newest image model, which launched the same day. Open the Studio panel in a new or existing notebook and pick Comic. You choose a visual style, a language, a format and a length. To change a finished comic, open it and select Revise. It works on the web and in the Android and iOS apps. Google's main Nano Banana 3 post also lists Gemini Notebook as one of the places the model runs.",
      source: "Google blog 'Turn notes into comics with Gemini Notebook' (RSS dated 2026-12-08) and 'Nano Banana 3 brings precise creative control to your images' (2026-12-08) -- fetched 2026-12-09",
      date: "2026-12-08",
    },
    {
      description: "Google's help pages now agree on the limits (checked 2026-12-03): Our September entries warned that two Google help pages gave different limits. That is fixed. The limits page no longer says 'Starting on September 2, 2026', and the plans page no longer shows the old daily counts. Limits refresh every 5 hours until you reach a weekly limit, which Google still does not publish. **Correction:** this page said free users get unlimited notebooks. Google lists 100 notebooks and 50 sources each on the free plan. Plus gets 200 notebooks and 100 sources, and Pro gets 500 and 300. Ultra gets 500 notebooks with 500 or 600 sources.",
      source: "Google Support: Manage your Gemini Notebook usage limits (answer/17670842) and Learn about Gemini Notebook's plans (answer/16213268) -- fetched 2026-12-03",
      date: "2026-12-03",
    },
    {
      description: "Turn your sources into an interactive website (2026-11-16): Type 'make me a site' in the chat and describe what you want. Gemini Notebook builds it from your sources. Google's examples are a timeline for exam study, a sales dashboard and a project tracker. You can open the site in a new tab or share it. It is rolling out worldwide on the web for users 18 and over, including Google Workspace accounts. The mobile app is 'coming soon'. Google did not mention a plan requirement.",
      source: "Google (blog.google/innovation-and-ai/products/gemini-notebook/interactive-sites/, RSS pubDate 2026-11-16) -- fetched 2026-12-03",
      date: "2026-11-16",
    },
    {
      description: "FREE TEXTBOOKS AS SOURCES, AND CO-CREATED SLIDES AND VIDEO OVERVIEWS (2026-10-19 and 2026-10-29, vendor-primary): **(1) Textbooks (10/29):** 'Students can now access hundreds of textbooks from providers in the U.S. and India including OpenStax, Open Textbook Library, and S Chand Publishing, right in Gemini Notebook at no charge.' **(2) Co-creation (10/19):** a new Review toggle shows 'Review outline notes' for Slide Decks and 'Review producer notes' for Video Overviews so you can adjust the plan before generation; 'rolling out globally to all Gemini Notebook users over the upcoming week.'",
      source: "blog.google: Gemini Notebook adds hundreds of textbooks (JSON-LD 2026-10-29T16:00Z) + How to shape your slides and videos with Gemini Notebook (JSON-LD 2026-10-19T17:00Z), fetched 2026-10-29",
      date: "2026-10-29",
    },
    {
      description:
        "GOOGLE HAS NOW PUBLISHED A DEDICATED LIMITS DOC -- AND IT REVEALS A WEEKLY CEILING THIS PAGE DID NOT CARRY (new help article found 2026-09-07; the compute-weighted limits themselves took effect 2026-09-02). The 9/05 review recorded the 5-hourly refresh and flagged that Google's help copy still read prospectively. Both of those still hold, but Google has since published a **separate, dedicated article** (support.google.com/gemininotebook/answer/17670842, 'Manage your Gemini Notebook usage limits') that the previous sweep did not have, and it changes the shape of the limit in a way that matters. **THE SENTENCE TO READ TWICE, VERBATIM:** 'If you\u2019ve hit your usage limits, you can come back later as the quota refreshes every 5 hours **until you reach your weekly limit**, or upgrade Gemini Notebook to get higher AI limits.' **SO THERE IS A WEEKLY CAP SITTING ON TOP OF THE 5-HOURLY REFRESH.** That is materially more restrictive than 'limits refresh every five hours' on its own, which is how this change has generally been described -- including on this page until now. The 5-hourly refresh is not an unlimited-if-you-wait mechanism; it is a rate limiter inside a weekly budget. **Google publishes no number for the weekly limit, for any tier.** **THE PLAN MULTIPLIERS, WHICH ARE NEW AND ARE RELATIVE, NOT ABSOLUTE:** no plan = 'Standard limits'; **AI Plus = 2x standard**; **AI Pro = 4x standard**; **AI Ultra = 5x or 20x higher than AI Pro depending on your subscription** (matching the 20 TB / 30 TB Ultra split). Because every figure is a multiple of an unpublished baseline, **you cannot compute what any tier actually gets** -- the ratios are disclosed and the base is not. **WHAT IS ACTUALLY OBSERVABLE IN-PRODUCT:** usage now appears under **Settings > Usage**; the chat footer shows remaining usage and a reset time ('You\u2019re almost at your AI usage limit. Limit resets at 3:00 PM.'); and Studio generation shows an **expected AI usage cost bar** before you commit to a generation. **'Generate later' is confirmed WEB-ONLY** -- 'This feature is currently only available on the web' -- and Google says deferred generations 'may take a couple hours'. **THE CAVEAT FROM 9/05 STANDS, UNCHANGED, AND IS NOW STRANGER:** both help articles STILL read '**Starting on September 2, 2026**' when fetched on 2026-09-07, five days after the date. Worse, the upgrade page (answer/16213268) **still publishes the old flat daily table** -- Chats 50/day, Audio Overviews 3/day, Reports 10/day -- with the footnote 'Daily quotas are reset after 24 hours', which directly contradicts the compute-weighted article sitting one click away. **Google is currently publishing two incompatible limit regimes simultaneously.** **DO NOT READ THAT AS A DELAY** -- there is still no announcement of a postponement and no revised date, and unedited help copy remains the likeliest explanation. But it is now a five-day-old inconsistency across two pages rather than a single stale sentence, so the honest position is unchanged: **treat 2026-09-02 as the effective date, treat the flat daily caps as gone, and verify against your own account before budgeting against any specific number.** **Flag for the next sweep: re-check both articles and drop this caveat once Google reconciles them.**",
      source: "Google Support: Manage your Gemini Notebook usage limits (support.google.com/gemininotebook/answer/17670842) and Upgrade Gemini Notebook (answer/16213268) -- both still reading 'Starting on September 2, 2026' and mutually inconsistent when fetched 2026-09-07 via Firecrawl",
      date: "2026-09-07",
    },
    {
      description: "THE COMPUTE-WEIGHTED USAGE LIMITS DATE ARRIVED (2026-09-02) -- BUT GOOGLE'S OWN HELP PAGE STILL DESCRIBES THEM IN THE FUTURE TENSE (checked 2026-09-05): the 5-hourly, compute-weighted limits announced on 2026-08-28 were scheduled to take effect **2026-09-02**, and that date has now passed. **This page has been flipped to past tense on the strength of the scheduled date, with an explicit caveat: Google's Gemini Notebook support page still reads '<em>Starting on September 2, 2026, there will be changes to your usage limits for Gemini Notebook</em>'** -- prospective phrasing on a date three days gone. **DO NOT READ THAT AS EVIDENCE OF A DELAY.** There is no announcement of a postponement, no revised date, and no vendor statement withdrawing the change; the likeliest explanation by a wide margin is that the help-centre copy simply was not re-edited after the rollout, which is routine. But it is also not positive confirmation that the new limits are live for every account, and this sweep could not obtain one without an authenticated session. **What to do with that if you are budgeting against it: treat 2026-09-02 as the effective date, and treat the old flat daily caps as gone, but verify against your own account before relying on a specific refresh window.** The substance of the change is unchanged from the 8/28 entry below -- flat daily caps replaced by compute-specific limits that refresh every five hours, which helps light users and constrains heavy ones. **Flag for the next sweep: re-check whether Google has updated the support page wording, and downgrade this caveat once it has.**",
      source: "Google (support.google.com/notebooklm -- Gemini Notebook usage limits notice, still reading 'Starting on September 2, 2026' when checked) -- fetched 2026-09-05 via curl with browser UA",
      date: "2026-09-02",
    },
    {
      description: "THE PRODUCT WAS RENAMED TO GEMINI NOTEBOOK ON 2026-07-16 AND THIS PAGE MISSED IT FOR SIX WEEKS (2026-07-16, vendor-primary -- staleness catch, recorded 2026-08-28): Google renamed **NotebookLM to Gemini Notebook**. This review was last checked 2026-07-04, twelve days before the rename, and four subsequent sweeps did not catch it -- the same failure class as the Grammarly/Superhuman miss. **It is explicitly still a standalone product**, not a feature folded into the Gemini app: Google's wording is 'It remains a standalone product focused on being your premier research tool.' What changed alongside the name: **code execution inside notebooks** for deeper data analysis (rolling out to Pro users), a **secure cloud computer** behind it, and **notebooks syncing across the Gemini app and Google Search**. Scale figures Google published at the rename: **more than 30 million people and over 600,000 organizations**. **We keep the /notebooklm URL deliberately** -- the old name still carries the search demand, and the page now serves both queries.",
      source: "Google (blog.google/innovation-and-ai/products/gemini-notebook/notebooklm-gemini-notebook/, on-page 'Jul 16, 2026') -- fetched 2026-08-28 via curl",
      date: "2026-07-16",
    },
    {
      description: "EXPERT INTELLIGENCE -- PURCHASED BOOKS BECOME NOTEBOOK SOURCES (2026-08-27, vendor-primary): Google launched Expert Intelligence, a cross-Google initiative that lets you pull '**insights from leading authors, publications, and domain experts**' into Gemini Notebook, **including from titles you have purchased**. Concretely: **select ebooks bought from Google Play Books can be added directly to a notebook**, and answers are grounded in that book. This is a genuine change to the sourcing model -- Gemini Notebook has always been strictly bring-your-own-documents, and this is the first time licensed third-party commercial content is a first-class source. **Gemini Notebook is the launch surface, with 'more products from across Google joining soon'** -- so expect this in the Gemini app and Search later. **CAVEAT WORTH KEEPING: it is limited to *select* purchased titles, so it is a publisher-by-publisher licensing rollout, not your whole Play Books library.**",
      source: "Google (blog.google/innovation-and-ai/products/gemini-notebook/expert-intelligence-leading-sources/, on-page 'Aug 27, 2026', RSS pubDate 'Thu, 27 Aug 2026 19:30:00 +0000') -- fetched 2026-08-28 via curl",
      date: "2026-08-27",
    },
    {
      description: "FLEXIBLE, COMPUTE-WEIGHTED USAGE LIMITS -- ANNOUNCED 8/28, ROLLING OUT 9/2 (2026-08-28, vendor-primary): Google is replacing Gemini Notebook's flat daily caps with '**compute-specific**' limits. **The two changes that actually matter to a heavy user point in opposite directions.** (1) **Limits refresh every five hours rather than daily** -- strictly better; you are no longer locked out for a full day after one heavy session. (2) **Your overall limit now factors in prompt complexity, chat length, number of sources, and which features you use** -- so an identical number of prompts can consume materially different amounts of quota, and the ceiling becomes harder to predict than a plain daily count. Google frames this as 'more control over your compute budget'; the honest read is that it is **metering that tracks cost rather than actions**. The notebook surfaces your usage and will suggest cheaper alternative outputs when a request would exceed the limit, and expensive artefacts (**Video Overviews, Slide Decks**) can be **deferred to generate automatically later** with a notification. **DATED WATCH -- these are rolling out to consumer accounts on web and mobile starting 2026-09-02, so as of this review they are announced and not yet live.** Google states all existing features remain accessible.",
      source: "Google (blog.google/innovation-and-ai/products/gemini-notebook/new-flexible-usage-limits/, on-page 'Aug 28, 2026', RSS pubDate 'Fri, 28 Aug 2026 17:00:00 +0000') -- fetched 2026-08-28 via curl",
      date: "2026-08-28",
    },
    {
      description: "NEW FEATURE (2026-07-01): NotebookLM added **Short Video Overviews** -- it generates ~60-second vertical (Shorts/Reels/TikTok-style) videos from your uploaded documents, extending the two-host Audio/Video Overview format into a social-native short clip. Pairs with the June Gemini 3.5 upgrade and the longer Cinematic Video Overviews already in the product. Practical use: turn a source doc into a shareable short without a separate video tool.",
      source: "The Verge (theverge.com/tech/959778/google-notebooklm-ai-clips)",
      date: "2026-07-01",
    },
    {
      description: "MAJOR UPDATE (2026-06-08): NotebookLM became an agentic analysis surface -- **Gemini 3.5 is now the default model**, each workspace gets a **virtual machine where NotebookLM writes and RUNS code** for data analysis (powered by Antigravity, with 100+ pre-packaged 'software skills'), chat-driven source building (it suggests and gathers sources via research skills + Google Search instead of manual-upload-only), and custom output formats (.png/.svg charts, PDF/.docx/Markdown, .csv/.json, Excel, PowerPoint -- editable after generation). ROLLOUT CAVEAT: Google AI **Ultra** subscribers + Workspace AI Ultra/Expanded Access tiers FIRST, broader rollout later -- most free/Plus users don't have this yet. PRICING CONTEXT (Google AI plans, reshuffled at I/O 5/19, verified on one.google.com 6/10): AI Plus $4.99/mo, AI Pro $19.99/mo, AI Ultra 5x from $99.99/mo, AI Ultra 20x $199.99/mo -- NotebookLM capability scales with these plans; there is no NotebookLM-specific price list",
      source: "TechCrunch (2026-06-08), SiliconAngle, one.google.com/about/google-ai-plans (verified 2026-06-10), blog.google (I/O pricing)",
      date: "2026-06-08",
    },
    {
      description: "Notebooks-in-Gemini integration shipped April 2026: Google merged the NotebookLM workflow into the Gemini app under a new 'Notebooks' surface that cross-syncs with notebooklm.google.com. If you live in Gemini, you can now build and query source-grounded notebooks without leaving the app -- same source ingestion, same Audio Overviews, shared library across both surfaces",
      source: "blog.google: Notebooks in Gemini and NotebookLM, Google Workspace Updates",
      date: "2026-04",
    },
    {
      description: "EPUB file support added in Q1-Q2 2026 alongside the prior PDF / DOCX / Google Docs / web-URL ingestion paths -- ebooks finally drop in cleanly. Useful if you're synthesizing across long-form non-fiction without first ripping epubs to text",
      source: "Google Workspace Updates",
      date: "2026-04",
    },
    {
      description: "Cinematic Video Overviews (2026-Q2 rollout) extends the 'two-AI-hosts-discussing-your-source' Audio Overview format to a video format -- generated visuals, on-screen citations, and the same banter cadence. Treat as a beta-quality feature, but the UX upgrade for visual learners is real",
      source: "blog.google",
      date: "2026-04",
    },
    {
      description: "Education Plus tier (and Teaching & Learning add-on) got expanded NotebookLM limits in 2026-04 -- higher per-notebook source caps and audio-generation quotas than the standalone free tier. The 'restrictive 50-source limit' caveat applies to free-tier users only; institutional Workspace customers should reference the Education Plus quota sheet",
      source: "workspaceupdates.googleblog.com",
      date: "2026-04",
    },
    {
      description: "Audio Overview generation sometimes fails silently on longer documents, requiring the user to retry",
      source: "Reddit r/NotebookLM",
      date: "2026-02",
    },
    {
      description: "Source parsing can struggle with complex PDF layouts -- tables and multi-column formats often get garbled",
      source: "Reddit r/NotebookLM",
      date: "2026-03",
    },
  ],
  bestFor: "Students researching papers, professionals who need to quickly digest long documents, and anyone who wants to turn a pile of PDFs into something they can query and listen to.",
  notFor: "People who want a general-purpose AI chatbot -- NotebookLM deliberately won't answer questions outside your uploaded sources. Also not for teams needing shared workspaces.",
  verdict: "NotebookLM is the rare Google product that's both free and genuinely useful. The source-grounded approach means you can trust the answers more than a general chatbot, and Audio Overviews are a legitimately novel feature. The limitations are real -- the 50-source cap on the free plan, usage limits that Google does not spell out, and no general knowledge -- but for individual research and document synthesis, nothing else is this good at this price (free). It feels like Google's loss leader for Workspace AI, so enjoy it while it lasts.",

  lastReviewedDate: "2026-12-17",
  dataSources: [
    { name: "Google: Immersive Audio Overviews in Gemini Notebook (2026-12-16)", url: "https://blog.google/innovation-and-ai/products/gemini-notebook/immersive-audio-overviews-gemini-notebook/", dateAccessed: "2026-12-17" },
    { name: "Google: gemini.google/subscriptions (read 2026-12-17, plan prices unchanged)", url: "https://gemini.google/subscriptions/", dateAccessed: "2026-12-17" },
    { name: "Google: Raising the bar on quality in Gemini Notebook (2026-12-09) -- Gemini 4 models, 93% fewer hallucinations, web search switch", url: "https://blog.google/innovation-and-ai/products/gemini-notebook/better-quality-speed-gemini-notebook/", dateAccessed: "2026-12-10" },
    { name: "Google blog: Turn notes into comics with Gemini Notebook (2026-12-08)", url: "https://blog.google/innovation-and-ai/products/gemini-notebook/comic/", dateAccessed: "2026-12-09" },
    { name: "Google blog: Nano Banana 3 (2026-12-08)", url: "https://blog.google/innovation-and-ai/models-and-research/gemini-models/nano-banana-3/", dateAccessed: "2026-12-09" },
    { name: "Google: Gemini Notebook turns sources into interactive sites (2026-11-16)", url: "https://blog.google/innovation-and-ai/products/gemini-notebook/interactive-sites/", dateAccessed: "2026-12-03" },
    { name: "Google Support: Manage your Gemini Notebook usage limits (read 2026-12-03)", url: "https://support.google.com/gemininotebook/answer/17670842", dateAccessed: "2026-12-03" },
    { name: "Google Support: Learn about Gemini Notebook's plans (read 2026-12-03)", url: "https://support.google.com/gemininotebook/answer/16213268", dateAccessed: "2026-12-03" },
    { name: "Google: Gemini subscriptions and plan prices", url: "https://gemini.google/subscriptions/", dateAccessed: "2026-12-03" },
    { name: "Google: Gemini Notebook makes hundreds of textbooks available (2026-10-29)", url: "https://blog.google/innovation-and-ai/products/gemini-notebook/new-access-textbooks/", dateAccessed: "2026-10-29" },
    { name: "Google Support: Manage your Gemini Notebook usage limits -- 5-hourly refresh under a weekly limit, plan multipliers (still reads 'Starting on September 2, 2026' on 2026-09-07)", url: "https://support.google.com/gemininotebook/answer/17670842", dateAccessed: "2026-09-07" },
    { name: "Google Support: Upgrade Gemini Notebook -- still publishing the superseded flat daily caps table", url: "https://support.google.com/gemininotebook/answer/16213268", dateAccessed: "2026-09-07" },
    { name: "Google Support: Gemini Notebook usage limits notice -- still phrased 'Starting on September 2, 2026' when checked on 2026-09-05", url: "https://support.google.com/notebooklm/answer/16213268", dateAccessed: "2026-09-05" },
    { name: "Google: NotebookLM is now Gemini Notebook (2026-07-16)", url: "https://blog.google/innovation-and-ai/products/gemini-notebook/notebooklm-gemini-notebook/", dateAccessed: "2026-08-28" },
    { name: "Google: Expert Intelligence (2026-08-27)", url: "https://blog.google/innovation-and-ai/products/gemini-notebook/expert-intelligence-leading-sources/", dateAccessed: "2026-08-28" },
    { name: "Google: Flexible usage limits for Gemini Notebook (2026-08-28)", url: "https://blog.google/innovation-and-ai/products/gemini-notebook/new-flexible-usage-limits/", dateAccessed: "2026-08-28" },
    { name: "The Verge: NotebookLM Short Video Overviews (2026-07-01)", url: "https://www.theverge.com/tech/959778/google-notebooklm-ai-clips", dateAccessed: "2026-07-04" },
    { name: "blog.google: Notebooks in Gemini + NotebookLM (Apr 2026)", url: "https://blog.google/innovation-and-ai/products/gemini-app/notebooks-gemini-notebooklm/", dateAccessed: "2026-04-25" },
    { name: "Google Workspace Updates: Expanded NotebookLM for Education Plus + Teaching and Learning", url: "https://workspaceupdates.googleblog.com/2026/04/expanded-notebooklm-capabilities-for-Education-Plus-and-Teaching-and-Learning-add-on-customers.html", dateAccessed: "2026-04-25" },
    { name: "NotebookLM official site", dateAccessed: "2026-04-25" },
    { name: "Reddit r/NotebookLM", dateAccessed: "2026-03-31" },
    { name: "Hands-on testing", dateAccessed: "2026-04-25" },
  ],
  affiliateUrl: "https://notebooklm.google.com",
  status: "active",
  personality: {
    oneLiner: "The source-bound study partner",
    tone: "Careful and citation-only. NotebookLM only answers from the documents you upload -- if the source does not say it, NotebookLM will not make it up, and it will tell you when the corpus is silent.",
    quirks: "Refuses to speculate beyond your notebook, which makes it the least 'personality'-driven chatbot on this list. The Audio Overview feature is genuinely different though -- two synthetic podcast hosts summarize your docs with real banter.",
  },
  metaTitle: "Gemini Notebook (formerly NotebookLM) Review 2026",
  metaDescription: "Gemini Notebook (formerly NotebookLM) review. Free AI research on your own documents, with Audio Overviews and interactive sites. Plans, sources and limits.",
};
