// Modular, role-mapped technical assessment question bank (60+ distinct questions per role)
import { EXTRA_TOPIC_BANKS } from './extraQuizModules.js';
import { COMPANY_TECHNICAL_QUESTIONS } from './companyQuestions.js';

const TOPIC_BANKS = {
  javascript: [
    {
      q: 'What is the output of `typeof null` in JavaScript?',
      options: ['"null"', '"undefined"', '"object"', '"boolean"'],
      answer: 2,
      topic: 'JavaScript Fundamentals',
      explanation: 'Due to a historic JS quirk, typeof null evaluates to "object".',
    },
    {
      q: 'Which array method returns a new array containing only elements that pass a predicate?',
      options: ['map()', 'forEach()', 'filter()', 'reduce()'],
      answer: 2,
      topic: 'JavaScript Arrays',
      explanation: 'filter() returns a new array of elements where the callback returns truthy.',
    },
    {
      q: 'What does `Promise.all([p1, p2])` do if `p1` rejects?',
      options: [
        'Waits for p2 and resolves with an array',
        'Immediately rejects with p1’s rejection reason',
        'Ignores p1 and returns p2',
        'Retries p1 automatically',
      ],
      answer: 1,
      topic: 'Async JavaScript',
      explanation: 'Promise.all fails fast; use Promise.allSettled to collect all outcomes.',
    },
    {
      q: 'What is a closure in JavaScript?',
      options: [
        'Closing a browser tab',
        'A function retaining access to variables from its lexical outer scope even after the outer function returns',
        'A syntax error in strict mode',
        'A built-in garbage collector',
      ],
      answer: 1,
      topic: 'Scope & Closures',
      explanation: 'Closures let inner functions remember their creation environment.',
    },
    {
      q: 'Which queue has higher priority in the JavaScript Event Loop?',
      options: ['Macrotask queue (setTimeout)', 'Microtask queue (Promise.then)', 'Animation frame queue', 'Random order'],
      answer: 1,
      topic: 'Event Loop',
      explanation: 'All pending microtasks drain completely before the next macrotask runs.',
    },
    {
      q: 'What is the difference between `==` and `===`?',
      options: [
        '=== performs type coercion before comparison',
        '=== checks both value and type without coercion',
        '== only works on numbers',
        'There is no difference',
      ],
      answer: 1,
      topic: 'Operators',
      explanation: 'Strict equality (===) avoids unexpected type coercion bugs.',
    },
    {
      q: 'What does the optional chaining operator `user?.profile?.email` return if `profile` is undefined?',
      options: ['Throws TypeError', 'null', 'undefined', '""'],
      answer: 2,
      topic: 'ES2020+',
      explanation: 'Optional chaining short-circuits and evaluates to undefined safely.',
    },
    {
      q: 'Which statement about `const obj = { a: 1 }` is true?',
      options: [
        'obj.a cannot be mutated',
        'obj cannot be reassigned to a new object, though its properties can still be mutated',
        'const deeply freezes objects',
        'const is function-scoped like var',
      ],
      answer: 1,
      topic: 'Variables',
      explanation: 'const locks the binding reference, not object mutability (use Object.freeze for shallow immutability).',
    },
    {
      q: 'What does `Array.prototype.reduce()` return?',
      options: ['Always an array', 'A single accumulated value of any type', 'Always a number', 'A boolean'],
      answer: 1,
      topic: 'JavaScript Arrays',
      explanation: 'reduce() folds an array into a single result—number, object, or array.',
    },
    {
      q: 'How does `async / await` behave under the hood?',
      options: [
        'Runs code on a second CPU thread',
        'Syntactic sugar over Promises that pauses execution within the async function until awaited Promise settles',
        'Blocks the entire main thread synchronously',
        'Replaces the event loop',
      ],
      answer: 1,
      topic: 'Async JavaScript',
      explanation: 'await yields back to the event loop without blocking other tasks.',
    },
    {
      q: 'What is event delegation in the DOM?',
      options: [
        'Attaching one listener to a parent element to handle events bubbling up from children',
        'Calling stopPropagation on every node',
        'Creating custom events only',
        'Disabling click handlers',
      ],
      answer: 0,
      topic: 'DOM & Events',
      explanation: 'Event delegation reduces memory overhead for dynamic lists.',
    },
    {
      q: 'What is the difference between `debounce` and `throttle`?',
      options: [
        'Debounce delays execution until quiet after rapid events; throttle limits execution to at most once per interval',
        'Throttle only runs once ever',
        'They are identical',
        'Debounce blocks network requests',
      ],
      answer: 0,
      topic: 'Performance',
      explanation: 'Use debounce for search inputs and throttle for scroll/resize handlers.',
    },
    {
      q: 'What does `{ ...obj }` (spread syntax) perform on nested objects?',
      options: ['Deep clone', 'Shallow copy', 'Reference alias', 'JSON serialization'],
      answer: 1,
      topic: 'Objects',
      explanation: 'Spread copies top-level properties; nested objects remain shared references.',
    },
    {
      q: 'What does `structuredClone(obj)` solve compared to `JSON.parse(JSON.stringify(obj))`?',
      options: [
        'Handles Dates, Maps, Sets, and circular references cleanly',
        'Runs slower on numbers only',
        'Converts functions to strings',
        'Only works in CSS',
      ],
      answer: 0,
      topic: 'Modern JS',
      explanation: 'structuredClone is the modern native deep-copy API.',
    },
    {
      q: 'Which structure guarantees unique values with O(1) average lookup?',
      options: ['Array', 'Set', 'WeakRef', 'String'],
      answer: 1,
      topic: 'Data Structures',
      explanation: 'Set stores unique values with fast membership checks via .has().',
    },
  ],

  react: [
    {
      q: 'Why should React list items have a stable, unique `key` instead of array index when items reorder?',
      options: [
        'To apply CSS classes',
        'So React reconciles state and DOM nodes accurately without mixing up item state',
        'Index keys throw syntax errors',
        'Keys encrypt props',
      ],
      answer: 1,
      topic: 'React Reconciliation',
      explanation: 'Index keys cause state corruption when items are inserted, deleted, or sorted.',
    },
    {
      q: 'When does `useEffect(() => { ... }, [])` run?',
      options: [
        'On every single re-render',
        'Once after initial mount (and cleanup on unmount)',
        'Before DOM paint synchronously',
        'Never',
      ],
      answer: 1,
      topic: 'React Hooks',
      explanation: 'An empty dependency array runs the effect only on mount.',
    },
    {
      q: 'What problem does `useMemo` solve?',
      options: [
        'Persisting data in localStorage',
        'Memoizing expensive derived computations across re-renders until dependencies change',
        'Replacing useState',
        'Fetching APIs automatically',
      ],
      answer: 1,
      topic: 'React Performance',
      explanation: 'useMemo avoids recalculating costly operations on unrelated renders.',
    },
    {
      q: 'Why is mutating state directly (`state.items.push(x)`) problematic in React?',
      options: [
        'Object reference stays identical so React may skip re-rendering',
        'push() returns undefined',
        'Arrays are immutable in JS',
        'React deletes mutated objects',
      ],
      answer: 0,
      topic: 'React State',
      explanation: 'React uses Object.is reference equality; always return new array/object references.',
    },
    {
      q: 'What is the purpose of a cleanup function returned from `useEffect`?',
      options: [
        'To reset CSS styles',
        'To clear timers, subscriptions, or abort in-flight requests before re-run or unmount',
        'To flush browser cache',
        'To compile JSX',
      ],
      answer: 1,
      topic: 'React Hooks',
      explanation: 'Cleanups prevent memory leaks and stale async updates.',
    },
    {
      q: 'How does `useRef` differ from `useState`?',
      options: [
        'Updating `.current` on a ref does not trigger a component re-render',
        'useRef resets on every render',
        'useState cannot hold numbers',
        'useRef only works for strings',
      ],
      answer: 0,
      topic: 'React Hooks',
      explanation: 'useRef is ideal for DOM references and mutable values that don’t affect UI directly.',
    },
    {
      q: 'What is "prop drilling" and how can you avoid deep drilling cleanly?',
      options: [
        'Passing props through many intermediate layers; solved via React Context, composition, or state libraries',
        'Validating PropTypes',
        'Using HTML attributes',
        'Writing inline styles',
      ],
      answer: 0,
      topic: 'React Architecture',
      explanation: 'Context or component composition (children) keeps component APIs clean.',
    },
    {
      q: 'What is a controlled form input in React?',
      options: [
        'An input managed by raw DOM refs only',
        'An input whose value is driven by React state and updated via onChange',
        'A read-only input',
        'An HTML5 date picker',
      ],
      answer: 1,
      topic: 'React Forms',
      explanation: 'Controlled inputs give React single-source-of-truth validation and formatting.',
    },
    {
      q: 'What happens when a parent component re-renders in React?',
      options: [
        'Child components also re-render by default unless wrapped in React.memo with stable props',
        'Only sibling components re-render',
        'Children unmount and remount',
        'Nothing changes',
      ],
      answer: 0,
      topic: 'Rendering Behavior',
      explanation: 'Understanding render propagation helps isolate expensive subtrees.',
    },
    {
      q: 'What is React’s `ErrorBoundary` used for?',
      options: [
        'Catching async fetch rejections automatically',
        'Catching rendering/lifecycle errors in child component trees and showing a fallback UI',
        'Validating form emails',
        'Handling 404 routes',
      ],
      answer: 1,
      topic: 'Reliability',
      explanation: 'Error boundaries prevent a single widget crash from blanking the whole app.',
    },
    {
      q: 'What does `React.lazy` combined with `<Suspense>` enable?',
      options: [
        'Server-side SQL caching',
        'Code-splitting components so routes/heavy views load on demand',
        'Automatic CSS minification',
        'Disabling hydration',
      ],
      answer: 1,
      topic: 'Code Splitting',
      explanation: 'Lazy loading shrinks the initial JavaScript bundle.',
    },
    {
      q: 'Why shouldn’t hooks like `useState` be called inside `if` statements or loops?',
      options: [
        'React relies on consistent hook call order across renders to match state slots',
        'Babel forbids if statements',
        'Loops clear localStorage',
        'Hooks are asynchronous',
      ],
      answer: 0,
      topic: 'Rules of Hooks',
      explanation: 'Always call hooks unconditionally at the top level of components or custom hooks.',
    },
    {
      q: 'When should you prefer `useReducer` over multiple `useState` calls?',
      options: [
        'For a single boolean toggle',
        'When state transitions are complex, interdependent, or follow explicit action types',
        'Only when using Redux',
        'Never',
      ],
      answer: 1,
      topic: 'State Management',
      explanation: 'useReducer centralizes multi-field transition logic predictably.',
    },
    {
      q: 'What does the functional state updater `setCount(c => c + 1)` guarantee?',
      options: [
        'Uses the latest queued state value even when multiple updates are batched',
        'Runs synchronously outside React',
        'Bypasses batching',
        'Resets state to 0',
      ],
      answer: 0,
      topic: 'React State',
      explanation: 'Functional updates prevent stale closure bugs in batched or async updates.',
    },
    {
      q: 'What is a Custom Hook in React?',
      options: [
        'A special HTML tag',
        'A reusable `use*` function that composes built-in hooks to share stateful logic',
        'A Webpack plugin',
        'A global CSS variable',
      ],
      answer: 1,
      topic: 'React Patterns',
      explanation: 'Custom hooks extract shared logic cleanly without wrapper hell.',
    },
  ],

  nodeExpress: [
    {
      q: 'In Express.js, what is the signature of a standard middleware function?',
      options: ['(req, res)', '(req, res, next)', '(err, req)', '(app, router)'],
      answer: 1,
      topic: 'Express Middleware',
      explanation: 'Calling next() passes control to the next middleware or route handler.',
    },
    {
      q: 'How does Express distinguish an error-handling middleware from regular middleware?',
      options: [
        'It has 4 parameters: (err, req, res, next)',
        'It uses app.error()',
        'It must be async',
        'It is placed first in server.js',
      ],
      answer: 0,
      topic: 'Express Error Handling',
      explanation: 'Express inspects function arity (4 args) to route next(err) calls.',
    },
    {
      q: 'Why should CPU-heavy synchronous loops be avoided on the Node.js main thread?',
      options: [
        'Node.js uses a single event-loop thread for JS execution; blocking it stalls all concurrent requests',
        'Node.js crashes on for-loops',
        'CPU loops consume disk space',
        'Express only supports 1 user',
      ],
      answer: 0,
      topic: 'Node.js Event Loop',
      explanation: 'Offload heavy CPU tasks to Worker Threads or background queues.',
    },
    {
      q: 'Which HTTP status code best represents a newly created resource after POST?',
      options: ['200 OK', '201 Created', '204 No Content', '304 Not Modified'],
      answer: 1,
      topic: 'REST APIs',
      explanation: '201 Created explicitly signals resource creation.',
    },
    {
      q: 'What does `multer` with `memoryStorage()` do in Express?',
      options: [
        'Stores uploaded files in MongoDB automatically',
        'Parses multipart/form-data and exposes uploaded file bytes on `req.file.buffer`',
        'Compresses images to JPEG',
        'Encrypts JWT tokens',
      ],
      answer: 1,
      topic: 'File Uploads',
      explanation: 'In-memory buffers let parsers like pdf-parse process uploads without temp disk clutter.',
    },
    {
      q: 'Why should passwords be hashed with `bcrypt` instead of SHA-256?',
      options: [
        'bcrypt includes per-user salts and configurable slow work factors to resist GPU brute-force attacks',
        'SHA-256 cannot hash strings',
        'bcrypt is reversible',
        'SHA-256 is slower',
      ],
      answer: 0,
      topic: 'Auth Security',
      explanation: 'Adaptive slow hashing protects stored passwords even if a database leaks.',
    },
    {
      q: 'Where are JWT signature secrets best stored in a Node.js deployment?',
      options: [
        'Hardcoded in frontend React components',
        'In server environment variables (.env / secret manager), never committed to Git',
        'Inside the JWT payload',
        'In URL query strings',
      ],
      answer: 1,
      topic: 'JWT Security',
      explanation: 'Never expose signing secrets in client bundles or version control.',
    },
    {
      q: 'What is CORS (Cross-Origin Resource Sharing)?',
      options: [
        'A database replication protocol',
        'A browser security mechanism controlled by server HTTP headers governing cross-origin API calls',
        'A CSS grid rule',
        'A Node.js compiler',
      ],
      answer: 1,
      topic: 'Web Security',
      explanation: 'Configuring explicit allowed origins protects browser users from unauthorized cross-site requests.',
    },
    {
      q: 'Why are Node.js Streams useful for large file downloads or uploads?',
      options: [
        'They process data chunk-by-chunk with low constant memory instead of buffering the entire file in RAM',
        'They convert binary to JSON',
        'They disable TCP',
        'They only work on Windows',
      ],
      answer: 0,
      topic: 'Node.js Streams',
      explanation: 'Streaming keeps server memory footprint tiny under load.',
    },
    {
      q: 'Which HTTP status code indicates invalid authentication credentials?',
      options: ['400', '401', '403', '422'],
      answer: 1,
      topic: 'REST APIs',
      explanation: '401 means unauthenticated; 403 means authenticated but forbidden.',
    },
    {
      q: 'What is the benefit of rate-limiting authentication endpoints like `/api/auth/login`?',
      options: [
        'Prevents brute-force password guessing and credential stuffing',
        'Makes passwords shorter',
        'Replaces HTTPS',
        'Disables CORS',
      ],
      answer: 0,
      topic: 'API Security',
      explanation: 'Rate limiting mitigates automated login abuse.',
    },
    {
      q: 'In Node ESM (`"type": "module"`), how do you construct `__dirname`?',
      options: [
        'It exists globally automatically',
        'Using `path.dirname(fileURLToPath(import.meta.url))`',
        'Using `process.env.DIR`',
        'Using `require.resolve()`',
      ],
      answer: 1,
      topic: 'Node.js ESM',
      explanation: 'ES modules use import.meta.url instead of CommonJS __dirname.',
    },
    {
      q: 'Why is `express.json({ limit: "5mb" })` good practice?',
      options: [
        'Prevents huge JSON payloads from exhausting server memory',
        'Encrypts JSON responses',
        'Parses XML automatically',
        'Caches responses in Redis',
      ],
      answer: 0,
      topic: 'Express Hardening',
      explanation: 'Payload caps protect against denial-of-service memory spikes.',
    },
    {
      q: 'What is idempotency in REST APIs?',
      options: [
        'Making the same request multiple times produces the same server state (e.g. PUT, DELETE)',
        'Returning random numbers on each GET',
        'Never caching GET responses',
        'Using only POST for everything',
      ],
      answer: 0,
      topic: 'API Design',
      explanation: 'Idempotent endpoints make network retries safe.',
    },
    {
      q: 'What does `helmet` middleware add to an Express server?',
      options: [
        'Database migrations',
        'Security-focused HTTP response headers (CSP, X-Content-Type-Options, etc.)',
        'GraphQL schemas',
        'Session cookies',
      ],
      answer: 1,
      topic: 'Express Security',
      explanation: 'Helmet provides sensible baseline HTTP header hardening.',
    },
  ],

  mongodb: [
    {
      q: 'What is the primary purpose of an index in MongoDB?',
      options: [
        'To compress images',
        'To allow fast query lookups without scanning every document in the collection',
        'To encrypt documents',
        'To validate email strings',
      ],
      answer: 1,
      topic: 'MongoDB Indexing',
      explanation: 'Indexes reduce query latency from O(N) collection scans to O(log N) B-tree lookups.',
    },
    {
      q: 'In Mongoose, what does `.lean()` on a query do?',
      options: [
        'Deletes unused fields from the database',
        'Returns plain JavaScript objects instead of full Mongoose Documents, boosting read performance',
        'Enables transactions',
        'Validates passwords',
      ],
      answer: 1,
      topic: 'Mongoose Performance',
      explanation: 'Use .lean() for read-only endpoints where Mongoose getters/save() aren’t needed.',
    },
    {
      q: 'When should you embed subdocuments vs reference another collection in MongoDB?',
      options: [
        'Embed bounded data always read together; reference unbounded or shared data (e.g. user scans)',
        'Always embed everything into one 50MB document',
        'Never embed anything',
        'MongoDB forbids references',
      ],
      answer: 0,
      topic: 'Schema Design',
      explanation: 'MongoDB has a 16MB document limit and rewards modeling for read access patterns.',
    },
    {
      q: 'Which aggregation stage filters documents early in a MongoDB pipeline?',
      options: ['$group', '$match', '$project', '$unwind'],
      answer: 1,
      topic: 'Aggregation Pipeline',
      explanation: 'Placing $match early lets MongoDB leverage indexes and shrink pipeline data.',
    },
    {
      q: 'What does `select: false` on a Mongoose schema field (like `password`) accomplish?',
      options: [
        'Stops saving the field',
        'Excludes the field from query results by default unless `.select("+password")` is explicitly requested',
        'Hashes the string automatically',
        'Makes the field read-only',
      ],
      answer: 1,
      topic: 'Mongoose Security',
      explanation: 'Prevents accidental password hash leaks in API responses.',
    },
    {
      q: 'What does `upsert: true` do in `updateOne` or `bulkWrite`?',
      options: [
        'Updates matching document, or inserts a new one if no match exists',
        'Deletes all duplicates',
        'Sorts documents alphabetically',
        'Drops the collection',
      ],
      answer: 0,
      topic: 'MongoDB Writes',
      explanation: 'Upserts make data seeding and idempotent sync scripts clean.',
    },
    {
      q: 'What is a compound index `{ userId: 1, createdAt: -1 }` optimized for?',
      options: [
        'Full-text search across descriptions',
        'Fetching a specific user’s records sorted newest-first',
        'Counting total users globally',
        'Encrypting userId',
      ],
      answer: 1,
      topic: 'MongoDB Indexing',
      explanation: 'Equality fields followed by sort fields follow the ESR (Equality, Sort, Range) rule.',
    },
    {
      q: 'What is the maximum BSON document size in MongoDB?',
      options: ['1 MB', '16 MB', '128 MB', '1 GB'],
      answer: 1,
      topic: 'MongoDB Internals',
      explanation: 'Documents are capped at 16 MB; use references or GridFS for larger payloads.',
    },
    {
      q: 'In Mongoose, what does `timestamps: true` automatically add to a schema?',
      options: ['id and version', 'createdAt and updatedAt fields', 'deletedAt', 'userId'],
      answer: 1,
      topic: 'Mongoose Schemas',
      explanation: 'Mongoose automatically populates and maintains createdAt and updatedAt.',
    },
    {
      q: 'What does `$unwind` do in a MongoDB aggregation pipeline?',
      options: [
        'Deconstructs an array field into separate output documents per element',
        'Reverses sort order',
        'Rolls back a transaction',
        'Compresses strings',
      ],
      answer: 0,
      topic: 'Aggregation Pipeline',
      explanation: '$unwind is great for grouping/counting individual tags or skills across documents.',
    },
    {
      q: 'Why should MongoDB Atlas IP Network Access be restricted in production?',
      options: [
        'To limit database connections only to trusted backend server IPs/VPCs',
        'To speed up CSS rendering',
        'To disable indexes',
        'Atlas requires 0.0.0.0/0 in production',
      ],
      answer: 0,
      topic: 'Database Security',
      explanation: 'Tight network allowlists add defense-in-depth beyond username/password.',
    },
    {
      q: 'What does `populate("userId")` do in Mongoose?',
      options: [
        'Generates fake seed data',
        'Replaces an ObjectId reference with the referenced User document via a follow-up query',
        'Creates a SQL foreign key lock',
        'Deletes orphan records',
      ],
      answer: 1,
      topic: 'Mongoose Relations',
      explanation: 'populate() provides convenient relational joins at the ODM layer.',
    },
    {
      q: 'How can you inspect whether a MongoDB query used an index (`IXSCAN`) vs full scan (`COLLSCAN`)?',
      options: ['.explain("executionStats")', '.countDocuments()', '.lean()', '.validate()'],
      answer: 0,
      topic: 'Query Profiling',
      explanation: 'explain() exposes index usage, docs examined, and execution time.',
    },
    {
      q: 'What is a TTL (Time-To-Live) index in MongoDB useful for?',
      options: [
        'Automatically expiring temporary sessions, OTPs, or cache documents after N seconds',
        'Speeding up text search',
        'Backing up Atlas clusters',
        'Generating UUIDs',
      ],
      answer: 0,
      topic: 'MongoDB Indexing',
      explanation: 'TTL indexes purge stale documents automatically in the background.',
    },
    {
      q: 'What happens if you insert a duplicate value into a `unique: true` indexed field?',
      options: [
        'MongoDB overwrites the old document silently',
        'MongoDB throws an E11000 duplicate key error',
        'Mongoose appends "_1" automatically',
        'Nothing happens',
      ],
      answer: 1,
      topic: 'Constraints',
      explanation: 'Unique indexes enforce uniqueness atomically at the database level.',
    },
  ],

  htmlCssTailwind: [
    {
      q: 'Why is semantic HTML (`<header>`, `<main>`, `<nav>`, `<button>`) important?',
      options: [
        'Improves accessibility for screen readers, keyboard navigation, and SEO',
        'Only changes font color',
        'Replaces JavaScript',
        'Required for Tailwind to compile',
      ],
      answer: 0,
      topic: 'HTML & Accessibility',
      explanation: 'Semantic landmarks let assistive technologies navigate pages reliably.',
    },
    {
      q: 'In CSS Flexbox, what does `justify-content: space-between` control?',
      options: [
        'Vertical alignment along cross axis always',
        'Spacing along the main axis, pushing first/last items to edges',
        'Font weight',
        'Z-index layering',
      ],
      answer: 1,
      topic: 'CSS Layout',
      explanation: 'justify-content aligns along the main axis; align-items controls the cross axis.',
    },
    {
      q: 'In Tailwind CSS, what does `md:grid-cols-2` mean?',
      options: [
        'Applies 2 columns only on dark mode',
        'Applies 2 grid columns at medium breakpoints (768px) and above (mobile-first)',
        'Applies 2 columns only on mobile screens',
        'Sets margin to 2px',
      ],
      answer: 1,
      topic: 'Tailwind CSS',
      explanation: 'Tailwind breakpoints are mobile-first min-width media queries.',
    },
    {
      q: 'What does `box-sizing: border-box` ensure?',
      options: [
        'Padding and border are included within the declared width/height instead of expanding it',
        'Removes borders',
        'Adds drop shadows',
        'Centers elements',
      ],
      answer: 0,
      topic: 'CSS Box Model',
      explanation: 'border-box makes layout sizing predictable.',
    },
    {
      q: 'Which Core Web Vital measures how fast the largest visible element renders?',
      options: ['CLS', 'LCP (Largest Contentful Paint)', 'FID', 'TTL'],
      answer: 1,
      topic: 'Web Vitals',
      explanation: 'Optimizing hero images and critical CSS improves LCP.',
    },
    {
      q: 'How does Tailwind’s `dark:` variant work when `darkMode: "class"` is configured?',
      options: [
        'Applies styles when an ancestor (typically `<html>`) has the `dark` class',
        'Detects room brightness via webcam',
        'Only works on Safari',
        'Replaces CSS variables',
      ],
      answer: 0,
      topic: 'Tailwind Theming',
      explanation: 'Class-based dark mode gives users an explicit toggle.',
    },
    {
      q: 'Why should interactive actions use `<button>` instead of a clickable `<div>`?',
      options: [
        'Buttons provide built-in keyboard focus, Enter/Space activation, and screen-reader roles',
        'Divs cannot have click handlers',
        'Buttons load faster over HTTP',
        'There is no difference',
      ],
      answer: 0,
      topic: 'Accessibility',
      explanation: 'Native buttons ensure effortless keyboard and assistive accessibility.',
    },
    {
      q: 'When should you prefer CSS Grid over Flexbox?',
      options: [
        'Two-dimensional layouts controlling both rows and columns simultaneously',
        'Single-line button icon alignment',
        'Text coloring',
        'Never',
      ],
      answer: 0,
      topic: 'CSS Layout',
      explanation: 'Grid excels at 2D page/bento layouts; Flexbox shines for 1D alignment.',
    },
    {
      q: 'What causes Cumulative Layout Shift (CLS)?',
      options: [
        'Images or banners loading without reserved width/height, pushing text down unexpectedly',
        'Using semantic tags',
        'Caching CSS files',
        'Minifying JS',
      ],
      answer: 0,
      topic: 'Web Vitals',
      explanation: 'Always reserve aspect-ratio or dimensions for media and skeletons.',
    },
    {
      q: 'What does `position: sticky; top: 0` do?',
      options: [
        'Pins an element to the top once scrolled past, while staying within its parent container',
        'Removes element from document flow permanently',
        'Hides overflow',
        'Centers vertically',
      ],
      answer: 0,
      topic: 'CSS Positioning',
      explanation: 'Sticky headers stay accessible without overlapping unrelated sections.',
    },
    {
      q: 'Why does Tailwind produce tiny production CSS bundles?',
      options: [
        'It scans your source files and treeshakes unused utility classes at build time',
        'It strips all colors',
        'It moves CSS into MongoDB',
        'It uses inline styles only',
      ],
      answer: 0,
      topic: 'Tailwind Build',
      explanation: 'Purging unused utilities keeps final CSS around a few kilobytes.',
    },
    {
      q: 'What attribute provides screen readers with text alternatives for images?',
      options: ['title', 'alt', 'src', 'aria-hidden'],
      answer: 1,
      topic: 'Accessibility',
      explanation: 'Descriptive alt text makes visual content accessible (use alt="" for purely decorative images).',
    },
    {
      q: 'What is the purpose of `aria-label` on an icon-only button?',
      options: [
        'Displays a large tooltip on mobile',
        'Gives screen readers an accessible name when there is no visible text label',
        'Changes button border color',
        'Disables click events',
      ],
      answer: 1,
      topic: 'Accessibility',
      explanation: 'Icon-only controls need aria-label so assistive tech announces their purpose.',
    },
    {
      q: 'What does `overflow-x: hidden` vs `truncate` (`text-overflow: ellipsis`) help prevent?',
      options: [
        'Long unbroken strings breaking mobile layout widths or overflowing cards',
        'Font loading',
        'API timeouts',
        'Dark mode flicker',
      ],
      answer: 0,
      topic: 'Responsive UI',
      explanation: 'Truncating long filenames/titles keeps cards aligned cleanly.',
    },
    {
      q: 'Why is `rem` preferred over fixed `px` for typography?',
      options: [
        'rem scales proportionally with the user’s root browser font-size accessibility preference',
        'px is deprecated',
        'rem only works in Chrome',
        'rem makes fonts bold',
      ],
      answer: 0,
      topic: 'Typography',
      explanation: 'Relative units respect user zoom and font-size settings.',
    },
  ],

  typescript: [
    {
      q: 'What is the main advantage of TypeScript over plain JavaScript?',
      options: [
        'Static type checking catches contract mismatches and typos at compile time before runtime',
        'Runs natively without bundling in all browsers directly',
        'Eliminates the need for tests completely',
        'Doubles network bandwidth',
      ],
      answer: 0,
      topic: 'TypeScript Core',
      explanation: 'Compile-time type safety prevents entire classes of runtime undefined/shape bugs.',
    },
    {
      q: 'How does `unknown` differ from `any` in TypeScript?',
      options: [
        'unknown forces type narrowing before using properties, whereas any disables type checking completely',
        'any is safer than unknown',
        'unknown cannot be assigned strings',
        'They are identical',
      ],
      answer: 0,
      topic: 'Type Safety',
      explanation: 'Prefer unknown for unvalidated API/JSON inputs so TypeScript enforces checks.',
    },
    {
      q: 'What does the utility type `Partial<User>` create?',
      options: [
        'Makes all properties of User required',
        'Makes all properties of User optional',
        'Deletes all methods',
        'Converts User to an array',
      ],
      answer: 1,
      topic: 'Utility Types',
      explanation: 'Partial<T> is great for PATCH update payloads.',
    },
    {
      q: 'What is a Discriminated Union in TypeScript?',
      options: [
        'Union types sharing a literal tag property (e.g. `status: "loading" | "success" | "error"`) for exhaustive narrowing',
        'Two interfaces with no shared fields',
        'A runtime array merge',
        'An enum with numbers',
      ],
      answer: 0,
      topic: 'Advanced Types',
      explanation: 'Discriminated unions make state machines impossible to mis-handle.',
    },
    {
      q: 'What does `Pick<User, "id" | "email">` return?',
      options: [
        'A type with every User field except id and email',
        'A type containing only id and email from User',
        'A runtime object copy',
        'A tuple',
      ],
      answer: 1,
      topic: 'Utility Types',
      explanation: 'Pick<T, K> selects a subset of keys; Omit<T, K> removes keys.',
    },
    {
      q: 'What does a Generic `<T>` allow in a function or component?',
      options: [
        'Preserving exact input-to-output type relationships across reusable code',
        'Disabling type inference',
        'Generating CSS classes',
        'Encrypting payloads',
      ],
      answer: 0,
      topic: 'Generics',
      explanation: 'Generics give reusability without sacrificing type precision.',
    },
    {
      q: 'What is Type Narrowing?',
      options: [
        'Using typeof, in, instanceof, or equality checks so TypeScript refines a union to a specific type',
        'Deleting interfaces',
        'Casting everything with `as any`',
        'Compressing JS output',
      ],
      answer: 0,
      topic: 'Type Narrowing',
      explanation: 'Control-flow narrowing makes runtime checks automatically satisfy the type checker.',
    },
    {
      q: 'Why is `strict: true` recommended in `tsconfig.json`?',
      options: [
        'Enables strictNullChecks, noImplicitAny, and safer type guarantees',
        'Makes compilation fail on comments',
        'Forces tabs instead of spaces',
        'Disables async/await',
      ],
      answer: 0,
      topic: 'TS Config',
      explanation: 'Strict mode catches null/undefined dereferences early.',
    },
    {
      q: 'What does `Record<string, number>` represent?',
      options: [
        'An object mapping string keys to number values',
        'An array of strings',
        'A database row',
        'A tuple of two items',
      ],
      answer: 0,
      topic: 'Utility Types',
      explanation: 'Record<K, V> cleanly types dictionary/map objects.',
    },
    {
      q: 'What does `readonly` on an interface property prevent?',
      options: [
        'Reassigning that property after initialization at compile time',
        'Reading the property',
        'Passing it as a prop',
        'JSON stringifying it',
      ],
      answer: 0,
      topic: 'Immutability',
      explanation: 'readonly communicates and enforces immutable contracts.',
    },
    {
      q: 'When typing an API response function `async function getUser(): Promise<User>`, what does `Promise<User>` mean?',
      options: [
        'The async function resolves to a value matching the User shape',
        'It returns synchronously',
        'It caches User in memory',
        'It throws an error',
      ],
      answer: 0,
      topic: 'Async Types',
      explanation: 'Wrapping return types in Promise<T> types awaited values accurately.',
    },
    {
      q: 'What is the `never` type used for?',
      options: [
        'Functions that never return normally (always throw) or exhaustive switch checks',
        'Optional numbers',
        'Null values',
        'Empty arrays',
      ],
      answer: 0,
      topic: 'Type System',
      explanation: 'Assigning unhandled union branches to never catches missing switch cases at compile time.',
    },
    {
      q: 'How does `interface` differ from `type` in TypeScript?',
      options: [
        'Interfaces support declaration merging; type aliases can also represent unions, tuples, and primitives',
        'Types cannot describe object shapes',
        'Interfaces run at runtime',
        'They have zero differences',
      ],
      answer: 0,
      topic: 'Interfaces vs Types',
      explanation: 'Both work well for objects; types are needed for unions and mapped types.',
    },
    {
      q: 'What does `as const` do on an array or object literal?',
      options: [
        'Narrows properties/elements to readonly literal types instead of widened string/number types',
        'Converts to a Set',
        'Runs faster on GPU',
        'Deletes keys',
      ],
      answer: 0,
      topic: 'Literal Types',
      explanation: 'as const preserves exact literal values for union derivation.',
    },
    {
      q: 'Why should type assertions (`value as Foo`) be used sparingly?',
      options: [
        'Assertions override the compiler without runtime checks—if wrong, runtime errors can still happen',
        'They slow down Vite',
        'They aren’t valid syntax',
        'They strip CSS',
      ],
      answer: 0,
      topic: 'Type Safety',
      explanation: 'Prefer runtime validation (like Zod) or type guards over blind assertions.',
    },
  ],

  sqlPostgres: [
    {
      q: 'What is the difference between `INNER JOIN` and `LEFT JOIN`?',
      options: [
        'INNER JOIN keeps only matching rows; LEFT JOIN keeps all left rows even without right matches (NULLs)',
        'LEFT JOIN deletes unmatched rows',
        'INNER JOIN is only for 3 tables',
        'They return identical rows',
      ],
      answer: 0,
      topic: 'SQL Joins',
      explanation: 'LEFT JOIN preserves parent records when child records may be absent.',
    },
    {
      q: 'What is the difference between `WHERE` and `HAVING` in SQL?',
      options: [
        'WHERE filters individual rows before grouping; HAVING filters aggregated groups after GROUP BY',
        'HAVING runs before FROM',
        'WHERE only works on strings',
        'They are interchangeable everywhere',
      ],
      answer: 0,
      topic: 'SQL Aggregation',
      explanation: 'Filter early with WHERE, then filter group aggregates with HAVING.',
    },
    {
      q: 'What does ACID stand for in relational databases?',
      options: [
        'Atomicity, Consistency, Isolation, Durability',
        'Async, Cached, Indexed, Distributed',
        'Auth, Compression, Integrity, Data',
        'Access, Control, Input, Delete',
      ],
      answer: 0,
      topic: 'Transactions',
      explanation: 'ACID guarantees reliable transaction processing even during crashes.',
    },
    {
      q: 'Why should parameterized queries (`$1, $2` or `?`) ALWAYS be used instead of string concatenation?',
      options: [
        'Prevents SQL Injection attacks and allows query plan reuse',
        'Makes SQL strings uppercase',
        'Disables indexes',
        'Only works in NoSQL',
      ],
      answer: 0,
      topic: 'SQL Security',
      explanation: 'Prepared/parameterized queries separate SQL structure from user data.',
    },
    {
      q: 'What does `EXPLAIN ANALYZE` in PostgreSQL show?',
      options: [
        'Actual execution plan, index scans vs sequential scans, row counts, and real timing',
        'Database backup size',
        'User passwords',
        'Table column comments',
      ],
      answer: 0,
      topic: 'Query Tuning',
      explanation: 'EXPLAIN ANALYZE is essential for diagnosing slow SQL queries.',
    },
    {
      q: 'What is a Foreign Key constraint?',
      options: [
        'Enforces referential integrity so a child row must reference an existing parent key',
        'Encrypts external APIs',
        'Creates a JSON column',
        'Drops duplicate rows',
      ],
      answer: 0,
      topic: 'Relational Modeling',
      explanation: 'Foreign keys prevent orphan references in relational schemas.',
    },
    {
      q: 'What are PostgreSQL CTEs (`WITH cte AS (...)`) useful for?',
      options: [
        'Making complex multi-step queries modular, readable, and supporting recursive queries',
        'Dropping tables',
        'Creating frontend components',
        'Replacing primary keys',
      ],
      answer: 0,
      topic: 'Advanced SQL',
      explanation: 'Common Table Expressions organize multi-stage SQL cleanly.',
    },
    {
      q: 'What do SQL Window Functions (`ROW_NUMBER() OVER (PARTITION BY ...)`) do?',
      options: [
        'Compute rankings or running totals across related rows without collapsing rows like GROUP BY',
        'Open browser popups',
        'Delete old rows',
        'Lock the entire database',
      ],
      answer: 0,
      topic: 'Window Functions',
      explanation: 'Window functions power leaderboards, pagination, and moving averages.',
    },
    {
      q: 'When is PostgreSQL’s `JSONB` column type particularly useful?',
      options: [
        'Storing semi-structured metadata with indexing support (GIN) alongside relational tables',
        'Storing 1GB video files',
        'Replacing every table column',
        'Disabling ACID',
      ],
      answer: 0,
      topic: 'PostgreSQL Features',
      explanation: 'JSONB combines relational integrity with flexible nested attributes.',
    },
    {
      q: 'What is the N+1 query problem?',
      options: [
        'Fetching N parent rows in 1 query, then firing N separate queries for each child instead of 1 JOIN/IN query',
        'Adding 1 extra column',
        'Having more than 1 index',
        'Running SQL on port 5433',
      ],
      answer: 0,
      topic: 'Query Performance',
      explanation: 'Batching with JOINs or WHERE IN eliminates hundreds of unnecessary round-trips.',
    },
    {
      q: 'Why is `SELECT *` discouraged in production APIs?',
      options: [
        'Transfers unneeded columns/bytes, breaks covering index optimizations, and risks leaking internal fields',
        'It is invalid SQL syntax',
        'It deletes rows',
        'It locks tables',
      ],
      answer: 0,
      topic: 'Best Practices',
      explanation: 'Explicit column projections keep APIs fast and resilient.',
    },
    {
      q: 'What is Database Normalization (e.g. 3NF) primarily designed to reduce?',
      options: [
        'Data redundancy and update/delete anomalies',
        'Query readability',
        'Disk encryption',
        'CPU cores',
      ],
      answer: 0,
      topic: 'Schema Design',
      explanation: 'Normalization keeps facts stored in one authoritative place.',
    },
    {
      q: 'What is the trade-off of adding too many indexes on a write-heavy table?',
      options: [
        'Every INSERT/UPDATE/DELETE must update all indexes, slowing writes and using extra storage',
        'Reads become slower',
        'Primary keys stop working',
        'Zero trade-offs',
      ],
      answer: 0,
      topic: 'Indexing Trade-offs',
      explanation: 'Index selectively based on real query patterns.',
    },
    {
      q: 'What does `COUNT(*)` vs `COUNT(column_name)` do?',
      options: [
        'COUNT(*) counts all rows; COUNT(column_name) counts only non-NULL values in that column',
        'They are identical always',
        'COUNT(*) ignores rows with strings',
        'COUNT(column_name) sums numbers',
      ],
      answer: 0,
      topic: 'SQL Basics',
      explanation: 'Null awareness prevents subtle reporting bugs.',
    },
    {
      q: 'Why use connection pooling (e.g. PgBouncer or Pool) in backend apps?',
      options: [
        'Reuses open database connections instead of paying TCP/auth handshake costs on every request',
        'Stores passwords in plain text',
        'Compresses HTML',
        'Replaces backups',
      ],
      answer: 0,
      topic: 'Production DB',
      explanation: 'Pooling handles high concurrency cleanly without exhausting DB memory.',
    },
  ],

  python: [
    {
      q: 'What is the difference between a Python `list` and a `tuple`?',
      options: [
        'Lists are mutable; tuples are immutable and can serve as dict keys when containing hashable items',
        'Tuples can only store numbers',
        'Lists cannot be indexed',
        'They are identical',
      ],
      answer: 0,
      topic: 'Python Data Types',
      explanation: 'Tuples signal fixed collections and allow hashing.',
    },
    {
      q: 'Why should Python projects use virtual environments (`venv` / `poetry`)?',
      options: [
        'Isolates per-project dependency versions so projects never conflict globally',
        'Makes Python run 100x faster',
        'Compiles Python to C++',
        'Replaces Git',
      ],
      answer: 0,
      topic: 'Python Tooling',
      explanation: 'Isolated environments ensure reproducible builds.',
    },
    {
      q: 'What does a Python list comprehension `[x * 2 for x in nums if x > 0]` do?',
      options: [
        'Creates a new list of doubled positive numbers concisely',
        'Mutates nums in-place',
        'Creates a dictionary',
        'Throws a syntax error',
      ],
      answer: 0,
      topic: 'Pythonic Idioms',
      explanation: 'Comprehensions are readable and fast for transforming iterables.',
    },
    {
      q: 'What is the purpose of `with open("file.txt") as f:` (context manager)?',
      options: [
        'Automatically closes the file even if an exception occurs inside the block',
        'Deletes the file afterward',
        'Encrypts the file',
        'Reads only line 1',
      ],
      answer: 0,
      topic: 'Resource Management',
      explanation: 'Context managers guarantee clean resource teardown.',
    },
    {
      q: 'Why is `def add_item(item, items=[]):` a classic Python pitfall?',
      options: [
        'Default mutable arguments are evaluated once at function definition and shared across calls',
        'Lists cannot be default parameters',
        'Python forbids default values',
        'It clears items on every call',
      ],
      answer: 0,
      topic: 'Python Gotchas',
      explanation: 'Use `items=None` and initialize `items = []` inside the function.',
    },
    {
      q: 'What is a Python generator (`yield`) useful for?',
      options: [
        'Producing items lazily one at a time without loading huge datasets into memory',
        'Generating random passwords only',
        'Creating classes',
        'Replacing dictionaries',
      ],
      answer: 0,
      topic: 'Generators',
      explanation: 'Generators keep memory usage constant on large streams.',
    },
    {
      q: 'In FastAPI, what library powers automatic request validation and OpenAPI docs?',
      options: ['NumPy', 'Pydantic', 'BeautifulSoup', 'Tkinter'],
      answer: 1,
      topic: 'FastAPI',
      explanation: 'Pydantic uses Python type hints for fast validation and schema generation.',
    },
    {
      q: 'What is the average time complexity of `key in my_dict` in Python?',
      options: ['O(1)', 'O(n)', 'O(n log n)', 'O(n²)'],
      answer: 0,
      topic: 'Complexity',
      explanation: 'Python dicts and sets are hash-table backed.',
    },
    {
      q: 'What does `if __name__ == "__main__":` control?',
      options: [
        'Runs the block only when the script is executed directly, not when imported as a module',
        'Renames the file',
        'Starts a web server automatically',
        'Imports all modules',
      ],
      answer: 0,
      topic: 'Modules',
      explanation: 'Allows files to serve cleanly as both importable libraries and CLI scripts.',
    },
    {
      q: 'What is a Python decorator (`@timer`)?',
      options: [
        'A higher-order function wrapping another function to extend behavior cleanly',
        'A CSS border rule',
        'A database migration',
        'A loop break statement',
      ],
      answer: 0,
      topic: 'Functions',
      explanation: 'Decorators power auth checks, caching (`@lru_cache`), and route registration.',
    },
    {
      q: 'How does `async def` work in FastAPI?',
      options: [
        'Allows non-blocking I/O operations (DB/HTTP calls) concurrently on the asyncio event loop',
        'Creates 100 OS processes per request',
        'Disables HTTP POST',
        'Only runs on Windows',
      ],
      answer: 0,
      topic: 'Async Python',
      explanation: 'Async handlers excel at high-concurrency API and LLM calls.',
    },
    {
      q: 'What does `dict.get("role", "Developer")` prevent compared to `dict["role"]`?',
      options: [
        'Prevents a KeyError when "role" is missing by returning the fallback default',
        'Deletes the key',
        'Sorts keys',
        'Converts strings to ints',
      ],
      answer: 0,
      topic: 'Dictionaries',
      explanation: '.get() makes optional key lookups concise and safe.',
    },
    {
      q: 'Which standard library module counts frequencies like word or skill counts cleanly?',
      options: ['collections.Counter', 'math.floor', 'random.choice', 'os.path'],
      answer: 0,
      topic: 'Standard Library',
      explanation: 'Counter provides .most_common() out of the box.',
    },
    {
      q: 'What does `csv.field_size_limit(...)` solve when reading large survey CSVs?',
      options: [
        'Prevents `_csv.Error: field larger than field limit` when rows contain long text',
        'Compresses CSV files',
        'Removes header rows',
        'Converts CSV to PNG',
      ],
      answer: 0,
      topic: 'Data Parsing',
      explanation: 'Raising the field limit handles rich free-text survey datasets cleanly.',
    },
    {
      q: 'What is PEP 8?',
      options: [
        'The official Python style guide for readable, consistent code formatting',
        'A web framework',
        'A SQL driver',
        'Python version 8',
      ],
      answer: 0,
      topic: 'Code Quality',
      explanation: 'Tools like Ruff and Black enforce PEP 8 conventions automatically.',
    },
  ],

  mlAi: [
    {
      q: 'What is Overfitting in Machine Learning?',
      options: [
        'A model memorizes training data noise and fails to generalize to unseen test data',
        'A model is too simple to capture patterns',
        'Training takes 2 seconds',
        'Dataset has too many test samples',
      ],
      answer: 0,
      topic: 'ML Fundamentals',
      explanation: 'Regularization, cross-validation, and more diverse data help fight overfitting.',
    },
    {
      q: 'Why must you NEVER evaluate final accuracy on the same data used to train the model?',
      options: [
        'Data leakage inflates accuracy artificially and hides poor real-world generalization',
        'Python forbids splitting arrays',
        'Test sets must always be empty',
        'It slows inference',
      ],
      answer: 0,
      topic: 'Model Evaluation',
      explanation: 'Always hold out separate validation/test splits.',
    },
    {
      q: 'Why is Precision/Recall or F1-score better than raw Accuracy on imbalanced datasets (e.g. 99% negative, 1% fraud)?',
      options: [
        'Predicting always-negative yields 99% accuracy while catching 0% of actual fraud cases',
        'Accuracy cannot be calculated on binary labels',
        'F1-score ignores false positives',
        'Accuracy is always 0%',
      ],
      answer: 0,
      topic: 'Metrics',
      explanation: 'F1 balances false positives and false negatives on skewed classes.',
    },
    {
      q: 'How does a Random Forest Classifier reduce variance compared to a single Decision Tree?',
      options: [
        'Trains an ensemble of trees on bootstrapped samples & feature subsets (bagging) and takes majority vote',
        'Deletes half the features permanently',
        'Uses only 1 tree of depth 1',
        'Converts labels to strings',
      ],
      answer: 0,
      topic: 'Ensemble Learning',
      explanation: 'Aggregating diverse trees stabilizes predictions dramatically.',
    },
    {
      q: 'What does TF-IDF measure for a term in a document corpus?',
      options: [
        'How frequent a term is in a document weighted down by how common it is across all documents',
        'Only alphabetical order',
        'Neural network depth',
        'Image pixel brightness',
      ],
      answer: 0,
      topic: 'NLP Basics',
      explanation: 'TF-IDF surfaces distinctive keywords while suppressing common stop words.',
    },
    {
      q: 'What is Cosine Similarity commonly used for with text/embedding vectors?',
      options: [
        'Measuring semantic directional similarity regardless of document length',
        'Sorting integers',
        'Training CNN image filters',
        'Counting file lines',
      ],
      answer: 0,
      topic: 'Similarity Search',
      explanation: 'Cosine similarity compares vector angles effectively for text matching.',
    },
    {
      q: 'What is Feature Scaling (Standardization / Normalization) critical for?',
      options: [
        'Distance-based and gradient-descent models (KNN, SVM, Logistic Regression, Neural Nets)',
        'Decision Trees only',
        'Printing logs',
        'SQL joins',
      ],
      answer: 0,
      topic: 'Preprocessing',
      explanation: 'Unscaled features with huge ranges dominate distance calculations.',
    },
    {
      q: 'What is Cross-Validation (`k-fold`)?',
      options: [
        'Splitting data into k folds to train/validate across multiple partitions for reliable performance estimates',
        'Validating CSS cross-browser',
        'Deleting outliers',
        'Doubling dataset labels',
      ],
      answer: 0,
      topic: 'Model Evaluation',
      explanation: 'K-fold cross-validation reduces luck from a single random split.',
    },
    {
      q: 'What does Dropout do in a Neural Network during training?',
      options: [
        'Randomly zeroes a fraction of activations to prevent co-adaptation and reduce overfitting',
        'Removes rows from CSV',
        'Stops training early',
        'Deletes weights permanently',
      ],
      answer: 0,
      topic: 'Deep Learning',
      explanation: 'Dropout acts as lightweight ensemble regularization.',
    },
    {
      q: 'What is the purpose of an Activation Function like ReLU in neural networks?',
      options: [
        'Introduces non-linearity so stacked layers can learn complex patterns beyond linear regression',
        'Converts floats to strings',
        'Speeds up disk reads',
        'Replaces loss functions',
      ],
      answer: 0,
      topic: 'Deep Learning',
      explanation: 'Without non-linear activations, any depth collapses to a single linear transform.',
    },
    {
      q: 'What is Gradient Descent?',
      options: [
        'An iterative optimization algorithm updating weights opposite the loss gradient to minimize error',
        'A sorting algorithm',
        'A database backup strategy',
        'A type of bar chart',
      ],
      answer: 0,
      topic: 'Optimization',
      explanation: 'Learning rate controls step size along the loss landscape.',
    },
    {
      q: 'What is Data Leakage?',
      options: [
        'Information from outside training (like test-set statistics or future labels) sneaking into training',
        'Running out of RAM',
        'Forgetting to save a notebook',
        'Compressing JSON',
      ],
      answer: 0,
      topic: 'ML Pitfalls',
      explanation: 'Fit scalers/tokenizers only on training folds, then transform test data.',
    },
    {
      q: 'What does a Confusion Matrix display?',
      options: [
        'True Positives, False Positives, True Negatives, and False Negatives across predicted vs actual classes',
        'Random hyperparameters',
        'SQL schema locks',
        'GPU temperatures',
      ],
      answer: 0,
      topic: 'Model Evaluation',
      explanation: 'Inspecting confusion matrices reveals exactly which classes get confused.',
    },
    {
      q: 'What is Underfitting (high bias)?',
      options: [
        'A model is too constrained to capture underlying patterns, performing poorly on both train and test sets',
        '100% train accuracy and 40% test accuracy',
        'Too many GPUs',
        'Slow CSV parsing',
      ],
      answer: 0,
      topic: 'Bias-Variance',
      explanation: 'Adding expressive features or model capacity addresses underfitting.',
    },
    {
      q: 'Why is tracking experiment metrics and random seeds important?',
      options: [
        'Ensures reproducibility and fair comparison across model iterations',
        'Makes files larger',
        'Slows inference',
        'Only needed for frontend',
      ],
      answer: 0,
      topic: 'MLOps',
      explanation: 'Reproducible pipelines separate science from guesswork.',
    },
  ],

  llmRag: [
    {
      q: 'What problem does RAG (Retrieval-Augmented Generation) solve for LLMs?',
      options: [
        'Grounds LLM answers in up-to-date, private, or domain-specific documents to reduce hallucinations',
        'Trains a new GPU from scratch on every query',
        'Compresses PNGs',
        'Replaces databases',
      ],
      answer: 0,
      topic: 'RAG Architecture',
      explanation: 'Retrieving verified context before generation keeps responses factual and current.',
    },
    {
      q: 'What are Vector Embeddings used for in AI search?',
      options: [
        'Representing text meaning numerically so semantically similar phrases cluster closely',
        'Encrypting passwords',
        'Rendering SVGs',
        'Formatting dates',
      ],
      answer: 0,
      topic: 'Embeddings',
      explanation: 'Semantic search finds relevant docs even when exact keywords differ.',
    },
    {
      q: 'Why do we split long documents into overlapping chunks before embedding?',
      options: [
        'Fits token limits, keeps retrieved passages focused, and preserves context across boundaries',
        'Deletes half the text',
        'Makes files unreadable',
        'Only works for CSVs',
      ],
      answer: 0,
      topic: 'Chunking',
      explanation: 'Good chunk size + overlap prevents splitting ideas mid-sentence.',
    },
    {
      q: 'What does lowering LLM `temperature` (e.g. 0.0–0.2) do?',
      options: [
        'Makes outputs more deterministic, focused, and factual',
        'Increases creative randomness',
        'Cools the server CPU',
        'Doubles token cost',
      ],
      answer: 0,
      topic: 'LLM Parameters',
      explanation: 'Low temperature suits extraction, JSON output, and grounded Q&A.',
    },
    {
      q: 'What is Prompt Injection?',
      options: [
        'Untrusted user/document text attempting to hijack or override the system’s instructions',
        'Using TypeScript in prompts',
        'Saving prompts to JSON',
        'Caching responses',
      ],
      answer: 0,
      topic: 'AI Security',
      explanation: 'Treat external inputs as untrusted data and enforce strict backend boundaries.',
    },
    {
      q: 'Why are Structured Outputs (JSON Schema) useful when integrating LLMs into apps?',
      options: [
        'Guarantees machine-parseable fields instead of unpredictable prose',
        'Hides errors',
        'Disables API keys',
        'Only works offline',
      ],
      answer: 0,
      topic: 'LLM Engineering',
      explanation: 'Typed JSON outputs integrate cleanly with UI cards and databases.',
    },
    {
      q: 'What is Hybrid Search in RAG systems?',
      options: [
        'Combining exact keyword matching (BM25) with semantic vector similarity',
        'Searching two websites manually',
        'Running CPU and printer simultaneously',
        'Using two CSS files',
      ],
      answer: 0,
      topic: 'Retrieval',
      explanation: 'Hybrid search catches both exact acronyms/IDs and semantic intent.',
    },
    {
      q: 'What is Context Window in an LLM?',
      options: [
        'The maximum total tokens (prompt + retrieved context + output) the model can process in one call',
        'A browser popup',
        'React Context API',
        'Screen width',
      ],
      answer: 0,
      topic: 'LLM Fundamentals',
      explanation: 'Managing context size optimizes latency, cost, and accuracy.',
    },
    {
      q: 'How should an AI assistant behave when retrieved context does NOT contain the answer?',
      options: [
        'Guess a plausible-sounding answer',
        'Explicitly state it cannot verify the answer from available information instead of hallucinating',
        'Repeat the user’s question',
        'Return HTTP 200 empty',
      ],
      answer: 1,
      topic: 'Hallucination Control',
      explanation: 'Abstention under missing evidence is key to trustworthy AI.',
    },
    {
      q: 'What is Reranking in a RAG pipeline?',
      options: [
        'Scoring initial top-K retrieved chunks with a cross-encoder/reranker to push the most relevant chunks to the top',
        'Sorting users alphabetically',
        'Deleting databases',
        'Randomizing results',
      ],
      answer: 0,
      topic: 'RAG Optimization',
      explanation: 'Reranking significantly improves final answer precision.',
    },
    {
      q: 'Where must external AI API keys (like `GEMINI_API_KEY`) ALWAYS live?',
      options: [
        'Server-side `.env` / backend proxy—never exposed in frontend React code',
        'Inside `src/App.jsx`',
        'In URL parameters',
        'In README.md',
      ],
      answer: 0,
      topic: 'API Security',
      explanation: 'Anyone can inspect client JS bundles; proxy AI calls through your backend.',
    },
    {
      q: 'What is Few-Shot Prompting?',
      options: [
        'Providing 2–4 clean input/output examples inside the prompt to demonstrate expected format and style',
        'Sending only 2 characters',
        'Fine-tuning weights for 10 days',
        'Using zero context',
      ],
      answer: 0,
      topic: 'Prompt Engineering',
      explanation: 'Examples dramatically improve format consistency.',
    },
    {
      q: 'What is Tokenization?',
      options: [
        'Splitting text into subword units (tokens) that LLMs encode and bill by',
        'JWT login cookies',
        'CSS minification',
        'SQL indexing',
      ],
      answer: 0,
      topic: 'NLP / LLMs',
      explanation: 'Understanding tokenization helps estimate prompt lengths and costs.',
    },
    {
      q: 'How do you evaluate a RAG chatbot systematically?',
      options: [
        'Measure retrieval recall, faithfulness/groundedness, and answer relevance on a golden test set',
        'Try 1 prompt once',
        'Check font size',
        'Count lines of code',
      ],
      answer: 0,
      topic: 'AI Evaluation',
      explanation: 'Automated evals prevent regressions when tweaking prompts or chunk sizes.',
    },
    {
      q: 'What is Tool / Function Calling in modern LLM apps?',
      options: [
        'Letting the model emit structured requests for your backend to fetch real DB/API data safely',
        'Making phone calls',
        'CSS animations',
        'Running eval() on user input',
      ],
      answer: 0,
      topic: 'AI Agents',
      explanation: 'Function calling bridges LLM reasoning with live verified backend data.',
    },
  ],

  dataEngineering: [
    {
      q: 'What is the difference between ETL and ELT?',
      options: [
        'ETL transforms data before loading into the warehouse; ELT loads raw data first and transforms inside the warehouse',
        'ELT deletes raw data',
        'ETL only works on images',
        'They are identical',
      ],
      answer: 0,
      topic: 'Data Pipelines',
      explanation: 'Modern cloud warehouses (BigQuery, Snowflake) make ELT scalable and flexible.',
    },
    {
      q: 'Why is Partitioning (e.g. by `event_date`) crucial in large analytical tables?',
      options: [
        'Lets queries prune unrelated partitions, slashing scan cost and latency',
        'Deletes old records',
        'Disables SQL joins',
        'Converts strings to JSON',
      ],
      answer: 0,
      topic: 'Data Warehousing',
      explanation: 'Partition pruning avoids scanning terabytes when querying a single week.',
    },
    {
      q: 'What is an Idempotent Data Pipeline?',
      options: [
        'Re-running a job for the same date/batch produces the exact same output without duplicate rows',
        'A pipeline that runs only once ever',
        'A pipeline with no error handling',
        'Streaming CSVs via email',
      ],
      answer: 0,
      topic: 'Pipeline Reliability',
      explanation: 'Idempotency makes retries and backfills completely safe.',
    },
    {
      q: 'Why are Columnar file formats like Parquet preferred over CSV for analytics?',
      options: [
        'Columnar compression, embedded schemas, and reading only queried columns dramatically speed up analytics',
        'CSV cannot store numbers',
        'Parquet opens directly in Notepad',
        'CSV is faster for 10TB scans',
      ],
      answer: 0,
      topic: 'Storage Formats',
      explanation: 'Parquet minimizes disk I/O and cloud query costs.',
    },
    {
      q: 'What is a Star Schema in data warehousing?',
      options: [
        'A central Fact table (events/transactions) surrounded by descriptive Dimension tables (users, dates, products)',
        'A graph database',
        'An unsorted CSV folder',
        'A React component pattern',
      ],
      answer: 0,
      topic: 'Data Modeling',
      explanation: 'Star schemas keep BI queries fast and intuitive.',
    },
    {
      q: 'What is OLTP vs OLAP?',
      options: [
        'OLTP handles fast row-level transactional app writes; OLAP handles large analytical aggregations',
        'OLAP is for login forms',
        'OLTP cannot use SQL',
        'They are identical',
      ],
      answer: 0,
      topic: 'Databases',
      explanation: 'Separating analytical workloads protects production app latency.',
    },
    {
      q: 'What is Slowly Changing Dimension (SCD) Type 2?',
      options: [
        'Preserving full historical changes by adding a new row with effective start/end dates',
        'Overwriting old values silently',
        'Deleting changed users',
        'Caching in Redis',
      ],
      answer: 0,
      topic: 'Data Modeling',
      explanation: 'SCD Type 2 enables accurate point-in-time historical reporting.',
    },
    {
      q: 'What is Apache Kafka primarily used for?',
      options: [
        'Distributed, fault-tolerant event streaming and decoupled pub/sub data pipelines',
        'CSS styling',
        'PDF generation',
        'Unit testing React',
      ],
      answer: 0,
      topic: 'Streaming',
      explanation: 'Kafka handles high-throughput event ingestion cleanly.',
    },
    {
      q: 'What is a Dead-Letter Queue (DLQ) in data pipelines?',
      options: [
        'A holding queue for malformed/failed messages so bad records don’t block the entire pipeline',
        'Deleted log files',
        'An email spam folder',
        'A SQL view',
      ],
      answer: 0,
      topic: 'Reliability',
      explanation: 'DLQs let teams inspect and replay failed events safely.',
    },
    {
      q: 'What is Apache Airflow or Dagster used for?',
      options: [
        'Orchestrating, scheduling, and monitoring DAG-based data workflows with retries and dependencies',
        'Building mobile UIs',
        'Hosting static websites',
        'Encrypting SSH keys',
      ],
      answer: 0,
      topic: 'Orchestration',
      explanation: 'DAG orchestrators manage complex multi-step data dependencies.',
    },
    {
      q: 'Why are Data Quality checks (null checks, uniqueness, row-count bounds) essential?',
      options: [
        'Prevents silent bad data from corrupting executive dashboards and ML models',
        'Slows pipelines uselessly',
        'Replaces schemas',
        'Only needed for frontend',
      ],
      answer: 0,
      topic: 'Data Quality',
      explanation: 'Catching anomalies at ingestion protects downstream trust.',
    },
    {
      q: 'What does "Schema Evolution" mean in data lakes?',
      options: [
        'Gracefully handling added/modified columns over time without breaking downstream consumers',
        'Dropping databases weekly',
        'Renaming servers',
        'Compressing images',
      ],
      answer: 0,
      topic: 'Data Governance',
      explanation: 'Explicit schema contracts prevent pipeline breakage.',
    },
    {
      q: 'What is CDC (Change Data Capture)?',
      options: [
        'Streaming row-level inserts/updates/deletes from an operational DB log into analytics or caches in near real-time',
        'Clearing browser cookies',
        'Compressing Docker layers',
        'Testing CSS',
      ],
      answer: 0,
      topic: 'Data Ingestion',
      explanation: 'CDC avoids heavy periodic full-table database dumps.',
    },
    {
      q: 'What is Data Lineage?',
      options: [
        'Tracking where data originated, how it was transformed, and where it is consumed',
        'Counting CSS lines',
        'Sorting arrays',
        'User passwords',
      ],
      answer: 0,
      topic: 'Data Governance',
      explanation: 'Lineage makes impact analysis and debugging effortless.',
    },
    {
      q: 'Why does Apache Spark scale better than single-node pandas for multi-terabyte datasets?',
      options: [
        'Spark distributes partitioned datasets and computations across a cluster of worker nodes',
        'Pandas only reads integers',
        'Spark runs inside the browser',
        'Pandas forbids CSVs',
      ],
      answer: 0,
      topic: 'Distributed Processing',
      explanation: 'Distributed execution breaks single-machine RAM limits.',
    },
  ],

  docker: [
    {
      q: 'What is the difference between a Docker Image and a Docker Container?',
      options: [
        'An Image is an immutable blueprint/template; a Container is a running instance of that image',
        'Containers are stored on GitHub only',
        'Images run live traffic directly',
        'They are identical',
      ],
      answer: 0,
      topic: 'Docker Basics',
      explanation: 'One image can launch many isolated containers.',
    },
    {
      q: 'Why do we copy `package*.json` and run `npm ci` BEFORE `COPY . .` in a Dockerfile?',
      options: [
        'Maximizes Docker layer caching so dependencies aren’t reinstalled when only source code changes',
        'Otherwise Node.js won’t install',
        'It deletes node_modules',
        'Required by Linux kernel',
      ],
      answer: 0,
      topic: 'Dockerfile Optimization',
      explanation: 'Ordering stable layers first makes rebuilds dramatically faster.',
    },
    {
      q: 'What does a `.dockerignore` file prevent?',
      options: [
        'Copying huge `node_modules`, `.git`, and `.env` secrets into the build context',
        'Running containers',
        'Exposing ports',
        'Using Alpine images',
      ],
      answer: 0,
      topic: 'Docker Security & Speed',
      explanation: '.dockerignore speeds up builds and keeps secrets out of image layers.',
    },
    {
      q: 'What is the benefit of a Multi-Stage Dockerfile?',
      options: [
        'Builds artifacts in one stage and copies only runtime essentials into a tiny final image',
        'Runs 2 databases in 1 container',
        'Disables networking',
        'Increases image size',
      ],
      answer: 0,
      topic: 'Docker Optimization',
      explanation: 'Smaller images deploy faster and reduce attack surface.',
    },
    {
      q: 'Why are Docker Volumes used for databases like MongoDB or PostgreSQL?',
      options: [
        'Persists data outside the container’s ephemeral filesystem across restarts and upgrades',
        'Makes SQL faster',
        'Replaces passwords',
        'Compresses CSS',
      ],
      answer: 0,
      topic: 'Docker Storage',
      explanation: 'Container filesystems vanish when containers are removed; volumes persist data.',
    },
    {
      q: 'What does `docker compose up` do?',
      options: [
        'Starts and networks multi-container apps (e.g. frontend, API, DB) defined in `compose.yaml`',
        'Uploads code to npm',
        'Creates a Kubernetes cluster on AWS',
        'Formats JS files',
      ],
      answer: 0,
      topic: 'Docker Compose',
      explanation: 'Compose makes multi-service local development reproducible with one command.',
    },
    {
      q: 'Why is running containers as a non-root `USER` recommended?',
      options: [
        'Limits potential damage if an application process inside the container is compromised',
        'Root is slower',
        'Docker forbids root',
        'Fixes CORS',
      ],
      answer: 0,
      topic: 'Container Security',
      explanation: 'Least privilege reduces container breakout risk.',
    },
    {
      q: 'What does `-p 5000:5000` do in `docker run`?',
      options: [
        'Maps host port 5000 to container port 5000',
        'Limits RAM to 5000MB',
        'Runs 5000 replicas',
        'Sets timeout to 5 seconds',
      ],
      answer: 0,
      topic: 'Docker Networking',
      explanation: 'Port publishing exposes container services to the host.',
    },
    {
      q: 'What is the difference between `CMD` and `ENTRYPOINT` in a Dockerfile?',
      options: [
        'ENTRYPOINT defines the fixed executable; CMD supplies default arguments that `docker run` can override cleanly',
        'CMD runs at build time',
        'ENTRYPOINT installs npm packages',
        'They are identical',
      ],
      answer: 0,
      topic: 'Dockerfile',
      explanation: 'Combining ENTRYPOINT + CMD creates flexible container CLIs.',
    },
    {
      q: 'How does `RUN` differ from `CMD` in a Dockerfile?',
      options: [
        'RUN executes during image build creating a layer; CMD specifies the default command when the container starts',
        'RUN runs at container shutdown',
        'CMD installs apt packages',
        'No difference',
      ],
      answer: 0,
      topic: 'Dockerfile',
      explanation: 'Build steps use RUN; runtime startup uses CMD.',
    },
    {
      q: 'Why are `alpine` or `distroless` base images popular in production?',
      options: [
        'Much smaller footprint and fewer preinstalled binaries/vulnerabilities',
        'They include Microsoft Office',
        'They run Windows apps',
        'They disable HTTPS',
      ],
      answer: 0,
      topic: 'Container Best Practices',
      explanation: 'Minimal base images minimize CVEs and pull times.',
    },
    {
      q: 'What does a `HEALTHCHECK` instruction in Docker provide?',
      options: [
        'Lets Docker/orchestrators verify the app inside is actually responding, not just running',
        'Scans for viruses',
        'Generates unit tests',
        'Clears logs',
      ],
      answer: 0,
      topic: 'Reliability',
      explanation: 'Health checks avoid routing traffic to frozen processes.',
    },
    {
      q: 'How do two containers on the same Docker Compose network reach each other?',
      options: [
        'Via the service name as hostname (e.g. `mongodb://mongo:27017`) thanks to Docker’s internal DNS',
        'Via `localhost` only',
        'Via hardcoding public IPs',
        'They cannot talk',
      ],
      answer: 0,
      topic: 'Docker Networking',
      explanation: 'localhost inside a container refers to that container itself, not sibling containers.',
    },
    {
      q: 'Why should secrets NOT be baked into Dockerfiles via `ENV` or `ARG`?',
      options: [
        'Image layers and `docker history` can expose build-time secrets to anyone with image access',
        'ENV variables cannot hold strings',
        'Docker rejects uppercase letters',
        'It slows CSS',
      ],
      answer: 0,
      topic: 'Container Security',
      explanation: 'Inject secrets at runtime via environment files or secret managers.',
    },
    {
      q: 'What does `docker system prune` clean up?',
      options: [
        'Unused stopped containers, dangling images, and unreferenced networks',
        'Your source code files',
        'MongoDB collections',
        'Git commits',
      ],
      answer: 0,
      topic: 'Docker CLI',
      explanation: 'Reclaims disk space safely from old build artifacts.',
    },
  ],

  kubernetes: [
    {
      q: 'What is the smallest deployable computing unit in Kubernetes?',
      options: ['Node', 'Pod', 'Cluster', 'Ingress'],
      answer: 1,
      topic: 'Kubernetes Core',
      explanation: 'A Pod wraps one or more tightly coupled containers sharing network/storage.',
    },
    {
      q: 'Why do we use a `Deployment` instead of creating bare `Pod` objects directly?',
      options: [
        'Deployments manage ReplicaSets, self-healing restarts, scaling, and zero-downtime rolling updates',
        'Pods cannot run Docker images',
        'Deployments replace databases',
        'Bare Pods cannot use ports',
      ],
      answer: 0,
      topic: 'Workloads',
      explanation: 'Deployments provide declarative desired-state reconciliation.',
    },
    {
      q: 'What problem does a Kubernetes `Service` solve?',
      options: [
        'Provides a stable virtual IP/DNS endpoint load-balancing across ephemeral Pod IPs',
        'Builds Dockerfiles',
        'Monitors disk space',
        'Replaces Git',
      ],
      answer: 0,
      topic: 'K8s Networking',
      explanation: 'Pods come and go with new IPs; Services keep discovery stable.',
    },
    {
      q: 'What is the difference between a `ConfigMap` and a `Secret`?',
      options: [
        'ConfigMaps hold non-sensitive config; Secrets store sensitive credentials (supporting RBAC & encryption at rest)',
        'Secrets are public',
        'ConfigMaps only hold numbers',
        'They are identical',
      ],
      answer: 0,
      topic: 'Configuration',
      explanation: 'Separating secrets enables tighter access controls.',
    },
    {
      q: 'How do `livenessProbe` and `readinessProbe` differ?',
      options: [
        'Readiness controls whether a Pod receives Service traffic; Liveness restarts a stuck/deadlocked container',
        'Liveness routes HTTP traffic',
        'Readiness deletes the cluster',
        'They are identical',
      ],
      answer: 0,
      topic: 'Health Probes',
      explanation: 'Readiness prevents traffic hits during warm-up or temporary dependency loss.',
    },
    {
      q: 'What does an `Ingress` controller manage?',
      options: [
        'HTTP/HTTPS external routing (hosts, paths, TLS termination) into internal cluster Services',
        'Pod CPU scheduling',
        'Docker image builds',
        'Database backups',
      ],
      answer: 0,
      topic: 'Traffic Routing',
      explanation: 'Ingress exposes multiple services cleanly under one domain/load balancer.',
    },
    {
      q: 'What does HPA (Horizontal Pod Autoscaler) do?',
      options: [
        'Automatically scales Pod replica counts up/down based on CPU, memory, or custom metrics',
        'Increases node hard disk size',
        'Updates Node.js versions',
        'Writes YAML files',
      ],
      answer: 0,
      topic: 'Autoscaling',
      explanation: 'HPA matches compute capacity dynamically to traffic demand.',
    },
    {
      q: 'Why should Pods specify CPU and Memory `requests` and `limits`?',
      options: [
        'Helps the scheduler place Pods accurately and prevents noisy neighbors from starving nodes',
        'Disables auto-restart',
        'Doubles network speed',
        'Required for HTML',
      ],
      answer: 0,
      topic: 'Resource Management',
      explanation: 'Resource bounds keep multi-tenant clusters stable.',
    },
    {
      q: 'What is a `Namespace` in Kubernetes?',
      options: [
        'A logical isolation boundary for grouping environments/teams (dev, staging, prod) within a cluster',
        'A Docker registry',
        'A physical server',
        'A TypeScript keyword',
      ],
      answer: 0,
      topic: 'Cluster Organization',
      explanation: 'Namespaces isolate resource names and RBAC policies.',
    },
    {
      q: 'When should you use a `StatefulSet` instead of a `Deployment`?',
      options: [
        'Stateful workloads needing stable network identities and persistent per-pod storage (e.g. databases)',
        'Stateless React frontends',
        'Static Nginx pages',
        'Never',
      ],
      answer: 0,
      topic: 'Stateful Workloads',
      explanation: 'StatefulSets maintain ordered identities and persistent volume claims.',
    },
    {
      q: 'Which `kubectl` command streams live logs from a Pod?',
      options: ['kubectl logs -f <pod>', 'kubectl describe node', 'kubectl apply -f', 'kubectl get ns'],
      answer: 0,
      topic: 'Troubleshooting',
      explanation: 'Use -f to tail logs and --previous to inspect crashed container logs.',
    },
    {
      q: 'What does `kubectl rollout undo deployment/api` accomplish?',
      options: [
        'Quickly rolls a Deployment back to its previous working ReplicaSet revision',
        'Deletes the entire cluster',
        'Clears browser cache',
        'Creates a Secret',
      ],
      answer: 0,
      topic: 'Deployments',
      explanation: 'Fast rollbacks minimize incident downtime.',
    },
    {
      q: 'What is `Helm` in the Kubernetes ecosystem?',
      options: [
        'A package manager using templated Charts to version and deploy complex K8s applications',
        'A Python linter',
        'An AWS storage bucket',
        'A CSS grid framework',
      ],
      answer: 0,
      topic: 'Tooling',
      explanation: 'Helm parameterizes manifests cleanly across environments.',
    },
    {
      q: 'What does `ClusterIP` Service type mean?',
      options: [
        'Exposes the Service only internally inside the cluster',
        'Exposes the Service publicly on the internet',
        'Assigns a static Mac address',
        'Creates a DNS domain on GoDaddy',
      ],
      answer: 0,
      topic: 'Services',
      explanation: 'Keep internal APIs and databases as ClusterIP.',
    },
    {
      q: 'Why is RBAC (Role-Based Access Control) enabled on Kubernetes clusters?',
      options: [
        'Enforces least-privilege permissions on who/what can read or mutate cluster resources',
        'Makes YAML optional',
        'Speeds up Docker pulls',
        'Compresses logs',
      ],
      answer: 0,
      topic: 'Security',
      explanation: 'RBAC restricts service accounts and users strictly to required namespaces/verbs.',
    },
  ],

  awsCloud: [
    {
      q: 'What is the difference between AWS S3 and EBS?',
      options: [
        'S3 is scalable object storage accessed via HTTP; EBS is block storage attached to EC2 instances',
        'S3 is only for SQL databases',
        'EBS hosts static websites directly',
        'They are identical',
      ],
      answer: 0,
      topic: 'AWS Storage',
      explanation: 'Use S3 for resumes/assets/backups and EBS for OS/DB instance volumes.',
    },
    {
      q: 'What is an IAM Role best used for on EC2 or Lambda?',
      options: [
        'Granting temporary least-privilege AWS API permissions without hardcoding long-lived access keys',
        'Creating user login forms',
        'Configuring DNS records',
        'Compressing images',
      ],
      answer: 0,
      topic: 'AWS IAM',
      explanation: 'IAM roles eliminate static key rotation headaches and leak risks.',
    },
    {
      q: 'How do AWS Security Groups differ from NACLs?',
      options: [
        'Security Groups are stateful instance-level firewalls; NACLs are stateless subnet-level firewalls',
        'NACLs are stateful',
        'Security Groups block all outbound traffic by default',
        'No difference',
      ],
      answer: 0,
      topic: 'AWS Networking',
      explanation: 'Stateful Security Groups automatically allow return traffic for permitted requests.',
    },
    {
      q: 'What is a Pre-signed S3 URL used for?',
      options: [
        'Allowing temporary, secure direct upload/download of a private S3 object without making the bucket public',
        'Purchasing AWS domains',
        'Creating EC2 instances',
        'Encrypting IAM passwords',
      ],
      answer: 0,
      topic: 'AWS Security',
      explanation: 'Pre-signed URLs offload file transfer bandwidth cleanly from your API server.',
    },
    {
      q: 'What does Amazon CloudFront provide?',
      options: [
        'A global CDN caching static & dynamic content at edge locations for low latency',
        'Relational SQL hosting',
        'Container orchestration',
        'Git hosting',
      ],
      answer: 0,
      topic: 'CDN & Edge',
      explanation: 'Edge caching speeds up global users and shields origin servers.',
    },
    {
      q: 'What is a "cold start" in AWS Lambda?',
      options: [
        'Initial latency when a new execution environment spins up for an idle serverless function',
        'Running Lambda in winter',
        'Rebooting EC2',
        'An S3 timeout',
      ],
      answer: 0,
      topic: 'Serverless',
      explanation: 'Keeping packages slim (or provisioned concurrency) minimizes cold starts.',
    },
    {
      q: 'Why deploy production databases in Private Subnets inside a VPC?',
      options: [
        'Databases have no public internet exposure and are reachable only from app servers inside the VPC',
        'Private subnets cost $0',
        'Public subnets forbid PostgreSQL',
        'Private subnets auto-tune SQL',
      ],
      answer: 0,
      topic: 'VPC Architecture',
      explanation: 'Network isolation protects sensitive data from internet scanning.',
    },
    {
      q: 'What does an Application Load Balancer (ALB) do?',
      options: [
        'Distributes HTTP/HTTPS traffic across multiple healthy targets, supporting path/host routing and TLS',
        'Stores binary backups',
        'Compiles React apps',
        'Manages IAM users',
      ],
      answer: 0,
      topic: 'High Availability',
      explanation: 'ALBs enable multi-AZ high availability and zero-downtime deployments.',
    },
    {
      q: 'What does Multi-AZ deployment in Amazon RDS provide?',
      options: [
        'Synchronous standby replica in another Availability Zone for automatic failover on hardware/AZ outage',
        'Cross-continent read latency reduction only',
        'Cheaper S3 storage',
        'Free EC2 instances',
      ],
      answer: 0,
      topic: 'Databases on AWS',
      explanation: 'Multi-AZ protects database availability during zone disruptions.',
    },
    {
      q: 'What is AWS CloudWatch used for?',
      options: [
        'Collecting logs, metrics, dashboards, and triggering alarms/autoscaling',
        'Editing React code',
        'Managing DNS only',
        'Buying SSL certificates',
      ],
      answer: 0,
      topic: 'Observability',
      explanation: 'CloudWatch alerts teams immediately on error spikes or CPU saturation.',
    },
    {
      q: 'What is the Shared Responsibility Model in Cloud Computing?',
      options: [
        'Cloud provider secures security OF the cloud (hardware/facilities); customer secures security IN the cloud (IAM, data, OS patches)',
        'AWS writes your application code',
        'Customers manage AWS data center guards',
        'AWS covers leaked user passwords',
      ],
      answer: 0,
      topic: 'Cloud Governance',
      explanation: 'Misconfigured buckets and over-permissive IAM roles remain the customer’s responsibility.',
    },
    {
      q: 'What is Amazon SQS used for?',
      options: [
        'Managed message queuing to decouple services and smooth traffic spikes asynchronously',
        'Running SQL analytics',
        'Serving React bundles',
        'Managing SSH keys',
      ],
      answer: 0,
      topic: 'Messaging',
      explanation: 'Queues prevent sudden bursts from overwhelming downstream workers.',
    },
    {
      q: 'Why enable S3 Bucket Versioning + Lifecycle policies?',
      options: [
        'Protects against accidental overwrites/deletes while archiving older versions to cheaper storage tiers',
        'Makes buckets public',
        'Disables HTTPS',
        'Increases compute CPU',
      ],
      answer: 0,
      topic: 'Cost & Safety',
      explanation: 'Lifecycle rules optimize storage bills automatically.',
    },
    {
      q: 'What is Amazon Route 53?',
      options: [
        'Scalable DNS routing and health-checking service',
        'A container registry',
        'A NoSQL database',
        'An email editor',
      ],
      answer: 0,
      topic: 'Networking',
      explanation: 'Route 53 maps custom domains to CloudFront, ALBs, and S3.',
    },
    {
      q: 'Why use AWS Secrets Manager or Parameter Store instead of `.env` committed to repos?',
      options: [
        'Centralized encryption, audit trails, and automatic credential rotation',
        'Repos cannot store text files',
        'Parameter Store compiles JS',
        'No difference',
      ],
      answer: 0,
      topic: 'Secrets Management',
      explanation: 'Managed secrets eliminate plaintext credential sprawl.',
    },
  ],

  cicdLinux: [
    {
      q: 'What does `chmod 600 ~/.ssh/id_rsa` set in Linux?',
      options: [
        'Read/write for owner only, zero permissions for group/others (required by SSH)',
        'Full permissions for everyone',
        'Executable for everyone',
        'Deletes the file',
      ],
      answer: 0,
      topic: 'Linux Permissions',
      explanation: '6 = rw- (4+2), 0 = ---; SSH rejects overly open private keys.',
    },
    {
      q: 'Which Linux command searches recursively for text `"PORT="` inside files?',
      options: ['grep -rn "PORT=" .', 'ls -la', 'mkdir -p', 'chown -R'],
      answer: 0,
      topic: 'Linux CLI',
      explanation: 'grep -rn shows matching file paths and line numbers fast.',
    },
    {
      q: 'In Git, what is the difference between `git merge` and `git rebase`?',
      options: [
        'Merge preserves branch history with a merge commit; rebase replays commits linearly onto a new base',
        'Rebase deletes remote branches',
        'Merge overwrites commit history',
        'They are identical',
      ],
      answer: 0,
      topic: 'Git Workflows',
      explanation: 'Never rebase public shared branches others already pulled.',
    },
    {
      q: 'What is a CI (Continuous Integration) pipeline’s main role on pull requests?',
      options: [
        'Automatically runs linting, unit/integration tests, and build checks before code merges',
        'Manually reviews CSS colors',
        'Deploys untested code to production directly',
        'Replaces Git',
      ],
      answer: 0,
      topic: 'CI/CD',
      explanation: 'Fast automated PR checks catch regressions before hitting main.',
    },
    {
      q: 'What is Blue-Green Deployment?',
      options: [
        'Running two identical environments (old Blue, new Green) and switching load-balancer traffic cleanly with instant rollback',
        'Using blue and green terminal themes',
        'Deploying only on Tuesdays',
        'Deleting databases before deploy',
      ],
      answer: 0,
      topic: 'Deployment Strategies',
      explanation: 'Blue-Green eliminates downtime and makes rollbacks instantaneous.',
    },
    {
      q: 'What is Canary Deployment?',
      options: [
        'Routing a small percentage (e.g. 5%) of live traffic to the new version first to verify health before full rollout',
        'Deploying to 100% of users immediately',
        'Testing only locally',
        'Disabling logs',
      ],
      answer: 0,
      topic: 'Deployment Strategies',
      explanation: 'Canaries limit blast radius if a subtle production bug slips past staging.',
    },
    {
      q: 'What does `ss -tulpn` or `lsof -i :5000` help you find on Linux?',
      options: [
        'Which process/PID is currently listening on TCP/UDP ports like 5000',
        'Disk fragmentation',
        'Git commit history',
        'RAM brand',
      ],
      answer: 0,
      topic: 'Linux Networking',
      explanation: 'Essential for resolving "EADDRINUSE: port already in use" errors.',
    },
    {
      q: 'What is Infrastructure as Code (IaC) with tools like Terraform?',
      options: [
        'Defining cloud networks, servers, and databases declaratively in version-controlled files instead of manual console clicks',
        'Writing HTML inside SQL',
        'Drawing architecture diagrams in Paint',
        'Manual SSH editing',
      ],
      answer: 0,
      topic: 'IaC',
      explanation: 'IaC makes environments repeatable, auditable, and consistent.',
    },
    {
      q: 'In GitHub Actions, how should API tokens and deploy keys be passed to workflows?',
      options: [
        'Via encrypted repository/environment Secrets (`${{ secrets.MY_KEY }}`)',
        'Pasted directly in `.github/workflows/ci.yml`',
        'Committed in `README.md`',
        'Passed in public PR comments',
      ],
      answer: 0,
      topic: 'CI/CD Security',
      explanation: 'GitHub Secrets mask values in logs and keep them out of git history.',
    },
    {
      q: 'What does `df -h` vs `du -sh *` show in Linux?',
      options: [
        'df shows mounted filesystem free/used space; du summarizes directory/file sizes',
        'Both show CPU temperature',
        'df deletes files',
        'du edits DNS',
      ],
      answer: 0,
      topic: 'Linux Admin',
      explanation: 'Great for diagnosing "No space left on device" issues quickly.',
    },
    {
      q: 'What does `set -e` at the top of a Bash script do?',
      options: [
        'Exits the script immediately if any command fails with a non-zero exit code',
        'Ignores all errors',
        'Enables network encryption',
        'Runs commands in parallel',
      ],
      answer: 0,
      topic: 'Bash Scripting',
      explanation: 'Fail-fast prevents half-broken deploy scripts from continuing blindly.',
    },
    {
      q: 'What is the difference between `git fetch` and `git pull`?',
      options: [
        'git fetch downloads remote updates without modifying your local working branch; git pull fetches and merges/rebases',
        'git pull deletes local commits',
        'git fetch pushes to origin',
        'No difference',
      ],
      answer: 0,
      topic: 'Git',
      explanation: 'fetch lets you inspect incoming changes safely before integrating.',
    },
    {
      q: 'What is a Reverse Proxy (like Nginx) commonly placed in front of Node.js apps for?',
      options: [
        'TLS termination, static caching, gzip compression, load balancing, and shielding backend ports',
        'Replacing MongoDB',
        'Compiling TypeScript',
        'Writing unit tests',
      ],
      answer: 0,
      topic: 'Web Infrastructure',
      explanation: 'Nginx handles TLS and edge traffic efficiently.',
    },
    {
      q: 'Why is `npm ci` preferred over `npm install` in CI/CD pipelines?',
      options: [
        'Installs exact locked versions from `package-lock.json` cleanly and fails if lockfile is out of sync',
        'Skips devDependencies always',
        'Deletes tests',
        'Upgrades major versions randomly',
      ],
      answer: 0,
      topic: 'CI/CD Reliability',
      explanation: 'npm ci guarantees deterministic, reproducible builds.',
    },
    {
      q: 'What does `systemctl status nginx` show on systemd Linux servers?',
      options: [
        'Whether the service is active/running, its PID, memory usage, and recent log lines',
        'Nginx source code',
        'All browser cookies',
        'Git branches',
      ],
      answer: 0,
      topic: 'Linux Services',
      explanation: 'systemd status + journalctl -u make service debugging clean.',
    },
  ],

  cybersecurity: [
    {
      q: 'What is Broken Access Control (OWASP #1)?',
      options: [
        'When users can access or modify another user’s resources/admin actions due to missing server authorization checks',
        'Slow CSS animations',
        'Using HTTPS',
        'Weak Wi-Fi signal',
      ],
      answer: 0,
      topic: 'OWASP Top 10',
      explanation: 'Always verify ownership (`userId === req.user.id`) on every protected endpoint.',
    },
    {
      q: 'How do you prevent Cross-Site Scripting (XSS) in web apps?',
      options: [
        'Escape/encode untrusted output, avoid `dangerouslySetInnerHTML` on raw input, and enforce CSP headers',
        'Disable HTTPS',
        'Store passwords in localStorage',
        'Use shorter passwords',
      ],
      answer: 0,
      topic: 'Web Security',
      explanation: 'Untrusted input must never execute as browser script.',
    },
    {
      q: 'What is the difference between Authentication and Authorization?',
      options: [
        'Authentication verifies WHO you are; Authorization verifies WHAT you are allowed to access',
        'Authorization checks passwords',
        'They are identical',
        'Authentication only happens on SQL',
      ],
      answer: 0,
      topic: 'Identity & Access',
      explanation: '401 = unauthenticated; 403 = unauthorized/forbidden.',
    },
    {
      q: 'What is CSRF (Cross-Site Request Forgery)?',
      options: [
        'Tricking an authenticated user’s browser into sending unintended state-changing requests to another site',
        'Encrypting database backups',
        'Scanning open ports',
        'Minifying JavaScript',
      ],
      answer: 0,
      topic: 'Web Security',
      explanation: 'SameSite cookies, CSRF tokens, or explicit Bearer headers mitigate CSRF.',
    },
    {
      q: 'Why is TLS / HTTPS mandatory for login and API traffic?',
      options: [
        'Encrypts data in transit against eavesdropping/MITM tampering and authenticates server identity',
        'Makes passwords shorter',
        'Replaces database indexes',
        'Blocks all bots',
      ],
      answer: 0,
      topic: 'Transport Security',
      explanation: 'Plain HTTP exposes tokens and credentials on any network hop.',
    },
    {
      q: 'What is the Principle of Least Privilege?',
      options: [
        'Grant users, services, and tokens only the minimum permissions required for their specific task',
        'Give every developer production admin access',
        'Disable all logins',
        'Share one root password',
      ],
      answer: 0,
      topic: 'Security Architecture',
      explanation: 'Tight scoping limits blast radius if any credential leaks.',
    },
    {
      q: 'What is Symmetric vs Asymmetric Encryption?',
      options: [
        'Symmetric uses one shared secret key (AES); Asymmetric uses a public/private key pair (RSA/ECDSA)',
        'Asymmetric uses no keys',
        'Symmetric cannot encrypt files',
        'No difference',
      ],
      answer: 0,
      topic: 'Cryptography',
      explanation: 'TLS uses asymmetric keys for handshake/identity, then fast symmetric encryption for data.',
    },
    {
      q: 'What is SSRF (Server-Side Request Forgery)?',
      options: [
        'Attacker tricks the server into making HTTP requests to internal metadata endpoints or private network services',
        'A CSS layout bug',
        'Slow SQL joins',
        'Client-side caching',
      ],
      answer: 0,
      topic: 'OWASP Top 10',
      explanation: 'Never fetch arbitrary user-supplied URLs from a backend without strict allowlists/IP blocking.',
    },
    {
      q: 'Why is Dependency Scanning (`npm audit`, Snyk, Dependabot) critical?',
      options: [
        'Alerts teams to known CVEs in third-party packages before attackers exploit them',
        'Deletes node_modules',
        'Improves font rendering',
        'Replaces firewalls',
      ],
      answer: 0,
      topic: 'Supply Chain Security',
      explanation: 'Most modern apps rely on hundreds of transitive packages.',
    },
    {
      q: 'What is Defense in Depth?',
      options: [
        'Layering independent controls (WAF, TLS, auth, RBAC, parameterized queries, monitoring) so one bypass isn’t fatal',
        'Relying on a single firewall only',
        'Hiding API URLs',
        'Using long variable names',
      ],
      answer: 0,
      topic: 'Security Architecture',
      explanation: 'Overlapping layers ensure resilience against single-point failures.',
    },
    {
      q: 'What is Threat Modeling?',
      options: [
        'Proactively identifying assets, entry points, potential attackers, and mitigations during design',
        'Deleting old logs',
        'Testing UI colors',
        'Writing marketing copy',
      ],
      answer: 0,
      topic: 'AppSec',
      explanation: 'Catching design flaws early is 10x cheaper than patching production.',
    },
    {
      q: 'What is the purpose of Multi-Factor Authentication (MFA)?',
      options: [
        'Requires a second independent factor (TOTP/passkey) so stolen passwords alone cannot compromise accounts',
        'Doubles password length',
        'Disables HTTPS',
        'Slows down SQL',
      ],
      answer: 0,
      topic: 'Identity Security',
      explanation: 'MFA blocks the vast majority of credential-stuffing attacks.',
    },
    {
      q: 'Why should sensitive tokens or PII never be written into application logs?',
      options: [
        'Log aggregators are often widely readable and leaked logs would expose live user sessions/data',
        'Logs cannot print strings',
        'It crashes Node.js',
        'It breaks CSS',
      ],
      answer: 0,
      topic: 'Logging & Privacy',
      explanation: 'Always redact Authorization headers, passwords, and secrets from logs.',
    },
    {
      q: 'What is a Timing Attack on token/signature comparison, and how is it prevented?',
      options: [
        'Measuring tiny response time differences to guess secrets byte-by-byte; prevented via constant-time `crypto.timingSafeEqual`',
        'Running cron jobs at midnight',
        'Using setTimeout',
        'Slow Wi-Fi',
      ],
      answer: 0,
      topic: 'Cryptography',
      explanation: 'Constant-time comparison leaks zero byte-match timing clues.',
    },
    {
      q: 'During an active security incident, what are the standard response phases?',
      options: [
        'Preparation → Detection & Analysis → Containment, Eradication & Recovery → Post-Incident Lessons',
        'Delete servers immediately without logs',
        'Ignore until users leave',
        'Reboot once and forget',
      ],
      answer: 0,
      topic: 'Incident Response',
      explanation: 'Preserving evidence while containing spread protects users and enables root-cause fixes.',
    },
  ],

  qaTesting: [
    {
      q: 'What does the Testing Pyramid recommend regarding test proportions?',
      options: [
        'Many fast Unit tests, fewer Integration tests, and targeted End-to-End (E2E) tests for critical flows',
        'Only manual clicking',
        '100% E2E tests and zero unit tests',
        'No tests at all',
      ],
      answer: 0,
      topic: 'Testing Strategy',
      explanation: 'Unit tests give rapid feedback; E2E tests validate real user journeys.',
    },
    {
      q: 'What is the difference between a Unit Test and an Integration Test?',
      options: [
        'Unit tests isolate a single function/module; Integration tests verify multiple components working together (e.g. route + DB)',
        'Integration tests run only in CSS',
        'Unit tests require production AWS',
        'No difference',
      ],
      answer: 0,
      topic: 'Test Types',
      explanation: 'Both catch different classes of bugs.',
    },
    {
      q: 'Why does React Testing Library encourage querying by `getByRole` / `getByLabelText` over CSS class selectors?',
      options: [
        'Tests behave like real users and assistive tech instead of breaking on harmless styling refactors',
        'CSS selectors don’t exist',
        'getByRole runs on GPU',
        'It skips rendering',
      ],
      answer: 0,
      topic: 'Frontend Testing',
      explanation: 'Testing user-observable behavior yields resilient tests and better accessibility.',
    },
    {
      q: 'What causes "flaky" E2E tests in Playwright or Cypress?',
      options: [
        'Arbitrary `sleep(2000)` waits, race conditions with async network responses, or shared mutable test data',
        'Deterministic assertions',
        'Clean test isolation',
        'Using TypeScript',
      ],
      answer: 0,
      topic: 'E2E Reliability',
      explanation: 'Wait on explicit UI states or intercepted API responses instead of fixed sleeps.',
    },
    {
      q: 'What is Mocking / Stubbing used for in unit tests?',
      options: [
        'Replacing slow or external dependencies (network APIs, clocks, email senders) with predictable test doubles',
        'Deleting database schemas',
        'Faking production metrics',
        'Skipping assertions',
      ],
      answer: 0,
      topic: 'Test Doubles',
      explanation: 'Controlled doubles keep unit tests fast and deterministic.',
    },
    {
      q: 'What is Regression Testing?',
      options: [
        'Re-running tests after code changes to verify existing features didn’t break',
        'Deleting old tests',
        'Running linear regression ML',
        'Testing only brand-new buttons',
      ],
      answer: 0,
      topic: 'QA Concepts',
      explanation: 'Automated regression suites give teams confidence to ship fast.',
    },
    {
      q: 'What does `supertest` enable in Express/Node.js testing?',
      options: [
        'Testing Express HTTP routes, status codes, headers, and JSON bodies directly in-process',
        'Rendering React charts',
        'Deploying to Kubernetes',
        'Compiling Tailwind',
      ],
      answer: 0,
      topic: 'API Testing',
      explanation: 'Supertest tests real middleware + route integration cleanly.',
    },
    {
      q: 'What is Boundary Value Analysis in test case design?',
      options: [
        'Testing inputs right at, just below, and just above valid limits (e.g. 0, 5, 6 chars for a min-6 password)',
        'Testing only middle values',
        'Checking screen borders',
        'Skipping validation',
      ],
      answer: 0,
      topic: 'Test Design',
      explanation: 'Off-by-one bugs almost always hide at boundaries.',
    },
    {
      q: 'Why is 100% line coverage NOT a guarantee of bug-free software?',
      options: [
        'Coverage measures lines executed, not whether edge cases and assertions actually verify behavior',
        'Coverage tools don’t work on JS',
        'Tests never execute lines',
        '100% coverage means zero bugs',
      ],
      answer: 0,
      topic: 'Quality Metrics',
      explanation: 'Meaningful assertions matter far more than chasing vanity coverage percentages.',
    },
    {
      q: 'What is TDD (Test-Driven Development) cycle?',
      options: [
        'Red (write failing test) → Green (write minimal passing code) → Refactor cleanly',
        'Deploy → Hope → Patch',
        'Code → Delete tests → Ship',
        'Design CSS → Skip logic',
      ],
      answer: 0,
      topic: 'TDD',
      explanation: 'TDD clarifies requirements and produces naturally testable code.',
    },
    {
      q: 'What should a high-quality Bug Report include?',
      options: [
        'Title, environment, clear step-by-step reproduction, expected vs actual behavior, and logs/screenshots',
        'Only "It crashed"',
        'Blame on a developer',
        'No steps',
      ],
      answer: 0,
      topic: 'QA Workflows',
      explanation: 'Reproducible bug reports cut developer triage time in half.',
    },
    {
      q: 'What is Smoke Testing?',
      options: [
        'Quick sanity checks verifying core app boot, login, and critical paths work after a build before deeper testing',
        'Stress testing fans',
        'Testing hardware heat',
        'Full 10-hour security audit',
      ],
      answer: 0,
      topic: 'Test Types',
      explanation: 'Smoke tests catch broken builds immediately.',
    },
    {
      q: 'What is Load / Stress Testing (e.g. k6 or Artillery) used to discover?',
      options: [
        'Throughput limits, response latency under concurrency, memory leaks, and breaking points',
        'Typos in README',
        'Font colors',
        'Unit test coverage',
      ],
      answer: 0,
      topic: 'Performance Testing',
      explanation: 'Load tests uncover connection-pool and caching limits before real traffic spikes.',
    },
    {
      q: 'What is Contract Testing between Frontend/Consumer and Backend/Provider?',
      options: [
        'Verifying both agree on exact API request/response schemas so breaking changes don’t slip through',
        'Signing employment contracts',
        'Testing CSS borders',
        'Manual QA only',
      ],
      answer: 0,
      topic: 'API Quality',
      explanation: 'Contract checks prevent silent frontend breakage on API changes.',
    },
    {
      q: 'Why should each automated test set up and clean up its own isolated test data?',
      options: [
        'Prevents test-order dependencies where Test A passing or failing breaks Test B',
        'Slows tests intentionally',
        'Required by HTML',
        'Tests should share state always',
      ],
      answer: 0,
      topic: 'Test Isolation',
      explanation: 'Independent tests can run safely in parallel in CI.',
    },
  ],
};

