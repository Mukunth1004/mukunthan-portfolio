// Single source of copy for the portfolio. The GitHub README and LinkedIn use the same text.

export const hero = {
  name: "Mukunthan Karuppaiah S",
  role: "Backend & Infrastructure Engineer",
  tagline:
    "I build and run the backend behind Solana infrastructure products: RPC and data streaming, trading tools, server provisioning and billing.",
  proof: [
    { value: "~1,900", label: "customer workspaces moved to a new platform" },
    { value: "4", label: "Solana products I work on" },
    { value: "Up to 50x", label: "faster decoding in my Apache Arrow pull request" },
  ],
};

export const about = [
  "I'm a backend and infrastructure engineer at CLR3, where I work on Solana infrastructure products used by traders and developers: RPC nodes, real-time data streams and the platform that sells them.",
  "Day to day that means Rust and TypeScript services, PostgreSQL, Kubernetes and CI/CD, plus the billing and provisioning that has to be right every time. I build the frontend too when a product needs one.",
];

export const products = [
  {
    name: "NoLimitNodes",
    url: "https://nolimitnodes.com",
    what: "Solana RPC nodes, Yellowstone gRPC and ShredStream",
    mine: "Platform migration, billing and gateway controls",
  },
  {
    name: "ShredStream.sh",
    url: "https://shredstream.sh",
    what: "Raw Solana shreds delivered over UDP",
    mine: "Subscriptions, key registration and trials",
  },
  {
    name: "quants.sh",
    url: "https://quants.sh",
    what: "Solana trading with an AI assistant, backtesting and live trading",
    mine: "Product site and dashboard",
  },
  {
    name: "PreConfs",
    url: "https://preconfs.io",
    what: "Solana preconfirmations over gRPC",
    mine: "Launch in two days: docs, client SDK examples, site",
  },
];

export const experience = [
  {
    company: "CLR3",
    role: "Backend & Infrastructure Engineer",
    period: "Feb 2026 – Present",
    points: [
      "Led the move of ~1,900 customer workspaces onto a new multi-tenant platform, rolled out in stages with a rollback path for every workspace.",
      "Built live connection controls for the Rust gRPC and WebSocket gateway, so one customer stream can be closed without affecting anyone else.",
      "Designed card and crypto billing: Stripe subscriptions, on-chain USDC/SOL payments, and provisioning that never charges or grants access twice.",
    ],
    stack: ["Rust", "TypeScript", "Solana", "gRPC", "PostgreSQL", "Redis", "Kubernetes", "Stripe"],
  },
  {
    company: "Soft Suave Technologies",
    role: "Software Development Engineer",
    period: "Aug 2025 – Jan 2026",
    points: [
      "Built REST APIs in FastAPI and Node.js backed by PostgreSQL.",
      "Added Redis caching to busy endpoints and ran database migrations without downtime.",
      "Packaged services in Docker and released them through GitLab CI/CD and Helm.",
    ],
    stack: ["Python", "FastAPI", "Node.js", "PostgreSQL", "Redis", "Docker"],
  },
];

export const openSource = [
  {
    repo: "apache/arrow-rs",
    title: "Faster row decoding for fixed-size lists",
    url: "https://github.com/apache/arrow-rs/pull/12540",
    number: 12540,
    status: "In review",
    lang: "Rust",
    impact: "Up to 50x faster (6.23 ms → 123 µs)",
  },
  {
    repo: "python/mypy",
    title: "Fix a crash when merging conditional overloads",
    url: "https://github.com/python/mypy/pull/22593",
    number: 22593,
    status: "In review",
    lang: "Python",
    impact: "Crash fixed in both parsers",
  },
];

export const stack = {
  Languages: ["Rust", "TypeScript", "Python", "SQL"],
  Infrastructure: ["Kubernetes", "Docker", "Linux", "GitLab CI", "GitHub Actions", "Nginx"],
  Data: ["PostgreSQL", "Redis", "pgvector"],
  Web3: ["Solana", "gRPC", "WebSockets", "Stripe"],
  Frameworks: ["Node.js", "FastAPI", "Next.js", "React"],
};

export const projects = [
  {
    name: "NeuralServe",
    summary: "Transformer inference on ONNX Runtime behind FastAPI, with dynamic batching and latency metrics.",
    stack: ["Python", "ONNX Runtime", "FastAPI", "PostgreSQL"],
    repo: "https://github.com/Mukunth1004/NeuralServe",
  },
  {
    name: "AI Document Intelligence",
    summary: "Ask questions across PDF, DOCX and Markdown files, answered with pgvector search and Redis caching.",
    stack: ["FastAPI", "pgvector", "Redis", "Next.js"],
    repo: "https://github.com/Mukunth1004/ai-document-intelligence",
  },
  {
    name: "CloudDeployX",
    summary: "A FastAPI service that ships to Google Cloud Run on every merge through GitHub Actions.",
    stack: ["Docker", "GitHub Actions", "Cloud Run"],
    repo: "https://github.com/Mukunth1004/CloudDeployX",
  },
];

export const links = {
  github: "https://github.com/Mukunth1004",
  linkedin: "https://www.linkedin.com/in/s-mukunth1004",
  email: "mailto:mukunth.s1004@gmail.com",
};

/* Interface labels, kept apart from the copy above. */
export const ui = {
  skipToContent: "Skip to content",
  nav: { about: "About", work: "Work", products: "Products", openSource: "Open source", stack: "Stack", projects: "Projects", contact: "Contact" },
  headings: {
    metrics: "In numbers",
    about: "The systems behind the products",
    work: "Where I've built them",
    products: "Four Solana products I work on",
    openSource: "Open source, in review",
    stack: "One connected toolchain",
    projects: "Projects I built end to end",
    contact: "Have a backend that has to be right?",
  },
  email: "Email me",
  github: "GitHub",
  linkedin: "LinkedIn",
  myPart: "My part",
  visit: "Visit",
  viewPullRequest: "View pull request",
  viewCode: "View code",
  copy: "Copy address",
  copied: "Copied",
};

/* The architecture drawn in the About section: a rewording of the two paragraphs above. */
export const system = [
  { title: "Traders and developers", note: "Who uses the products", nodes: ["Solana apps", "Trading tools"] },
  { title: "The platform that sells them", note: "Has to be right every time", nodes: ["Billing", "Provisioning", "Frontend when needed"] },
  { title: "Infrastructure products", note: "What they connect to", nodes: ["RPC nodes", "Real-time data streams"] },
  { title: "Built and run with", note: "Day to day", nodes: ["Rust", "TypeScript", "PostgreSQL", "Kubernetes", "CI/CD"] },
];

/* Timings from the pull request benchmark, drawn to the same scale. */
export const benchmarks: Record<string, { before: { label: string; value: string }; after: { label: string; value: string }; ratio: number }> = {
  "apache/arrow-rs": { before: { label: "Before", value: "6.23 ms" }, after: { label: "After", value: "123 µs" }, ratio: 123 / 6230 },
};
