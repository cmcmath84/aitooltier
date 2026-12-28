import { ToolReview } from "@/lib/types";

export const napkinAi: ToolReview = {
  slug: "napkin-ai",
  name: "Napkin AI",
  tagline: "Paste your text and Napkin turns it into diagrams, charts and infographics in seconds. **Napkin Slides, in beta on every plan, now builds whole presentations, and a public API lets other apps make Napkin visuals.**",
  category: "ai-presentation-tools",
  url: "https://napkin.ai",

  scores: {
    easeOfUse: 9,
    outputQuality: 6,
    value: 8,
    features: 5,
    overall: 7.0,
  },

  hasFreeTier: true,
  pricing: [
    {
      plan: "Free",
      price: "$0",
      features: ["500 AI credits/week (about 1 credit per word selected for generation)", "Unlimited PNG and PDF export", "Napkin Slides (beta) included", "Napkin branding on visuals"],
    },
    {
      plan: "Plus",
      price: "$9",
      period: "person/month (billed yearly; $12 monthly)",
      features: ["10,000 AI credits/month", "Remove Napkin branding", "Unlimited PPT and SVG export", "3 custom brand styles", "Premium AI image models"],
    },
    {
      plan: "Pro",
      price: "$22",
      period: "person/month (billed yearly; $30 monthly)",
      features: ["30,000 AI credits/month", "Optional credit top-ups", "Unlimited custom branding and your own fonts", "Exclusive designs"],
    },
  ],

  pros: [
    "Dead simple -- paste text, get a visual. No design skills needed whatsoever",
    "Free tier is genuinely usable for occasional social media graphics or blog visuals",
    "Fastest way to turn a wall of text into something shareable for a slide deck or LinkedIn post",
    "Clean, modern visual style that doesn't look like clip art from 2005",
    "Paid plans export fully editable PPT and SVG files, so you can keep editing in PowerPoint, Google Slides or Keynote",
    "Every plan includes API access, so you can make Napkin visuals from your own app or a Make or n8n workflow",
  ],
  cons: [
    "Editing is much deeper since April 2026, but it is still a visual generator, not a full design tool like Figma",
    "Visuals feel generic after a while; everything starts looking the same",
    "Napkin Slides is still in beta, and Napkin itself warns of rough edges",
    "The API works from text only, with no file uploads, and the MCP server is still in beta",
    "Complex data relationships get oversimplified or misrepresented",
  ],
  knownIssues: [
    {
      description: "Checked on December 28, 2026: no product or price changes since December 9. The pricing page text is identical to our last copy. Free is $0 with 500 AI credits a week. Plus is $9 and Pro is $22 per person a month billed yearly, or $12 and $30 billed monthly. Napkin Slides is still in beta, and so is the MCP server. The API changelog still ends at v1.2.2 from October 30, 2026. Napkin's blog added sixteen posts between December 9 and December 28. Going by their links, they are guides and comparison articles, such as a Gamma 5 review and a mind map guide. We found no feature launch among them.",
      source: "napkin.ai/pricing (curl, plus a Firecrawl render of the monthly toggle), napkin.ai/slides, napkin.ai/blog, api.napkin.ai/docs/changelog and api.napkin.ai/mcp -- all fetched 2026-12-28 and compared with our 2026-12-09 copies",
      date: "2026-12-28",
    },
    {
      description: "Prices are unchanged, but our October review missed big product changes. On December 9, 2026, Napkin's pricing page showed the same plans. Free is $0 with 500 AI credits a week. Plus is $9 and Pro is $22 per person a month billed yearly, or $12 and $30 billed monthly. Napkin Slides launched in beta on July 22, 2026. It builds a full deck from your notes, and it is part of every plan at no extra cost. A deeper editor arrived on April 14, 2026. Its ungroup mode lets you move or resize any element, and PPT and SVG exports stay editable.",
      source: "napkin.ai/pricing (fetched 2026-12-09); napkin.ai/blog/napkin-launches-slides (blog list date July 22, 2026); napkin.ai/blog/napkin-launches-editing (blog list date April 14, 2026); napkin.ai/slides",
      date: "2026-12-09",
    },
    {
      description: "Napkin is now SOC 2 Type II compliant and ISO 27001 certified, according to an October 29, 2026 post. It says it is also GDPR compliant. Independent auditors tested its security controls over time. Teams can request the reports through Napkin's Trust Center, and Napkin answers by the next business day. This matters most for companies that need a security review before they buy.",
      source: "napkin.ai/blog/soc-2-type-ii-iso-27001 (JSON-LD datePublished 2026-10-29)",
      date: "2026-10-29",
    },
    {
      description: "Napkin has a public API, so the old 'no API' complaint no longer holds. Version 1.0.0, dated January 29, 2026, let any Napkin account sign in with an API token. Every plan can create a token, with no waitlist. The API turns text into SVG, PNG or PPT visuals and spends the same credits as the app. The latest release is v1.2.2, dated October 30, 2026. Napkin also runs an MCP server in beta, so AI assistants can make visuals directly. Napkin's marketing API page still says there is no MCP server, so the two pages disagree.",
      source: "api.napkin.ai/docs/changelog; api.napkin.ai/mcp; napkin.ai/api (all fetched 2026-12-09)",
      date: "2026-01-29",
    },
    {
      description: "PRICING CHECK (2026-10-17): napkin.ai/pricing lists Plus at $9 and Pro at $22 per person per month on yearly billing (25% off monthly), with 10,000 and 30,000 AI credits per month; Free keeps 500 credits per week. Credits are charged at roughly 1 per word selected for generation. Paid teamspaces bill one seat per accepted member. No rename or ownership change.",
      source: "napkin.ai/pricing",
      date: "2026-10-17",
    },
    {
      description: "Exports copy as a flat image -- text inside diagrams isn't editable after export, which limits reuse",
      source: "G2 Reviews",
      date: "2026-01",
    },
    {
      description: "Limited integration options -- no direct embed into Notion, Google Slides, or other common tools",
      source: "Reddit r/productivity",
      date: "2025-11",
    },
  ],
  bestFor: "Content creators, marketers, and consultants who need quick visuals from text without touching a design tool. Great for blog graphics, LinkedIn posts and first-draft slide decks.",
  notFor: "Anyone who needs precise control over diagram layouts, detailed data visualization, or team-based design workflows. Use Figma or Miro instead.",
  verdict: "Napkin AI started as one fast trick: turn text into a visual. It still does that best, and the free tier is enough for casual use. In 2026 it grew up. You can now take any visual apart and edit it, export editable PPT and SVG files, and build whole decks with Napkin Slides. Slides is still in beta, so check every deck before you present it. Think of Napkin as a visual shortcut, not a full design tool.",

  lastReviewedDate: "2026-12-28",
  dataSources: [
    { name: "Napkin AI pricing (Plus $9 / Pro $22 yearly; $12 / $30 monthly; unchanged)", url: "https://www.napkin.ai/pricing", dateAccessed: "2026-12-28" },
    { name: "Napkin blog index (sixteen new guide and comparison posts, December 9 to 28, 2026)", url: "https://www.napkin.ai/blog", dateAccessed: "2026-12-28" },
    { name: "Napkin Slides page (still in beta)", url: "https://www.napkin.ai/slides/", dateAccessed: "2026-12-28" },
    { name: "Napkin API page (unchanged since 2026-12-09)", url: "https://www.napkin.ai/api/", dateAccessed: "2026-12-28" },
    { name: "Napkin API changelog (latest release still v1.2.2, 2026-10-30)", url: "https://api.napkin.ai/docs/changelog", dateAccessed: "2026-12-28" },
    { name: "Napkin MCP server docs (still beta)", url: "https://api.napkin.ai/mcp", dateAccessed: "2026-12-28" },
    { name: "Napkin homepage (text unchanged since 2026-12-09)", url: "https://www.napkin.ai/", dateAccessed: "2026-12-28" },
    { name: "Napkin AI pricing (Plus $9 / Pro $22 yearly; $12 / $30 monthly)", url: "https://www.napkin.ai/pricing", dateAccessed: "2026-12-09" },
    { name: "Napkin blog: Napkin Slides: The Next Chapter (July 22, 2026)", url: "https://www.napkin.ai/blog/napkin-launches-slides", dateAccessed: "2026-12-09" },
    { name: "Napkin blog: Introducing Deeper Editing (April 14, 2026)", url: "https://www.napkin.ai/blog/napkin-launches-editing", dateAccessed: "2026-12-09" },
    { name: "Napkin blog: SOC 2 Type II and ISO 27001 (October 29, 2026)", url: "https://www.napkin.ai/blog/soc-2-type-ii-iso-27001", dateAccessed: "2026-12-09" },
    { name: "Napkin Slides page", url: "https://www.napkin.ai/slides/", dateAccessed: "2026-12-09" },
    { name: "Napkin API page", url: "https://www.napkin.ai/api/", dateAccessed: "2026-12-09" },
    { name: "Napkin API changelog", url: "https://api.napkin.ai/docs/changelog", dateAccessed: "2026-12-09" },
    { name: "Napkin MCP server docs (beta)", url: "https://api.napkin.ai/mcp", dateAccessed: "2026-12-09" },
    { name: "Napkin AI official site", dateAccessed: "2026-04-02" },
    { name: "G2 Reviews", dateAccessed: "2026-04-02" },
    { name: "Reddit r/productivity", dateAccessed: "2026-04-02" },
    { name: "Hands-on testing", dateAccessed: "2026-04-02" },
  ],
  affiliateUrl: "https://napkin.ai",
  status: "active",
  metaTitle: "Napkin AI Review 2026: Fast Text-to-Visual Tool or Too Basic?",
  metaDescription: "Napkin AI review: turns text into diagrams fast, now with Napkin Slides (beta), a public API and editable PPT export. Free tier; Plus from $9/mo.",
};
