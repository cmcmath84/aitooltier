import { ToolReview } from "@/lib/types";

export const langgraph: ToolReview = {
  slug: "langgraph",
  name: "LangGraph",
  tagline: "**LangGraph 1.3.6 is current (Dec 22, 2026), and the 1.3 line warns you to move off v3 event streaming before version 1.4 removes it.** LangGraph is LangChain's free, open-source framework for building AI agents as graphs, with loops, branches, saved state and human approvals. Hosting is sold through LangSmith Plus at $39 per seat a month plus usage.",
  category: "ai-agent-orchestration",
  url: "https://www.langchain.com/langgraph",

  scores: {
    easeOfUse: 6,
    outputQuality: 9,
    value: 8.5,
    features: 9.5,
    overall: 8.3,
  },

  hasFreeTier: true,
  pricing: [
    {
      plan: "Open Source (MIT)",
      price: "$0",
      features: [
        "Full framework, MIT license",
        "Python (3.11 or later since version 1.3.0) and JavaScript/TypeScript",
        "Works with any LLM and LangChain tool",
        "Graph-based orchestration with checkpointing",
      ],
    },
    {
      plan: "LangSmith Plus (includes hosted Agent Server)",
      price: "$39",
      period: "seat/month",
      features: [
        "Hosted runtime for LangGraph agents, now called LangSmith Agent Server",
        "1 Small serverless Agent Server included; more servers are metered in LSUs ($1.00 / LSU)",
        "10k base traces / mo included, then pay-as-you-go",
        "LangSmith tracing and evals, persistent state, human-in-the-loop interrupts",
        "Free for new users until 12/31/2026 (still shown on the pricing page on 2026-12-31)",
        "Free LangSmith Developer plan: 1 seat, 5k base traces / mo, no Agent Server",
      ],
    },
    {
      plan: "Enterprise",
      price: "Custom",
      period: "contact sales",
      features: [
        "Custom SSO, ABAC, and RBAC",
        "Self-hosted and hybrid deployment options",
        "Support SLA",
      ],
    },
  ],

  pros: [
    "Graph model with cycles and conditional edges is the most expressive orchestration primitive available -- you can build agents that genuinely branch, loop, and recover, not just linear pipelines",
    "Checkpointing and state persistence are first-class, so long-running or human-in-the-loop workflows actually work across restarts and interrupts",
    "LangSmith integration gives you real tracing and evals -- the single biggest advantage over CrewAI when you need to debug production crews",
    "Used as the underlying graph engine in a surprising number of serious production deployments, including many you've heard of -- the track record is real",
  ],
  cons: [
    "Steep learning curve -- nodes, edges, state schemas, conditional routing, and checkpointing are a lot of concepts before you ship your first graph",
    "Verbose for simple cases -- if your workflow fits 'Researcher -> Writer -> Reviewer,' CrewAI does it in a third of the code",
    "LangChain ecosystem baggage -- you inherit LangChain's API churn and abstraction layers whether you wanted them or not",
    "Hosting is metered: LangSmith Agent Server bills for runtime and database compute and memory on top of the $39 seat, which adds up at real volume, and the free Developer plan includes no Agent Server",
    "Fast-moving beta features can be withdrawn: v3 event streaming shipped in May 2026 and was already on its way out by December",
  ],
  knownIssues: [
    {
      description: "LangGraph 1.3.6 is the current version (2026-12-22, vendor-primary). Three small releases followed 1.3.3. Version 1.3.4 on December 16 deprecated the step_timeout setting on invoke() and stream(). Version 1.3.5 on December 18 shipped alongside langgraph-prebuilt 1.2.0. Version 1.3.6 keeps a thread's messages when its channel changes to or from TranscriptChannel. The JavaScript package reached 1.8.2 on December 22. None of these release notes removes v3 event streaming. On the hosted side, LangSmith's changelog for December 7-14 deprecates the thread event streaming endpoints, which keep working for now. LangChain's pricing page still showed 'Free for new users until 12/31' on December 31, 2026, with Plus listed at $39 per seat a month.",
      source: "GitHub langchain-ai/langgraph releases 1.3.4 to 1.3.6 and langgraphjs releases, PyPI langgraph, changelog.langchain.com (section December 7-14, 2026), langchain.com/pricing (all fetched 2026-12-31)",
      date: "2026-12-22",
    },
    {
      description: "Version 1.3.3 starts retiring v3 event streaming (2026-12-12, vendor-primary). If your code calls stream_events or astream_events with version v3, you now get a warning. LangChain plans to remove both in LangGraph 1.4.0. The replacement is stream() or astream() with a stream_mode and version v2, and LangChain has published a migration guide. The same change applies to remote graphs, and the JavaScript package started the same move in 1.8.0. This feature only arrived in May 2026 with version 1.2. Code that already uses stream() with stream modes does not need to change.",
      source: "GitHub langchain-ai/langgraph release 1.3.3 and pull request #10137, docs.langchain.com/oss/python/migrate/event-streaming, langgraphjs releases (fetched 2026-12-14)",
      date: "2026-12-12",
    },
    {
      description: "LangSmith Managed Agents launched in beta (2026-12-09, vendor-primary). This is LangChain's new hosted way to run long-lived agents. It bundles Deep Agents, its open-source agent harness, with LangSmith Agent Server, memory, schedules and sandboxes. You describe the agent and LangChain runs it. If you want full control, LangChain's docs point you to running your own agent on Agent Server instead. To promote the launch, LangChain is giving new subscribers LangSmith Plus free through the end of 2026. After that the normal price is $39 per seat a month plus usage.",
      source: "langchain.com/blog/langsmith-managed-agents, docs.langchain.com/langsmith/python/managed-agents-overview, langchain.com/pricing (fetched 2026-12-14)",
      date: "2026-12-09",
    },
    {
      description: "LangGraph 1.3.0 needs Python 3.11 or later (2026-12-08, vendor-primary). Support for Python 3.10 is gone, so upgrade Python first if you are still on it. The release also makes message streaming faster. Versions 1.3.1 and 1.3.2 followed on December 10. Version 1.3.2 added early code for TranscriptChannel, a new way to store long message lists. Do not build on it yet: LangChain says it is beta, and runs fail with the Postgres and SQLite savers today.",
      source: "GitHub langchain-ai/langgraph releases 1.3.0 to 1.3.2, pull requests #10089 and #10097, PyPI langgraph (fetched 2026-12-14)",
      date: "2026-12-08",
    },
    {
      description: "LangChain raised $300 million at a $3 billion valuation (2026-11-13, vendor-primary). LangChain is the company behind LangGraph. Existing investor CapitalG led the Series C round, and GIC and DFJ Growth joined as new investors. For users, this means the company behind the framework has fresh money. LangGraph itself stays free under the MIT license, and the company earns money from LangSmith.",
      source: "langchain.com/blog/series-c (fetched 2026-12-14)",
      date: "2026-11-13",
    },
    {
      description: "CORRECTION (2026-11-05): from 2026-05-19 this page said DeltaChannel 'Beta gating expected through Q2 2026' (no vendor source) and listed the hosted tier as 'LangGraph Platform' 'From $39' per month. Vendor now: the docs say '`DeltaChannel` requires `langgraph>=1.2` and is currently in **beta**' (still true on 2026-12-14), and the $39 is LangSmith Plus at '$39 / seat per month' plus metered usage; LangChain's pricing page does not use the LangGraph Platform name.",
      source: "docs.langchain.com/oss/python/langgraph/pregel, langchain.com/pricing (vendor-primary)",
      date: "2026-11-05",
    },
    {
      description: "Hosting is priced per seat plus usage (checked 2026-11-05 and 2026-12-14, vendor-primary). The prices did not change, but LangChain's pricing page now calls the hosted runtime LangSmith Agent Server instead of LangSmith Deployment. It sells LangSmith Developer ($0, 1 seat, 'Up to 5k base traces / mo, then pay-as-you-go', no Agent Server), Plus ('$39 / seat per month', 10k base traces, '1 Small Agent Server included on serverless hosting at no charge', further servers metered in LangChain Standard Units at '$1.00 / LSU') and custom-priced Enterprise ('Self-hosted and hybrid deployment options'). Metered rates are 0.0675 LSU per vCPU-hour for runtime compute and 0.177 LSU per vCPU-hour for database compute, plus smaller memory charges. The old docs site langchain-ai.github.io/langgraph now redirects to docs.langchain.com.",
      source: "langchain.com/pricing, docs.langchain.com/langsmith/deployment (vendor-primary)",
      date: "2026-11-05",
    },
    {
      description: "DeltaChannel default changed, still beta (2026-10-26, vendor-primary): langgraph 1.2.18 release notes: '`DeltaChannel` now takes a full snapshot every 100 updates instead of 1000: faster reads on long threads, more storage. Pass `snapshot_frequency=1000` to keep the old behavior.' So the May benchmark (5.3 GB down to 129 MB at 200 turns) does not describe the new default. Other 1.2.x work since May: v3 streaming support in RemoteGraph (1.2.3, now being retired), response_schema on interrupt() (1.2.12), prune on PostgresSaver (1.2.16), and in 1.2.20 (2026-11-05) a separate id for each interrupt() plus 'a strict resume mode that refuses stale interrupt answers' -- relevant to the interrupt-resume issue below. Version 1.2.20 was the latest on 2026-11-05; five more 1.2 releases followed before 1.3.0.",
      source: "GitHub releases (github.com/langchain-ai/langgraph/releases), PyPI langgraph, docs.langchain.com (vendor-primary)",
      date: "2026-10-26",
    },
    {
      description: "PRODUCT (2026-05-12): **LangGraph v1.2 shipped DeltaChannel beta** -- an alternative checkpointing primitive that stores **incremental state deltas** per node execution instead of full-state snapshots. LangChain published a 200-turn coding-agent benchmark showing **~41x storage reduction** vs the default full-state checkpointer, with no observed change in graph-resume fidelity. Material because (a) long-horizon agentic graphs (multi-hour research agents, coding agents on big codebases) had previously been blocked by checkpoint storage costs at production scale, (b) hosted users (now on LangSmith Agent Server) hit storage caps fastest, so this directly impacts hosted-pricing economics, (c) DeltaChannel is opt-in -- existing graphs keep their current checkpoint behavior until you explicitly switch. Still beta as of 2026-12-14, and the default snapshot frequency changed in 1.2.18 -- see the newer entries above.",
      source: "LangChain blog (langchain.com/blog/delta-channels-evolving-agent-runtime)",
      date: "2026-05-12",
    },
    {
      description: "State schema changes between versions occasionally break checkpointed graphs -- migrations require careful handling in production",
      source: "GitHub Issues",
      date: "2026-03",
    },
    {
      description: "Human-in-the-loop interrupts can hang if the UI layer fails to resume the graph -- requires out-of-band state cleanup",
      source: "LangChain forum",
      date: "2026-02",
    },
  ],
  bestFor: "Developers building complex, stateful, or human-in-the-loop agent workflows where the logic is genuinely a graph -- loops, branches, approvals, retries. Also the right pick for teams already on LangChain who want serious production tracing and evaluation.",
  notFor: "Anyone whose workflow is linear (CrewAI is simpler), anyone who doesn't want LangChain in their stack, or anyone looking for a personal agent (OpenClaw/Hermes) or an orchestrator for existing agents (Paperclip).",
  verdict: "LangGraph is the serious choice for teams that have outgrown simple step-by-step agent frameworks and need real control over how an agent moves between tasks. The graph model fits the job, the tracing in LangSmith is best-in-class, and the hosted option is mature. The company behind it is also well funded after a $300 million round in November 2026. The cost is complexity: you will write more code and learn more concepts than with CrewAI, and half the time that is not worth it. Expect some upkeep too, since version 1.3 drops Python 3.10 and starts retiring a streaming feature that was only seven months old. But when your workflow really is a graph with loops and human approvals, nothing else in the category does the job as well.",

  lastReviewedDate: "2026-12-31",
  dataSources: [
    { name: "LangSmith Cloud changelog (newest section: December 7-14, 2026)", url: "https://changelog.langchain.com/", dateAccessed: "2026-12-31" },
    { name: "LangSmith plans and pricing", url: "https://www.langchain.com/pricing", dateAccessed: "2026-12-31" },
    { name: "LangGraph pull request #10137: retire v3 event streaming", url: "https://github.com/langchain-ai/langgraph/pull/10137", dateAccessed: "2026-12-14" },
    { name: "LangChain docs: Move from event streaming to stream()", url: "https://docs.langchain.com/oss/python/migrate/event-streaming", dateAccessed: "2026-12-31" },
    { name: "LangGraph pull request #10089: TranscriptChannel (beta)", url: "https://github.com/langchain-ai/langgraph/pull/10089", dateAccessed: "2026-12-14" },
    { name: "LangGraph pull request #10097: TranscriptChannel limits", url: "https://github.com/langchain-ai/langgraph/pull/10097", dateAccessed: "2026-12-14" },
    { name: "GitHub releases langchain-ai/langgraphjs (1.8.0 to 1.8.2)", url: "https://api.github.com/repos/langchain-ai/langgraphjs/releases", dateAccessed: "2026-12-31" },
    { name: "LangChain blog: LangSmith Managed Agents (2026-12-09)", url: "https://www.langchain.com/blog/langsmith-managed-agents", dateAccessed: "2026-12-14" },
    { name: "LangSmith Managed Agents docs (beta status)", url: "https://docs.langchain.com/langsmith/python/managed-agents-overview", dateAccessed: "2026-12-31" },
    { name: "LangChain blog: Series C (2026-11-13)", url: "https://www.langchain.com/blog/series-c", dateAccessed: "2026-12-14" },
    { name: "LangSmith Deployment docs", url: "https://docs.langchain.com/langsmith/deployment", dateAccessed: "2026-12-14" },
    { name: "LangGraph Pregel docs (DeltaChannel beta status)", url: "https://docs.langchain.com/oss/python/langgraph/pregel", dateAccessed: "2026-12-31" },
    { name: "LangChain open-source changelog", url: "https://docs.langchain.com/oss/python/releases/changelog", dateAccessed: "2026-12-31" },
    { name: "GitHub releases langchain-ai/langgraph (1.2.18 to 1.3.6)", url: "https://api.github.com/repos/langchain-ai/langgraph/releases", dateAccessed: "2026-12-31" },
    { name: "PyPI langgraph JSON (1.3.6, 2026-12-22)", url: "https://pypi.org/pypi/langgraph/json", dateAccessed: "2026-12-31" },
    { name: "LangChain blog: Delta Channels (2026-05-12)", url: "https://www.langchain.com/blog/delta-channels-evolving-agent-runtime", dateAccessed: "2026-11-05" },
    { name: "LangGraph official site", url: "https://www.langchain.com/langgraph", dateAccessed: "2026-12-31" },
    { name: "GitHub langchain-ai/langgraph", url: "https://github.com/langchain-ai/langgraph", dateAccessed: "2026-11-05" },
    { name: "LangGraph documentation (old URL; redirects to docs.langchain.com)", url: "https://langchain-ai.github.io/langgraph/", dateAccessed: "2026-11-05" },
  ],
  affiliateUrl: "https://www.langchain.com/langgraph",
  status: "active",
  metaTitle: "LangGraph Review (Dec 2026): Version 1.3, Pricing, Pros, Cons",
  metaDescription: "LangGraph review: free graph-based framework for AI agents with loops and human approvals. What 1.3.6 changes, $39/seat hosting, and when to pick CrewAI.",
};
