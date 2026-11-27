/* ==========================================================================
   Structured Portfolio Data — Rehman Ali, Full-Stack Software Engineer
   Plain, human, outcome-focused copy. Zero AI jargon, zero fake telemetry.
   ========================================================================== */

export const PROFILE = {
  name: 'Rehman Ali',
  role: 'Full-Stack Software Engineer',
  email: 'abdulrehmanb119@gmail.com',
  phone: '0325-2951875',
  phoneHref: 'tel:+923252951875',
  whatsapp: 'https://wa.me/923252951875',
  github: 'https://github.com/abdulrehmanb119-maker'
};

export const PROJECTS = [
  {
    id: 'pulsedb',
    name: 'PulseDB',
    category: 'Distributed systems',
    filterKey: 'systems',
    year: '2026',
    tagline: 'Real-time event ingestion and query engine for high-traffic web apps',
    summary:
      'Built an edge telemetry pipeline across 12 regions that reduced p99 query latency from 410 ms to 28 ms.',
    metrics: [
      { value: '28 ms', label: 'p99 query time' },
      { value: '420k/s', label: 'peak events' },
      { value: '99.99%', label: 'uptime' }
    ],
    architecture: [
      { name: 'Edge Gateways', sub: '12 Regions' },
      { name: 'Stream Log', sub: 'Batched Ingest' },
      { name: 'Columnar Store', sub: 'ClickHouse' },
      { name: 'Trace Explorer', sub: 'Web Interface' }
    ],
    challenge:
      'Existing monitoring tools delayed trace visibility during traffic spikes and made high-volume event filtering slow for product engineers.',
    solution:
      'Designed an edge batching pipeline paired with partitioned columnar storage and a fast browser trace viewer capable of filtering tens of thousands of spans smoothly.',
    stack: ['TypeScript', 'Node.js', 'ClickHouse', 'Kafka', 'Go', 'PostgreSQL', 'Docker']
  },
  {
    id: 'clearledger',
    name: 'ClearLedger',
    category: 'Distributed systems',
    filterKey: 'systems',
    year: '2025',
    tagline: 'Double-entry financial ledger with strict retry safety and live audits',
    summary:
      'Engineered a multi-currency accounting core and operations dashboard handling $18M in monthly volume with zero balance discrepancies.',
    metrics: [
      { value: '$18M', label: 'monthly settled' },
      { value: '3.4 ms', label: 'write commit' },
      { value: 'Zero', label: 'balance drift' }
    ],
    architecture: [
      { name: 'Payment API', sub: 'Idempotent' },
      { name: 'Ledger Store', sub: 'PostgreSQL 16' },
      { name: 'Event Worker', sub: 'Outbox Sync' },
      { name: 'Audit Portal', sub: 'Live Reports' }
    ],
    challenge:
      'Duplicate webhooks and concurrent transfers across payment providers created reconciliation mismatches and slow end-of-day closes.',
    solution:
      'Modeled immutable balanced journal entries inside partitioned PostgreSQL tables with strict idempotency keys and a real-time reconciliation console.',
    stack: ['TypeScript', 'PostgreSQL', 'Go', 'Redis', 'gRPC', 'Terraform']
  },
  {
    id: 'atelier-sync',
    name: 'Atelier Sync',
    category: 'Developer tools',
    filterKey: 'tools',
    year: '2025',
    tagline: 'Local-first API design workspace with instant breaking-change checks',
    summary:
      'Created a fast browser workbench for authoring OpenAPI specs, catching breaking payload edits early, and generating typed clients.',
    metrics: [
      { value: '14 ms', label: 'local check' },
      { value: '38%', label: 'faster reviews' },
      { value: 'Offline', label: 'local-first' }
    ],
    architecture: [
      { name: 'Local Storage', sub: 'IndexedDB' },
      { name: 'Spec Checker', sub: 'WebAssembly' },
      { name: 'Mock Server', sub: 'Browser Worker' },
      { name: 'Client Output', sub: 'TypeScript' }
    ],
    challenge:
      'Frontend and backend teams frequently shipped mismatched API payloads, catching breaking changes only after staging deploys.',
    solution:
      'Built an offline-capable schema studio that parses OpenAPI 3.1 directly in the browser and highlights incompatible changes before pull requests open.',
    stack: ['TypeScript', 'WebAssembly', 'IndexedDB', 'OpenAPI 3.1', 'CSS']
  },
  {
    id: 'relaykit',
    name: 'RelayKit',
    category: 'Web platforms',
    filterKey: 'platforms',
    year: '2024',
    tagline: 'Reliable outbound webhook delivery with per-customer isolation',
    summary:
      'Built fair-queued delivery workers, automatic circuit breakers, and a self-serve replay dashboard that cut integration support tickets by 61%.',
    metrics: [
      { value: '6.2M', label: 'daily events' },
      { value: '-61%', label: 'support load' },
      { value: '120 ms', label: 'median delivery' }
    ],
    architecture: [
      { name: 'Event Intake', sub: 'Signed Hooks' },
      { name: 'Fair Queues', sub: 'Per Tenant' },
      { name: 'Workers', sub: 'Auto Backoff' },
      { name: 'Replay UI', sub: 'Self-Serve' }
    ],
    challenge:
      'A single unresponsive customer server could clog shared queues and delay billing notifications for everyone else.',
    solution:
      'Isolated delivery concurrency per customer with automatic backoff and gave teams a clear delivery log with one-click event replay.',
    stack: ['Node.js', 'Redis Streams', 'PostgreSQL', 'React', 'AWS ECS']
  },
  {
    id: 'canvasdoc',
    name: 'CanvasDoc',
    category: 'Web platforms',
    filterKey: 'platforms',
    year: '2024',
    tagline: 'Real-time collaborative technical writing workspace for engineering teams',
    summary:
      'Shipped a lightweight multiplayer editor with live presence, structured architecture diagrams, and clean PDF export.',
    metrics: [
      { value: '24 ms', label: 'live sync' },
      { value: '18 KB', label: 'editor bundle' },
      { value: '60 fps', label: 'smooth canvas' }
    ],
    architecture: [
      { name: 'Editor View', sub: 'Rich Canvas' },
      { name: 'Sync Layer', sub: 'WebSockets' },
      { name: 'History', sub: 'Snapshots' },
      { name: 'Export', sub: 'Clean PDF' }
    ],
    challenge:
      'Engineering specs lived scattered across docs, diagrams, and chat threads, going out of date within weeks of implementation.',
    solution:
      'Unified focused long-form writing with embedded live diagrams and versioned review threads in a fast, low-overhead web app.',
    stack: ['TypeScript', 'WebSockets', 'Yjs', 'PostgreSQL', 'Cloudflare Workers']
  }
];

