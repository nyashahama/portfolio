export const PORTFOLIO = {
  name: "Nyasha Hama",
  title: "Software Engineer | Product and Backend Systems",
  role: "Software Engineer · Product & Backend",
  stackLine: "Product interfaces · Backend systems · Correctness",
  tagline:
    "I build systems that recover when power fails mid-sync or a payment succeeds but the reply never arrives.",
  location: "Cape Town, South Africa",
  email: "nyashahama5@gmail.com",
  website: "https://www.nyashahama.xyz",
  github: "https://github.com/nyashahama",
  linkedin: "https://www.linkedin.com/in/nyasha-hama-5b1312229",
  resume: "/nyasha_hama_cv.pdf",

  heroProof: [
    {
      label: "Frontend & product",
      value: "React / Next.js / TypeScript",
      detail: "Responsive interfaces, design systems, accessible states",
      accent: "cyan",
    },
    {
      label: "Backend & data",
      value: "Go / PostgreSQL / Redis",
      detail: "APIs, data models, background jobs, secure access",
      accent: "green",
    },
    {
      label: "Platform & quality",
      value: "Docker / CI / Observability",
      detail: "Automated tests, delivery gates, operational visibility",
      accent: "magenta",
    },
  ],

  about: {
    bio: [
      "I own three products end to end, from the first interview to the database constraints. CaseBaton helps private hospitals fill cancelled theatre slots, DuctDelta guides HVAC/R technicians through a diagnosis with the manual page for every step, and OrderRail turns WhatsApp orders into ERP sales orders.",
      "My systems work asks what happens when the normal path breaks: a hospital system never replies, power fails mid-sync, or a provider commits before the caller sees a response. TxProof turns bounded payment failures into replayable cases; Turso and CrossHair accepted three upstream contributions across Rust and Python/C.",
    ],
    pillars: [
      {
        label: "Product surface",
        value: "Interfaces that hold up on desktop and mobile",
      },
      {
        label: "Systems depth",
        value: "APIs, data models, jobs, security, and reliability",
      },
      {
        label: "Proof of craft",
        value: "Working demos, merged upstream work, tested delivery",
      },
    ],
  },

  confidentialWork:
    "Freelance full-stack engineer at TandoBS since August 2026: five applications shipped and a sixth in React Native alpha. For Yebofy's web and mobile checkout, a retry returns the original Wi-Fi voucher without a second charge.",

  experience: [
    {
      role: "Independent Software Engineer",
      company: "CaseBaton · DuctDelta · OrderRail",
      period: "Jan 2023 – Present",
      location: "Cape Town, South Africa",
      description:
        "I own product design, engineering and deployment for CaseBaton, DuctDelta and OrderRail. Each has a written design contract, a Go service on PostgreSQL, and tests aimed at the failure that would hurt its users most.",
      highlights: [
        "CaseBaton: prevented double bookings of a patient, surgeon or room with PostgreSQL constraints. If a booking change times out, both theatre slots stay protected until staff verify them in the hospital's records.",
        "DuctDelta: cut power to a test VM halfway through a 20-edit offline sync; after recovery every edit appeared exactly once. Search answered in 657 ms p95 across 750,000 synthetic manual pages.",
        "OrderRail: in a load test across 10 tenants, all 550 orders reached the clerk's review queue exactly once, and ambiguous pack sizes can't be approved without a person.",
      ],
      accent: "cyan",
    },
  ],

  openSource: [
    {
      name: "Turso",
      role: "Upstream Contributor",
      date: "May 2026",
      summary:
        "Authored two maintainer-merged Rust fixes for schema-transition correctness in Turso's SQLite-compatible engine.",
      highlights: [
        "Preserved AUTOINCREMENT metadata through DROP COLUMN and cleared stale sqlite_sequence state after an ALTER COLUMN transition, with regression coverage across schema changes and reopen behavior. A maintainer contributed the final reopen test for PR #7117.",
      ],
      links: [
        {
          label: "PR #6993",
          href: "https://github.com/tursodatabase/turso/pull/6993",
        },
        {
          label: "PR #7117",
          href: "https://github.com/tursodatabase/turso/pull/7117",
        },
      ],
      accent: "cyan",
    },
    {
      name: "CrossHair",
      role: "Upstream Contributor",
      date: "May 2026",
      summary:
        "Contributed a maintainer-merged Python/C tracing change to CrossHair.",
      highlights: [
        "Moved call-target normalization into the C tracer while preserving keyword handling, dispatch, and descriptor errors; added regressions for bound methods, callable instances, and reference stability.",
      ],
      links: [
        {
          label: "PR #413",
          href: "https://github.com/pschanely/CrossHair/pull/413",
        },
      ],
      accent: "green",
    },
  ],

  projects: [
    {
      id: "01",
      slug: "casebaton",
      featured: true,
      name: "CaseBaton",
      status: "In pilot planning",
      tagline: "A theatre slot opens. Who gets the call?",
      description:
        "Elective theatre coordination for private hospitals. CaseBaton fills a cancelled slot with a patient who is ready, verifies the move against the hospital's booking system, and follows both patients through their next steps.",
      highlights: [
        "Prevented double bookings of a patient, surgeon or room with PostgreSQL constraints. Each command commits with its receipt and audit event, so a lost response is recovered by key.",
        "If the hospital system never confirms a move, both theatre places stay held and nobody calls the patient until a booker checks both entries in the hospital record.",
      ],
      tech: ["Go", "PostgreSQL 18", "React", "TypeScript"],
      accent: "cyan",
      github: null,
      live: "https://demo.casebaton.com/",
      site: "https://casebaton.com/",
      image: {
        src: "/projects/casebaton-opening.webp",
        width: 1440,
        height: 900,
        alt: "CaseBaton clerk workspace showing Monday's released theatre slot and a screened reserve list where only one patient is ready for an offer",
        caption: "CASEBATON / OPENING · RESERVE LIST",
      },
      caseStudy: {
        problem: "When a patient cancels an elective operation, the theatre slot is wasted unless another patient who is clinically and administratively ready can take it in time. The hospital's own booking system owns the official record, and its reply can be slow or never arrive.",
        role: "Sole product and engineering owner: nine staff workspaces in React and TypeScript, the Go service and background workers, the PostgreSQL schema, and the reporting workflow that links completed operations to payments.",
        constraints: "One offer at a time, screened by clinical priority and then waiting time. The hospital stays the source of truth for bookings, a new date can't be disclosed before permission and recipient checks pass, and the released patient's follow-up stays open with its own owner.",
        decisions: [
          "Enforce non-overlapping claims on a patient, room or surgeon with PostgreSQL constraints instead of application checks.",
          "Commit each command with its receipt and audit event in one transaction, so a browser can retrieve the result of a lost response by key, and stale updates are rejected.",
          "Model an unconfirmed hospital booking as its own state: both places stay held until a booker reconciles them.",
        ],
        failureCase: "An accepted offer goes to the hospital system and the reply never arrives. CaseBaton marks the move unknown, holds both the old and new places, and blocks contact with the patient until the booker has checked both entries and the link between them in the hospital record.",
        verification: "A browser rehearsal drives Chrome against the Go service and a disposable PostgreSQL database. It follows a synthetic case through a confirmed move, a completed operation, financial settlement and a revised report.",
        limitations: "In pilot planning with one South African private facility, starting with adult elective cataract surgery. The public demo uses fictional records, and no live hospital deployment or patient outcome is claimed. The source is private; a walkthrough is available on request.",
        evidenceLinks: [
          { label: "Demo: Monday's opening", href: "https://demo.casebaton.com/clerk/openings/O-1" },
          { label: "Demo: hospital booker", href: "https://demo.casebaton.com/booker" },
          { label: "Product website", href: "https://casebaton.com/" },
        ],
      },
    },
    {
      id: "02",
      slug: "ductdelta",
      featured: true,
      name: "DuctDelta",
      status: "Open for pilots",
      tagline: "Fewer callbacks. The right part, first time.",
      description:
        "A field-diagnosis copilot for commercial HVAC/R technicians. It guides each diagnosis one measured step at a time, cites the OEM manual page or an earlier fix that held, and keeps working without signal.",
      highlights: [
        "Built a mobile app that guides technicians through a diagnosis one reading at a time. Each AI-generated step cites a manual page or a previous repair, and safety notes come first.",
        "Cut power to a test VM halfway through a 20-edit offline sync. After recovery, every edit appeared exactly once with its receipt.",
      ],
      tech: ["Go", "PostgreSQL 18", "pgvector", "React Native"],
      accent: "green",
      github: "https://github.com/nyashahama/ductdelta-app",
      live: null,
      site: "https://ductdelta.com/",
      image: {
        src: "/projects/ductdelta-home.webp",
        width: 1788,
        height: 1115,
        alt: "DuctDelta homepage beside a phone showing step 3 of a diagnosis: a contactor coil reading of 24.6 VAC checked against its range and cited to page 88 of the service manual",
        caption: "DUCTDELTA / GUIDED DIAGNOSIS",
      },
      caseStudy: {
        problem: "Commercial HVAC/R callbacks are expensive. A technician on a roof with no signal guesses at a fault, orders the wrong part, and the unit fails again. Manuals run to hundreds of pages, and the best technician's judgment isn't in every van.",
        role: "Product design, the Go server and River workers, the PostgreSQL and pgvector schema, the Expo field app, and the operations and acceptance record.",
        constraints: "Readings are captured offline and must sync exactly once. Every diagnostic claim needs a source a technician can check. Search has to stay fast across hundreds of thousands of manual pages, and tenant data can never cross.",
        decisions: [
          "Store each diagnosis as append-only events with a cached reducer state, so offline replay and recovery rebuild the same session.",
          "Use tenant-scoped hybrid full-text and vector search, with half-precision vectors to narrow the search without changing the top results.",
          "Escalate any conclusion that cites a manual page the session never opened.",
        ],
        failureCase: "Power fails halfway through a 20-edit offline sync. On recovery the server replays saved responses by idempotency key: every edit appears exactly once with its receipt, and a stale answer is refused with a 409 instead of merged.",
        verification: "Release verification on PostgreSQL 18 with pgvector measured 657 ms p95 search across 750,000 synthetic pages with 300 live sessions, against an 800 ms target, and passed all nine k6 thresholds. Each milestone in the acceptance record links to its tests.",
        limitations: "Backend verified locally and in hosted CI with synthetic data. Staging, real provider accounts, the private accuracy benchmark, the technician study and native phone recovery still need evidence, and no contractor deployment is claimed yet.",
        evidenceLinks: [
          { label: "Acceptance record", href: "https://github.com/nyashahama/ductdelta-app/blob/main/ops/backend-acceptance.md" },
          { label: "Load results", href: "https://github.com/nyashahama/ductdelta-app/blob/main/loadtest/results.md" },
          { label: "Replay tests", href: "https://github.com/nyashahama/ductdelta-app/blob/main/internal/store/replay_test.go" },
          { label: "Design contract", href: "https://github.com/nyashahama/ductdelta-app/blob/main/design/README.md" },
        ],
      },
    },
    {
      id: "03",
      slug: "orderrail",
      featured: true,
      name: "OrderRail",
      status: "Release 1 backend",
      tagline: "Two cases of olive oil: 5 L tins or 20 L drums?",
      description:
        "Wholesale order entry. OrderRail turns the orders buyers send by WhatsApp voice note, photo and email into ERP sales orders, and sends every uncertain line to a clerk before it reaches Sage or Syspro.",
      highlights: [
        "Built a service that turns voice notes, photos and emails into draft orders. Clerks check each line against the original message and export approved orders for Sage or Syspro.",
        "Designed the matcher to learn each buyer's shorthand. When a line could mean more than one pack size, the clerk must confirm it before approval.",
      ],
      tech: ["Go", "PostgreSQL", "React", "LLM extraction"],
      accent: "yellow",
      github: null,
      live: null,
      site: null,
      image: null,
      caseStudy: {
        problem: "Food and hospitality buyers order in shorthand over WhatsApp, email and photos. Clerks retype every line into the ERP, and a wrong pack size or a duplicated order costs real stock and money.",
        role: "Product and engineering owner: intake, extraction and catalogue matching, the clerk review workflow, the PostgreSQL schema and the ERP export adapters.",
        constraints: "Every line must trace back to the original message, uncertain matches can't be approved automatically, each buyer's shorthand is different, and an order must reach the ERP once even if an export is retried.",
        decisions: [
          "Parse each message into lines and match every line to the wholesaler's own SKU catalogue with a confidence score.",
          "Learn each buyer's shorthand, but require a clerk to confirm the pack size whenever more than one pack could match.",
          "Export approved orders as idempotent import files for Sage 200 Evolution, Syspro or a generic CSV.",
        ],
        failureCase: "\"Two cases of olive oil\" matches both 5 L tins and 20 L drums. OrderRail holds the line in the review queue beside the original message, and the order can't be approved until the clerk picks the pack size.",
        verification: "In a load test across 10 tenants, all 550 orders reached the review queue exactly once.",
        limitations: "Release 1 backend with synthetic catalogues and messages. The review interface, PostgreSQL integration tests and accuracy metrics are still in progress before a pilot. The source is private; a walkthrough is available on request.",
        evidenceLinks: [] as { label: string; href: string }[],
      },
    },
    {
      id: "04",
      slug: "tx-proof",
      featured: true,
      name: "TxProof",
      status: "Bounded Rust project",
      tagline: "Make the failure case reproducible.",
      description:
        "Rust tooling for bounded counterexample search across money-moving backend invariants, using a synthetic payment reference application.",
      highlights: [
        "Planned state-valid campaigns for ambiguous provider responses, retries, webhook disorder, and process restart boundaries.",
        "Recorded decisions for deterministic replay and checked a five-query invariant contract in a read-only PostgreSQL snapshot.",
      ],
      tech: ["Rust", "PostgreSQL", "Tokio", "Replay"],
      accent: "yellow",
      github: "https://github.com/nyashahama/tx-proof",
      live: null,
      site: null,
      image: null,
      caseStudy: {
        problem: "A provider can commit a payment operation and lose the response before the caller knows its result. A changed retry identity may create another object even though the first call succeeded.",
        role: "Built the Rust campaign planner, runtime safety boundaries, PostgreSQL invariant runner, and replay/evidence path in a self-directed public project.",
        constraints: "Search is bounded to state-valid cases, test databases must be disposable and identity-checked, and a reported counterexample must have inspectable evidence.",
        decisions: [
          "Generate bounded schedules covering retries, ambiguous provider results, webhook delay/drop/reordering, and crash/restart cut points.",
          "Persist decision streams so a violating case can be replayed against a compatible fresh test baseline.",
          "Bind destructive reset acknowledgement to exact database and project identity, and evaluate SQL invariants in one read-only repeatable-read snapshot.",
        ],
        failureCase: "In the synthetic commit-then-close case, a retry with a changed idempotency key yields two provider objects and violates provider-object-unique. Keeping the same key yields one object in the paired corrected case.",
        verification: "The public configured-run regression asserts the violating and corrected outcomes. Workspace tests passed in the audit, and the isolated reference-app CI job succeeded on 25 August 2026.",
        limitations: "Bounded search against a repository-owned reference app and fixture provider. No formal proof of arbitrary payment systems, live Stripe boundary, or customer deployment is claimed.",
        evidenceLinks: [
          { label: "Configured-run regression", href: "https://github.com/nyashahama/tx-proof/blob/83ba9537354475830ec4f0549261ad1080dc2be9/crates/tiv-cli/tests/configured_run.rs" },
          { label: "Campaign planner", href: "https://github.com/nyashahama/tx-proof/blob/83ba9537354475830ec4f0549261ad1080dc2be9/crates/tiv-core/src/plan.rs" },
          { label: "Safety boundary", href: "https://github.com/nyashahama/tx-proof/blob/83ba9537354475830ec4f0549261ad1080dc2be9/crates/tiv-runtime/src/postgres/safety.rs" },
        ],
      },
    },
    {
      id: "05",
      slug: "clinicpulse",
      featured: false,
      name: "ClinicPulse",
      status: "Alpha demo",
      tagline: "A field report should survive weak signal and uncertain retries.",
      description:
        "A self-directed clinic-operations demo connecting field reporting, district review, public discovery, and audit context.",
      highlights: [
        "Persisted reports in an offline browser queue; the Go sync path distinguishes safe duplicates from conflicting submissions and records each attempt.",
        "Added regressions for changed payloads, uniqueness races, and timestamp precision across the data boundary.",
      ],
      tech: ["Next.js", "TypeScript", "Go", "PostgreSQL", "Playwright"],
      accent: "cyan",
      github: "https://github.com/nyashahama/clinic-pulse",
      live: "https://clinic-pulse-five.vercel.app",
      site: null,
      image: null,
      caseStudy: {
        problem: "A clinic status can change before a field reporter has reliable connectivity. A delayed acknowledgement can make a submitted report look unsent, and a retry can create a duplicate or hide a changed payload.",
        role: "Self-directed product engineering across the Next.js reporting interface, Go synchronization service, and PostgreSQL records.",
        constraints: "Offline drafts must persist, retries need a stable client identity, district review needs the source and sync outcome, and role boundaries must hold on the server.",
        decisions: [
          "Persist field reports in IndexedDB until synchronization can complete.",
          "Compare client report IDs and payloads: equal submissions are duplicates, while changed submissions return a conflict for review.",
          "Record sync attempts and re-read after a uniqueness race so the response describes the surviving report.",
        ],
        failureCase: "When a client retries after an uncertain response, the same ID and payload is safe to recognize as a duplicate. Reusing the ID with different content returns a conflict instead of silently replacing the report.",
        verification: "Go regressions cover duplicates, conflicts, uniqueness races, timestamp precision, per-item validation, and attempt-record failure. Public CI for the referenced revision passed on 13 August 2026.",
        limitations: "Alpha, self-directed demo with seeded scenario data. The modeled routing and time-saved figures are not observed clinic deployments or patient outcomes.",
        evidenceLinks: [
          { label: "Sync service", href: "https://github.com/nyashahama/clinic-pulse/blob/47739ea5f6a6a08855a8ea06bb45fe07aec868b9/services/api/internal/service/offline_sync.go" },
          { label: "Regression tests", href: "https://github.com/nyashahama/clinic-pulse/blob/47739ea5f6a6a08855a8ea06bb45fe07aec868b9/services/api/internal/service/offline_sync_test.go" },
          { label: "Browser queue", href: "https://github.com/nyashahama/clinic-pulse/blob/47739ea5f6a6a08855a8ea06bb45fe07aec868b9/lib/demo/offline-queue-store.ts" },
        ],
      },
    },
    {
      id: "06",
      slug: "stratahq",
      featured: false,
      name: "StrataHQ",
      status: "Seeded beta demo",
      tagline: "What happens when a bank reference matches more than one account?",
      description:
        "A self-directed property-operations beta spanning levies, maintenance, governance, and role-aware scheme workspaces.",
      highlights: [
        "Built bank-statement imports with deterministic row fingerprints, transactional payment application, and manual review of ambiguous matches or overpayments.",
        "Connected managing-agent, trustee, and resident workflows to scheme-scoped access checks in a Next.js and Go product.",
      ],
      tech: ["Next.js", "TypeScript", "Go", "PostgreSQL", "Redis"],
      accent: "green",
      github: "https://github.com/nyashahama/StrataHQ",
      live: "https://strata-hq-blue.vercel.app",
      site: null,
      image: null,
      caseStudy: {
        problem: "Bank-statement descriptions rarely arrive as clean account IDs. A guessed match can apply money to the wrong levy account, while a repeated import can distort paid balances.",
        role: "Self-directed product and backend engineering across the managing-agent workspace, Go levy domain, PostgreSQL schema, and background import path.",
        constraints: "Scheme access must be checked before review; ambiguous payments need a human choice; application of accepted rows must remain within one transaction.",
        decisions: [
          "Normalize and fingerprint statement rows for stable import identity.",
          "Classify ambiguous, unmatched, partial, and overpaid rows instead of forcing an automatic match.",
          "Apply reviewed payments and account updates in a PostgreSQL transaction, with a separate worker for imports.",
        ],
        failureCase: "A reference with multiple candidate units stays ambiguous. An overpayment is also held for review rather than being applied to an arbitrary account.",
        verification: "Public tests cover matching, amount parsing, ambiguous candidates, overpayments, partial payments, and row fingerprint determinism; the product has seeded beta workflows.",
        limitations: "Beta review/demo software with fake seeded data. No customer count, collection uplift, production tenant, or compliance certification is claimed.",
        evidenceLinks: [
          { label: "Import service", href: "https://github.com/nyashahama/StrataHQ/blob/4b462eb50e409850602d567fb9a25ac4d78de9e8/backend/internal/levy/bank_statement_import.go" },
          { label: "Matching tests", href: "https://github.com/nyashahama/StrataHQ/blob/4b462eb50e409850602d567fb9a25ac4d78de9e8/backend/internal/levy/bank_statement_import_test.go" },
          { label: "Architecture decisions", href: "https://github.com/nyashahama/StrataHQ/blob/4b462eb50e409850602d567fb9a25ac4d78de9e8/docs/engineering-decisions.md" },
        ],
      },
    },
    {
      id: "07",
      slug: "ecommerce-search-backend",
      featured: false,
      name: "E-Commerce Search Backend",
      status: "Java 21",
      tagline: "Comparable search paths with operational controls",
      description:
        "Spring Boot commerce backend with four comparable search paths, asynchronous benchmark jobs, and operational health controls.",
      highlights: [
        "Built role-aware APIs for catalog, cart, checkout, orders, inventory, returns, payments, reviews, and addresses, with PostgreSQL and Flyway persistence.",
        "Implemented SQL LIKE, PostgreSQL full-text, in-memory, and OpenSearch discovery paths with Kafka-driven indexing and benchmark jobs.",
        "Enforced endpoint coverage and authorization expectations with contract tests, a buyer-flow smoke test, and Java 21 CI.",
      ],
      tech: ["Java 21", "Spring Boot", "PostgreSQL", "OpenSearch", "Kafka"],
      accent: "yellow",
      github:
        "https://github.com/nyashahama/optimizing-search-algorithms-in-e-commerce-platforms-backend",
      live: null,
      site: null,
      image: null,
      caseStudy: {
        problem: "A commerce service needs to compare retrieval behavior across simple SQL matching, database full-text search, memory, and an external search index without confusing distinct workloads.",
        role: "Built a self-directed Java 21/Spring Boot backend with commerce endpoints, search paths, indexing jobs, and contract checks.",
        constraints: "Each search path needs its own data/index freshness boundary, while catalog, checkout, and authorization remain coherent across the backend.",
        decisions: [
          "Expose SQL LIKE, PostgreSQL full-text, in-memory, and OpenSearch retrieval paths for comparison.",
          "Use Kafka-driven indexing and asynchronous benchmark jobs to collect latency, relevance, throughput, and freshness observations.",
          "Cover endpoint contracts, authorization expectations, and a buyer-flow smoke path in Java CI.",
        ],
        failureCase: "An index can be stale while database-backed results are current; the comparison must account for freshness rather than presenting latency alone as a winner.",
        verification: "The public repository contains Java CI, API contract tests, and a buyer-flow smoke test. No new benchmark numbers were measured for this case study.",
        limitations: "Self-directed backend project. No customer deployment, performance advantage, or production search volume is claimed.",
        evidenceLinks: [
          { label: "Source repository", href: "https://github.com/nyashahama/optimizing-search-algorithms-in-e-commerce-platforms-backend" },
        ],
      },
    }
  ],

  skills: {
    categories: [
      {
        name: "Languages",
        icon: "01",
        summary: "TypeScript, Go, Rust, SQL, Java, C#, C++",
        items: [
          "TypeScript",
          "Go",
          "Rust",
          "SQL",
          "Java",
          "C#",
          "C++",
        ],
      },
      {
        name: "Product & Interface",
        icon: "02",
        summary: "Accessible interfaces and usable failure states",
        items: [
          "React",
          "Next.js",
          "Tailwind CSS",
          "TanStack Query",
          "Responsive UI",
          "Accessibility testing",
        ],
      },
      {
        name: "Backend & Systems",
        icon: "03",
        summary: "Transactional data and reproducible failures",
        items: [
          "REST APIs",
          "Go (Chi)",
          "Rust",
          "Spring Boot",
          "PostgreSQL",
          "pgx",
          "sqlc",
          "Redis",
          "Background jobs",
          "SQLite internals",
          "Deterministic replay",
        ],
      },
      {
        name: "Delivery & Verification",
        icon: "04",
        summary: "Tests, CI, and operational visibility",
        items: [
          "Docker",
          "Linux",
          "Prometheus",
          "Structured logging",
          "Request tracing",
          "GitHub Actions",
          "Playwright",
          "Vitest",
          "CI/CD",
        ],
      },
    ],
  },

  education: {
    institution: "University of Johannesburg",
    qualification: "Coursework toward BSc Computer Science, completed through final year",
    period: "2022 – 2024",
  },
};

export type Project = (typeof PORTFOLIO.projects)[number];
export const getProjectBySlug = (slug: string): Project | undefined =>
  PORTFOLIO.projects.find((project) => project.slug === slug);
export type Experience = (typeof PORTFOLIO.experience)[number];
export type SkillCat = (typeof PORTFOLIO.skills.categories)[number];
export type OpenSourceContribution = (typeof PORTFOLIO.openSource)[number];
