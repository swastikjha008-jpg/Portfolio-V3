import { brandIcons } from "./icons";

export type CategoryId = "frontend" | "backend" | "ai" | "web3" | "infrastructure";

export const categories: Record<CategoryId, { label: string }> = {
  frontend: { label: "Frontend" },
  backend: { label: "Backend" },
  ai: { label: "AI" },
  web3: { label: "Web3" },
  infrastructure: { label: "Infrastructure" },
};

export type Technology = {
  /** KeyboardEvent.code of the physical key this technology sits on. */
  code: string;
  name: string;
  /** Short legend printed on the keycap. */
  legend: string;
  category: CategoryId;
  /** More specific label shown in details, e.g. "Database". */
  kind: string;
  description: string;
  icon?: { path: string; hex: string };
};

// Technology legends carried over from the original portfolio keyboard.
const base: Technology[] = [
  // Function row
  { code: "F1", name: "React", legend: "React", category: "frontend", kind: "UI library", description: "The component model behind every interface on this page." },
  { code: "F2", name: "Next.js", legend: "Next.js", category: "frontend", kind: "Framework", description: "App Router framework behind LinuxAtlas, NeuroPlay Lab, and other full-stack projects." },
  { code: "F3", name: "TypeScript", legend: "TypeScript", category: "frontend", kind: "Language", description: "Strict types from the browser to the API layer." },
  { code: "F4", name: "JavaScript", legend: "JavaScript", category: "frontend", kind: "Language", description: "The language underneath the whole web stack." },
  { code: "F5", name: "Vite", legend: "Vite", category: "frontend", kind: "Build tool", description: "Build tool used for Echoed and this portfolio." },
  { code: "F6", name: "Tailwind CSS", legend: "Tailwind", category: "frontend", kind: "Styling", description: "Utility-first styling for consistent interfaces." },
  { code: "F7", name: "Canvas2D", legend: "Canvas2D", category: "frontend", kind: "Creative engineering", description: "Hand-rolled animated ASCII and dither rendering." },
  { code: "F8", name: "Node.js", legend: "Node.js", category: "backend", kind: "Runtime", description: "JavaScript runtime for APIs, workers and real-time servers." },
  { code: "F9", name: "Fastify", legend: "Fastify", category: "backend", kind: "Web framework", description: "Fast, schema-friendly HTTP framework for the CloudDev backend." },
  { code: "F10", name: "Socket.IO", legend: "Socket.IO", category: "backend", kind: "Real-time", description: "Streams live training telemetry to the browser." },
  { code: "F11", name: "WebSockets", legend: "WebSocket", category: "backend", kind: "Real-time", description: "Pushes agent activity to the client as it happens." },
  { code: "F12", name: "Express", legend: "Express", category: "backend", kind: "Web framework", description: "Minimal Node.js framework for REST APIs." },

  // Number row
  { code: "Digit1", name: "PostgreSQL", legend: "Postgres", category: "backend", kind: "Database", description: "Relational database for tasks, sessions and agent state." },
  { code: "Digit2", name: "Prisma", legend: "Prisma", category: "backend", kind: "ORM", description: "Typed database access and migrations." },
  { code: "Digit3", name: "Redis", legend: "Redis", category: "backend", kind: "Database", description: "Backs the BullMQ deployment job queue in ShipStack." },
  { code: "Digit4", name: "MongoDB", legend: "MongoDB", category: "backend", kind: "Database", description: "Document database from my wider backend toolkit." },
  { code: "Digit5", name: "Docker", legend: "Docker", category: "infrastructure", kind: "Containers", description: "Reproducible environments and isolated sandboxes." },
  { code: "Digit6", name: "AWS", legend: "AWS", category: "infrastructure", kind: "Cloud", description: "Cloud hosting for the CloudDev deployment." },
  { code: "Digit7", name: "Kubernetes", legend: "Kubernetes", category: "infrastructure", kind: "Orchestration", description: "Container orchestration from my DevOps learning phase." },
  { code: "Digit8", name: "Linux", legend: "Linux", category: "infrastructure", kind: "Operating system", description: "The environment I build, ship and debug in." },
  { code: "Digit9", name: "Vercel", legend: "Vercel", category: "infrastructure", kind: "Deployment", description: "Frontend hosting and serverless functions." },
  { code: "Digit0", name: "Render", legend: "Render", category: "infrastructure", kind: "Deployment", description: "Hosts the live CloudDev Agent deployment." },

  // QWERTY row
  { code: "KeyQ", name: "Solana", legend: "Solana", category: "web3", kind: "Blockchain", description: "High-throughput chain behind the coin-flip game." },
  { code: "KeyW", name: "Ethereum", legend: "Ethereum", category: "web3", kind: "Blockchain", description: "Mainnet and Sepolia support in a non-custodial wallet." },
  { code: "KeyE", name: "wagmi", legend: "wagmi", category: "web3", kind: "React hooks", description: "Wallet connectivity and account state." },
  { code: "KeyR", name: "viem", legend: "viem", category: "web3", kind: "Ethereum client", description: "Typed Ethereum interactions under the hood." },
  { code: "KeyT", name: "Solidity", legend: "Solidity", category: "web3", kind: "Smart contracts", description: "Writing smart contracts, including ERC-20 tokens." },
  { code: "KeyY", name: "Hardhat", legend: "Hardhat", category: "web3", kind: "Contract tooling", description: "Testing and deploying contracts locally." },
  { code: "KeyU", name: "Foundry", legend: "Foundry", category: "web3", kind: "Contract tooling", description: "Fast Solidity testing in my Web3 learning path." },
  { code: "KeyI", name: "Rust", legend: "Rust", category: "web3", kind: "Language", description: "Building Solana smart contracts and exploring systems programming." },
  { code: "KeyO", name: "Google Gemini", legend: "Gemini", category: "ai", kind: "AI model", description: "The model that powers the CloudDev agent." },
  { code: "KeyP", name: "Turborepo", legend: "Turborepo", category: "infrastructure", kind: "Monorepo tooling", description: "Task pipeline for the CloudDev monorepo." },

  // Home row
  { code: "KeyA", name: "Git", legend: "Git", category: "infrastructure", kind: "Version control", description: "Version control for everything I ship." },
  { code: "KeyS", name: "GitHub", legend: "GitHub", category: "infrastructure", kind: "Collaboration", description: "Where the code and the full project history live." },
  { code: "KeyD", name: "Prometheus", legend: "Prometheus", category: "infrastructure", kind: "Monitoring", description: "Metrics collection from my DevOps learning phase." },
  { code: "KeyF", name: "Grafana", legend: "Grafana", category: "infrastructure", kind: "Observability", description: "Dashboards for the metrics that matter." },
  { code: "KeyG", name: "Postman", legend: "Postman", category: "backend", kind: "API tooling", description: "Exercising and debugging APIs." },
  { code: "KeyH", name: "C++", legend: "C++", category: "backend", kind: "Language", description: "Where my programming journey started in 2025." },
  { code: "KeyJ", name: "HTML5", legend: "HTML", category: "frontend", kind: "Markup", description: "Semantic markup comes first." },
  { code: "KeyK", name: "CSS", legend: "CSS", category: "frontend", kind: "Styling", description: "Layout, type and motion without the guesswork." },
  // Bottom row
  { code: "KeyZ", name: "Blockchain", legend: "Chain", category: "web3", kind: "Concepts", description: "Where my Web3 path began, starting from the Bitcoin whitepaper." },
  { code: "KeyX", name: "OpenZeppelin", legend: "Zeppelin", category: "web3", kind: "Contract library", description: "Audited building blocks for token standards like ERC-20." },
  { code: "KeyC", name: "VS Code", legend: "VS Code", category: "infrastructure", kind: "Editor", description: "My day-to-day editor." },
  { code: "KeyL", name: "Zustand", legend: "Zustand", category: "frontend", kind: "State management", description: "Small, unopinionated client state." },
];

export const technologies: Technology[] = base.map((t) => ({
  ...t,
  icon: brandIcons[t.name],
}));

export const technologyByCode = new Map(technologies.map((t) => [t.code, t]));