export const CRAFT_LAYERS = {
  frontend: {
    headline: 'Interfaces that feel natural on every screen.',
    summary:
      'I build web applications with clean structure, responsive layouts, and fluid interactions that work just as effortlessly on a phone as on a desktop monitor.',
    callouts: [
      { figure: 'Fast loads', caption: 'Lean pages that open cleanly without heavy framework bloat' },
      { figure: 'Accessible', caption: 'Full keyboard navigation, legible contrast, and clear focus states' }
    ],
    pillars: [
      {
        title: 'Responsive layout craft',
        body: 'Spacing, typography, and touch targets tailored deliberately for mobile, tablet, and widescreen displays.'
      },
      {
        title: 'Fluid interactions',
        body: 'Restrained transitions and instant visual feedback that clarify navigation without distracting from content.'
      },
      {
        title: 'Maintainable UI systems',
        body: 'Reusable components and shared design tokens so teams can ship new screens quickly and consistently.'
      }
    ]
  },
  backend: {
    headline: 'APIs and databases built to stay dependable.',
    summary:
      'From relational data modeling to high-volume endpoints, I design backend services that handle retries gracefully and keep critical business data accurate.',
    callouts: [
      { figure: 'Safe writes', caption: 'Idempotent endpoints and database constraints that prevent duplicate records' },
      { figure: 'Clear contracts', caption: 'Well-typed APIs that keep frontend and backend teams moving in sync' }
    ],
    pillars: [
      {
        title: 'Relational data modeling',
        body: 'Clean PostgreSQL schemas, thoughtful indexing, and transactional integrity built to hold up as tables grow.'
      },
      {
        title: 'Resilient service design',
        body: 'Bounded timeouts, fair rate limits, and clean background queues that keep traffic spikes from cascading.'
      },
      {
        title: 'Actionable visibility',
        body: 'Structured logging and clear error reporting so issues are diagnosed in minutes rather than hours.'
      }
    ]
  },
  cloud: {
    headline: 'Calm, automated deployments from commit to production.',
    summary:
      'Infrastructure should stay predictable and easy to reason about. I set up repeatable cloud environments and automated release pipelines so shipping is routine.',
    callouts: [
      { figure: 'Zero downtime', caption: 'Progressive rollouts with automated health checks and quick rollback' },
      { figure: 'Reproducible', caption: 'Version-controlled environments across local development, staging, and production' }
    ],
    pillars: [
      {
        title: 'Automated delivery',
        body: 'CI/CD pipelines that verify builds, run automated checks, and deploy cleanly without manual steps.'
      },
      {
        title: 'Edge performance',
        body: 'Global caching, optimized media delivery, and strict HTTPS so visitors load pages fast anywhere.'
      },
      {
        title: 'Security by default',
        body: 'Least-privilege access, clean secret handling, and sensible HTTP headers configured from day one.'
      }
    ]
  }
};
