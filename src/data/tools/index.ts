import { ToolReview } from "@/lib/types";

// AI Image Generators
import { midjourney } from "./midjourney";
import { dalle } from "./dalle";
import { stableDiffusion } from "./stable-diffusion";
import { leonardoAi } from "./leonardo-ai";
import { adobeFirefly } from "./adobe-firefly";
import { ideogram } from "./ideogram";
import { flux } from "./flux";
import { kreaAi } from "./krea-ai";
import { nightcafe } from "./nightcafe";
import { nanoBanana } from "./nano-banana";
import { maiImage2 } from "./mai-image-2";
import { museImage } from "./muse-image";

// AI LLMs & Models
import { claude } from "./claude";
import { claudeMythos } from "./claude-mythos";
import { gemini } from "./gemini";
import { grok } from "./grok";
import { museSpark } from "./muse-spark";
import { gptRosalind } from "./gpt-rosalind";
import { gptCyber } from "./gpt-cyber";
import { gptAda } from "./gpt-ada";
import { maiThinking1 } from "./mai-thinking-1";

// Local & Open-Weight LLMs
import { llama } from "./llama";
import { mistral } from "./mistral";
import { deepseek } from "./deepseek";
import { gemma } from "./gemma";
import { diffusiongemma } from "./diffusiongemma";
import { qwen } from "./qwen";
import { glm } from "./glm";
import { kimi } from "./kimi";
import { nemotron } from "./nemotron";
import { minimax } from "./minimax";
import { falcon } from "./falcon";
import { gptOss } from "./gpt-oss";
import { granite } from "./granite";
import { arceeTrinity } from "./arcee-trinity";
import { olmo } from "./olmo";
import { jamba } from "./jamba";
import { stepfun } from "./stepfun";
import { commandA } from "./command-a";
import { hunyuan3 } from "./hunyuan-3";
import { mimo } from "./mimo";
import { longcat } from "./longcat";
import { inkling } from "./inkling";
import { bonsai27b } from "./bonsai-27b";

// AI Writing Tools
import { jasper } from "./jasper";
import { copyAi } from "./copy-ai";
import { grammarly } from "./grammarly";
import { writesonic } from "./writesonic";
import { quillbot } from "./quillbot";
import { wordtune } from "./wordtune";
import { sudowrite } from "./sudowrite";
import { tailor } from "./tailor";

// AI Video Generators
import { runway } from "./runway";
import { pika } from "./pika";
import { sora } from "./sora";
import { heygen } from "./heygen";
import { klingAi } from "./kling-ai";
import { veo } from "./veo";
import { genie } from "./genie";
import { luma } from "./luma";
import { captionsAi } from "./captions-ai";
import { opusClip } from "./opus-clip";
import { invideoAi } from "./invideo-ai";
import { pictory } from "./pictory";
import { seedance } from "./seedance";

// AI Code Assistants
import { githubCopilot } from "./github-copilot";
import { cursor } from "./cursor";
import { windsurf } from "./windsurf";
import { tabnine } from "./tabnine";
import { claudeCode } from "./claude-code";
import { lovable } from "./lovable";
import { devin } from "./devin";
import { replit } from "./replit";
import { codex } from "./codex";
import { antigravity } from "./antigravity";
import { codestral } from "./codestral";
import { robloxAssistant } from "./roblox-assistant";

// AI Chatbots & Assistants
import { chatgpt } from "./chatgpt";
import { perplexity } from "./perplexity";
import { microsoftCopilot } from "./microsoft-copilot";
import { poe } from "./poe";
import { notebookLm } from "./notebooklm";
import { alexaPlus } from "./alexa-plus";
import { characterAi } from "./character-ai";
import { siriAi } from "./siri-ai";

// AI Voice & Audio
import { elevenlabs } from "./elevenlabs";
import { murfAi } from "./murf-ai";
import { descript } from "./descript";
import { speechify } from "./speechify";
import { maiVoice1 } from "./mai-voice-1";
import { grokVoice } from "./grok-voice";
import { gptLive } from "./gpt-live";
import { cohereTranscribe } from "./cohere-transcribe";

// AI Voice Agents
import { blandAi } from "./bland-ai";
import { vapiAi } from "./vapi-ai";

// AI Automation & Workflow
import { n8n } from "./n8n";

// AI Music Generators
import { suno } from "./suno";
import { udio } from "./udio";
import { aiva } from "./aiva";
import { soundraw } from "./soundraw";
import { lyria } from "./lyria";
import { elevenmusic } from "./elevenmusic";
import { stableAudio } from "./stable-audio";

// AI Business Productivity
import { notionAi } from "./notion-ai";
import { otterAi } from "./otter-ai";
import { fireflies } from "./fireflies";
import { maiTranscribe1 } from "./mai-transcribe-1";

// AI Marketing Tools
import { hubspotAi } from "./hubspot-ai";
import { synthesia } from "./synthesia";

// AI Data Analytics
import { juliusAi } from "./julius-ai";
import { tableauAi } from "./tableau-ai";
import { powerBi } from "./power-bi";
import { claudeScience } from "./claude-science";

