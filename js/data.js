/* ==========================================================================
   Structured Portfolio Data — Rehman Ali, Full-Stack Software Engineer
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

export const INSPECTOR_FILES = {
  'edge-router.ts': {
    env: 'iad1 · node-22',
    codeHtml: `<span class="tok-kw">export async function</span> <span class="tok-fn">routeIngest</span>(req: <span class="tok-type">Request</span>, ctx: <span class="tok-type">EdgeContext</span>) {
  <span class="tok-kw">const</span> key = req.headers.get(<span class="tok-str">'x-idempotency-key'</span>);
  <span class="tok-kw">if</span> (!key) <span class="tok-kw">return</span> Response.json({ error: <span class="tok-str">'missing_key'</span> }, { status: <span class="tok-num">400</span> });

  <span class="tok-cm">// Deduplicate at edge before touching primary write quorum</span>
  <span class="tok-kw">const</span> cached = <span class="tok-kw">await</span> ctx.kv.get(key);
  <span class="tok-kw">if</span> (cached) <span class="tok-kw">return new</span> Response(cached, { headers: { <span class="tok-str">'x-cache'</span>: <span class="tok-str">'HIT'</span> } });

  <span class="tok-kw">const</span> receipt = <span class="tok-kw">await</span> ctx.quorum.append(<span class="tok-kw">await</span> req.arrayBuffer());
  ctx.waitUntil(ctx.kv.put(key, receipt.id, { ttl: <span class="tok-num">86400</span> }));

  <span class="tok-kw">return</span> Response.json({ id: receipt.id, seq: receipt.seq }, { status: <span class="tok-num">202</span> });
}`,
    rawCode: `export async function routeIngest(req: Request, ctx: EdgeContext) {
  const key = req.headers.get('x-idempotency-key');
  if (!key) return Response.json({ error: 'missing_key' }, { status: 400 });

  const cached = await ctx.kv.get(key);
  if (cached) return new Response(cached, { headers: { 'x-cache': 'HIT' } });

  const receipt = await ctx.quorum.append(await req.arrayBuffer());
  ctx.waitUntil(ctx.kv.put(key, receipt.id, { ttl: 86400 }));

  return Response.json({ id: receipt.id, seq: receipt.seq }, { status: 202 });
}`,
    metrics: [
      { label: 'p99 edge latency', value: '1.8 ms', delta: '-0.4 ms vs last release' },
      { label: 'Throughput', value: '420k/s', delta: '12 regional PoPs' },
      { label: 'Cache hit ratio', value: '98.4%', delta: '+1.2% vs 30d avg' },
      { label: 'Availability', value: '99.99%', delta: '0 failed deploys' }
    ]
  },
  'schema.sql': {
    env: 'pg-16 · primary-rw',
    codeHtml: `<span class="tok-kw">CREATE TABLE</span> ledger_entries (
  id            <span class="tok-type">BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY</span>,
  tx_id         <span class="tok-type">UUID NOT NULL</span>,
  account_id    <span class="tok-type">UUID NOT NULL</span>,
  amount_minor  <span class="tok-type">BIGINT NOT NULL CHECK</span> (amount_minor &lt;&gt; <span class="tok-num">0</span>),
  currency      <span class="tok-type">CHAR(3) NOT NULL</span>,
  recorded_at   <span class="tok-type">TIMESTAMPTZ NOT NULL DEFAULT</span> now()
) <span class="tok-kw">PARTITION BY RANGE</span> (recorded_at);

<span class="tok-cm">-- Enforce balanced double-entry invariants per settlement batch</span>
<span class="tok-kw">CREATE UNIQUE INDEX</span> idx_ledger_idempotency
  <span class="tok-kw">ON</span> ledger_entries (tx_id, account_id, recorded_at);`,
    rawCode: `CREATE TABLE ledger_entries (
  id            BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  tx_id         UUID NOT NULL,
  account_id    UUID NOT NULL,
  amount_minor  BIGINT NOT NULL CHECK (amount_minor <> 0),
  currency      CHAR(3) NOT NULL,
  recorded_at   TIMESTAMPTZ NOT NULL DEFAULT now()
) PARTITION BY RANGE (recorded_at);

CREATE UNIQUE INDEX idx_ledger_idempotency
  ON ledger_entries (tx_id, account_id, recorded_at);`,
    metrics: [
      { label: 'Write commit p99', value: '3.4 ms', delta: 'serializable isolation' },
      { label: 'Partition size', value: '14.2 GB', delta: 'monthly rolling window' },
      { label: 'Index scan share', value: '99.8%', delta: 'zero seq scans' },
      { label: 'Reconciliation', value: '100%', delta: 'hourly invariant checks' }
    ]
  },
  'telemetry.json': {
    env: 'prod · eu-central',
    codeHtml: `{
  <span class="tok-str">"service"</span>: <span class="tok-str">"pulsedb-ingest"</span>,
  <span class="tok-str">"release"</span>: <span class="tok-str">"v2.14.0"</span>,
  <span class="tok-str">"runtime"</span>: { <span class="tok-str">"memoryMb"</span>: <span class="tok-num">148</span>, <span class="tok-str">"gcPauseMs"</span>: <span class="tok-num">0.6</span> },
  <span class="tok-str">"slo"</span>: {
    <span class="tok-str">"p50Ms"</span>: <span class="tok-num">0.7</span>,
    <span class="tok-str">"p99Ms"</span>: <span class="tok-num">1.8</span>,
    <span class="tok-str">"errorRate"</span>: <span class="tok-num">0.0002</span>
  },
  <span class="tok-str">"replicationLagMs"</span>: <span class="tok-num">4.1</span>
}`,
    rawCode: `{
  "service": "pulsedb-ingest",
  "release": "v2.14.0",
  "runtime": { "memoryMb": 148, "gcPauseMs": 0.6 },
  "slo": {
    "p50Ms": 0.7,
    "p99Ms": 1.8,
    "errorRate": 0.0002
  },
  "replicationLagMs": 4.1
}`,
    metrics: [
      { label: 'Heap footprint', value: '148 MB', delta: '-34% vs v2.10' },
      { label: 'GC pause p99', value: '0.6 ms', delta: 'zero frame drops' },
      { label: 'Error budget', value: '99.98%', delta: 'rolling 28 days' },
      { label: 'Replica lag', value: '4.1 ms', delta: 'cross-region sync' }
    ]
  }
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
      { name: 'Edge Gateways', sub: 'TypeScript · Anycast' },
      { name: 'Partition Log', sub: 'Kafka · Snappy' },
      { name: 'Columnar Store', sub: 'ClickHouse · ZSTD' },
      { name: 'Query UI', sub: 'WebGL · Virtualized' }
    ],
    challenge:
      'Existing observability stacks delayed trace visibility by 40 to 90 seconds during traffic spikes and billed unpredictably on high-cardinality user attributes.',
    solution:
      'Built a deterministic edge batching layer with adaptive bloom filters and monthly partitioned columnar tables. Paired it with a keyboard-first trace explorer capable of rendering 50,000 waterfall spans at 60 fps.',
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
      'Architected a multi-currency accounting engine and reconciliation dashboard processing $18M in monthly volume with zero balance drift.',
    metrics: [
      { value: '3.4 ms', label: 'commit p99' },
      { value: '0', label: 'reconciliation drift' },
      { value: '100%', label: 'idempotent retries' }
    ],
    architecture: [
      { name: 'API Gateway', sub: 'Idempotency keys' },
      { name: 'Ledger Core', sub: 'PostgreSQL 16' },
      { name: 'Outbox Worker', sub: 'Exactly-once CDC' },
      { name: 'Audit Console', sub: 'Real-time diffs' }
    ],
    challenge:
      'Webhook retries and concurrent transfers across payment processors caused occasional duplicate postings and slow end-of-day finance reconciliation.',
    solution:
      'Modeled immutable balanced journal entries using PostgreSQL range partitions and serializable transactions, backed by a transactional outbox worker that streams live settlement proofs to an operations interface.',
    stack: ['TypeScript', 'PostgreSQL', 'Go', 'Redis', 'gRPC', 'Terraform']
  },
  {
    id: 'atelier-sync',
    name: 'Atelier Sync',
    category: 'Developer tools',
    filterKey: 'tools',
    year: '2025',
    tagline: 'Local-first API schema workbench with live contract diffing',
    summary:
      'Created a desktop-class web workbench for designing OpenAPI contracts, simulating edge latency, and generating typed TypeScript clients in one keystroke.',
    metrics: [
      { value: '14 ms', label: 'local diff render' },
      { value: '0 B', label: 'runtime client deps' },
      { value: '38%', label: 'faster PR review' }
    ],
    architecture: [
      { name: 'CRDT Store', sub: 'IndexedDB · Local' },
      { name: 'AST Differ', sub: 'WASM Parser' },
      { name: 'Mock Proxy', sub: 'Service Worker' },
      { name: 'SDK Emitter', sub: 'Strict TS Types' }
    ],
    challenge:
      'Backend and frontend engineers routinely drifted out of sync on payload changes, discovering breaking field renames only in staging.',
    solution:
      'Engineered an offline-first browser editor that parses OpenAPI 3.1 schemas in WebAssembly, flags breaking diffs inline, and hot-reloads typed fetch clients locally.',
    stack: ['TypeScript', 'WebAssembly', 'IndexedDB', 'OpenAPI 3.1', 'CSS Architecture']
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
      { name: 'Event Ingest', sub: 'HMAC Signed' },
      { name: 'Tenant Queues', sub: 'Fair Scheduling' },
      { name: 'Dispatcher', sub: 'Circuit Breakers' },
      { name: 'Replay Portal', sub: 'Request Inspector' }
    ],
    challenge:
      'A single slow customer endpoint could saturate shared worker pools and delay time-sensitive billing notifications for unrelated tenants.',
    solution:
      'Implemented weighted fair queuing per tenant with isolated worker concurrency caps, automatic circuit breaking, and one-click batch replay from an interactive payload log.',
    stack: ['Node.js', 'Redis Streams', 'PostgreSQL', 'React', 'AWS ECS']
  },
  {
    id: 'canvasdoc',
    name: 'CanvasDoc',
    category: 'Web platforms',
    filterKey: 'platforms',
    year: '2024',
    tagline: 'Multiplayer technical RFC editor built for engineering teams',
    summary:
      'Built a low-latency collaborative document platform with structured architecture diagrams, inline code reviews, and instant static PDF export.',
    metrics: [
      { value: '60 fps', label: 'typing & pan rate' },
      { value: '24 ms', label: 'cursor sync p95' },
      { value: '18 KB', label: 'core gzip bundle' }
    ],
    architecture: [
      { name: 'Editor Core', sub: 'ContentEditable' },
      { name: 'Sync Engine', sub: 'WebSockets · Yjs' },
      { name: 'Snapshot API', sub: 'S3 Versioned' },
      { name: 'Print Engine', sub: 'CSS Paged Media' }
    ],
    challenge:
      'Teams split architectural specs across markdown repos, slide decks, and diagram tools, causing design decisions to go stale after implementation.',
    solution:
      'Combined a minimal rich-text canvas with live embedded sequence blocks and versioned approval threads, keeping the client bundle lean enough to open in under 150 ms.',
    stack: ['TypeScript', 'WebSockets', 'Yjs', 'PostgreSQL', 'Cloudflare Workers']
  }
];

export const CRAFT_LAYERS = {
  frontend: {
    title: 'Fluid interfaces engineered for 60 fps responsiveness',
    description:
      'Every interaction starts from real browser frame budgets. I compose semantic HTML, custom CSS systems, and strict TypeScript state machines so interfaces feel tactile and immediate across desktop and mobile.',
    specs: [
      { key: 'Interaction to Next Paint (INP)', value: '< 40 ms' },
      { key: 'Core bundle budget', value: '< 35 KB gzip' },
      { key: 'Animation pipeline', value: 'GPU transform & opacity only' },
      { key: 'Accessibility baseline', value: 'WCAG 2.2 AA · full keyboard' }
    ],
    chartTitle: 'Frame budget by interface layer',
    chartUnit: 'ms per frame (16.6 ms cap)',
    bars: [
      { label: 'Layout & paint', value: '1.9 ms', pct: 22, primary: false },
      { label: 'State diff', value: '2.4 ms', pct: 28, primary: false },
      { label: 'GPU composite', value: '0.8 ms', pct: 12, primary: true },
      { label: 'Idle headroom', value: '11.5 ms', pct: 84, primary: false }
    ],
    filename: 'motion-controller.ts',
    runtime: '60 Hz · 120 Hz ProMotion',
    codeHtml: `<span class="tok-cm">// Measure once, transform cleanly without forcing layout thrash</span>
<span class="tok-kw">export function</span> <span class="tok-fn">moveThumb</span>(thumb: <span class="tok-type">HTMLElement</span>, target: <span class="tok-type">HTMLElement</span>) {
  <span class="tok-kw">const</span> { offsetLeft, offsetWidth } = target;

  requestAnimationFrame(() =&gt; {
    thumb.style.width = <span class="tok-str">\`\${offsetWidth}px\`</span>;
    thumb.style.transform = <span class="tok-str">\`translate3d(\${offsetLeft - 4}px, 0, 0)\`</span>;
  });
}

<span class="tok-cm">// Honor user motion preferences at the system level</span>
<span class="tok-kw">export const</span> prefersReducedMotion = () =&gt;
  window.matchMedia(<span class="tok-str">'(prefers-reduced-motion: reduce)'</span>).matches;`
  },
  backend: {
    title: 'Predictable APIs built around idempotency and clear contracts',
    description:
      'Production APIs fail in subtle ways under retries, network partitions, and burst traffic. I design strict schemas, bounded timeouts, and observable data access paths that stay calm under load.',
    specs: [
      { key: 'API contract format', value: 'OpenAPI 3.1 / gRPC' },
      { key: 'Write safety', value: 'Idempotency keys + DB constraints' },
      { key: 'Query discipline', value: 'Indexed plans · zero N+1' },
      { key: 'Observability', value: 'Structured OpenTelemetry traces' }
    ],
    chartTitle: 'Request latency distribution under 5k req/s',
    chartUnit: 'milliseconds (lower is faster)',
    bars: [
      { label: 'p50 median', value: '4.2 ms', pct: 14, primary: false },
      { label: 'p90', value: '9.8 ms', pct: 32, primary: false },
      { label: 'p99 target', value: '18.4 ms', pct: 58, primary: true },
      { label: 'SLO ceiling', value: '32.0 ms', pct: 100, primary: false }
    ],
    filename: 'settlement-service.ts',
    runtime: 'PostgreSQL 16 · Node 22',
    codeHtml: `<span class="tok-kw">export async function</span> <span class="tok-fn">postTransfer</span>(db: <span class="tok-type">Pool</span>, cmd: <span class="tok-type">TransferCmd</span>) {
  <span class="tok-kw">return</span> db.transaction(<span class="tok-str">'SERIALIZABLE'</span>, <span class="tok-kw">async</span> (tx) =&gt; {
    <span class="tok-kw">const</span> existing = <span class="tok-kw">await</span> tx.findByKey(cmd.idempotencyKey);
    <span class="tok-kw">if</span> (existing) <span class="tok-kw">return</span> existing;

    <span class="tok-kw">await</span> tx.insertBalancedEntries([
      { accountId: cmd.from, amountMinor: -cmd.amountMinor },
      { accountId: cmd.to,   amountMinor: +cmd.amountMinor }
    ]);

    <span class="tok-kw">return</span> tx.enqueueOutbox(<span class="tok-str">'transfer.settled'</span>, { txId: cmd.txId });
  });
}`
  },
  cloud: {
    title: 'Reproducible cloud infrastructure with zero-downtime releases',
    description:
      'Infrastructure should be boring, version-controlled, and fast to recover. I automate CI pipelines, immutable container builds, and progressive rollouts so shipping daily carries low operational risk.',
    specs: [
      { key: 'Infrastructure as code', value: 'Terraform · Docker' },
      { key: 'Deployment strategy', value: 'Canary with auto-rollback' },
      { key: 'Cold deploy window', value: '< 90 seconds end-to-end' },
      { key: 'Security posture', value: 'Least-privilege IAM · OIDC' }
    ],
    chartTitle: 'CI/CD release pipeline stage durations',
    chartUnit: 'seconds per production deploy',
    bars: [
      { label: 'Type & lint', value: '14 s', pct: 24, primary: false },
      { label: 'Unit & API', value: '28 s', pct: 48, primary: false },
      { label: 'Canary verify', value: '36 s', pct: 64, primary: true },
      { label: 'Global swap', value: '11 s', pct: 20, primary: false }
    ],
    filename: 'release.tf',
    runtime: 'AWS ECS · Edge Workers',
    codeHtml: `<span class="tok-kw">resource</span> <span class="tok-str">"aws_ecs_service"</span> <span class="tok-str">"api"</span> {
  name                               = <span class="tok-str">"core-api-prod"</span>
  desired_count                      = <span class="tok-num">6</span>
  deployment_minimum_healthy_percent = <span class="tok-num">100</span>
  deployment_maximum_percent         = <span class="tok-num">200</span>

  deployment_circuit_breaker {
    enable   = <span class="tok-kw">true</span>
    rollback = <span class="tok-kw">true</span>
  }

  health_check_grace_period_seconds = <span class="tok-num">15</span>
}`
  }
};

export const EXPERIENCE = [
  {
    period: '2024 — Present',
    role: 'Senior Full-Stack Engineer',
    org: 'Independent & Product Engineering Partner',
    summary:
      'Partnering with early- and growth-stage software teams to architect core web platforms, high-throughput APIs, and design systems from initial specification to production scale.'
  },
  {
    period: '2022 — 2024',
    role: 'Full-Stack Software Engineer',
    org: 'Cloud & Developer Infrastructure',
    summary:
      'Led development of multi-tenant telemetry dashboards, PostgreSQL data pipelines, and real-time collaborative workspaces. Reduced median API response time by 58% across 14 core endpoints.'
  },
  {
    period: '2020 — 2022',
    role: 'Software Engineer',
    org: 'Web Platform & Product Systems',
    summary:
      'Built accessible component libraries, automated CI/CD release workflows, and billing integrations serving thousands of active daily workspaces.'
  }
];
