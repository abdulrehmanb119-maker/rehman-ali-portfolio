/* ==========================================================================
   Structured Portfolio Data — Rehman Ali, Full-Stack Software Engineer
   Zero raw code snippets — pure product craft, outcomes, and system blueprints.
   ========================================================================== */

export const PROFILE = {
  name: 'Rehman Ali',
  role: 'Full-Stack Software Engineer',
  email: 'abdulrehmanb119@gmail.com',
  phone: '0325-2951875',
  phoneHref: 'tel:+923252951875',
  whatsapp: 'https://wa.me/923252951875',
  github: 'https://github.com/abdulrehmanb119-maker',
  location: 'Available for remote & hybrid engineering roles'
};

export const PROJECTS = [
  {
    id: 'pulsedb',
    name: 'PulseDB',
    category: 'Distributed systems',
    filterKey: 'systems',
    year: '2026',
    tagline: 'Edge telemetry ingestion and query engine for high-frequency web apps',
    summary:
      'Designed an append-only telemetry pipeline ingesting structured browser and API spans across 12 edge regions, cutting p99 query latency from 410 ms to 28 ms.',
    metrics: [
      { value: '1.8 ms', label: 'p99 edge ingest' },
      { value: '420k/s', label: 'sustained events' },
      { value: '99.99%', label: '30-day uptime' }
    ],
    architecture: [
      { name: 'Edge Gateways', sub: 'Anycast · 12 PoPs' },
      { name: 'Partition Log', sub: 'Stream Batching' },
      { name: 'Columnar Store', sub: 'ClickHouse · ZSTD' },
      { name: 'Explorer UI', sub: '60 fps Trace View' }
    ],
    challenge:
      'Existing observability stacks delayed trace visibility by 40 to 90 seconds during traffic spikes and billed unpredictably on high-cardinality user attributes.',
    solution:
      'Built a deterministic edge batching layer with adaptive bloom filters and monthly partitioned columnar tables, paired with a keyboard-first trace explorer rendering 50,000 waterfall spans at 60 fps.',
    stack: ['TypeScript', 'Node.js', 'ClickHouse', 'Kafka', 'Go', 'PostgreSQL', 'Docker']
  },
  {
    id: 'clearledger',
    name: 'ClearLedger',
    category: 'Distributed systems',
    filterKey: 'systems',
    year: '2025',
    tagline: 'Double-entry settlement core with strict idempotency and audit trails',
    summary:
      'Architected a multi-currency accounting engine and reconciliation platform processing $18M in monthly volume with zero balance drift.',
    metrics: [
      { value: '3.4 ms', label: 'commit p99' },
      { value: '0', label: 'reconciliation drift' },
      { value: '100%', label: 'idempotent retries' }
    ],
    architecture: [
      { name: 'API Gateway', sub: 'Idempotency Keys' },
      { name: 'Ledger Core', sub: 'PostgreSQL 16' },
      { name: 'Outbox Worker', sub: 'Exactly-Once CDC' },
      { name: 'Audit Console', sub: 'Real-Time Proofs' }
    ],
    challenge:
      'Webhook retries and concurrent transfers across payment processors caused occasional duplicate postings and slow end-of-day finance reconciliation.',
    solution:
      'Modeled immutable balanced journal entries using partitioned relational storage and serializable transactions, backed by a transactional outbox streaming live settlement proofs to an operations dashboard.',
    stack: ['TypeScript', 'PostgreSQL', 'Go', 'Redis', 'gRPC', 'Terraform']
  },
  {
    id: 'atelier-sync',
    name: 'Atelier Sync',
    category: 'Developer tools',
    filterKey: 'tools',
    year: '2025',
    tagline: 'Local-first API contract studio with real-time schema verification',
    summary:
      'Created a desktop-class web workspace for designing OpenAPI contracts, simulating edge latency, and verifying payload compatibility before merge.',
    metrics: [
      { value: '14 ms', label: 'local diff render' },
      { value: '0 B', label: 'runtime client deps' },
      { value: '38%', label: 'faster PR review' }
    ],
    architecture: [
      { name: 'Local Store', sub: 'Offline-First Sync' },
      { name: 'Schema Engine', sub: 'WASM Analyzer' },
      { name: 'Latency Proxy', sub: 'Edge Simulator' },
      { name: 'Client Studio', sub: 'Typed SDKs' }
    ],
    challenge:
      'Backend and frontend engineers routinely drifted out of sync on payload changes, discovering breaking field renames only in staging.',
    solution:
      'Engineered an offline-first browser studio that validates OpenAPI 3.1 contracts in WebAssembly, highlights breaking changes visually, and keeps frontend and backend teams aligned from the first draft.',
    stack: ['TypeScript', 'WebAssembly', 'IndexedDB', 'OpenAPI 3.1', 'Design Systems']
  },
  {
    id: 'relaykit',
    name: 'RelayKit',
    category: 'Web platforms',
    filterKey: 'platforms',
    year: '2024',
    tagline: 'Resilient outbound webhook delivery and dead-letter replay platform',
    summary:
      'Engineered exponential-backoff queues, per-tenant circuit breakers, and an inspection portal that cut customer integration support tickets by 61%.',
    metrics: [
      { value: '6.2M', label: 'daily deliveries' },
      { value: '-61%', label: 'support tickets' },
      { value: '120 ms', label: 'median dispatch' }
    ],
    architecture: [
      { name: 'Event Ingest', sub: 'Signed Payloads' },
      { name: 'Tenant Queues', sub: 'Fair Scheduling' },
      { name: 'Dispatcher', sub: 'Circuit Breakers' },
      { name: 'Replay Portal', sub: 'Visual Inspector' }
    ],
    challenge:
      'A single slow customer endpoint could saturate shared worker pools and delay time-sensitive billing notifications for unrelated tenants.',
    solution:
      'Implemented weighted fair queuing per tenant with isolated worker concurrency caps, automatic circuit breaking, and one-click batch replay from an interactive delivery timeline.',
    stack: ['Node.js', 'Redis Streams', 'PostgreSQL', 'React', 'AWS ECS']
  },
  {
    id: 'canvasdoc',
    name: 'CanvasDoc',
    category: 'Web platforms',
    filterKey: 'platforms',
    year: '2024',
    tagline: 'Multiplayer technical RFC workspace built for product teams',
    summary:
      'Built a low-latency collaborative document platform with structured architecture canvases, inline feedback threads, and instant publication export.',
    metrics: [
      { value: '60 fps', label: 'canvas frame rate' },
      { value: '24 ms', label: 'cursor sync p95' },
      { value: '18 KB', label: 'core gzip bundle' }
    ],
    architecture: [
      { name: 'Editor Surface', sub: 'Custom Canvas' },
      { name: 'Sync Engine', sub: 'WebSockets · CRDT' },
      { name: 'Version Store', sub: 'Instant Snapshots' },
      { name: 'Print Export', sub: 'Vector PDF' }
    ],
    challenge:
      'Teams split architectural specs across markdown repos, slide decks, and diagram tools, causing design decisions to go stale after launch.',
    solution:
      'Combined a focused collaborative writing surface with live embedded architecture blocks and versioned approval workflows, opening documents in under 150 ms.',
    stack: ['TypeScript', 'WebSockets', 'Yjs', 'PostgreSQL', 'Cloudflare Workers']
  }
];