const BASE_BANKS = {
  ...TOPIC_BANKS,
  ...EXTRA_TOPIC_BANKS,
};

const ALL_BANKS = Object.fromEntries(
  Object.keys(BASE_BANKS).map((key) => [
    key,
    [...(COMPANY_TECHNICAL_QUESTIONS[key] || []), ...(BASE_BANKS[key] || [])],
  ])
);

const TOPIC_DISPLAY_NAMES = {
  javascript: 'JavaScript',
  react: 'React',
  nodeExpress: 'Node.js & Express',
  mongodb: 'MongoDB',
  htmlCssTailwind: 'HTML/CSS & Tailwind',
  typescript: 'TypeScript',
  sqlPostgres: 'SQL & PostgreSQL',
  python: 'Python',
  mlAi: 'ML & AI',
  llmRag: 'LLMs & RAG',
  dataEngineering: 'Data Pipelines',
  docker: 'Docker',
  kubernetes: 'Kubernetes',
  awsCloud: 'AWS & Cloud',
  cicdLinux: 'Linux & CI/CD',
  cybersecurity: 'Security & OWASP',
  qaTesting: 'QA & Testing',
  systemDesign: 'System Design',
  networking: 'Networking',
  mobileEmbedded: 'Mobile & Embedded',
  architecture: 'Software Architecture',
};

