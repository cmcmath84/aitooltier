import { ToolReview } from "@/lib/types";

export const diffusiongemma: ToolReview = {
  slug: "diffusiongemma",
  name: "DiffusionGemma (Google)",
  tagline: "Google DeepMind's experimental open-weights text-diffusion model, released June 10, 2026. It is a 26B mixture-of-experts model (3.8B active) under Apache 2.0 that writes 256-token blocks in parallel for up to 4x faster output. Re-checked Dec 31, 2026: still one experimental checkpoint, with no successor more than six months after launch.",
  category: "ai-local-models",
  url: "https://blog.google/innovation-and-ai/technology/developers-tools/diffusion-gemma-faster-text-generation/",

  scores: {
    easeOfUse: 6,
    outputQuality: 6.5,
    value: 9,
    features: 6,
    overall: 6.8,
  },

  hasFreeTier: true,
  pricing: [
    {
      plan: "Self-hosted (open weights)",
      price: "$0",
      features: [
        "Apache 2.0 license -- commercial use permitted",
        "Weights on Hugging Face (google/diffusiongemma-26B-A4B-it, ungated); NVIDIA NIM; Gemini Enterprise Agent Platform Model Garden",
        "~18GB VRAM quantized -- runs on RTX 5090-class consumer hardware (700+ tok/s)",
        "Served with MLX, vLLM, and Hugging Face Transformers",
        "Text and image input, up to 256K tokens of context, 256-token generation canvas",
      ],
    },
  ],

  pros: [
    "Text diffusion instead of autoregression: generates 256-token blocks in parallel with bidirectional attention -- up to 4x faster generation, 1,000+ tok/s on a single H100, 700+ tok/s on RTX 5090",
    "First open-weights text-diffusion model from a frontier lab at useful scale (26B MoE, 3.8B active) -- until now diffusion LLMs were research demos or closed previews",
    "Apache 2.0 with day-one ecosystem support (Hugging Face Transformers, NVIDIA NIM, vLLM, MLX) -- you can actually deploy it, not just read the paper",
    "Latency profile is ideal for interactive local use: autocomplete, draft generation, agent inner-loops where tokens-per-second matters more than peak quality",
  ],
  cons: [
    "Quality trails Gemma 4 on standard benchmarks -- the model card shows GPQA Diamond 73.2% vs 82.3% and LiveCodeBench v6 69.1% vs 77.1% for Gemma 4 26B A4B; Google positions it as a speed play, not a flagship, so don't swap it into quality-sensitive pipelines",
    "Speedup is hardware-dependent: much weaker on Apple Silicon unified memory, and the parallel-decode advantage shrinks at high-QPS server batch sizes",
    "Experimental release -- diffusion text models have different failure modes (block-level incoherence) and far less community tuning lore than autoregressive Gemma",
    "No Gemini API tier -- Google lists self-hosting, NVIDIA NIM or Model Garden, so casual users have no easy way to try it -- and six months on there has been no second checkpoint or stable (non-experimental) release",
  ],
  knownIssues: [
    {
      description: "Status check, December 31, 2026: Google ended 2026 with one DiffusionGemma checkpoint. The Hugging Face repository google/diffusiongemma-26B-A4B-it was last changed on November 16, 2026. It is still ungated and under Apache 2.0. Google's Gemma releases page lists MedGemma 2 on December 3 and EmbeddingGemma for Biomedicine on December 17, but no new DiffusionGemma. Google's launch post still calls the model experimental and still says llama.cpp support is 'arriving soon'. Correction: an earlier note here dated Gemma 4 12B Unified to October 6. Google's releases page dates it June 3, 2026, a week before DiffusionGemma launched.",
      source: "Hugging Face model API and commit history (huggingface.co/api/models/google/diffusiongemma-26B-A4B-it), Gemma releases page (ai.google.dev/gemma/docs/releases, newest entry December 17, 2026), Google blog launch post (dateModified 2026-06-20) -- fetched 2026-12-31",
      date: "2026-12-17",
    },
    {
      description: "Status check: no new release (last repository change 2026-11-16). Google's Hugging Face org still has one DiffusionGemma repository, google/diffusiongemma-26B-A4B-it. Its only change since July was a banner fix on November 16, 2026. The model is still labelled experimental and the licence is still Apache 2.0. Google's Gemma releases page lists newer Gemma family models, including EmbeddingGemma 2 on October 6 and CellGemma on December 1, but no second DiffusionGemma. (Corrected 2026-12-31: this note also dated Gemma 4 12B Unified to October 6. Google's releases page lists it under June 3, 2026.) The launch post still says official llama.cpp support is 'arriving soon', and we found no Google page confirming it has arrived. Benchmarks, speeds and hardware needs on this page are unchanged",
      source: "Hugging Face model API, commit history and model card (huggingface.co/google/diffusiongemma-26B-A4B-it), Gemma releases page (ai.google.dev/gemma/docs/releases), Google blog launch post, all fetched 2026-12-17",
      date: "2026-11-16",
    },
    {
      description: "STATUS CHECK + CORRECTION (2026-11-11): Google's Hugging Face org still lists exactly one DiffusionGemma repository, google/diffusiongemma-26B-A4B-it (created 2026-06-09, last modified 2026-07-15); nothing newer has been published and the model is still labelled experimental. Licence re-verified as Apache 2.0 on both the model card and Google's launch post. Corrections against vendor pages: (1) the launch post names **MLX, vLLM and Hugging Face Transformers** as serving options -- llama.cpp, which this page listed, is described there only as 'arriving soon' (corrected 2026-12-17; the first version of this note wrongly said it was not mentioned); (2) the cloud option is 'Gemini Enterprise Agent Platform Model Garden'; (3) the model card lists **Text and Image** as supported modalities and a context length of up to 256K tokens, which this page omitted; (4) the model card gives 25.2B total parameters (marketed as 26B) with 3.8B active. The Hacker News points figure in the launch entry is not a vendor fact and should not be relied on",
      source: "Hugging Face model card and API (huggingface.co/google/diffusiongemma-26B-A4B-it), Google blog launch post, both fetched 2026-11-11",
      date: "2026-11-11",
    },
    {
      description: "LAUNCH (2026-06-10): DiffusionGemma released as an experimental open model. 26B-total / 3.8B-active MoE, Apache 2.0, text-diffusion architecture generating 256-token blocks in parallel with bidirectional attention. Vendor-claimed speeds: up to 4x faster than comparable autoregressive models, 1,000+ tok/s on H100, 700+ tok/s on RTX 5090, ~18GB VRAM quantized. Availability: Hugging Face weights, NVIDIA NIM, Gemini Enterprise Agent Platform Model Garden; MLX / vLLM / Hugging Face Transformers support at launch. Google's own caveats: trails Gemma 4 on quality benchmarks; speed advantage weaker on Apple Silicon and in high-QPS serving. Front-page Hacker News reception (226 points) on launch day",
      source: "Google blog (blog.google/innovation-and-ai/technology/developers-tools/diffusion-gemma-faster-text-generation/), Google developers blog (developers.googleblog.com/en/diffusiongemma-the-developer-guide/), NVIDIA blog (RTX AI Garage)",
      date: "2026-06-10",
    },
  ],
  bestFor: "Developers who need fast local text generation -- autocomplete, drafting, high-volume agent inner-loops -- on a single GPU, and researchers who want a production-grade open diffusion LLM to build on.",
  notFor: "Quality-first workloads (use Gemma 4 or a frontier API model), Mac-only setups (the speedup mostly evaporates on Apple Silicon), or anyone wanting a hosted try-before-you-deploy API -- there isn't one yet.",
  verdict: "DiffusionGemma is the most interesting open-weights release of June 2026 not because it's the best model -- Google openly says Gemma 4 beats it on quality -- but because it's the first serious, deployable text-diffusion LLM from a frontier lab. The 4x generation-speed claim holds on the right hardware (H100/RTX-class GPUs), which makes it a genuine option for latency-sensitive local work like autocomplete and agent inner-loops. Treat it as a speed specialist and an architecture preview: if diffusion decoding keeps scaling, this is what the next generation of local models may look like. For now, pair it with a quality model rather than replacing one.",

  lastReviewedDate: "2026-12-31",
  dataSources: [
    { name: "Hugging Face API: google/diffusiongemma-26B-A4B-it (lastModified 2026-11-16, ungated, Apache 2.0)", url: "https://huggingface.co/api/models/google/diffusiongemma-26B-A4B-it", dateAccessed: "2026-12-31" },
    { name: "Hugging Face API: google/diffusiongemma-26B-A4B-it commit history (last change still 2026-11-16)", url: "https://huggingface.co/api/models/google/diffusiongemma-26B-A4B-it/commits/main", dateAccessed: "2026-12-31" },
    { name: "Hugging Face API: google org search for diffusion models (still one DiffusionGemma repository)", url: "https://huggingface.co/api/models?author=google&search=diffusion&limit=50", dateAccessed: "2026-12-31" },
    { name: "Google AI for Developers: Gemma model releases (newest entry December 17, 2026; no new DiffusionGemma)", url: "https://ai.google.dev/gemma/docs/releases", dateAccessed: "2026-12-31" },
    { name: "Hugging Face model card source: google/diffusiongemma-26B-A4B-it README", url: "https://huggingface.co/google/diffusiongemma-26B-A4B-it/raw/main/README.md", dateAccessed: "2026-12-31" },
    { name: "Google blog: DiffusionGemma launch post (re-read 2026-12-31; still experimental, llama.cpp still 'arriving soon')", url: "https://blog.google/innovation-and-ai/technology/developers-tools/diffusion-gemma-faster-text-generation/", dateAccessed: "2026-12-31" },
    { name: "Hugging Face API: google/diffusiongemma-26B-A4B-it commit history (last change 2026-11-16)", url: "https://huggingface.co/api/models/google/diffusiongemma-26B-A4B-it/commits/main", dateAccessed: "2026-12-17" },
    { name: "Hugging Face API: google org search for diffusion models (one DiffusionGemma repository)", url: "https://huggingface.co/api/models?author=google&search=diffusion&limit=50", dateAccessed: "2026-12-17" },
    { name: "Google AI for Developers: Gemma model releases (no new DiffusionGemma listed)", url: "https://ai.google.dev/gemma/docs/releases", dateAccessed: "2026-12-17" },
    { name: "Hugging Face model card: google/diffusiongemma-26B-A4B-it", url: "https://huggingface.co/google/diffusiongemma-26B-A4B-it", dateAccessed: "2026-12-17" },
    { name: "Hugging Face API: google org model listing (no newer DiffusionGemma checkpoints)", url: "https://huggingface.co/api/models?author=google&sort=createdAt&direction=-1&limit=40", dateAccessed: "2026-11-11" },
    { name: "Google blog: DiffusionGemma -- faster text generation (2026-06-10)", url: "https://blog.google/innovation-and-ai/technology/developers-tools/diffusion-gemma-faster-text-generation/", dateAccessed: "2026-12-17" },
    { name: "Google developers blog: DiffusionGemma developer guide", url: "https://developers.googleblog.com/en/diffusiongemma-the-developer-guide/", dateAccessed: "2026-06-10" },
    { name: "NVIDIA blog: RTX AI Garage -- local Gemma Diffusion", url: "https://blogs.nvidia.com/blog/rtx-ai-garage-local-gemma-diffusion/", dateAccessed: "2026-06-10" },
    { name: "MarkTechPost: DiffusionGemma analysis", url: "https://www.marktechpost.com/2026/06/10/google-ai-releases-diffusiongemma-a-26b-moe-open-model-using-text-diffusion-for-up-to-4x-faster-generation/", dateAccessed: "2026-06-10" },
  ],
  affiliateUrl: "https://huggingface.co/google",
  status: "active",
  systemRequirements: [
    {
      variant: "DiffusionGemma 26B MoE (3.8B active)",
      min: "~18 GB VRAM quantized (RTX 4090/5090 tier)",
      max: "1x H100 for 1,000+ tok/s full-speed decode",
      notes: "Speedup is strongest on dedicated-VRAM NVIDIA GPUs; Apple Silicon unified memory sees much smaller gains.",
    },
  ],
  metaTitle: "DiffusionGemma Review 2026: Google's Open Text-Diffusion Model",
  metaDescription: "DiffusionGemma review. Google's experimental open text-diffusion model: 26B MoE, Apache 2.0, 1,000+ tok/s on H100, ~18GB VRAM. Still experimental, Dec 2026.",
};
