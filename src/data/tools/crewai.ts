import { ToolReview } from "@/lib/types";

export const crewai: ToolReview = {
  slug: "crewai",
  name: "CrewAI",
  tagline: "A Python framework for building teams of AI agents, each with its own role and tasks. Since November 2026 its default model is GPT-6 Luna. The newest version is 1.15.56 (December 27, 2026), which adds more security fixes for its web and database tools.",
  category: "ai-agent-orchestration",
  url: "https://www.crewai.com/",

  scores: {
    easeOfUse: 7.5,
    outputQuality: 8,
    value: 8.5,
    features: 8,
    overall: 8,
  },

  hasFreeTier: true,
  pricing: [
    {
      plan: "Open Source (MIT)",
      price: "$0",
      features: [
        "Full framework, MIT license",
        "Unlimited agents and crews",
        "Python-based, works with any LLM",
        "Community tooling and integrations",
      ],
    },
    {
      plan: "Basic (hosted)",
      price: "$0",
      features: [
        "50 workflow executions per month, with no paid overage",
        "Visual editor and AI copilot",
        "GitHub integration",
      ],
    },
    {
      plan: "Enterprise (hosted)",
      price: "Custom",
      period: "contact sales",
      features: [
        "SSO, role-based access and policies",
        "Run on CrewAI cloud, your own VPC or your own servers",
        "Observability and tracing",
        "45-day onboarding",
      ],
    },
  ],

  pros: [
    "Role-based agent abstraction is intuitive -- define a Researcher, a Writer, a Reviewer and a sensible default process runs them without you writing a scheduler",
    "Most mature multi-agent framework in Python -- huge community, lots of example crews, and it plays nicely with LangChain tools",
    "Genuinely productive for content, research, and analysis pipelines where you actually want specialized agents collaborating in a defined order",
    "Enterprise tier adds real observability, which matters once you're running crews in production and need to debug why one agent keeps hallucinating tool calls",
  ],
  cons: [
    "Abstraction taxes simple tasks -- for a single-agent job, CrewAI adds overhead that's not justified versus just calling the API directly",
    "Sequential and hierarchical processes cover most cases but get awkward when you need truly dynamic branching -- LangGraph handles that better",
    "Agent-to-agent context passing can bloat token usage fast, production crews regularly surprise users with their bill",
    "Documentation has improved but examples still lean toward 'toy crew' rather than hardened production patterns",
  ],
  knownIssues: [
    {
      description: "CrewAI 1.15.55 (December 26, 2026) and 1.15.56 (December 27) are mostly security and reliability fixes. 1.15.55 blocks private URLs in SeleniumScrapingTool, keeps the NL2SQLTool database read-only, hides credentials in traces and keeps tool and MCP server keys out of checkpoints. It also adds XLSXSearchTool for searching Excel files and replaces the MCP SDK with CrewAI's own client. 1.15.56 makes SeleniumScrapingTool send cookies only to its own site and hardens create_model_from_schema against untrusted schemas. If your agents browse the web or query a database, update to 1.15.56.",
      source: "CrewAI changelog, v1.15.55 (Dec 26, 2026) and v1.15.56 (Dec 27, 2026) (docs.crewai.com/en/changelog) -- fetched 2026-12-28",
      date: "2026-12-27",
    },
    {
      description: "Go straight to version 1.15.54, released on December 18, 2026. It fixes a bug with importing CrewAI after a default install. Version 1.15.53 came out hours earlier on the same day and changed two other things. The instructor package moved into the optional litellm extra, so add that extra if your code needs it. Training files are now saved as JSON instead of pickle, a Python format that can run hidden code when it is opened.",
      source: "CrewAI changelog and GitHub release notes, 1.15.53 and 1.15.54",
      date: "2026-12-18",
    },
    {
      description: "Conversational agents and agent projects are no longer experimental. That came in version 1.15.52 on December 11, 2026. The same release added a command that lists the saved states of a flow, so you can see where a long run stopped. A week earlier, version 1.15.50 raised the minimum version of the transformers package to 5.17.0 because of a security advisory. If you pin that package yourself, check your version.",
      source: "CrewAI release notes on GitHub, 1.15.50 (2026-12-04) and 1.15.52 (2026-12-11)",
      date: "2026-12-11",
    },
    {
      description: "Version 1.15.48 came out on December 2, 2026. A chat flow can now pause and ask for your approval before it runs tools you have listed. CrewAI still ships a release every few days, so pin your version before you deploy. The code is still under the MIT licence.",
      source: "CrewAI changelog, version 1.15.48",
      date: "2026-12-02",
    },
    {
      description: "Version 1.15.42 changed where CrewAI stores knowledge, on November 18, 2026. Knowledge now uses a local Qdrant database by default. ChromaDB is now an optional extra that you install yourself. If your project relies on ChromaDB, add that extra before you upgrade. The next day, version 1.15.44 let agents save files as shareable artifacts with version history.",
      source: "CrewAI release notes on GitHub, 1.15.42 and 1.15.44",
      date: "2026-11-18",
    },
    {
      description: "CrewAI made GPT-6 Luna its default model on November 8, 2026, in version 1.15.38. If you never set a model, your agents may now run on a different one. That can change both your results and your bill. Set the model by name in your project to avoid surprises.",
      source: "CrewAI release notes on GitHub, 1.15.38",
      date: "2026-11-08",
    },
    {
      description: "Version 1.15.31 fixed several security holes on October 27, 2026. The release notes list deserialization, SQL injection and path traversal problems. Another fix covers a path traversal hole in the output_file setting. If you run an older version, upgrade now.",
      source: "CrewAI release notes on GitHub, 1.15.31",
      date: "2026-10-27",
    },
    {
      description: "CrewAI added a crewai eval command in version 1.15.28, on October 14, 2026. It helps show where a model went wrong in a run. Later releases let it run the crew itself and export the results. Two older features also left experimental status. Conversational flows became stable in 1.15.18 on August 27. AgentExecutor followed in 1.15.29 on October 23.",
      source: "CrewAI release notes on GitHub, 1.15.18 to 1.15.29",
      date: "2026-10-14",
    },
    {
      description: "The Skills Repository left experimental status in version 1.15.4, on July 17, 2026. A skill is a SKILL.md file with instructions for an agent. The agent first reads only the name and description. It loads the full text when a request needs it, so a large skill library does not fill every prompt. Published skills are visible only inside your own organization.",
      source: "CrewAI changelog (docs.crewai.com/en/changelog), CrewAI docs Skills",
      date: "2026-07-17",
    },
    {
      description: "Hierarchical process occasionally deadlocks when a manager agent waits on a subordinate that errored silently -- fixed in v0.x but regressions have recurred",
      source: "GitHub Issues",
      date: "2026-03",
    },
    {
      description: "Token usage tracking is imprecise on long-running crews, makes budget estimation unreliable without external cost telemetry",
      source: "Reddit r/LangChain",
      date: "2026-02",
    },
  ],
  bestFor: "Python developers building multi-agent content, research, or analysis pipelines with clear role separation. Teams that want a code-first framework rather than an orchestrator GUI. Also the right pick if your workflow fits 'Researcher -> Writer -> Reviewer' style patterns.",
  notFor: "Anyone looking for a persistent personal agent (use OpenClaw or Hermes) or a governance-layer orchestrator for existing agents (use Paperclip). Also wrong if you need complex dynamic graphs -- reach for LangGraph.",
  verdict: "CrewAI earned its place as the default 'multi-agent framework' name in 2026 because the role/task abstraction is the right one for 70% of use cases. It's productive, well-documented, and the ecosystem is real. Just don't reach for it when you don't have a 'crew' problem -- a lot of CrewAI projects would have been simpler as a single agent with good tools. Pick it when the workflow genuinely is a team, skip it when it isn't.",

  lastReviewedDate: "2026-12-28",
  dataSources: [
    { name: "CrewAI changelog (current release 1.15.56, 2026-12-27)", url: "https://docs.crewai.com/en/changelog", dateAccessed: "2026-12-28" },
    { name: "CrewAI changelog (current release 1.15.54, 2026-12-18)", url: "https://docs.crewai.com/en/changelog", dateAccessed: "2026-12-21" },
    { name: "CrewAI pricing (Basic free, Enterprise custom)", url: "https://crewai.com/pricing", dateAccessed: "2026-12-21" },
    { name: "CrewAI 1.15.31 release notes (security fixes, 2026-10-27)", url: "https://api.github.com/repos/crewAIInc/crewAI/releases/tags/1.15.31", dateAccessed: "2026-12-03" },
    { name: "CrewAI official site", url: "https://www.crewai.com/", dateAccessed: "2026-12-21" },
    { name: "CrewAI release notes on GitHub (crewAIInc/crewAI)", url: "https://api.github.com/repos/crewAIInc/crewAI/releases", dateAccessed: "2026-12-21" },
    { name: "Skywork: OpenClaw alternatives guide", url: "https://skywork.ai/skypage/en/ultimate-guide-alternatives-openclaw-ai-agent/2037090138300694528", dateAccessed: "2026-04-13" },
  ],
  affiliateUrl: "https://www.crewai.com/",
  status: "active",
  metaTitle: "CrewAI Review 2026: Python Multi-Agent Framework, Tested",
  metaDescription: "CrewAI review: a Python framework for teams of AI agents. Scores, pricing, recent security fixes, and when to pick it over LangGraph or Paperclip.",
};
