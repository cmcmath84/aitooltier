import { ToolReview } from "@/lib/types";

export const gptZero: ToolReview = {
  slug: "gptzero",
  name: "GPTZero",
  tagline: "**GPTZero 5.0 launched on November 23, 2026, and GPTZero says it falsely flags just 1 in 50,000 human-written essays.** The detector has belonged to Superhuman, the company behind Grammarly, since September 30, 2026. Educators and publishers use it to check whether text was written by AI.",
  category: "ai-detection-tools",
  url: "https://gptzero.me",

  scores: {
    easeOfUse: 9,
    outputQuality: 7,
    value: 7,
    features: 7,
    overall: 7.5,
  },

  hasFreeTier: true,
  pricing: [
    {
      plan: "Free",
      price: "$0",
      features: ["10,000 words/month, 10,000 characters per scan", "Basic AI scan plus 1 free Advanced Scan", "5 free AI Highlights in the Chrome extension", "Batch upload up to 3 files"],
    },
    {
      plan: "Premium",
      price: "$12.99",
      period: "month (billed annually)",
      features: ["300,000 words/month, 50,000 characters per scan", "Advanced AI scan, multilingual detection", "Downloadable AI reports, plagiarism checker", "AI Highlights in Chrome; batch upload up to 50 files"],
    },
    {
      plan: "Professional",
      price: "$24.99",
      period: "month (billed annually)",
      features: ["500,000 words/month, up to 2 million words overage", "150,000 characters per scan, 250 files at once, page-by-page scanning", "Enterprise-grade security, LMS integration (Canvas, Google Classroom)", "Team plan: same price per seat, minimum 2 seats, shared credits"],
    },
  ],

  pros: [
    "GPTZero 5.0 (2026-11-23) puts the focus on false positives. GPTZero reports 0 false positives on 10,402 student essays, including 914 by English language learners",
    "Most accurate AI detector in independent benchmarks -- consistently beats Originality.ai and others",
    "Sentence-level highlighting shows exactly which parts triggered the detection, not just a score",
    "Dead simple interface -- paste text, get a result in seconds",
    "Free tier is generous enough for occasional checks without paying",
  ],
  cons: [
    "False positives are still a real problem -- human-written text gets flagged as AI more often than you'd expect",
    "Accuracy drops noticeably on heavily edited or paraphrased AI text",
    "No detection tool can reliably catch AI content that's been rewritten by a human, which limits usefulness",
    "Plagiarism checker is only on Premium and doesn't match Turnitin's depth",
    "The headline GPTZero 5.0 accuracy numbers come from GPTZero's own testing, so treat them as claims until outside tests catch up",
  ],
  knownIssues: [
    {
      description: "GPTZero 5.0 launched on November 23, 2026. GPTZero says it is the most accurate AI detector on 9 third-party benchmark datasets. On essay-length text, it falsely flags just 1 in 50,000 human-written documents. On argumentative essays, financial disclosures and legal briefs, the rate is under 1 in 10,000. It reports 0 false positives on 10,402 PERSUADE 2.0 student essays, including English language learners and students with disabilities. GPTZero offers up to $1,000 for provably human text that it wrongly flags. It also calls 5.0 the only patented AI detector for text. These are the vendor's own figures. Version 5.0 follows GPTZero 4o, announced in October 2026, which added AI Patterns and Masked Detection.",
      source: "GPTZero: Introducing GPTZero 5.0 (gptzero.me/news/introducing-gptzero-5/, datePublished 2026-11-23); Introducing GPTZero 4o (gptzero.me/news/introducing-gptzero-4o/, datePublished 2026-10-18) -- fetched 2026-12-07",
      date: "2026-11-23",
    },
    {
      description: "GPTZero now belongs to Superhuman, the company behind Grammarly. Superhuman completed the purchase on September 30, 2026, after agreeing to it in June. GPTZero's AI detection, hallucination detection, plagiarism checking and writing replay now sit next to Grammarly's Authorship tools. Superhuman says they will also be available in Superhuman Go, its AI assistant. For now, GPTZero still runs as its own site at gptzero.me with its own plans and prices. Its site footer now links to Superhuman and Grammarly. Plans and prices were re-checked on December 7, 2026 and are unchanged since October.",
      source: "Superhuman blog: GPTZero is Now Part of Superhuman (blog.superhuman.com/superhuman-acquires-gptzero/, datePublished 2026-09-30); gptzero.me home, news index ('GPTZero plans to join Superhuman', 2026-06-23) and pricing page -- fetched 2026-12-07",
      date: "2026-09-30",
    },
    {
      description: "PRICE CHECK -- PLANS RESTRUCTURED: ESSENTIAL GONE, PREMIUM $12.99, NEW PROFESSIONAL $24.99 (verified 2026-10-15 on the live pricing page): GPTZero now lists **Free (10,000 words/month)**, **Premium $12.99/month billed annually (300,000 words)** and **Professional $24.99/month billed annually (500,000 words, up to 2M words overage, 250-file batches, LMS integration)**, with a self-serve Professional Team plan (minimum two seats). The page had shown Free at 5,000 words, **Essential $10 (150,000 words)** and **Premium $16** since April -- Essential no longer exists. The annual toggle advertises 'Save 45%'; monthly prices were not rendered in the scrape. The API is priced separately.",
      source: "GPTZero pricing page (gptzero.me/pricing) -- fetched 2026-10-15 via Firecrawl (the plan cards are client-rendered; curl returned no plan prices)",
      date: "2026-10-15",
    },
    {
      description: "Non-native English speakers' writing gets flagged as AI-generated at higher rates, raising fairness concerns",
      source: "Reddit r/professors",
      date: "2026-03",
    },
    {
      description: "Detection accuracy drops significantly on content generated by Claude and GPT-4o with custom instructions",
      source: "Reddit r/ChatGPT",
      date: "2026-02",
    },
    {
      description: "Batch upload feature occasionally fails silently on large PDF files",
      source: "G2 Reviews",
      date: "2026-01",
    },
  ],
  bestFor: "Educators who want a quick check on student submissions, and publishers who need a first-pass AI content screen.",
  notFor: "Anyone who expects 100% accuracy. No AI detector is reliable enough to be the sole basis for an accusation of cheating.",
  verdict: "GPTZero is the best AI detector available right now, but that's a low bar. It's more accurate than competitors and the sentence-level highlighting is genuinely useful. But false positives remain a serious issue, especially for non-native English writers. Version 5.0 (November 2026) claims far fewer false positives, but those numbers are GPTZero's own. Use it as one signal among many, not as definitive proof. The fundamental problem is that AI detection is an arms race, and detectors are losing. Note too that GPTZero is now owned by Superhuman, Grammarly's parent, so expect it to show up inside Superhuman Go over time.",

  lastReviewedDate: "2026-12-24",
  dataSources: [
    { name: "GPTZero: Introducing GPTZero 5.0 (2026-11-23)", url: "https://gptzero.me/news/introducing-gptzero-5/", dateAccessed: "2026-12-07" },
    { name: "GPTZero: Introducing GPTZero 4o (2026-10-18)", url: "https://gptzero.me/news/introducing-gptzero-4o/", dateAccessed: "2026-12-07" },
    { name: "Superhuman blog: GPTZero is Now Part of Superhuman (2026-09-30)", url: "https://blog.superhuman.com/superhuman-acquires-gptzero/", dateAccessed: "2026-12-07" },
    { name: "GPTZero pricing -- Free 10K words, Premium $12.99/mo annual, Professional $24.99/mo annual (confirmed unchanged 2026-12-24)", url: "https://gptzero.me/pricing", dateAccessed: "2026-12-24" },
    { name: "GPTZero news index (no product or price news between Dec 7 and Dec 24, 2026)", url: "https://gptzero.me/news", dateAccessed: "2026-12-24" },
    { name: "GPTZero official site (footer links to Superhuman; legal name GPTZero Inc.)", url: "https://gptzero.me/", dateAccessed: "2026-12-24" },
    { name: "Reddit r/professors", dateAccessed: "2026-04-02" },
    { name: "G2 Reviews", dateAccessed: "2026-04-02" },
    { name: "Independent accuracy benchmarks", dateAccessed: "2026-04-02" },
  ],
  affiliateUrl: "https://gptzero.me",
  status: "active",
  metaTitle: "GPTZero Review 2026: Most Accurate AI Detector?",
  metaDescription: "GPTZero review: version 5.0 (Nov 2026), now owned by Superhuman. Free 10,000 words a month, Premium $12.99/mo, Professional $24.99/mo billed annually.",
};
