// Single source of copy for the portfolio. GitHub README and LinkedIn use the same text.
// Owner to confirm items marked CONFIRM before the site goes public.

export const hero = {
  name: "Mukunthan Karuppaiah S",
  role: "Backend & Infrastructure Engineer",
  tagline:
    "I build the systems behind Solana data products: streaming gateways, server and GPU provisioning, billing, and the platforms customers use on top.",
  proof: [
    { value: "~1,900", label: "customer workspaces migrated to a new multi-tenant platform" },
    { value: "4,168", label: "automated tests guarding one production monorepo" },
    { value: "~50x", label: "faster row decoding, open-source PR to Apache Arrow" },
  ],
};

export const about = [
  "I work where blockchain infrastructure meets product: Solana gRPC and shred streams, RPC platforms, Kubernetes, bare-metal servers and the billing that ties them together.",
  "Most of my week is backend and infrastructure: Rust and TypeScript services, PostgreSQL, Kubernetes jobs and CI/CD. I also ship the frontends when a product needs one.",
  "I care about systems that are boring in production: idempotent payments, migrations with a rollback plan, and every auth or billing change reviewed before it ships.",
];

export const experience = [
  {
    company: "CLR3",
    role: "Backend & Infrastructure Engineer", // CONFIRM title
    period: "Feb 2026 – Present", // CONFIRM start date
    summary:
      "Solana infrastructure and the multi-brand platform that sells it: RPC, gRPC and shred streams, servers and GPU compute.",
    points: [
      "Migrated a Solana RPC provider's customer base (~1,900 workspaces) onto a new multi-tenant platform with tenant isolation in PostgreSQL, per-workspace switches, a pilot phase and rollback rules.",
      "Built the gRPC and shred-stream gateway operations: per-plan access, automatic data caps that pause only the gRPC stream at the allowance, and self-stopping timed trials.",
      "Added per-connection kill to the Rust streaming gateway: operators list and close one live gRPC or WebSocket stream without touching the others (Redis markers and a poller).",
      "Designed the billing engine: Stripe subscriptions and add-ons, on-chain USDC/SOL payments, idempotent provisioning from webhooks and nightly reconcile jobs on Kubernetes.",
      "Automated server provisioning on bare-metal hypervisors: paid order to placement by RAM and disk, VM build, and a one-time credential email (passwords are never stored), plus Firecracker microVM consoles.",
      "Launched a Solana preconfirmation feed product in two days: gRPC docs, Go, Python and Node clients tested against the published .proto, and 142 pages live.",
      "Run GitLab CI/CD on Kubernetes for 5+ sites: test, build, deploy and verify in about 68 seconds, with cert-manager TLS.",
    ],
    stack: ["Rust", "TypeScript", "Solana", "gRPC", "PostgreSQL", "Redis", "Kubernetes", "Stripe", "Firecracker", "GitLab CI"],
  },
  {
    company: "Soft Suave Technologies",
    role: "Software Development Engineer",
    period: "Aug 2025 – Jan 2026",
    summary: "Full-stack product engineering: Python and Node.js backends, React and Next.js frontends.", // CONFIRM
    points: [
      "Built FastAPI and Node.js services with PostgreSQL and Redis for client products.", // CONFIRM
      "Shipped React and Next.js frontends in TypeScript with Redux state management.", // CONFIRM
      "Containerised services with Docker and deployed them through GitLab CI/CD with Helm.", // CONFIRM
    ],
    stack: ["Python", "FastAPI", "Node.js", "React", "Next.js", "PostgreSQL", "Docker"],
  },
];

