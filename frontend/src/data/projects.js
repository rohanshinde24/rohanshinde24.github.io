const github = 'https://github.com/rohanshinde24';

export const featuredProjects = [
  {
    id: 'orbit',
    name: 'Orbit',
    category: 'Distributed job scheduling',
    headline: 'Job scheduling with worker recovery and stale-result rejection.',
    description:
      'Assigns jobs to available workers, retries abandoned work after lease expiry, and checks completion against the current assignment.',
    tech: 'Java · gRPC · PostgreSQL · etcd',
    link: `${github}/Orbit`,
    evidence: `${github}/Orbit/blob/HEAD/benchmark/reports/failover-20260920-132736.txt`,
    evidenceLabel: 'Failover results',
    problem:
      'A worker whose lease expires may continue running after its job has been reassigned. The scheduler must reject the old assignment’s completion while allowing the replacement worker to finish.',
    decision:
      'PostgreSQL stores job state and a monotonically increasing epoch for each assignment. Completion writes must match the current epoch. Worker leases trigger reassignment, and etcd elects the active scheduler from three control-plane instances.',
    result:
      'All 40,000 jobs completed during a local Docker run with nine consecutive leader terminations. Median handover was 2.929 seconds, and 125 stale completions were rejected. A separate eight-worker run reached 1,086 dispatches per second.',
    limitation:
      'All components ran on one Apple Silicon laptop under Docker. PostgreSQL is unreplicated. Cross-machine performance remains unmeasured.',
    metric: '2.9 s',
    metricLabel:
      'median scheduler handover across nine local leader terminations',
  },
  {
    id: 'onramp',
    name: 'Onramp',
    category: 'Marketplace operations',
    headline: 'Case management with policy checks and approval controls.',
    description:
      'An operator console for worker onboarding, quality reviews, and payouts. Staff review evidence, approve proposed resolutions according to their role, and inspect each case’s audit history.',
    tech: 'Python · React · Temporal · Kafka · PostgreSQL',
    link: `${github}/Onramp`,
    evidence: `${github}/Onramp/blob/HEAD/docs/BENCHMARKS.md`,
    evidenceLabel: 'Evaluation and load tests',
    problem:
      'Payout decisions depend on worker identity, case evidence, and the policy in effect at the incident time. These checks must hold when a case resumes, an approval is reused, or a request is retried.',
    decision:
      'Investigators use read-only tools scoped to one case. Temporal coordinates the case lifecycle. Before writing to the marketplace, an action gateway rechecks identity, evidence, policy, approval, and payout amount. Idempotency keys make retries safe.',
    result:
      'Removing redundant Temporal round trips reduced intake-to-proposal p99 from 54.6 seconds to 6.2–6.4 seconds at 25 intakes per second in local tests. The workflow reuses activity results and executes remaining reads as local activities.',
    limitation:
      'The load test used synthetic cases resolved by deterministic checks, one laptop, and a Temporal development server. Scripted safety evaluations and live-model judgment evaluations are reported separately. AWS staging is pending.',
    metric: '54.6 → 6.3 s',
    metricLabel: 'approximate intake-to-proposal p99 at 25/s, local tests',
  },
  {
    id: 'rivet',
    name: 'Rivet',
    category: 'Replicated storage',
    headline: 'A replicated key-value store with custom Raft consensus.',
    description:
      'Three Go replicas persist writes through a majority quorum, recover after crashes, and synchronize lagging nodes through snapshots.',
    tech: 'Go · Raft · gRPC · Write-ahead logging',
    link: `${github}/rivet`,
    evidence: `${github}/rivet/blob/HEAD/internal/node/campaign_test.go`,
    evidenceLabel: 'Networked fault tests',
    problem:
      'A replica can crash after receiving a message but before persisting or applying the log entry. Acknowledgements must follow persistence so a client cannot receive success for an unrecoverable write.',
    decision:
      'The Raft core is deterministic. A node driver handles disk I/O, transport, timers, and state application. Writes return after a majority persists the entry and the leader applies it. Reads commit a log barrier before accessing local state.',
    result:
      'Nightly CI runs 10,000 seeded Raft fault schedules per election configuration. Separate TCP/gRPC tests check concurrent operation histories and snapshot catch-up. Subprocess tests terminate replicas abruptly and check that acknowledged writes survive.',
    limitation:
      'The current store has one shard and three fixed voters. Sharding, dynamic membership, TLS, and authentication are not implemented.',
    metric: '3 replicas',
    metricLabel:
      'replicated writes with an independent durable log on each node',
  },
];