export const ROLE_QUIZ_TRACKS = [
  {
    id: 'Full Stack MERN Developer',
    tagline: 'JavaScript, React, Node.js/Express & MongoDB',
    topics: ['javascript', 'react', 'nodeExpress', 'mongodb'],
  },
  {
    id: 'Senior Frontend Engineer (React)',
    tagline: 'HTML/CSS/Tailwind, JavaScript, React & TypeScript',
    topics: ['htmlCssTailwind', 'javascript', 'react', 'typescript'],
  },
  {
    id: 'Backend Engineer (Node.js)',
    tagline: 'Node.js/Express, MongoDB, PostgreSQL & System Design',
    topics: ['nodeExpress', 'mongodb', 'sqlPostgres', 'systemDesign'],
  },
  {
    id: 'AI / ML Engineer',
    tagline: 'Python, ML Fundamentals, LLMs/RAG & SQL',
    topics: ['python', 'mlAi', 'llmRag', 'sqlPostgres'],
  },
  {
    id: 'Data Engineer',
    tagline: 'SQL/PostgreSQL, Python, Data Pipelines & AWS',
    topics: ['sqlPostgres', 'python', 'dataEngineering', 'awsCloud'],
  },
  {
    id: 'DevOps & Cloud Engineer',
    tagline: 'Docker, Kubernetes, AWS & Linux/CI-CD',
    topics: ['docker', 'kubernetes', 'awsCloud', 'cicdLinux'],
  },
  {
    id: 'Cybersecurity Analyst',
    tagline: 'Security/OWASP, Networking, Linux & AWS Security',
    topics: ['cybersecurity', 'networking', 'cicdLinux', 'awsCloud'],
  },
  {
    id: 'QA / Test Automation Engineer',
    tagline: 'QA Strategy, JavaScript, TypeScript & CI/CD',
    topics: ['qaTesting', 'javascript', 'typescript', 'cicdLinux'],
  },
];

