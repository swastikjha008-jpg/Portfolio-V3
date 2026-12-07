import { site } from "./site";

type FlowStage = { name: string; detail: string };

type Project = {
  repo: string;
  name: string;
  domain: string;
  flowImage: string;
  summary: string;
  stack: string[];
  flow: [FlowStage, FlowStage, FlowStage, FlowStage];
};

export const projects: Project[] = [
  {
    repo: "Tickr", name: "Tickr", domain: "Solana devnet",
    flowImage: "/images/projects/tickr-repository-flow.webp",
    summary: "A Solana devnet jackpot with a rolling 24-hour countdown, wallet-signed deposits, and an on-chain vault.",
    stack: ["Next.js", "Solana", "Anchor", "Rust"],
    flow: [
      { name: "Wallet", detail: "Connect a Solana wallet and sign a transaction to deposit test SOL." },
      { name: "Anchor program", detail: "Validate the deposit and record the round state on Solana devnet." },
      { name: "On-chain vault", detail: "Hold deposits in a program-controlled vault and reset the 24-hour countdown." },
      { name: "Settlement", detail: "After expiry, an on-chain settlement transaction pays the last verified depositor." },
    ],
  },
  {
    repo: "TokenLab", name: "TokenLab", domain: "LLM tooling",
    flowImage: "/images/projects/tokenlab-repository-flow.webp",
    summary: "An LLM playground for visualizing tokens, inspecting context windows, and comparing model costs.",
    stack: ["Next.js", "OpenRouter", "Web Workers", "tiktoken"],
    flow: [
      { name: "Model catalog", detail: "Fetch and cache model metadata and pricing from OpenRouter." },
      { name: "Prompt input", detail: "Choose a model and enter text in the browser playground." },
      { name: "Tokenization", detail: "Count tokens locally with a verified tokenizer when available, or show an estimate." },
      { name: "Cost and context", detail: "Combine token counts, context limits, and unit prices to compare models." },
    ],
  },
  {
    repo: "Solana-Aquarium", name: "Solana Aquarium", domain: "Real-time visualization",
    flowImage: "/images/projects/solana-aquarium-repository-flow.webp",
    summary: "A live aquatic visualization of Solana transactions, with floating pool toys, token activity, and network health analytics.",
    stack: ["Next.js", "Express", "Socket.IO", "Helius", "WebGL2"],
    flow: [
      { name: "Solana mainnet", detail: "Sample on-chain activity through Helius and Solana RPC." },
      { name: "Express service", detail: "Process transactions and enrich token information with Jupiter data." },
      { name: "Socket.IO stream", detail: "Deliver updated transaction and network data to connected browsers." },
      { name: "Aquarium and analytics", detail: "Render activity as pool toys and display live transaction and RPC metrics." },
    ],
  },
  {
    repo: "TROVE", name: "TROVE", domain: "NFT marketplace",
    flowImage: "/images/projects/trove-repository-flow.webp",
    summary: "An Ethereum Sepolia marketplace for minting, listing, and trading NFTs, backed by on-chain indexing and decentralized media storage.",
    stack: ["Next.js", "Solidity", "Express", "PostgreSQL", "IPFS"],
    flow: [
      { name: "Wallet and storefront", detail: "Connect a wallet and browse, mint, or trade NFTs from the Next.js interface." },
      { name: "Media storage", detail: "Publish NFT artwork and metadata to IPFS through Pinata." },
      { name: "Sepolia contracts", detail: "Execute minting and marketplace actions through wallet-signed transactions." },
      { name: "Event indexing", detail: "Index blockchain events in PostgreSQL so the storefront reflects ownership and listings." },
    ],
  },
  {
    repo: "Clouddev-agent", name: "CloudDev Agent", domain: "Developer tools",
    flowImage: "/images/projects/clouddev-system-flow.webp",
    summary: "A coding workspace that runs development tasks inside isolated Docker environments and streams live progress back to the browser.",
    stack: ["Next.js", "Fastify", "Gemini", "Docker", "WebSockets"],
    flow: [
      { name: "Workspace", detail: "Submit a development task from the Next.js interface." },
      { name: "Fastify API", detail: "Save task state in PostgreSQL and provision a Docker sandbox." },
      { name: "Agent loop", detail: "Use Gemini to coordinate development tools inside the sandbox." },
      { name: "Live activity", detail: "Stream task status and development output back over WebSockets." },
    ],
  },
  {
    repo: "Ingest", name: "Ingest", domain: "Document pipelines",
    flowImage: "/images/projects/ingest-repository-flow.webp",
    summary: "A document-to-context converter that turns files into structured exports for RAG pipelines, AI agents, and knowledge bases.",
    stack: ["Next.js", "Python", "FastAPI", "MarkItDown", "Supabase"],
    flow: [
      { name: "Document upload", detail: "Add a PDF, Word, PowerPoint, Excel, HTML, or plain-text file." },
      { name: "Conversion API", detail: "Run a conversion job with format-specific parsing and extract the supported document structure." },
      { name: "Token-aware chunking", detail: "Split content with configurable size and overlap, while preserving source references." },
      { name: "Export", detail: "Download Markdown, JSON, JSONL, or plain text for downstream use." },
    ],
  },
];

export const repoUrl = (project: Project) => `${site.github}/${project.repo}`;