export const additionalProjects = [
  {
    name: 'LedgerFlow',
    category: 'Financial systems',
    description:
      'Invoice and payment reconciliation with a Java financial core and read-only agent investigations.',
    fullDescription:
      'The Java financial core commits operation keys, accounting changes, and audit events in one PostgreSQL transaction. Agents investigate discrepancies through read-only tools. The held-out synthetic evaluation resolved 69 of 73 transaction cases. Performance on real business records is unmeasured, and durable approval workflows remain planned.',
    tech: ['Java', 'Spring Boot', 'PostgreSQL', 'Python', 'Next.js'],
    link: `${github}/LedgerFlow`,
  },
  {
    name: 'CareRoute',
    category: 'Workflow coordination',
    description:
      'Referral processing on synthetic data, with human-confirmed booking in a separate provider service.',
    fullDescription:
      'Two FastAPI services store referral and provider records in separate databases. Model proposals pass deterministic validation, and human-confirmed booking commits in the provider database. Tests cover adversarial proposals and concurrent booking requests. End-user authentication, hosted deployment, and automatic reconciliation of interrupted cross-service updates remain unimplemented.',
    tech: ['Python', 'FastAPI', 'PostgreSQL', 'Inngest', 'Next.js'],
    link: `${github}/CareRoute`,
  },
  {
    name: 'RepoShift',
    category: 'Developer tools',
    description:
      'TypeScript migrations planned by a Python coordinator and checked in isolated Docker worktrees.',
    fullDescription:
      'A Python coordinator uses TypeScript compiler analysis to plan migration tasks in dependency order. PostgreSQL leases and assignment checks coordinate workers. Docker builds, visible tests, behavior probes, and hidden tests validate supported migration recipes. Model evaluations cover small synthetic suites, with performance on unseen repositories still unmeasured.',
    tech: ['Python', 'FastAPI', 'TypeScript', 'PostgreSQL', 'Docker'],
    link: `${github}/RepoShift`,
  },
  {
    name: 'BatchDock',
    category: 'Swift infrastructure',
    description:
      'Recoverable local-inference batches with worker leases and ordered JSONL exports.',
    fullDescription:
      'A Swift coordinator assigns independent prompts to compatible Ollama workers. Persisted completion records and replay receipts support retries, while assignment checks reject stale results. Verification includes real inference and worker emulation on one Mac. Physical multi-Mac execution and speedup remain unmeasured.',
    tech: ['Swift', 'Hummingbird', 'SQLite', 'Ollama'],
    link: `${github}/BatchDock`,
  },
  {
    name: 'GatePass',
    category: 'Swift and iOS',
    description:
      'CSV guest lists, QR tickets, and retry-safe event check-in with a SwiftUI scanner.',
    fullDescription:
      'A Vapor service records ticket admission and operation results in one PostgreSQL transaction. Scanners persist requests in a local outbox and retry uncertain outcomes with the same operation ID. Server tests use real PostgreSQL, and the SwiftUI scanner compiles for iOS Simulator. Physical-device and live-event testing remain pending.',
    tech: ['Swift', 'SwiftUI', 'Vapor', 'PostgreSQL'],
    link: `${github}/GatePass`,
  },
  {
    name: 'QueryLens',
    category: 'Database tooling',
    description:
      'A Spring Boot tool for inspecting PostgreSQL query plans and rewriting supported SQL patterns.',
    fullDescription:
      'A modular optimizer identifies patterns such as non-SARGable predicates and suggests rewrites. A React interface and REST API expose query analysis, with JUnit and Mockito tests around the optimizer.',
    tech: ['Java', 'Spring Boot', 'PostgreSQL', 'React'],
    link: `${github}/QueryLens`,
  },
  {
    name: 'RetentionPulse',
    category: 'Applied machine learning',
    description:
      'Customer churn predictions and SHAP explanations, served through FastAPI and React.',
    fullDescription:
      'FastAPI services handle churn predictions through asynchronous requests. A React and TypeScript frontend displays predictions and SHAP explanations.',
    tech: ['Python', 'FastAPI', 'LightGBM', 'React'],
    link: `${github}/RetentionPulse`,
  },
  {
    name: 'FinTrackr',
    category: 'Product engineering',
    description:
      'A personal finance tracker with a React interface and a PostgreSQL-backed Node.js API.',
    fullDescription:
      'A full-stack finance tracker with a normalized relational schema, API authentication, and containerized deployment configuration.',
    tech: ['React', 'Node.js', 'PostgreSQL', 'Docker'],
    link: `${github}/FinTrackr`,
  },
  {
    name: 'GridSweep',
    category: 'Frontend engineering',
    description:
      'A Minesweeper-style game with keyboard controls and first-click safety.',
    fullDescription:
      'A Next.js and TypeScript game with immutable game-state updates, keyboard navigation, themes, and automated game-logic and browser tests.',
    tech: ['Next.js', 'TypeScript', 'Jest', 'Playwright'],
    link: `${github}/GridSweep`,
  },
  {
    name: 'SmartJournal',
    category: 'iOS development',
    description: 'An iOS journaling app with on-device sentiment analysis.',
    fullDescription:
      'A SwiftUI journaling application using Core ML and Create ML for on-device sentiment analysis. The interface displays sentiment trends and includes native accessibility features.',
    tech: ['Swift', 'SwiftUI', 'Core ML'],
  },
  {
    name: 'Autonomous Kart Racing Agent',
    category: 'Reinforcement learning',
    description:
      'Unity racing agents trained with reward shaping and curriculum learning.',
    fullDescription:
      'Unity ML-Agents trains racing policies with reward shaping and curriculum learning. In-engine overlays display performance metrics and agent behavior.',
    tech: ['Unity', 'ML-Agents', 'Python'],
  },
];