function inferTopicsForRole(roleOrTitle) {
  const title = (typeof roleOrTitle === 'string' ? roleOrTitle : roleOrTitle?.title || '').toLowerCase();
  const category = (typeof roleOrTitle === 'object' ? roleOrTitle?.category || '' : '').toLowerCase();
  const skills = (typeof roleOrTitle === 'object' && Array.isArray(roleOrTitle?.essentialSkills)
    ? roleOrTitle.essentialSkills
    : []
  ).join(' ').toLowerCase();

  const exactTrack = ROLE_QUIZ_TRACKS.find((t) => t.id.toLowerCase() === title);
  if (exactTrack) return exactTrack.topics;

  const text = `${title} ${category} ${skills}`;
  const chosen = [];
  const add = (key) => {
    if (!chosen.includes(key) && ALL_BANKS[key]) chosen.push(key);
  };

  if (/(cyber|security|infosec|forensic|pentest|soc )/.test(text)) {
    add('cybersecurity'); add('networking'); add('cicdLinux'); add('awsCloud');
  } else if (/(embedded|firmware|hardware|iot|robotics|mobile|android|ios)/.test(text)) {
    add('mobileEmbedded');
    if (/(android|ios|mobile)/.test(text)) { add('javascript'); add('react'); add('typescript'); }
    else { add('networking'); add('cicdLinux'); add('architecture'); }
  } else if (/(qa|test|sdet|quality)/.test(text)) {
    add('qaTesting'); add('javascript'); add('typescript'); add('cicdLinux');
  } else if (/(data scientist|ai|machine learning|deep learning|nlp|computer vision|research scientist|llm)/.test(text)) {
    add('python'); add('mlAi'); add('llmRag'); add('sqlPostgres');
  } else if (/(data engineer|warehouse|etl|bi |analytics|analyst)/.test(text)) {
    add('sqlPostgres'); add('python'); add('dataEngineering'); add('awsCloud');
  } else if (/(database|dba)/.test(text)) {
    add('sqlPostgres'); add('mongodb'); add('dataEngineering'); add('systemDesign');
  } else if (/(network|telecom)/.test(text)) {
    add('networking'); add('cybersecurity'); add('cicdLinux'); add('awsCloud');
  } else if (/(devops|cloud|sre|infrastructure|platform|system admin|sysadmin)/.test(text)) {
    add('docker'); add('kubernetes'); add('awsCloud'); add('cicdLinux');
  } else if (/(front|ui |ux|web designer|multimedia|graphic|seo)/.test(text)) {
    add('htmlCssTailwind'); add('javascript'); add('react'); add('typescript');
  } else if (/(back-end|backend|api)/.test(text)) {
    add('nodeExpress'); add('sqlPostgres'); add('mongodb'); add('systemDesign');
  } else if (/(architect|manager|director|lead|chief|solutions)/.test(text)) {
    add('architecture'); add('systemDesign'); add('awsCloud'); add('docker');
  } else if (/(python).*(full|stack)|(full).*(python)|django|fastapi/.test(text)) {
    add('python'); add('react'); add('sqlPostgres'); add('docker');
  } else if (/(php|laravel|symfony)/.test(text)) {
    add('htmlCssTailwind'); add('javascript'); add('sqlPostgres'); add('architecture');
  } else if (/(java).*(full|stack)|(full).*(java)|spring/.test(text)) {
    add('architecture'); add('sqlPostgres'); add('react'); add('docker');
  } else if (/(full stack|full-stack|mern|web developer)/.test(text)) {
    add('javascript'); add('react'); add('nodeExpress'); add('mongodb');
  } else {
    // Broad software / ICT role defaults based on skill clues
    if (skills.includes('python')) add('python');
    if (skills.includes('react')) add('react');
    if (skills.includes('node')) add('nodeExpress');
    if (skills.includes('sql') || skills.includes('postgres')) add('sqlPostgres');
    if (skills.includes('docker')) add('docker');
    if (skills.includes('aws')) add('awsCloud');
    if (skills.includes('typescript')) add('typescript');
    if (skills.includes('javascript')) add('javascript');
    for (const fallback of ['javascript', 'architecture', 'sqlPostgres', 'systemDesign']) {
      if (chosen.length >= 4) break;
      add(fallback);
    }
  }

  // Ensure strictly 4 topic modules (60 questions)
  for (const fallback of ['architecture', 'systemDesign', 'cicdLinux', 'javascript']) {
    if (chosen.length >= 4) break;
    add(fallback);
  }

  return chosen.slice(0, 4);
}

export function getTopicSummaryForRole(roleOrTitle) {
  const topics = inferTopicsForRole(roleOrTitle);
  return topics.map((t) => TOPIC_DISPLAY_NAMES[t] || t).join(', ');
}

export function getQuestionsForRole(roleOrTitle) {
  const topics = inferTopicsForRole(roleOrTitle);
  const combined = [];
  for (const topicKey of topics) {
    const bank = ALL_BANKS[topicKey] || [];
    combined.push(...bank);
  }
  return combined;
}
