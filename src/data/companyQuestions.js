// Curated, real-world interview & placement drive question bank (industry-standard technical, aptitude & behavioral questions)

export const COMPANY_TECHNICAL_QUESTIONS = {
  javascript: [
    {
      q: 'What is logged in order by: console.log(1); setTimeout(() => console.log(2), 0); Promise.resolve().then(() => console.log(3)); console.log(4);?',
      options: ['1, 2, 3, 4', '1, 4, 2, 3', '1, 4, 3, 2', '4, 1, 3, 2'],
      answer: 2,
      topic: 'JavaScript Event Loop',
      explanation: 'Synchronous logs run first (1, 4), then the microtask queue drains (Promise -> 3) before the macrotask queue (setTimeout -> 2).',
    },
    {
      q: 'What does for (var i = 1; i <= 3; i++) { setTimeout(() => console.log(i), i * 10); } output?',
      options: ['1, 2, 3', '3, 3, 3', '4, 4, 4', '0, 1, 2'],
      answer: 2,
      topic: 'Closures & Scoping',
      explanation: 'var is function-scoped so all three callbacks share the same i binding, which reaches 4 when the loop terminates.',
    },
    {
      q: 'Why does Object.is(NaN, NaN) return true while NaN === NaN returns false?',
      options: [
        'Object.is converts operands to strings first',
        'Object.is implements SameValue equality without IEEE-754 NaN inequality',
        'NaN === NaN throws a TypeError in strict mode',
        'Object.is ignores prototype chains',
      ],
      answer: 1,
      topic: 'JS Equality Semantics',
      explanation: 'Object.is uses the SameValue algorithm, treating NaN as equal to NaN and distinguishing +0 from -0.',
    },
    {
      q: 'What is the difference between event.stopPropagation() and event.preventDefault() in browser DOM handling?',
      options: [
        'stopPropagation cancels default browser behavior like form submit; preventDefault stops bubbling',
        'stopPropagation stops the event from bubbling/capturing further; preventDefault cancels native browser default action',
        'Both remove the DOM element listener permanently',
        'preventDefault only works in React class components',
      ],
      answer: 1,
      topic: 'DOM Events',
      explanation: 'stopPropagation controls event flow up/down the DOM tree, whereas preventDefault suppresses built-in actions like link navigation or form reload.',
    },
    {
      q: 'In JavaScript, which structure allows keys to be garbage-collected automatically when no other references to those object keys exist?',
      options: ['Map', 'WeakMap', 'Set', 'Object.freeze({})'],
      answer: 1,
      topic: 'Memory & GC',
      explanation: 'WeakMap holds weak references to its object keys so entries do not prevent garbage collection.',
    },
  ],

  react: [
    {
      q: 'In React 18+, if an async fetch callback calls setCount(c => c + 1) three times sequentially, how many renders typically happen?',
      options: ['3 separate renders', '1 batched render', '2 renders', 'It throws an invariant error'],
      answer: 1,
      topic: 'React 18 Batching',
      explanation: 'React 18 introduced automatic batching across promises, setTimeout, and native event handlers.',
    },
    {
      q: 'What core capability did React Fiber introduce to improve perceived UI responsiveness?',
      options: [
        'Direct DOM mutation bypassing Virtual DOM',
        'Incremental rendering that can pause, prioritize, and resume work across frames',
        'Server-only component compilation',
        'Replacing JSX with WebAssembly',
      ],
      answer: 1,
      topic: 'React Internals',
      explanation: 'Fiber breaks reconciliation into small units of work so high-priority updates (like typing) interrupt low-priority renders.',
    },
    {
      q: 'Why is using array index as the key prop problematic in a dynamic list where items can be reordered or deleted?',
      options: [
        'React refuses to render arrays without string keys',
        'React reuses component state and DOM nodes by index position instead of item identity',
        'It causes infinite useEffect loops',
        'Indexes cannot be serialized to JSON',
      ],
      answer: 1,
      topic: 'Reconciliation',
      explanation: 'When indices shift, React matches old fibers to new positions incorrectly, corrupting uncontrolled inputs or component state.',
    },
  ],

  typescript: [
    {
      q: 'What is the primary difference between unknown and any in TypeScript?',
      options: [
        'unknown cannot hold primitive values',
        'unknown requires type narrowing before operations, whereas any disables type checking',
        'any is checked at runtime while unknown is erased',
        'unknown is deprecated in strict mode',
      ],
      answer: 1,
      topic: 'Type Safety',
      explanation: 'unknown is the type-safe counterpart to any: you must narrow or assert its type before accessing properties or calling it.',
    },
    {
      q: 'How does the TypeScript satisfies operator (TypeScript 4.9+) differ from a standard type annotation?',
      options: [
        'It skips compile-time validation',
        'It validates a value matches a type while preserving the narrower inferred literal types',
        'It converts interfaces into runtime classes',
        'It forces every property to become readonly',
      ],
      answer: 1,
      topic: 'Type Inference',
      explanation: 'satisfies checks compatibility against a target type without widening away specific literal keys or value types.',
    },
    {
      q: 'When should you prefer a discriminated union in TypeScript over optional flags like { isLoading?: boolean; data?: T; error?: string }?',
      options: [
        'When you want TypeScript to compile faster without type checking',
        'To make impossible states unrepresentable so narrowing state.status guarantees valid fields',
        'Because TypeScript forbids optional boolean fields in interfaces',
        'To serialize functions into JSON',
      ],
      answer: 1,
      topic: 'Type Modeling',
      explanation: 'Discriminated unions enforce mutually exclusive variants at compile time, eliminating contradictory flag combinations.',
    },
  ],

  nodeExpress: [
    {
      q: 'When running CPU-intensive cryptography or image compression inside a Node.js Express server, why do unrelated API routes stall?',
      options: [
        'Express only allows one TCP socket open at a time',
        'CPU work blocks the single JavaScript main event loop thread',
        'V8 disables garbage collection during HTTP requests',
        'Node.js closes keep-alive connections under load',
      ],
      answer: 1,
      topic: 'Node.js Concurrency',
      explanation: 'Node.js executes JS on one main thread; heavy synchronous CPU work blocks event loop ticks until offloaded to worker_threads or a queue.',
    },
    {
      q: 'Which Node.js stream pattern prevents unbounded memory growth when piping a 5 GB file download to an HTTP response?',
      options: [
        'fs.readFileSync followed by res.send',
        'stream.pipeline() with automatic backpressure handling',
        'Buffer.concat inside a while loop',
        'JSON.stringify on file chunks',
      ],
      answer: 1,
      topic: 'Streams & Backpressure',
      explanation: 'pipeline() propagates backpressure from slower writable streams and cleans up streams properly on errors.',
    },
  ],

  sqlPostgres: [
    {
      q: 'Adding a B-Tree index to a PostgreSQL column speeds up selective WHERE reads, but what is the main trade-off?',
      options: [
        'SELECT * queries stop returning indexed columns',
        'INSERT, UPDATE, and DELETE operations become slower and storage usage increases',
        'Foreign key constraints are disabled automatically',
        'Transactions lose ACID isolation',
      ],
      answer: 1,
      topic: 'Database Indexing',
      explanation: 'Every write mutating indexed columns must also update the B-Tree structure and write extra WAL/disk pages.',
    },
    {
      q: 'Table A has 5 rows and Table B has 3 rows. What is the minimum possible row count returned by A FULL OUTER JOIN B?',
      options: ['0', '3', '5', '8'],
      answer: 2,
      topic: 'SQL Joins',
      explanation: 'FULL OUTER JOIN preserves all rows from both tables; the minimum is max(|A|, |B|) = 5 when every row of B matches rows in A.',
    },
    {
      q: 'Why does a composite index on (tenant_id, created_at) speed up WHERE tenant_id = ? ORDER BY created_at DESC, while WHERE created_at > ? alone often cannot use it effectively?',
      options: [
        'PostgreSQL forbids ORDER BY on composite indexes',
        'B-Tree composite indexes follow the leftmost prefix rule',
        'created_at cannot be compared with > operators',
        'tenant_id must be a UUID',
      ],
      answer: 1,
      topic: 'Query Optimization',
      explanation: 'A multi-column B-Tree is ordered primarily by its leading column; skipping tenant_id prevents a single contiguous range scan.',
    },
  ],

  mongodb: [
    {
      q: 'In MongoDB, when should you prefer referencing (ObjectId links) over embedding subdocuments inside a parent document?',
      options: [
        'When the subdocument array can grow without bound (e.g., millions of events) and risk the 16 MB BSON limit',
        'Whenever you need atomic single-document updates',
        'When two fields always change together',
        'When the dataset fits under 100 KB',
      ],
      answer: 0,
      topic: 'Schema Design',
      explanation: 'Unbounded array growth hits MongoDB’s 16 MB document limit and causes expensive document relocation and index rewrites.',
    },
    {
      q: 'In an Aggregation Pipeline, why should $match and $sort stages generally appear as early as possible before $lookup or $group?',
      options: [
        'MongoDB forbids $match after $group',
        'Early filtering reduces documents passing through later stages and allows MongoDB to leverage collection indexes',
        '$sort deletes unindexed fields automatically',
        '$lookup requires empty collections first',
      ],
      answer: 1,
      topic: 'Aggregation Tuning',
      explanation: 'Placing $match early shrinks the working set and enables index scans before in-memory grouping or joins.',
    },
  ],

  python: [
    {
      q: 'In CPython, why do multiple threads running pure Python CPU loops fail to utilize multiple CPU cores simultaneously?',
      options: [
        'Python lacks an OS thread library',
        'The Global Interpreter Lock (GIL) allows only one thread to execute Python bytecode at a time',
        'Threads cannot share heap memory in Python',
        'Python compiles all threads to single-core generators',
      ],
      answer: 1,
      topic: 'CPython Internals',
      explanation: 'CPython’s GIL serializes bytecode execution per process; CPU-bound parallelism uses multiprocessing or C extensions that release the GIL.',
    },
    {
      q: 'Why is def add_item(x, bucket=[]): considered a classic Python bug?',
      options: [
        'Lists cannot be default parameters in Python 3',
        'Default mutable arguments are evaluated once at function definition time and shared across calls',
        'bucket gets garbage-collected after the first return',
        'It raises a SyntaxError in strict typing',
      ],
      answer: 1,
      topic: 'Python Pitfalls',
      explanation: 'Using bucket=None and initializing inside the function avoids leaking state across separate function invocations.',
    },
  ],

  mlAi: [
    {
      q: 'During model evaluation on a highly imbalanced fraud dataset (0.5% positives), why is Accuracy misleading compared to Precision-Recall AUC?',
      options: [
        'Accuracy ignores false positives',
        'Predicting always-negative yields 99.5% accuracy while catching zero fraud cases',
        'PR-AUC requires balanced classes to compute',
        'Accuracy only works on regression models',
      ],
      answer: 1,
      topic: 'Evaluation Metrics',
      explanation: 'Precision-Recall focuses on minority positive class performance without being inflated by overwhelming true negatives.',
    },
    {
      q: 'How does L1 (Lasso) regularization differ structurally from L2 (Ridge) regularization?',
      options: [
        'L1 drives irrelevant feature weights to exact zero (sparsity), while L2 shrinks weights smoothly toward zero',
        'L2 performs feature deletion while L1 increases variance',
        'L1 can only be used with tree ensembles',
        'L2 is non-convex for linear regression',
      ],
      answer: 0,
      topic: 'Regularization',
      explanation: 'The diamond-shaped L1 constraint corners produce sparse solutions at axes, acting as implicit feature selection.',
    },
  ],

  llmRag: [
    {
      q: 'In a production RAG pipeline, why do teams often pair dense vector retrieval with BM25 lexical search (Hybrid Search) plus a Cross-Encoder reranker?',
      options: [
        'Vector embeddings alone miss exact IDs, SKUs, and acronyms while cross-encoders score query-passage pairs more accurately',
        'BM25 generates LLM tokens faster than GPUs',
        'Cross-encoders remove the need for chunking',
        'Hybrid search eliminates token context limits',
      ],
      answer: 0,
      topic: 'Production RAG',
      explanation: 'Dense retrieval captures semantic meaning, BM25 preserves exact keyword matches, and rerankers optimize top-k precision before prompting.',
    },
  ],

  systemDesign: [
    {
      q: 'In a Cache-Aside pattern used in high-scale distributed systems, what happens immediately after a cache miss for user profile data?',
      options: [
        'Return HTTP 404 to the client',
        'Query the database, write the fetched value to the cache with a TTL, and return the data',
        'Evict every key in Redis first',
        'Wait for a background cron job to populate cache',
      ],
      answer: 1,
      topic: 'Distributed Caching',
      explanation: 'In Cache-Aside, the application checks cache first; on miss, it loads from the DB, hydrates the cache, and returns the payload.',
    },
    {
      q: 'According to the CAP theorem, when a network partition splits a distributed data store across availability zones, what must the system choose between?',
      options: [
        'Latency and Throughput',
        'Consistency (linearizability) and Availability',
        'Durability and Encryption',
        'Sharding and Indexing',
      ],
      answer: 1,
      topic: 'Distributed Systems',
      explanation: 'Partitions are unavoidable in real networks, forcing systems to either reject writes/stale reads (CP) or serve potentially stale responses (AP).',
    },
    {
      q: 'How does Consistent Hashing help large distributed caches when adding or removing a cache node?',
      options: [
        'It duplicates 100% of keys on every node',
        'It remaps only roughly K/N keys instead of invalidating almost the entire cache ring',
        'It eliminates network latency completely',
        'It converts hash lookups into SQL joins',
      ],
      answer: 1,
      topic: 'Sharding & Partitioning',
      explanation: 'Hash rings with virtual nodes ensure only keys neighboring the added or removed node move, preventing cache stampedes.',
    },
  ],

  networking: [
    {
      q: 'Why does HTTPS add a TLS handshake on top of the TCP 3-way handshake, and how does HTTP/2 reduce per-request overhead?',
      options: [
        'HTTP/2 disables encryption for static files',
        'HTTP/2 multiplexes many concurrent streams over a single TCP+TLS connection',
        'TCP handshakes are replaced by ICMP packets',
        'TLS only encrypts response headers',
      ],
      answer: 1,
      topic: 'Web Protocols',
      explanation: 'Multiplexing eliminates HTTP/1.1 connection stalls per origin and amortizes TCP+TLS setup across requests.',
    },
    {
      q: 'What is the main operational difference between a Layer 4 (Transport) load balancer and a Layer 7 (Application) load balancer?',
      options: [
        'Layer 4 inspects HTTP headers/cookies; Layer 7 routes purely by IP and port',
        'Layer 4 routes packets by TCP/UDP IP+port without inspecting payload; Layer 7 terminates HTTP/TLS and routes by path, host, or headers',
        'Layer 7 cannot use SSL certificates',
        'Layer 4 only works for UDP DNS traffic',
      ],
      answer: 1,
      topic: 'Load Balancing',
      explanation: 'L4 forwarding is ultra-fast packet/connection routing, while L7 enables path-based routing, header inspection, and WAF integration.',
    },
  ],

  docker: [
    {
      q: 'How do multi-stage Dockerfiles drastically reduce production container image sizes?',
      options: [
        'They run two Linux kernels inside one container',
        'They compile artifacts in a builder stage and copy only runtime binaries into a minimal final image',
        'They compress layers using client browsers',
        'They disable container isolation namespaces',
      ],
      answer: 1,
      topic: 'Containers',
      explanation: 'Build toolchains, headers, and caches remain in discarded intermediate stages rather than shipping in production.',
    },
    {
      q: 'Why should COPY package.json ./ and RUN npm ci appear before COPY . . in a Node.js Dockerfile?',
      options: [
        'Docker forbids copying hidden files before JSON',
        'Layer caching reuses installed node_modules across builds whenever application source changes without dependency changes',
        'npm ci deletes source files if run last',
        'It reduces runtime container RAM usage by 50%',
      ],
      answer: 1,
      topic: 'Docker Layer Caching',
      explanation: 'Ordering rarely changing dependency manifests before frequently edited source code maximizes Docker build cache hits.',
    },
  ],

  kubernetes: [
    {
      q: 'In Kubernetes, what is the difference between a livenessProbe failing and a readinessProbe failing?',
      options: [
        'Readiness failure restarts the Pod; liveness removes it from Service endpoints',
        'Readiness failure removes the Pod from Service load-balancing endpoints; liveness failure restarts the container',
        'Both immediately delete the Deployment',
        'Neither affects traffic routing',
      ],
      answer: 1,
      topic: 'Kubernetes Orchestration',
      explanation: 'Readiness temporarily stops incoming traffic while a pod warms up or recovers; liveness restarts wedged processes.',
    },
  ],

  awsCloud: [
    {
      q: 'On AWS, why should an S3 bucket backing a public CloudFront CDN generally block direct public S3 access and use Origin Access Control (OAC)?',
      options: [
        'S3 cannot store images over 1 MB without OAC',
        'It forces traffic through CloudFront for edge caching, WAF rules, and signed URLs instead of bypassing security directly to S3',
        'OAC automatically converts S3 into DynamoDB',
        'Direct S3 access costs zero bandwidth',
      ],
      answer: 1,
      topic: 'Cloud Architecture',
      explanation: 'OAC ensures S3 honors only authenticated CloudFront requests, protecting origin security policies and caching.',
    },
    {
      q: 'In AWS IAM, what is the Principle of Least Privilege when assigning a role to an EC2 or Lambda workload?',
      options: [
        'Attach AdministratorAccess and rely on VPC security groups',
        'Grant only the exact actions on specific resource ARNs required for that workload to function',
        'Share one root API key across all microservices',
        'Store IAM secrets in plain text inside GitHub',
      ],
      answer: 1,
      topic: 'Cloud IAM Security',
      explanation: 'Scoping permissions tightly limits blast radius if a workload or dependency is compromised.',
    },
  ],

  cybersecurity: [
    {
      q: 'Why do OAuth 2.0 public clients (SPAs and mobile apps) require PKCE (Proof Key for Code Exchange)?',
      options: [
        'To replace HTTPS encryption',
        'To prevent authorization code interception attacks where a malicious app/script exchanges a stolen code without a client secret',
        'To store user passwords inside JWT payloads',
        'To bypass CORS preflight checks',
      ],
      answer: 1,
      topic: 'Auth & Security',
      explanation: 'PKCE binds the token exchange to a dynamically generated code_verifier held only by the client that started the flow.',
    },
    {
      q: 'How does storing session JWTs in an HttpOnly, Secure, SameSite=Lax cookie mitigate XSS token theft compared to localStorage?',
      options: [
        'Cookies encrypt JSON with AES-256 automatically',
        'HttpOnly prevents client-side JavaScript (including injected XSS scripts) from reading the token via document.cookie',
        'SameSite disables TLS certificates',
        'localStorage cannot hold strings longer than 100 bytes',
      ],
      answer: 1,
      topic: 'Web App Security',
      explanation: 'Inaccessible to JavaScript, HttpOnly cookies cannot be exfiltrated directly by XSS payloads, while SameSite defends against CSRF.',
    },
  ],

  qaTesting: [
    {
      q: 'Why does the Testing Pyramid recommend many fast unit tests, fewer integration tests, and targeted end-to-end (E2E) tests?',
      options: [
        'Unit tests replace the need for staging environments',
        'E2E tests are slower, costlier, and flakier at scale, whereas unit/integration tests isolate regressions rapidly',
        'Integration tests cannot run in CI',
        'E2E tests cannot test browser UIs',
      ],
      answer: 1,
      topic: 'Test Strategy',
      explanation: 'Balancing the pyramid keeps CI feedback fast while reserving E2E suites for critical end-to-end user journeys.',
    },
  ],

  architecture: [
    {
      q: 'When designing an idempotent payment POST /charges endpoint at high transaction scale, what mechanism prevents double-charging on client retries?',
      options: [
        'Switching the endpoint to HTTP GET',
        'Requiring a client-generated Idempotency-Key stored atomically with the payment state',
        'Adding a 5-second sleep before writing to DB',
        'Disabling network timeouts',
      ],
      answer: 1,
      topic: 'API Reliability',
      explanation: 'An idempotency key ensures retried requests with the same key return the original outcome rather than charging twice.',
    },
  ],

  htmlCssTailwind: [
    {
      q: 'How does CSS Containment / avoiding layout thrashing (reading offsetHeight inside a write loop) prevent browser frame drops?',
      options: [
        'It forces every element onto GPU VRAM automatically',
        'Batching DOM reads before writes avoids repeated synchronous layout recalculation (forced reflow)',
        'It disables Flexbox wrapping',
        'It compiles CSS into SQLite',
      ],
      answer: 1,
      topic: 'Browser Rendering',
      explanation: 'Interleaving DOM style writes with layout reads forces the browser to recompute geometry synchronously on every iteration.',
    },
  ],

  dataEngineering: [
    {
      q: 'Why do analytical warehouses (Snowflake, BigQuery, Redshift) store tables in columnar format rather than row-oriented OLTP format?',
      options: [
        'Columnar storage speeds up single-row INSERTs',
        'Analytical queries read only a subset of columns across millions of rows, enabling tight compression and vectorized scans',
        'Columnar files cannot be compressed',
        'Row stores do not support SQL',
      ],
      answer: 1,
      topic: 'Data Warehousing',
      explanation: 'Reading only queried columns reduces disk I/O dramatically and homogeneous column types compress far better.',
    },
  ],

  cicdLinux: [
    {
      q: 'In a Blue-Green deployment on cloud load balancers, what makes rollback nearly instantaneous compared to an in-place upgrade?',
      options: [
        'Database schemas are automatically deleted',
        'The previous healthy Green environment remains running so traffic switches back via router/target-group swap',
        'Containers rebuild from scratch on every request',
        'DNS TTL must wait 48 hours',
      ],
      answer: 1,
      topic: 'Release Engineering',
      explanation: 'Keeping the standby environment warm lets load balancers shift traffic back in seconds if health checks degrade.',
    },
  ],

  mobileEmbedded: [
    {
      q: 'Why should mobile network calls on iOS/Android debounce or batch analytics telemetry instead of waking the cellular radio every few seconds?',
      options: [
        'Cellular radios consume high tail-power energy for seconds after each burst, draining battery',
        'TCP packets fail if sent within 10 seconds',
        'Mobile OSes block JSON over HTTPS',
        'Screens turn off during network calls',
      ],
      answer: 0,
      topic: 'Mobile Efficiency',
      explanation: 'Coalescing background syncs minimizes cellular radio state transitions and drastically improves battery longevity.',
    },
  ],
};

