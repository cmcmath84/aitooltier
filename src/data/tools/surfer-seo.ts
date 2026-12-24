import { ToolReview } from "@/lib/types";

export const surferSeo: ToolReview = {
  slug: "surfer-seo",
  name: "Surfer SEO",
  tagline: "A content editor that tells you what to write to rank on Google and get cited by AI assistants. On December 18, 2026 Surfer took Agent Analytics out of beta and added four tools to its connector for AI agents. Plans run from $49 to $299 a month on annual billing.",
  category: "ai-seo-tools",
  url: "https://surfer.ai",

  scores: {
    easeOfUse: 8,
    outputQuality: 8,
    value: 7,
    features: 8,
    overall: 7.8,
  },

  hasFreeTier: false,
  pricing: [
    { plan: "Discovery", price: "$49", period: "month (billed annually)", features: ["Create or optimize 120 documents", "Track 10 pages", "No AI prompt tracking"] },
    { plan: "AI Search Analytics (standalone)", price: "$82", period: "month (billed annually; $95 month to month)", features: ["Track 50 AI prompts, refreshed daily", "5 brand spaces", "MCP access", "No content editor documents"] },
    { plan: "Standard", price: "$99", period: "month (billed annually; $119 month to month)", features: ["Create or optimize 360 documents", "Track 25 AI prompts, refreshed weekly"] },
    { plan: "Pro", price: "$182", period: "month (billed annually; $219 month to month)", features: ["Create or optimize 360 documents", "Track 50 AI prompts, refreshed daily", "5 brand spaces", "MCP access"] },
    { plan: "Peace of Mind", price: "$299", period: "month (billed annually; $359 month to month)", features: ["Unlimited documents (fair-use limits apply)", "Track 100 AI prompts, refreshed daily", "API and MCP access"] },
    { plan: "Enterprise", price: "Custom", period: "contact sales", features: ["Advisory-led strategy", "SSO", "White-label", "Custom limits"] },
  ],

  pros: [
    "Content Editor gives you a real-time score as you write, showing exactly what Google wants",
    "SERP Analyzer breaks down what's working for competitors on page 1",
    "AI writing assistant produces SEO-optimized content that actually reads well",
    "Audit feature identifies quick wins on existing content",
  ],
  cons: [
    "Still pricey. Entry is $49 a month on annual billing, but AI prompt tracking starts at $82 without the editor or $99 with it. The $99 plan only refreshes weekly and only covers ChatGPT",
    "Can lead to over-optimized, formulaic content if you follow scores too literally",
    "AI writer is decent but not as good as just using Claude with Surfer's guidelines",
    "Keyword research features are basic compared to dedicated tools like Ahrefs",
  ],
  knownIssues: [
    { description: "Surfer shipped four updates on December 18, 2026. Agent Analytics left closed beta and is on Standard plans and up. It shows which pages AI crawlers, assistants and agents request, and the human traffic that AI platforms send you. The new Brand Perception Report shows how AI answers describe your brand. Surfer MCP gained four tools, including reading the real AI answers about your brand and querying Search Console data. A rebuilt Topical Map gives a page-by-page content plan. It is still in closed beta, and Surfer says it is rolling out soon for Pro plans and up. Prices did not change, and the Cyber Week first-year discount was still on the pricing page on December 24.", source: "Surfer product updates index (entries dated Dec 18, 2026); Surfer pricing page, both fetched 2026-12-24", date: "2026-12-18" },
    { description: "Surfer now lives at surfer.ai, and its pricing has changed since our July check. Surfer has not said when, so the date here is the day we found it. The old surferseo.com address sends you there. The company is the same, and some support links still use the old domain. We listed the standalone AI Search Analytics plan at $158, and it is now $82 a month on annual billing. It tracks 50 prompts a day, not 100. Enterprise no longer shows a $999 price and is quoted by sales. Surfer is also running a Cyber Week sale, which takes 30% off the first year of annual plans. Our table shows the regular prices.", source: "Surfer pricing page (surfer.ai/pricing), checked 2026-12-03", date: "2026-12-03" },
    { description: "Surfer MCP left beta on October 5, 2026. It lets an AI assistant such as Claude, ChatGPT or Cursor use Surfer directly. The assistant can plan, write, score and improve content, and it can read your AI visibility data. It works on the Pro, Peace of Mind and Enterprise plans. The October update also added French and Polish versions of the app and a closer link between the WordPress plugin and the Content Editor. Two more tools, Agent Analytics and a rebuilt Topical Map, are in closed beta.", source: "Surfer product updates (2026-10-05)", date: "2026-10-05" },
    { description: "Content Score sometimes gives conflicting recommendations (add more words vs. reduce fluff)", source: "G2 Reviews", date: "2026-02" },
  ],
  bestFor: "Content teams and SEO agencies producing high volumes of search-optimized content. The Content Editor workflow is genuinely useful for improving rankings.",
  notFor: "Solo bloggers or small businesses on a budget. You can get 80% of the value from free tools and ChatGPT/Claude.",
  verdict: "Surfer SEO works. Content written with the Content Editor does rank better in our experience. The question is whether the price is worth it for your situation. For agencies and content teams, absolutely. For individual creators the ROI is easier than it used to be now that Discovery starts at $49/mo on annual billing, though AI prompt tracking means paying $82 or more, and daily tracking plus the editor starts at $182. The AI writer is decent but you'll get better results writing yourself with Surfer's guidelines.",

  lastReviewedDate: "2026-12-24",
  dataSources: [
    { name: "Surfer pricing page (all plans re-checked; surferseo.com/pricing redirects here)", url: "https://surfer.ai/pricing/", dateAccessed: "2026-12-24" },
    { name: "Surfer updates: Surfer MCP out of beta (2026-10-05)", url: "https://surfer.ai/updates/surfer-mcp-october2026/", dateAccessed: "2026-12-03" },
    { name: "Surfer product updates index (newest entries dated Dec 18, 2026)", url: "https://surfer.ai/updates/", dateAccessed: "2026-12-24" },
    { name: "Surfer SEO official site", dateAccessed: "2026-03-26" },
    { name: "G2 Reviews", dateAccessed: "2026-03-26" },
    { name: "Hands-on testing with live content", dateAccessed: "2026-03-26" },
  ],
  affiliateUrl: "https://surfer.ai",
  status: "active",
  metaTitle: "Surfer SEO Review 2026: AI Content Optimization That Works",
  metaDescription: "Surfer SEO review: now at surfer.ai. Plans from $49 to $299 a month billed annually, plus AI Search Analytics at $82. Scores, pros and cons.",
};
