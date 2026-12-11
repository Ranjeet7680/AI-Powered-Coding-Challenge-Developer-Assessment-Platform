export interface BlogSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  code?: {
    language: string;
    snippet: string;
  };
}

export interface BlogPost {
  slug: string;
  title: string;
  description: string;
  category: string;
  publishedAt: string;
  modifiedAt: string;
  readingMinutes: number;
  authorName: string;
  authorRole: string;
  keywords: string[];
  ctaLabel: string;
  ctaPath: string;
  relatedLinks: Array<{ label: string; to: string }>;
  sections: BlogSection[];
}

export const BLOG_CATEGORIES = [
  'All',
  'Coding Interviews',
  'Python Programming',
  'Developer Assessments',
  'Artificial Intelligence',
  'Software Development',
  'Career Development',
] as const;

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: 'how-to-prepare-for-coding-interviews',
    title: 'How to Prepare for Coding Interviews: A Structured Pattern-Based Playbook',
    description:
      'Build repeatable algorithmic problem-solving habits using data structure patterns, complexity targets, timed mock assessments, and multi-language execution.',
    category: 'Coding Interviews',
    publishedAt: '2026-12-01',
    modifiedAt: '2026-12-11',
    readingMinutes: 7,
    authorName: 'Ranjeet Kumar',
    authorRole: 'Platform Architect, CodeFab',
    keywords: [
      'coding interview preparation',
      'technical interview practice platform',
      'data structures and algorithms',
      'Big-O complexity',
    ],
    ctaLabel: 'Explore Interview Preparation',
    ctaPath: '/interview-preparation',
    relatedLinks: [
      { label: 'Explore Coding Challenges', to: '/challenges' },
      { label: 'AI Code Editor', to: '/code-editor' },
      { label: 'Developer Assessment', to: '/assessment' },
    ],
    sections: [
      {
        heading: '1. Group problems by underlying data structure invariants',
        paragraphs: [
          'Effective interview preparation focuses on recognizing invariant patterns rather than memorizing solutions. Most technical interview prompts map to roughly ten core families: hash-indexed lookups, sliding windows, two pointers, monotonic stacks, BFS/DFS graph traversals, binary search on monotonic predicates, dynamic programming states, and cache/rate-limiter designs.',
          'When you solve five related problems inside the same domain sequentially, your brain builds a reliable mental template for choosing the right state representation before writing code.',
        ],
        bullets: [
          'Arrays & Hashing: prefix sums, frequency maps, and O(1) lookup invariants.',
          'Two Pointers & Sliding Window: maintaining valid subarray windows in O(N) time.',
          'Graphs & Trees: BFS shortest hops, topological ordering, and cycle detection.',
          'Design & Systems: LRU Cache (OrderedDict / doubly linked list + map) and token buckets.',
        ],
      },
      {
        heading: '2. Practice under realistic execution and timeout constraints',
        paragraphs: [
          'Reading editorials without running code hides off-by-one bugs, edge-case regressions, and asymptotic bottlenecks. Running solutions against both public examples and hidden boundary vectors verifies correctness under memory and runtime limits.',
        ],
        code: {
          language: 'python',
          snippet: `def two_sum_indices(nums: list[int], target: int) -> list[int]:
    seen: dict[int, int] = {}
    for idx, val in enumerate(nums):
        need = target - val
        if need in seen:
            return [seen[need], idx]
        seen[val] = idx
    return []`,
        },
      },
      {
        heading: '3. Audit time and space complexity after every pass',
        paragraphs: [
          'Passing sample tests with an O(N^2) nested loop often fails hidden scale vectors. Pairing automated unit verification with complexity review ensures you articulate trade-offs clearly during live engineering interviews.',
        ],
      },
    ],
  },
  {
    slug: 'python-coding-challenges-for-beginners',
    title: 'Python Coding Challenges for Beginners: From Clean Syntax to Optimal Solutions',
    description:
      'Start practicing Python 3 coding challenges with clear input/output contracts, standard-library collections, unit test verification, and complexity feedback.',
    category: 'Python Programming',
    publishedAt: '2026-12-02',
    modifiedAt: '2026-12-11',
    readingMinutes: 6,
    authorName: 'Ranjeet Kumar',
    authorRole: 'Platform Architect, CodeFab',
    keywords: [
      'Python coding challenges for beginners',
      'Python coding assessment platform',
      'coding practice platform for beginners',
    ],
    ctaLabel: 'Explore Python Challenges',
    ctaPath: '/challenges',
    relatedLinks: [
      { label: 'Online Programming Practice', to: '/practice' },
      { label: 'AI Code Editor', to: '/code-editor' },
    ],
    sections: [
      {
        heading: '1. Master Python standard library workhorses early',
        paragraphs: [
          'Beginners gain immediate leverage by learning Python dictionaries, sets, `collections.deque`, `collections.Counter`, and list slicing. These primitives solve a large share of algorithmic and data-processing tasks cleanly without external dependencies.',
        ],
        bullets: [
          'Use `dict` and `set` for O(1) average membership and index tracking.',
          'Use `collections.deque` for O(1) BFS queues instead of `list.pop(0)`.',
          'Use type annotations (`list[int]`, `dict[str, int]`) to catch structural mistakes early.',
        ],
      },
      {
        heading: '2. Test boundary cases systematically',
        paragraphs: [
          'Empty inputs, single-element lists, duplicate keys, and negative numbers expose fragile assumptions. Writing and running unit checks in an isolated Python 3 runner turns debugging into a fast feedback loop.',
        ],
        code: {
          language: 'python',
          snippet: `def max_subarray_sum(nums: list[int]) -> int:
    if not nums:
        return 0
    best = cur = nums[0]
    for x in nums[1:]:
        cur = max(x, cur + x)
        best = max(best, cur)
    return best`,
        },
      },
    ],
  },
  {
    slug: 'how-ai-is-transforming-developer-assessments',
    title: 'How AI Is Transforming Developer Assessments Without Compromising Integrity',
    description:
      'Explore how deterministic test harnesses, AST complexity analysis, AI problem synthesis, and client-side proctoring improve technical evaluations.',
    category: 'Developer Assessments',
    publishedAt: '2026-12-03',
    modifiedAt: '2026-12-11',
    readingMinutes: 7,
    authorName: 'Ranjeet Kumar',
    authorRole: 'Platform Architect, CodeFab',
    keywords: [
      'AI developer assessment',
      'automated coding assessment',
      'online developer evaluation',
    ],
    ctaLabel: 'Explore Developer Assessments',
    ctaPath: '/assessment',
    relatedLinks: [
      { label: 'Security & Integrity', to: '/security' },
      { label: 'Explore Certificates', to: '/certificates' },
    ],
    sections: [
      {
        heading: '1. Moving beyond static, leaked question banks',
        paragraphs: [
          'Traditional coding tests suffer when static prompts circulate online. AI-assisted challenge synthesis—paired with deterministic unit test validation—lets engineering teams tailor problem constraints, difficulty, and target runtimes while keeping grading objective.',
        ],
      },
      {
        heading: '2. Deterministic execution remains the ground truth',
        paragraphs: [
          'AI should never replace deterministic unit tests for pass/fail scoring. Every submission must run in an isolated subprocess against explicit public and hidden test vectors, with AI assisting on Big-O complexity explanations, edge-case hints, and code maintainability review.',
        ],
      },
      {
        heading: '3. Privacy-preserving exam proctoring',
        paragraphs: [
          'When proctoring is required for credentialed assessments, running computer vision checks locally inside the browser keeps raw camera frames on the candidate device while recording only lightweight integrity events.',
        ],
      },
    ],
  },
  {
    slug: 'how-to-improve-problem-solving-skills',
    title: 'How to Improve Problem-Solving Skills in Software Engineering',
    description:
      'Learn practical engineering techniques to decompose ambiguous specifications, analyze constraints, and iterate toward clean, verified code.',
    category: 'Software Development',
    publishedAt: '2026-12-04',
    modifiedAt: '2026-12-11',
    readingMinutes: 6,
    authorName: 'Ranjeet Kumar',
    authorRole: 'Platform Architect, CodeFab',
    keywords: [
      'improve programming problem solving',
      'coding practice',
      'software engineering skills',
    ],
    ctaLabel: 'Start Practicing Free',
    ctaPath: '/practice',
    relatedLinks: [
      { label: 'Explore Coding Challenges', to: '/challenges' },
      { label: 'Interview Preparation', to: '/interview-preparation' },
    ],
    sections: [
      {
        heading: '1. Read constraints before writing the first line',
        paragraphs: [
          'Input size bounds immediately narrow the space of viable algorithms. An input of N <= 10^5 rules out quadratic O(N^2) loops and points toward O(N) or O(N log N) designs before any code is written.',
        ],
      },
      {
        heading: '2. Trace small invariants by hand, then validate in code',
        paragraphs: [
          'Working through a 4-element trace exposes loop initialization errors and invariant violations early. Once the invariant holds on paper, implementing it in Python, TypeScript, or C++ becomes straightforward.',
        ],
      },
    ],
  },
  {
    slug: 'understanding-automated-code-evaluation',
    title: 'Understanding Automated Code Evaluation: Sandboxes, Timeouts, and Multi-Language Harnesses',
    description:
      'How isolated subprocess execution, test-vector serialization, compilation diagnostics, and latency profiling power trustworthy coding platforms.',
    category: 'Software Development',
    publishedAt: '2026-12-05',
    modifiedAt: '2026-12-11',
    readingMinutes: 8,
    authorName: 'Ranjeet Kumar',
    authorRole: 'Platform Architect, CodeFab',
    keywords: [
      'automated code evaluation',
      'coding sandbox architecture',
      'multi-language code runner',
    ],
    ctaLabel: 'Explore AI Code Editor',
    ctaPath: '/code-editor',
    relatedLinks: [
      { label: 'Platform Architecture Wiki', to: '/wiki' },
      { label: 'Security Architecture', to: '/security' },
    ],
    sections: [
      {
        heading: '1. Ephemeral working directories and strict timeout bounds',
        paragraphs: [
          'Evaluating untrusted candidate code safely requires executing each run in an isolated temporary directory with bounded wall-clock execution limits, stdout/stderr separation, and zero persistence between runs.',
        ],
      },
      {
        heading: '2. Multi-language parity across Python, JS, TypeScript, and C++20',
        paragraphs: [
          'Supporting multiple runtimes—Python 3, Node.js, TypeScript (`--experimental-strip-types`), and C++20 (`g++` with JsonCpp)—requires deterministic JSON test-vector serialization so identical inputs produce comparable pass/fail verdicts across languages.',
        ],
      },
    ],
  },
  {
    slug: 'best-practices-for-technical-assessments',
    title: 'Best Practices for Technical Assessments: Designing Fair, Signal-Rich Screeners',
    description:
      'Design timed developer evaluations that measure real-world debugging, algorithmic clarity, and multi-language fluency without wasted candidate time.',
    category: 'Developer Assessments',
    publishedAt: '2026-12-06',
    modifiedAt: '2026-12-11',
    readingMinutes: 6,
    authorName: 'Ranjeet Kumar',
    authorRole: 'Platform Architect, CodeFab',
    keywords: [
      'technical assessment platform',
      'coding assessment software',
      'developer screening best practices',
    ],
    ctaLabel: 'Explore Assessments',
    ctaPath: '/assessment',
    relatedLinks: [
      { label: 'Pricing & Team Plans', to: '/pricing' },
      { label: 'Verified Certificates', to: '/certificates' },
    ],
    sections: [
      {
        heading: '1. Combine algorithmic clarity with practical systems design',
        paragraphs: [
          'A balanced 45- to 60-minute assessment pairs one foundational problem with one state-design or data-processing problem (such as an LRU cache or prefix-sum aggregator) so evaluators see both correctness and code structure.',
        ],
      },
      {
        heading: '2. Grade transparently with verifiable reports',
        paragraphs: [
          'Clear passing thresholds, visible test-case breakdowns, and complexity summaries give both hiring teams and candidates objective feedback.',
        ],
      },
    ],
  },
  {
    slug: 'how-to-build-a-developer-portfolio',
    title: 'How to Build a Developer Portfolio with Verified Technical Credentials',
    description:
      'Pair open-source capstone code with cryptographically verifiable SHA-256 certificates, QR verification links, and measurable engineering skills.',
    category: 'Career Development',
    publishedAt: '2026-12-07',
    modifiedAt: '2026-12-11',
    readingMinutes: 5,
    authorName: 'Ranjeet Kumar',
    authorRole: 'Platform Architect, CodeFab',
    keywords: [
      'developer portfolio',
      'verified coding certificates',
      'SHA-256 credentials',
    ],
    ctaLabel: 'Explore Verified Certificates',
    ctaPath: '/certificates',
    relatedLinks: [
      { label: 'Online Academies', to: '/practice' },
      { label: 'About CodeFab', to: '/about-us' },
    ],
    sections: [
      {
        heading: '1. Show executable proof alongside project write-ups',
        paragraphs: [
          'Recruiters and engineering managers value verifiable evidence: clean GitHub repositories, documented architectural trade-offs, and credentials backed by public verification URLs rather than unverified badges.',
        ],
      },
      {
        heading: '2. Make verification frictionless for reviewers',
        paragraphs: [
          'CodeFab issues landscape A4 PDF certificates embedded with a QR code and SHA-256 verification hash linked to a public `/verify/:credentialId` endpoint so anyone can confirm authenticity in one click.',
        ],
      },
    ],
  },
  {
    slug: 'ai-powered-coding-practice-explained',
    title: 'AI-Powered Coding Practice Explained: Synthesizing Tasks and Reviewing Complexity',
    description:
      'Understand how Gemini-backed problem synthesis, AST static fallbacks, and complexity copilot reviews accelerate daily engineering practice.',
    category: 'Artificial Intelligence',
    publishedAt: '2026-12-08',
    modifiedAt: '2026-12-11',
    readingMinutes: 7,
    authorName: 'Ranjeet Kumar',
    authorRole: 'Platform Architect, CodeFab',
    keywords: [
      'AI coding practice',
      'automated coding challenge generation',
      'AI coding platform',
    ],
    ctaLabel: 'Explore CodeFab Features',
    ctaPath: '/features',
    relatedLinks: [
      { label: 'AI Code Editor', to: '/code-editor' },
      { label: 'Coding Challenges', to: '/challenges' },
    ],
    sections: [
      {
        heading: '1. Structured problem synthesis with deterministic fallbacks',
        paragraphs: [
          'Generating useful coding exercises requires more than prose: each task needs typed function signatures, input constraints, starter harnesses across languages, and valid test vectors. When a Gemini API key is configured, CodeFab synthesizes tailored prompts; when offline, deterministic AST templates preserve uninterrupted practice.',
        ],
      },
      {
        heading: '2. Complexity feedback without giving away the answer',
        paragraphs: [
          'Inline code review inspects your accepted or failing implementation to highlight Big-O time/space complexity and edge-case gaps, helping you refine solutions deliberately.',
        ],
      },
    ],
  },
];

export function getBlogPostBySlug(slug?: string): BlogPost | undefined {
  if (!slug) return undefined;
  return BLOG_POSTS.find((post) => post.slug === slug);
}