export const COMPANY_SOFT_APTITUDE_QUESTIONS = {
  'Logical Reasoning': [
    {
      q: 'Find the next number in the series: 3, 7, 15, 31, 63, ?',
      options: ['125', '127', '129', '131'],
      best: 1,
      explanation: 'Each term follows 2x + 1: 3*2+1=7, 7*2+1=15, 15*2+1=31, 31*2+1=63, so 63*2+1 = 127.',
    },
    {
      q: 'Statements: All pens are books. Some books are pencils. Conclusions: (I) Some pens are pencils. (II) Some pencils are books.',
      options: [
        'Only conclusion I follows',
        'Only conclusion II follows',
        'Both I and II follow',
        'Neither I nor II follows',
      ],
      best: 1,
      explanation: '"Some books are pencils" directly implies "Some pencils are books" (II). No definite link connects pens and pencils (I does not follow).',
    },
    {
      q: 'In a certain code language, CODE is written as DPEF. How is DATA written in that code?',
      options: ['EBUB', 'ECVC', 'DBUB', 'FBUC'],
      best: 0,
      explanation: 'Each letter shifts +1 forward alphabetically: D->E, A->B, T->U, A->B gives EBUB.',
    },
    {
      q: 'Pointing to a photograph, Amit said, "She is the daughter of the only son of my grandfather." How is the woman in the photo related to Amit?',
      options: ['Cousin', 'Sister', 'Aunt', 'Mother'],
      best: 1,
      explanation: 'The only son of Amit’s grandfather is Amit’s father; his daughter is Amit’s sister (assuming Amit is male/sibling).',
    },
    {
      q: 'Five developers A, B, C, D, E sit in a row facing North. E sits at the extreme left end. C sits directly between A and B, and D sits immediately to the right of B. Who sits at the extreme right end?',
      options: ['B', 'C', 'D', 'A'],
      best: 2,
      explanation: 'With E at the left end and C between A and B, followed by D right of B, the seating order left-to-right is E, A, C, B, D — placing D at the extreme right.',
    },
  ],

  'English Grammar & Usage': [
    {
      q: 'Choose the grammatically correct sentence: "Neither the CEO nor the regional managers ___ aware of the vendor outage."',
      options: ['was', 'were', 'has been', 'is being'],
      best: 1,
      explanation: 'With "neither ... nor", the verb agrees with the nearer subject ("regional managers", plural), requiring "were".',
    },
    {
      q: 'Spot the error segment: "The newly deployed microservice (A) / together with its backup workers (B) / are handling peak traffic (C) / smoothly today. (D)"',
      options: ['Segment A', 'Segment B', 'Segment C ("are" -> "is")', 'No error'],
      best: 2,
      explanation: 'Phrases introduced by "together with" do not make a singular subject plural; "The newly deployed microservice ... is handling" is correct.',
    },
    {
      q: 'Select the correct conditional structure: "Had the team enabled rate limiting earlier, the API ___ under the traffic spike."',
      options: [
        'would not crash',
        'will not have crashed',
        'would not have crashed',
        'did not crash',
      ],
      best: 2,
      explanation: 'Third conditional inverted form ("Had + past participle") pairs with "would not have + past participle" for past hypotheticals.',
    },
    {
      q: 'Fill in the blank with the accurate preposition: "The cloud architect insisted ___ encrypting all inter-service payloads in transit."',
      options: ['for', 'on', 'to', 'with'],
      best: 1,
      explanation: 'The verb "insist" takes the preposition "on" before a gerund ("insisted on encrypting").',
    },
  ],

  'Verbal Ability & Comprehension': [
    {
      q: 'Choose the word closest in meaning (synonym) to EPHEMERAL:',
      options: ['Permanent', 'Transient', 'Robust', 'Elaborate'],
      best: 1,
      explanation: 'Ephemeral means lasting for a very short time, matching Transient.',
    },
    {
      q: 'Choose the word most opposite in meaning (antonym) to MITIGATE:',
      options: ['Alleviate', 'Aggravate', 'Placate', 'Buffer'],
      best: 1,
      explanation: 'Mitigate means to make less severe; its antonym is Aggravate (make worse).',
    },
    {
      q: 'Select the meaning of the idiom "to bite the bullet" in an engineering postmortem context:',
      options: [
        'To blame another vendor without evidence',
        'To accept a difficult unavoidable task or refactor with courage',
        'To cancel a sprint mid-week',
        'To ignore customer complaints',
      ],
      best: 1,
      explanation: '"Bite the bullet" means stepping up to do something painful or challenging that cannot be avoided.',
    },
  ],

  'Quantitative Aptitude': [
    {
      q: 'A boat travels 14 km/h downstream and 8 km/h upstream. What is the speed of the stream (current)?',
      options: ['2 km/h', '3 km/h', '4 km/h', '6 km/h'],
      best: 1,
      explanation: 'Speed of current = (Downstream - Upstream) / 2 = (14 - 8) / 2 = 3 km/h.',
    },
    {
      q: 'If the price of cloud compute credits rises by 25%, by what percentage must a team cut usage to keep monthly spend unchanged?',
      options: ['15%', '20%', '25%', '33.3%'],
      best: 1,
      explanation: 'Required reduction = [25 / (100 + 25)] * 100 = (25 / 125) * 100 = 20%.',
    },
    {
      q: 'A can finish a module in 12 days and B can finish it in 15 days. Working together for 4 days, what fraction of the module remains unfinished?',
      options: ['2/5', '3/5', '9/20', '11/20'],
      best: 0,
      explanation: 'Combined daily rate = 1/12 + 1/15 = 9/60 = 3/20. In 4 days they complete 12/20 = 3/5, leaving 2/5 unfinished.',
    },
    {
      q: 'Two trains 140 m and 160 m long run in opposite directions at 60 km/h and 48 km/h respectively. How many seconds do they take to cross each other completely?',
      options: ['8 sec', '10 sec', '12 sec', '15 sec'],
      best: 1,
      explanation: 'Total distance = 300 m. Relative speed = (60 + 48) * (5/18) = 108 * 5/18 = 30 m/s. Time = 300 / 30 = 10 seconds.',
    },
  ],

  'Leadership & Teamwork': [
    {
      q: 'Ownership & End-to-End Accountability: You notice an adjacent team’s API silently returning stale data that slightly degrades your checkout conversion, though it is outside your sprint backlog. What reflects true engineering ownership?',
      options: [
        'Log a low-priority ticket in their backlog and wait 2 quarters',
        'Investigate the root cause, write a clear repro/fix PR or escalate with data so the customer experience is fixed end-to-end',
        'Disable checkout analytics so conversion drop is hidden',
        'Tell your manager it is not your team’s responsibility',
      ],
      best: 1,
      explanation: 'Strong engineering ownership means acting on behalf of the entire product and customer outcome rather than saying "that’s not my job."',
    },
    {
      q: 'Disagree & Commit: After presenting strong benchmarks for Architecture A, the leadership consensus chooses Architecture B. How should you respond?',
      options: [
        'Subtly delay implementing Architecture B to prove your point',
        'Voice your data respectfully once, then commit whole-heartedly to making Architecture B succeed once decided',
        'Keep reopening the debate in every daily standup',
        'Transfer off the project immediately',
      ],
      best: 1,
      explanation: 'Disagree and Commit means having conviction during debate and complete alignment once a decision is finalized.',
    },
    {
      q: 'Navigating Ambiguity & Humility: Halfway through a major migration, your initial assumptions fail under ambiguous partner requirements. What demonstrates engineering maturity?',
      options: [
        'Hide the blocker until the deadline passes',
        'Acknowledge the mistaken assumption openly, align stakeholders on updated milestones, and iterate calmly',
        'Freeze development until a 50-page spec is signed',
        'Blame the partner engineer publicly',
      ],
      best: 1,
      explanation: 'High-performing engineering teams value intellectual humility, comfort with ambiguity, and transparent cross-team collaboration.',
    },
  ],

  'Communication': [
    {
      q: 'Executive Incident Communication: An executive asks why latency spiked by 40% yesterday. You only have partial logs so far. What is the strongest communication response?',
      options: [
        'Say "Everything looks normal now, probably transient network noise"',
        'Share exact metrics confirmed so far, state what you do not yet know, and give a specific ETA for root-cause verification',
        'Paste 2,000 lines of raw pod logs without summary',
        'Guess the database was overloaded without metrics',
      ],
      best: 1,
      explanation: 'Precision, intellectual honesty ("what is verified vs still under investigation"), and clear next steps build executive trust.',
    },
    {
      q: 'Influencing Without Authority: You need a platform team with higher priorities to review a security patch blocking your launch. How do you pitch it?',
      options: [
        'Send repeated "urgent?" pings every 15 minutes',
        'Frame the request around shared customer risk, quantify blast radius, and minimize their review effort with pre-tested changes',
        'Bypass their approval and deploy directly',
        'Escalate to their VP on the first message without talking to them',
      ],
      best: 1,
      explanation: 'Influencing without authority relies on shared goals, quantified impact, and making collaboration low-friction.',
    },
  ],

  'Problem Solving': [
    {
      q: 'Bias for Action: Two reversible implementation choices can ship a customer fix today vs spending 3 weeks building a generalized framework. Which principle guides the decision?',
      options: [
        'Wait 3 weeks because every feature is a one-way door',
        'Recognize this is a reversible "two-way door" decision and ship the safe fast fix now while monitoring metrics',
        'Skip automated tests to ship in 10 minutes',
        'Hold 6 architecture review boards first',
      ],
      best: 1,
      explanation: 'Distinguishing reversible two-way doors (high velocity, Bias for Action) from irreversible one-way doors (deep analysis) keeps delivery agile.',
    },
    {
      q: 'Production Incident Triage: Error rates double right after a multi-service deploy. What is your very first debugging action?',
      options: [
        'Rewrite the largest service from scratch',
        'Inspect deploy timeline/canary diffs and roll back or mitigate customer blast radius before deep-diving logs',
        'Delete production metrics to free CPU',
        'Wait 24 hours to see if errors settle',
      ],
      best: 1,
      explanation: 'Stabilizing customer impact first (correlation with recent deploy + safe rollback) precedes forensic root-cause analysis.',
    },
  ],

  'Conflict Resolution': [
    {
      q: 'Psychological Safety in Design Reviews: A junior engineer spots a flaw in a staff engineer’s proposal, and the senior engineer brushes it off sharply. As tech lead, what do you do?',
      options: [
        'Move on quickly to avoid awkwardness',
        'Pause, thank the junior engineer for catching the edge case, and evaluate the technical flaw objectively on the whiteboard',
        'Tell the junior engineer to raise concerns privately after launch',
        'Vote on seniority',
      ],
      best: 1,
      explanation: 'Psychological safety requires rewarding candid technical critique regardless of seniority.',
    },
    {
      q: 'Cross-Team SLA Alignment: Two partner teams disagree fiercely over which service owns a shared latency SLA, stalling integration for a week. How do you resolve the conflict?',
      options: [
        'Wait for quarterly OKR planning to assign blame',
        'Facilitate a blameless metrics review with shared dashboards, define explicit SLO boundaries together, and document escalation paths',
        'Rewrite their microservice secretly inside yours',
        'Escalate immediately to the CEO',
      ],
      best: 1,
      explanation: 'Building trust turns territorial friction into shared data, clear interface contracts, and collaborative ownership.',
    },
  ],

  'Presentation Skills': [
    {
      q: 'Executive Stakeholder Presentation: When presenting a technical cloud migration plan to non-technical CFO/COO stakeholders, how should the first 2 slides open?',
      options: [
        'Kubernetes YAML manifests and Terraform state graphs',
        'Business outcome, cost-benefit ROI, migration timeline, and key risk mitigations in plain executive language',
        'A 10-minute history of Docker namespaces',
        'Raw SQL schema ER diagrams',
      ],
      best: 1,
      explanation: 'Executive audiences decide on ROI, timeline predictability, and risk posture first before technical deep-dives.',
    },
  ],

  'Group Discussion': [
    {
      q: 'Collaborative Group Discussion: During a heated 10-person placement GD where two candidates keep interrupting everyone, how do you stand out positively?',
      options: [
        'Shout louder than both of them to dominate airtime',
        'Stay silent for the entire 15 minutes',
        'Politely bridge the two views, bring a quiet peer into the conversation, and add a structured framework point',
        'Criticize their communication style directly',
      ],
      best: 2,
      explanation: 'Evaluators reward active listening, structured synthesis, and inclusive facilitation over volume.',
    },
  ],

  'Time Management': [
    {
      q: 'Delivering Under Tight Constraints: 48 hours before a hard client launch deadline, a critical third-party API fails rate-limit tests. How do you salvage delivery?',
      options: [
        'Hide the failure until launch day',
        'Immediately assess fallback options (caching/throttling/feature flag), inform stakeholders transparently, and lock scope on must-haves',
        'Ask everyone to work 48 hours straight without changing scope',
        'Cancel all QA verification',
      ],
      best: 1,
      explanation: 'Delivering results under constraints means proactive risk communication, pragmatic scope triage, and preserving core quality.',
    },
  ],
};