// AI Presentation Tools
import { napkinAi } from "./napkin-ai";
import { beautifulAi } from "./beautiful-ai";

// AI Photo Editing
import { topazAi } from "./topaz-ai";
import { magnificAi } from "./magnific-ai";
import { photoroom } from "./photoroom";

// AI Website Builders
import { boltNew } from "./bolt-new";
import { v0 } from "./v0";

// AI Design Tools
import { canvaAi } from "./canva-ai";
import { figmaAi } from "./figma-ai";
import { looka } from "./looka";
import { gamma } from "./gamma";
import { claudeDesign } from "./claude-design";

// AI SEO Tools
import { surferSeo } from "./surfer-seo";
import { ahrefs } from "./ahrefs";
import { semrush } from "./semrush";

// AI Detection
import { gptZero } from "./gptzero";

// AI Translation
import { deepl } from "./deepl";

// AI Personal Agents
import { openclaw } from "./openclaw";
import { hermesAgent } from "./hermes-agent";
import { manusAi } from "./manus-ai";
import { chatgptWork } from "./chatgpt-work";
import { perplexityComputer } from "./perplexity-computer";
import { claudeDuet } from "./claude-duet";
import { emergentWingman } from "./emergent-wingman";
import { perplexityComet } from "./perplexity-comet";

// AI Agent Orchestration
import { paperclip } from "./paperclip";
import { crewai } from "./crewai";
import { langgraph } from "./langgraph";
import { microsoftAgentFramework } from "./microsoft-agent-framework";
import { microsoftAgent365 } from "./microsoft-agent-365";
import { agentforceVibes } from "./agentforce-vibes";
import { augmentIntent } from "./augment-intent";

export const tools: ToolReview[] = [
  // Image Generators
  midjourney,
  dalle,
  stableDiffusion,
  leonardoAi,
  adobeFirefly,
  ideogram,
  flux,
  kreaAi,
  nightcafe,
  nanoBanana,
  maiImage2,
  museImage,
  // LLMs
  claude,
  claudeMythos,
  gemini,
  grok,
  museSpark,
  gptRosalind,
  gptCyber,
  gptAda,
  maiThinking1,
  // Local & Open-Weight LLMs
  llama,
  mistral,
  deepseek,
  gemma,
  diffusiongemma,
  qwen,
  glm,
  kimi,
  nemotron,
  minimax,
  falcon,
  gptOss,
  granite,
  arceeTrinity,
  olmo,
  jamba,
  stepfun,
  commandA,
  hunyuan3,
  mimo,
  longcat,
  inkling,
  bonsai27b,
  // Writing
  jasper,
  copyAi,
  grammarly,
  writesonic,
  quillbot,
  wordtune,
  sudowrite,
  tailor,
  // Video
  runway,
  pika,
  sora,
  heygen,
  klingAi,
  veo,
  genie,
  luma,
  captionsAi,
  opusClip,
  invideoAi,
  pictory,
  seedance,
  // Code
  githubCopilot,
  cursor,
  windsurf,
  tabnine,
  claudeCode,
  lovable,
  devin,
  replit,
  codex,
  antigravity,
  codestral,
  robloxAssistant,
  // Chatbots
  chatgpt,
  perplexity,
  microsoftCopilot,
  poe,
  notebookLm,
  alexaPlus,
  characterAi,
  siriAi,
  // Voice & Audio
  elevenlabs,
  murfAi,
  descript,
  speechify,
  maiVoice1,
  grokVoice,
  gptLive,
  cohereTranscribe,
  // Voice Agents
  blandAi,
  vapiAi,
  // Automation & Workflow
  n8n,
  // Music
  suno,
  udio,
  aiva,
  soundraw,
  lyria,
  elevenmusic,
  stableAudio,
  // Business Productivity
  notionAi,
  otterAi,
  fireflies,
  maiTranscribe1,
  // Marketing
  hubspotAi,
  synthesia,
  // Data Analytics
  juliusAi,
  tableauAi,
  powerBi,
  claudeScience,
  // Presentation Tools
  napkinAi,
  beautifulAi,
  // Photo Editing
  topazAi,
  magnificAi,
  photoroom,
  // Website Builders
  boltNew,
  v0,
  // Design
  canvaAi,
  figmaAi,
  looka,
  gamma,
  claudeDesign,
  // SEO
  surferSeo,
  ahrefs,
  semrush,
  // Detection
  gptZero,
  // Translation
  deepl,
  // Personal Agents
  openclaw,
  hermesAgent,
  manusAi,
  chatgptWork,
  perplexityComputer,
  claudeDuet,
  emergentWingman,
  perplexityComet,
  // Agent Orchestration
  paperclip,
  crewai,
  langgraph,
  microsoftAgentFramework,
  microsoftAgent365,
  agentforceVibes,
  augmentIntent,
];

export function getToolBySlug(slug: string): ToolReview | undefined {
  return tools.find((t) => t.slug === slug);
}

export function getToolsByCategory(categorySlug: string): ToolReview[] {
  return tools.filter((t) => t.category === categorySlug);
}

export function getAllToolSlugs(): string[] {
  return tools.map((t) => t.slug);
}
