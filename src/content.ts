// Single source of copy for the portfolio.

export const hero = {
  name: "Mukunthan Karuppaiah S",
  role: "Backend & Infrastructure Engineer",
  tagline: "I build backend systems, Solana infrastructure, real-time data pipelines, and developer platforms.",
  proof: [
    { value: "~1,900", label: "customer workspaces moved to a new platform" },
    { value: "3", label: "Solana products I work on" },
    { value: "Up to 50x", label: "faster decoding in my Apache Arrow pull request" },
  ],
};

/* The hero sentence, split so each area can drive the visual beside it. */
export const areas = ["backend systems", "Solana infrastructure", "real-time data pipelines", "developer platforms"];
export const areaTabs = ["Backend systems", "Solana infrastructure", "Data pipelines", "Developer platforms"];

export const about = [
  "I'm a backend and infrastructure engineer at CLR3, where I work on Solana infrastructure products used by traders and developers: RPC nodes, real-time data streams and the platform that sells them.",
  "Day to day that means Rust and TypeScript services, PostgreSQL, Kubernetes and CI/CD, plus the billing and provisioning that has to be right every time. I build the frontend too when a product needs one.",
];

export const products = [
  {
    id: "nodes",
    name: "NoLimitNodes",
    url: "https://nolimitnodes.com",
    what: "Solana RPC infrastructure, Yellowstone gRPC and ShredStream.",
    mine: "Platform migration, billing and gateway controls",
    shot: { slug: "nolimitnodes", height: 1950 },
  },
  {
    id: "shreds",
    name: "ShredStream.sh",
    url: "https://shredstream.sh",
    what: "Raw Solana shreds delivered over UDP.",
    mine: "Subscriptions, key registration and trials",
    shot: { slug: "shredstream", height: 1475 },
  },
  {
    id: "pre",
    name: "PreConfs",
    url: "https://preconfs.io",
    what: "Solana preconfirmations over gRPC.",
    mine: "Launched in two days: docs, client SDK examples, site",
    shot: { slug: "preconfs", height: 2188 },
  },
];

export const experience = [
  { company: "CLR3", role: "Backend & Infrastructure Engineer", period: "February 2026 – Present" },
  { company: "Soft Suave Technologies", role: "Software Development Engineer", period: "August 2025 – January 2026" },
];

/* Excerpts are copied from the public repositories, with their real line numbers. */
export const projects = [
  {
    name: "NeuralServe",
    summary: "Transformer inference on ONNX Runtime behind FastAPI, with dynamic batching and latency metrics.",
    stack: ["Python", "ONNX Runtime", "FastAPI", "PostgreSQL"],
    repo: "https://github.com/Mukunth1004/NeuralServe",
    file: "app/services/model_service.py",
    key: [152, 160],
    code: [
      {
        from: 151,
        text: `for i in range(0, len(texts), settings.MAX_BATCH_SIZE):
    sub_batch = texts[i : i + settings.MAX_BATCH_SIZE]
    batch_start = time.perf_counter()

    if _model_runtime == "onnx" and _ort_session:
        raw = _run_onnx_inference(sub_batch)
    else:
        raw = _run_pytorch_inference(sub_batch)

    batch_ms = (time.perf_counter() - batch_start) * 1000`,
      },
    ],
  },
  {
    name: "AI Document Intelligence",
    summary: "Document question answering using pgvector retrieval and Redis caching.",
    stack: ["FastAPI", "pgvector", "Redis", "Next.js"],
    repo: "https://github.com/Mukunth1004/ai-document-intelligence",
    file: "backend/app/documents/chunking_service.py",
    key: [19, 32],
    code: [
      {
        from: 16,
        text: `def chunk_text(
    text: str,
    chunk_size: int = 1024,
    chunk_overlap: int = 204`,
      },
      {
        from: 29,
        text: `    for i, sentence in enumerate(sentences):
        sentence_tokens = ChunkingService.count_tokens(sentence)

        if current_tokens + sentence_tokens <= chunk_size:
            current_chunk += sentence + ". "
            current_tokens += sentence_tokens`,
      },
    ],
  },
  {
    name: "CloudDeployX",
    summary: "Automated FastAPI deployment to Google Cloud Run through GitHub Actions.",
    stack: ["Docker", "GitHub Actions", "Cloud Run"],
    repo: "https://github.com/Mukunth1004/CloudDeployX",
    file: ".github/workflows/deploy.yml",
    key: [54, 98],
    code: [
      {
        from: 51,
        text: `deploy:
  name: Build & Deploy
  runs-on: ubuntu-latest
  needs: test
  if: github.ref == 'refs/heads/main' && github.event_name == 'push'`,
      },
      {
        from: 96,
        text: `    - name: Deploy to Cloud Run
      id: deploy
      uses: google-github-actions/deploy-cloudrun@v2`,
      },
    ],
  },
];

export const openSource = [
  {
    repo: "apache/arrow-rs",
    project: "Apache Arrow",
    title: "Faster row decoding for fixed-size lists",
    url: "https://github.com/apache/arrow-rs/pull/12540",
    number: 12540,
    status: "In review",
    lang: "Rust",
    impact: "Up to 50x faster",
  },
  {
    repo: "python/mypy",
    project: "Python Mypy",
    title: "Fix a crash when merging conditional overloads",
    url: "https://github.com/python/mypy/pull/22593",
    number: 22593,
    status: "In review",
    lang: "Python",
    impact: "Crash fixed in both parsers",
  },
];

/* Timings from the pull request benchmark. */
export const benchmark = { before: "6.23 ms", after: "123 µs", ratio: 123 / 6230 };

export const stack = {
  Languages: ["Rust", "TypeScript", "Python", "SQL"],
  Infrastructure: ["Kubernetes", "Docker", "Linux", "GitLab CI", "GitHub Actions", "Nginx"],
  Data: ["PostgreSQL", "Redis", "pgvector"],
  Web3: ["Solana", "gRPC", "WebSockets", "Stripe"],
  Frameworks: ["Node.js", "FastAPI", "Next.js", "React"],
};

export const links = {
  github: "https://github.com/Mukunth1004",
  linkedin: "https://www.linkedin.com/in/s-mukunth1004",
  email: "mailto:mukunth.s1004@gmail.com",
};

export const ui = {
  skipToContent: "Skip to content",
  nav: { products: "Products", experience: "Experience", projects: "Projects", openSource: "Open source", stack: "Stack", contact: "Contact" },
  email: "Email me",
  github: "GitHub",
  linkedin: "LinkedIn",
  seeProducts: "See products",
  shapes: "What I build",
  scroll: "Scroll",
  facts: "In numbers",
  products: "Products",
  productsNote: "Solana infrastructure and developer products I work on.",
  myPart: "My part",
  experience: "Experience",
  projects: "Projects",
  projectsNote: "Public repositories, shown with a piece of their source.",
  stackNote: "What I use to build and run these.",
  repository: "Repository",
  viewFile: "View file",
  openSource: "Open source",
  viewPullRequest: "View pull request",
  before: "Before",
  after: "After",
  stack: "Stack",
  contact: "Get in touch",
  copy: "Copy address",
  copied: "Copied",
};