export const CRAFT_LAYERS = {
  frontend: {
    title: 'Tactile interfaces tuned for 60 and 120 Hz displays',
    description:
      'Every screen starts from real human perception and strict frame budgets. I pair disciplined typography, optical spacing, and GPU-composited motion so web software responds with native immediacy.',
    specs: [
      { key: 'Interaction response (INP)', value: '< 40 ms' },
      { key: 'Core bundle budget', value: '< 35 KB gzip' },
      { key: 'Motion pipeline', value: 'GPU transform & opacity' },
      { key: 'Accessibility standard', value: 'WCAG 2.2 AA · keyboard' }
    ],
    chartTitle: 'Frame budget by interface stage',
    chartUnit: 'ms per frame (16.6 ms cap)',
    bars: [
      { label: 'Layout & paint', value: '1.9 ms', pct: 22, primary: false },
      { label: 'State update', value: '2.4 ms', pct: 28, primary: false },
      { label: 'GPU composite', value: '0.8 ms', pct: 12, primary: true },
      { label: 'Idle headroom', value: '11.5 ms', pct: 84, primary: false }
    ],
    blueprintTitle: 'Interface delivery pipeline',
    blueprintMeta: '60 / 120 Hz · Zero layout shift',
    nodes: [
      {
        step: '01',
        title: 'Design tokens & surface system',
        sub: '4px spatial rhythm, optical contrast ramps, responsive scale',
        metric: 'Zero drift',
        detail:
          'Every color step, border radius, and typographic proportion is governed by a unified token system so new screens stay consistent without manual overrides.'
      },
      {
        step: '02',
        title: 'Deterministic state & optimistic UI',
        sub: 'Instant visual confirmation with graceful network reconciliation',
        metric: '< 16 ms',
        detail:
          'User actions update the interface immediately while syncing cleanly with the backend, eliminating spinners and jarring page reloads.'
      },
      {
        step: '03',
        title: 'GPU-composited motion choreography',
        sub: 'Single deceleration curve across reveals, sheets, and controls',
        metric: '60 fps',
        detail:
          'Transitions animate only transform and opacity on the compositor layer, keeping scroll and touch interactions silky on laptops and phones alike.'
      },
      {
        step: '04',
        title: 'Keyboard & assistive parity',
        sub: 'Focus management, command palette, reduced-motion respect',
        metric: 'WCAG AA',
        detail:
          'Every sheet, menu, and switcher works seamlessly via pointer, touch, and keyboard shortcuts while honoring system accessibility preferences.'
      }
    ]
  },
  backend: {
    title: 'Resilient APIs designed for clarity and zero data drift',
    description:
      'Production services face retries, traffic spikes, and partial network failures every day. I architect typed contracts, strict database invariants, and transparent tracing that stay steady under load.',
    specs: [
      { key: 'Contract specification', value: 'OpenAPI 3.1 / gRPC' },
      { key: 'Write safety', value: 'Idempotency + DB constraints' },
      { key: 'Query discipline', value: 'Indexed plans · zero N+1' },
      { key: 'Observability', value: 'End-to-end trace spans' }
    ],
    chartTitle: 'Request latency profile under 5k req/s',
    chartUnit: 'milliseconds (lower is faster)',
    bars: [
      { label: 'p50 median', value: '4.2 ms', pct: 14, primary: false },
      { label: 'p90', value: '9.8 ms', pct: 32, primary: false },
      { label: 'p99 target', value: '18.4 ms', pct: 58, primary: true },
      { label: 'SLO ceiling', value: '32.0 ms', pct: 100, primary: false }
    ],
    blueprintTitle: 'Request integrity lifecycle',
    blueprintMeta: 'PostgreSQL 16 · Strict isolation',
    nodes: [
      {
        step: '01',
        title: 'Edge validation & rate fairness',
        sub: 'Schema verification, auth tokens, and per-tenant limits at entry',
        metric: '0.9 ms',
        detail:
          'Malformed payloads and abusive spikes are rejected at the edge before consuming primary application or database capacity.'
      },
      {
        step: '02',
        title: 'Idempotent command execution',
        sub: 'Safe retries on unstable connections without duplicate writes',
        metric: '100% safe',
        detail:
          'Every mutating request carries a deterministic idempotency key so client or webhook retries always return the exact original outcome.'
      },
      {
        step: '03',
        title: 'Partitioned relational storage',
        sub: 'Balanced indexes, range partitions, and transactional guarantees',
        metric: '3.4 ms p99',
        detail:
          'Data models enforce business invariants directly inside PostgreSQL so reporting, billing, and ledger totals stay accurate under concurrency.'
      },
      {
        step: '04',
        title: 'Asynchronous event outbox',
        sub: 'Reliable webhook dispatch, notifications, and analytics fan-out',
        metric: 'Exactly-once',
        detail:
          'Downstream side effects are written in the same transaction and delivered asynchronously with backoff and dead-letter replay.'
      }
    ]
  },
  cloud: {
    title: 'Automated cloud delivery with calm, zero-downtime releases',
    description:
      'Great infrastructure disappears into the background. I build reproducible cloud environments, progressive canary rollouts, and crisp health checks so teams ship daily with complete confidence.',
    specs: [
      { key: 'Environment provisioning', value: 'Terraform · Docker' },
      { key: 'Release strategy', value: 'Canary with auto-rollback' },
      { key: 'End-to-end deploy window', value: '< 90 seconds' },
      { key: 'Security posture', value: 'Least-privilege IAM · OIDC' }
    ],
    chartTitle: 'Automated release stage durations',
    chartUnit: 'seconds per production deploy',
    bars: [
      { label: 'Static checks', value: '14 s', pct: 24, primary: false },
      { label: 'Test suite', value: '28 s', pct: 48, primary: false },
      { label: 'Canary verify', value: '36 s', pct: 64, primary: true },
      { label: 'Global swap', value: '11 s', pct: 20, primary: false }
    ],
    blueprintTitle: 'Zero-downtime release topology',
    blueprintMeta: 'Multi-region · Auto-rollback',
    nodes: [
      {
        step: '01',
        title: 'Immutable build artifacts',
        sub: 'Reproducible containers verified by automated integration suites',
        metric: '42 s build',
        detail:
          'Every commit produces a signed, immutable container image tested against ephemeral databases before ever touching staging or production.'
      },
      {
        step: '02',
        title: 'Progressive canary traffic shift',
        sub: 'Gradual rollout monitoring live error rates and p99 latency',
        metric: '5% → 100%',
        detail:
          'New releases receive a small slice of real traffic first while automated probes compare latency and error budgets against baseline.'
      },
      {
        step: '03',
        title: 'Instant automated rollback',
        sub: 'Circuit-broken deployments revert in seconds on anomaly',
        metric: '< 10 s',
        detail:
          'If health probes detect elevated latency or failed checks, traffic drains back to the previous verified image without manual intervention.'
      },
      {
        step: '04',
        title: 'Global edge caching & TLS',
        sub: 'Anycast routing, immutable asset headers, and strict HTTPS',
        metric: '99.99% SLA',
        detail:
          'Static bundles and media sit at global edge nodes close to every visitor while API routes maintain clean, low-jitter regional routing.'
      }
    ]
  }
};