export const openSource = [
  {
    repo: "apache/arrow-rs",
    title: "perf(arrow-row): skip the per-element probe when decoding FixedSizeList",
    url: "https://github.com/apache/arrow-rs/pull/12540",
    status: "In review",
    lang: "Rust",
    summary:
      "Row decoding probed every list element by building a one-row array. Fixed-width types now split each row into equal chunks.",
    impact: "6.23 ms → 123 µs on 8-value lists, 153 ms → 5.6 ms on 768-value lists",
  },
  {
    repo: "python/mypy",
    title: "Fix crash when merging conditional overloads after an unrelated statement",
    url: "https://github.com/python/mypy/pull/22593",
    status: "In review",
    lang: "Python",
    summary:
      "A stale name in the overload merger popped the wrong statement, crashing mypy or silently dropping an if body. Removed the state instead of patching it.",
    impact: "Crash and false positives fixed in both parsers; 8,176 type-check tests pass",
  },
];

export const projects = [
  {
    name: "NeuralServe",
    summary: "Transformer inference service: fine-tuned DistilBERT exported to ONNX, served by FastAPI with dynamic batching.",
    points: [
      "ONNX Runtime graph optimisation with a PyTorch fallback",
      "Dynamic padding and batching with Rust-backed Hugging Face tokenizers",
      "Latency and throughput metrics, async PostgreSQL inference logs, Docker and CI",
    ],
    stack: ["Python", "PyTorch", "ONNX Runtime", "FastAPI", "PostgreSQL", "Docker"],
    repo: "https://github.com/Mukunth1004/NeuralServe",
  },
  {
    name: "AI Document Intelligence",
    summary: "Retrieval-augmented Q&A over PDF, DOCX, TXT and Markdown with pgvector search and Redis caching.",
    points: [
      "Chunking, embeddings and vector search in PostgreSQL with pgvector",
      "Async FastAPI backend with JWT auth and Redis response caching",
      "Next.js frontend with TanStack Query",
    ],
    stack: ["FastAPI", "pgvector", "Redis", "Next.js", "LLM"],
    repo: "https://github.com/Mukunth1004/ai-document-intelligence",
  },
  {
    name: "CloudDeployX",
    summary: "FastAPI service shipped to Google Cloud Run through a GitHub Actions pipeline.",
    points: [
      "Test, build, push to Artifact Registry and deploy on every merge",
      "Multi-stage Docker image, health checks and structured logging",
    ],
    stack: ["FastAPI", "Docker", "GitHub Actions", "Cloud Run"],
    repo: "https://github.com/Mukunth1004/CloudDeployX",
  },
];

export const links = {
  github: "https://github.com/Mukunth1004",
  linkedin: "https://www.linkedin.com/in/s-mukunth1004",
  email: "mailto:mukunth.s1004@gmail.com",
};

/* ---------------------------------------------------------------------------
 * Interface text added by the design build (not part of the shared copy above).
 * ------------------------------------------------------------------------- */
export const ui = {
  skipToContent: "Skip to content",
  nav: { about: "About", experience: "Experience", openSource: "Open source", projects: "Projects", contact: "Contact" },
  headings: { about: "About", experience: "Work", openSource: "Open source", projects: "Projects", footer: "Write to me." },
  heroPrimary: "Email me",
  heroSecondary: "GitHub",
  linkLabels: { github: "GitHub", linkedin: "LinkedIn", email: "Email" },
  viewPullRequest: "View pull request",
  viewCode: "View on GitHub",
  morePoints: "more from this role",
  fewerPoints: "Show less",
  visualCaption: "Illustration: shreds arrive out of order, and the missing ones are rebuilt from the rest.",
};

/* Request paths drawn on the project cards, taken from each repository's README. */
export const projectFlows: Record<string, string[]> = {
  NeuralServe: ["Request", "Tokenizer", "ONNX Runtime", "PostgreSQL log"],
  "AI Document Intelligence": ["Document", "Embeddings", "pgvector", "Answer"],
  CloudDeployX: ["git push", "Tests", "Image", "Cloud Run"],
};

/* After/before time ratios for the bars, in the order of the clauses in `impact` (from the PR benchmarks). */
export const benchmarkRatios: Record<string, number[]> = {
  "apache/arrow-rs": [123 / 6230, 5.57 / 153.5],
};
