import { ToolReview } from "@/lib/types";

export const microsoftAgentFramework: ToolReview = {
  slug: "microsoft-agent-framework",
  name: "Microsoft Agent Framework",
  tagline: "**Python releases restarted on December 8, 2026, three weeks after two malicious releases stole credentials. The newest is 1.29.0, but the security notice still says to pin 1.26.0, so read it before you upgrade.** Microsoft's free, MIT-licensed toolkit for building AI agents in Python and .NET, with a Go version in public preview.",
  category: "ai-agent-orchestration",
  url: "https://github.com/microsoft/agent-framework",

  scores: {
    easeOfUse: 6,
    outputQuality: 8.5,
    value: 10,
    features: 9,
    overall: 8.4,
  },

  hasFreeTier: true,
  pricing: [
    {
      plan: "Open Source (MIT)",
      price: "$0",
      features: [
        "MIT license on the full framework",
        "Microsoft's security notice, last edited 2026-12-03, still says to pin agent-framework==1.26.0 in Python. Releases 1.27.0 to 1.29.0 are on PyPI as of 2026-12-24",
        "pip install with an exact version, such as agent-framework==1.29.0 (Python 3.11 or later) / dotnet add package Microsoft.Agents.AI (.NET) / go get github.com/microsoft/agent-framework-go (Go, public preview)",
        "Source available at github.com/microsoft/agent-framework (Go SDK at github.com/microsoft/agent-framework-go)",
        "No vendor lock-in",
      ],
    },
    {
      plan: "Implied cloud costs (LLM providers + Foundry)",
      price: "Varies",
      period: "usage",
      features: [
        "You pay for whatever model and infra you plug in",
        "Native connectors: Foundry, Foundry Local, Azure OpenAI, OpenAI, Anthropic Claude, Amazon Bedrock, Google Gemini, Mistral, Ollama, GitHub Copilot (plus an alpha NVIDIA NIM embedding client)",
        "Memory backends: Foundry, Mem0, Redis, Neo4j, Azure Cosmos DB",
        "Typical production cost: model API calls + memory store fees",
      ],
    },
  ],

  pros: [
    "First-class .NET support is the wedge -- CrewAI and LangGraph are Python-only, so Fortune 500 shops with .NET-heavy stacks (finance, insurance, healthcare, manufacturing) can finally pick an agent framework without forking the team into a Python island",
    "Merges Semantic Kernel's enterprise foundations (service connectors, plugins, telemetry, compliance hooks) with AutoGen's multi-agent patterns (group chat, Magentic-One, handoff) into a single SDK -- no more picking sides between the two former Microsoft frameworks",
    "Native MCP + A2A protocol support, broad connector support (OpenAI, Claude, Bedrock, Gemini, Mistral, Ollama alongside Azure-native endpoints), and real memory-backend options (Foundry, Mem0, Redis, Neo4j, Cosmos DB) mean you can build real multi-agent systems without gluing 4 libraries together",
    "MIT licensed and generally available since 2026-04-03. In April 2026 Microsoft promised at least one year of support for Semantic Kernel, which helps teams plan a move",
    "The Durable Task extension is now generally available for .NET and Python (Microsoft post, 2026-12-01). It saves an agent's progress so a retry does not run the same turn twice",
  ],
  cons: [
    "Trust took a hit in November 2026. Attackers published two credential-stealing Python releases, and Microsoft took the code repository offline for a time. Python releases restarted on 2026-12-08, but the security notice has not been edited since 2026-12-03 and still says to pin 1.26.0",
    "Most enterprise-flavored of the open agent frameworks -- which means more surface area and more configuration than CrewAI's opinionated role-based approach. Smaller teams or prototypes may prefer CrewAI for faster onboarding",
    "Younger than LangGraph and CrewAI. The GitHub star count reads 486 as of 2026-12-24, down from roughly 14.5K on 2026-11-02, after the repository was taken offline and reopened. The third-party skill ecosystem and Stack Overflow / blog-post coverage are still thinner than for the older frameworks",
    "Multiple language SDKs (Python + .NET, now plus a Go preview) means feature parity is a moving target -- Microsoft's own docs say Go does not implement declarative agents, CodeAct, or functional workflows, and the 2026-09-24 devblog tells readers not to assume Python/.NET parity",
    "Almost every release brings breaking changes. .NET 1.29.0 (2026-12-08) lists 15 and removed the .NET 8 and .NET 9 builds. Python 1.27.0 (2026-12-08) lists seven, and Python 1.25.0 (2026-11-07) dropped Python 3.10. Pin versions and read the changelog before upgrading",
    "Microsoft's incentives favor Azure Foundry deployment paths. You can run it entirely vendor-neutral, but the documentation and examples lean Azure-first in ways CrewAI and LangGraph do not",
  ],
  knownIssues: [
    {
      description: "Releases restarted after the attack. Microsoft published Python 1.27.0 and .NET 1.29.0 on December 8, 2026, the first releases since the malicious packages. Python 1.28.0 followed on December 15 and 1.29.0 on December 18, and PyPI lists 1.29.0 as the latest version. Python 1.27.0 has seven breaking changes, and several tighten security defaults. .NET 1.29.0 adds .NET 11, removes the .NET 8 and .NET 9 builds, and swaps the GitHub Copilot integration for one built on the Microsoft Copilot SDK. The Go preview reached v0.4.0 on December 10. Microsoft's security notice was last edited on December 3. It still says to pin 1.26.0 and that issues and pull requests are disabled. GitHub showed both turned on again on December 24.",
      source: "GitHub releases API: microsoft/agent-framework and microsoft/agent-framework-go; GitHub API repository data; PyPI JSON for agent-framework; Microsoft Agent Framework devblog: repository update (dateModified 2026-12-03), all fetched 2026-12-24",
      date: "2026-12-08",
    },
    {
      description: "Microsoft reopened the code repository after the attack. Microsoft had taken the GitHub repository offline as a precaution. The code is public again, but issues and pull requests are still turned off. Microsoft's note first gave the reopening date as '11/30/2027'. It now reads 11/30/2026. Microsoft says the bad code was in the published packages and never in the repository. It also says the project 'has not been discontinued'. GitHub showed 129 stars on December 3, 2026, compared with about 14.5K a month earlier.",
      source: "Microsoft Agent Framework devblog: Microsoft Agent Framework repository update (published 2026-11-25, updated 2026-12-02); GitHub API microsoft/agent-framework (fetched 2026-12-03)",
      date: "2026-12-02",
    },
    {
      description: "Two malicious Python releases stole credentials. On November 17, 2026, versions 1.26.1 and 1.26.2 of the agent-framework package were uploaded to PyPI without permission. The bad code ran every time Python started, even if your app never used the package. Both versions have been removed. Version 1.26.0 and earlier, the .NET packages, Semantic Kernel and the other Agent Framework Python packages are not affected. If you installed either version, Microsoft says to treat that machine as compromised. Replace every credential it could reach, rebuild it from a clean image, and check your logs from November 17 onward. Everyone else should pin agent-framework==1.26.0.",
      source: "Microsoft Agent Framework devblog: Microsoft Agent Framework repository update (2026-11-25); OSV advisory MAL-2026-20101 / PYSEC-2026-4388; PyPI JSON for agent-framework (fetched 2026-12-03)",
      date: "2026-11-17",
    },
    {
      description: "November releases before the attack. Python 1.26.0 (November 13) needs Copilot CLI 1.0.85 or later for its GitHub Copilot package, and it plans to remove the old experimental memory classes after December 31, 2026. Their replacement does not move your existing memory files. Python 1.25.0 (November 7) dropped Python 3.10. .NET 1.28.0 (November 6) changed A2A hosting and requires an allowlist of hosts for web requests in declarative workflows. The Go preview reached v0.3.1 on November 13. No newer Python or .NET release was listed on December 3.",
      source: "GitHub releases API: microsoft/agent-framework and microsoft/agent-framework-go (fetched 2026-12-03)",
      date: "2026-11-13",
    },
    {
      description: "RELEASES 2026-10-30 (GitHub releases API): python-1.24.0 and dotnet-1.27.0. Python 1.24.0 makes Python 3.11 the supported baseline ('Python 3.11 or later is now the supported baseline'; 3.10 installs still allowed this release but the next release removes them) and warns that the beta RedisContextProvider rejects the legacy raw-scope index schema, so old Redis context indexes must be deleted and re-ingested. It also adds experimental agent-triggered in-run compaction and skill unloading. .NET 1.27.0 is a [BREAKING] AgentServer dependency update: Foundry-hosted apps must switch from builder.Services.AddFoundryResponses(...) to builder.AddFoundryResponses(...), and local durable response state moves to responses/partitions-v1 with no migration for old files",
      source: "GitHub releases: microsoft/agent-framework python-1.24.0 and dotnet-1.27.0 (2026-10-30)",
      date: "2026-10-30",
    },
    {
      description: "MCP 2.x BREAKING CHANGE in python-1.23.0 (2026-10-22): '[BREAKING] Add the MCP 2.x compatibility foundation and migrate MCP transports, errors, schemas, and lifecycle handling'. The same release requires an explicit AG-UI authorization scope or single-user declaration for endpoint registration, and renames the Docker shell extra_run_args to unsafe_extra_run_args. Anyone upgrading from an April-era 1.0.x install should expect code changes",
      source: "GitHub releases: microsoft/agent-framework python-1.23.0",
      date: "2026-10-22",
    },
    {
      description: "GO SDK IN PUBLIC PREVIEW: Microsoft Learn now states 'Agent Framework for Go is in public preview and requires Go 1.26 or later. Declarative agents, CodeAct, and functional workflows aren't implemented in Go.' The microsoft/agent-framework-go repo (MIT) has shipped prerelease tags v0.1.0 (2026-09-01) through v0.2.1 (2026-10-27). Treat Go as preview-tier, not production",
      source: "Microsoft Learn: Agent Framework overview (ms.date 2026-10-23); GitHub releases API microsoft/agent-framework-go",
      date: "2026-10-27",
    },
    {
      description: "Feature additions since GA: a 'Harness Agent' (Learn: 'An opinionated agent with batteries-included capabilities for long, multi-step tasks' -- planning and todo tracking, context compaction, file access and memory, tool approval, observability), agent and workflow channels for OpenAI Responses, Telegram, A2A and MCP (devblog 2026-08-26), the Agent Harness production guide (2026-08-27), native Azure Cosmos DB memory (2026-09-04), AG-UI integration (Python stable, .NET hosting still in preview; devblog 2026-09-24), and a python-github-copilot 1.0.0 package (2026-07-23)",
      source: "Microsoft Agent Framework devblog RSS; Microsoft Learn overview; GitHub releases",
      date: "2026-09-24",
    },
    {
      description: "Migration from Semantic Kernel or AutoGen is not automatic -- the merge into Agent Framework means existing code needs rework, though Microsoft provides migration guides. Semantic Kernel gets at least 1 year of continued support to bridge the transition",
      source: "Microsoft DevBlogs: Agent Framework v1.0",
      date: "2026-04",
    },
    {
      description: "Feature-parity gaps between SDKs persist: the 2026-09-24 devblog says Python and .NET 'capabilities are not identical -- use the language-specific examples rather than assuming feature parity', and .NET AG-UI hosting remains in preview while the Python package is stable. Some advanced patterns ship to Python first",
      source: "Microsoft Agent Framework devblog 2026-09-24, Microsoft Learn docs",
      date: "2026-09-24",
    },
  ],
  bestFor: "Enterprise developers on .NET or mixed Python + .NET stacks who want an MIT-licensed agent orchestration framework with real enterprise credibility. Also good for Azure Foundry customers who want first-class native integration. Teams migrating from Semantic Kernel or AutoGen should plan the move, but pin exact versions and read Microsoft's security notice before moving past Python 1.26.0.",
  notFor: "Teams that install Python packages without pinning versions. Solo developers or small teams with a Python-only stack where CrewAI's opinionated role-based approach and faster onboarding are better fits. Also not ideal if you are deeply committed to LangChain-native graph-based orchestration -- LangGraph has tighter integration there. Go shops should treat the Go SDK as a preview, not a production dependency.",
  verdict: "Microsoft Agent Framework is the strongest choice for companies that build agents in .NET, and the .NET packages were not touched by the November attack. It joins Semantic Kernel and AutoGen into one free, MIT-licensed toolkit with connectors for most model providers. Python teams should be careful for now. On November 17, 2026, attackers published two Python releases that stole credentials. Microsoft removed them, reopened the code repository and began shipping again on December 8. Python 1.29.0 is the newest release as of December 24, 2026. Microsoft's security notice still tells users to pin 1.26.0 and has not been edited since December 3, so pin an exact version and upgrade with care. Frequent breaking changes are the other cost. CrewAI and LangGraph are often faster to adopt for Python teams.",

  lastReviewedDate: "2026-12-24",
  dataSources: [
    { name: "GitHub API: microsoft/agent-framework repository data (486 stars; issues and pull requests enabled)", url: "https://api.github.com/repos/microsoft/agent-framework", dateAccessed: "2026-12-24" },
    { name: "Microsoft Agent Framework devblog: repository update and security notice (2026-11-25, last edited 2026-12-03; still says to pin 1.26.0)", url: "https://devblogs.microsoft.com/agent-framework/microsoft-agent-framework-repository-update/", dateAccessed: "2026-12-24" },
    { name: "OSV advisory MAL-2026-20101: malicious code in agent-framework (PyPI)", url: "https://api.osv.dev/v1/vulns/MAL-2026-20101", dateAccessed: "2026-12-03" },
    { name: "PyPI: agent-framework package data (latest 1.29.0, uploaded 2026-12-18)", url: "https://pypi.org/pypi/agent-framework/json", dateAccessed: "2026-12-24" },
    { name: "Microsoft Agent Framework devblog: Durable Task extension GA design (2026-12-01)", url: "https://devblogs.microsoft.com/agent-framework/engineering-durable-ai-agents-for-production-design-decisions-behind-ga/", dateAccessed: "2026-12-03" },
    { name: "Microsoft DevBlogs: Agent Framework v1.0 GA", url: "https://devblogs.microsoft.com/agent-framework/microsoft-agent-framework-version-1-0/", dateAccessed: "2026-11-02" },
    { name: "GitHub: microsoft/agent-framework", url: "https://github.com/microsoft/agent-framework", dateAccessed: "2026-04-17" },
    { name: "GitHub releases API: microsoft/agent-framework (python-1.29.0 on 2026-12-18, dotnet-1.29.0 on 2026-12-08)", url: "https://api.github.com/repos/microsoft/agent-framework/releases?per_page=30", dateAccessed: "2026-12-24" },
    { name: "GitHub releases API: microsoft/agent-framework-go (v0.1.0-v0.4.0 prereleases)", url: "https://api.github.com/repos/microsoft/agent-framework-go/releases?per_page=10", dateAccessed: "2026-12-24" },
    { name: "Microsoft Learn: Agent Framework overview", url: "https://learn.microsoft.com/en-us/agent-framework/overview/", dateAccessed: "2026-12-24" },
    { name: "Microsoft Agent Framework devblog: Interactive experiences, memory, and resilient execution (2026-09-24)", url: "https://devblogs.microsoft.com/agent-framework/interactive-experiences-memory-and-resilient-execution/", dateAccessed: "2026-11-02" },
    { name: "Microsoft Agent Framework devblog: Agent Harness (2026-08-27)", url: "https://devblogs.microsoft.com/agent-framework/agent-harness-making-your-claw-production-ready/", dateAccessed: "2026-11-02" },
    { name: "Microsoft Agent Framework devblog RSS", url: "https://devblogs.microsoft.com/agent-framework/feed/", dateAccessed: "2026-12-24" },
    { name: "Visual Studio Magazine: MAF 1.0 coverage", url: "https://visualstudiomagazine.com/articles/2026/04/06/microsoft-ships-production-ready-agent-framework-1-0-for-net-and-python.aspx", dateAccessed: "2026-04-17" },
  ],
  affiliateUrl: "https://github.com/microsoft/agent-framework",
  status: "active",
  metaTitle: "Microsoft Agent Framework Review 2026: Releases Resume",
  metaDescription: "Microsoft Agent Framework review. Python releases resumed Dec 8, 2026 after the Nov 17 malicious packages. Newest: 1.29.0. Free MIT toolkit for Python and .NET.",
};
