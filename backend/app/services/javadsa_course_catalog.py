"""
Java & DSA in 30 Days Placement LMS Course Catalog (39 Video Lectures, Study Notes,
39 Post-Video Comprehension Quizzes, Practice Bank, Capstone Lab & Proctored Exam).
Built from verified playlist PLfqMhTWNBTe3LtFWcvwpqTkUSlB32kJop (Apna College).
"""
from functools import lru_cache
from typing import Any, Dict, List, Optional

from .course_catalog_shared import (
    QuizSpecTuple,
    build_course_catalog,
    filter_quiz_bank_from_catalog,
    find_lesson_in_catalog,
    select_exam_questions_from_catalog,
)


JAVADSA_PLAYLIST_ID = "PLfqMhTWNBTe3LtFWcvwpqTkUSlB32kJop"
JAVADSA_PLAYLIST_URL = f"https://www.youtube.com/playlist?list={JAVADSA_PLAYLIST_ID}"
JAVADSA_COURSE_ID = "course-ctf-javadsa-39"
JAVADSA_COURSE_TITLE = "Java & DSA in 30 Days — 39-Lecture Placement & Algorithms LMS"
JAVADSA_INSTRUCTOR = "Apna College • Curated Coding Task Factory LMS"
JAVADSA_THUMBNAIL_URL = "/thumbnails/javadsa-ctf-course-thumbnail.svg"

JAVADSA_MODULES: List[Dict[str, Any]] = [
    {
        "id": "jd-mod-1",
        "order": 1,
        "title": "Java Core Syntax, Patterns, Functions & Asymptotic Complexity",
        "description": "Master JVM execution, variables and `Scanner` I/O, conditional branching, loops, nested pattern logic, Java call-stack methods, and Big-O time/space complexity analysis.",
        "learning_objectives": [
            "Trace Java compilation (`javac` -> bytecode -> JVM) and typed variable memory widths",
            "Solve nested pattern problems and decompose modular methods on the call stack",
            "Evaluate worst-case Big-O time and auxiliary space complexity before coding",
        ],
        "key_topics": ["JVM & Java Basics", "Loops & Patterns", "Methods & Call Stack", "Time & Space Complexity"],
        "prerequisite_module_ids": [],
        "range": (1, 9),
    },
    {
        "id": "jd-mod-2",
        "order": 2,
        "title": "Arrays, 2D Matrices, Strings, Bitwise Ops & Elementary Sorting",
        "description": "Work with contiguous 1D/2D Java arrays, immutable `String` vs mutable `StringBuilder`, binary number representations, bitmask get/set/clear/update operations, and Bubble, Selection, and Insertion Sort.",
        "learning_objectives": [
            "Index 1D arrays and row-major 2D matrices in $O(1)$ random access time",
            "Avoid $O(N^2)$ string concatenation loops using `StringBuilder`",
            "Manipulate bits in $O(1)$ and trace $O(N^2)$ Bubble, Selection, and Insertion sorts",
        ],
        "key_topics": ["1D & 2D Arrays", "Strings & StringBuilder", "Bit Manipulation", "Elementary Sorting"],
        "prerequisite_module_ids": ["jd-mod-1"],
        "range": (10, 16),
    },
    {
        "id": "jd-mod-3",
        "order": 3,
        "title": "Recursion, Backtracking & Divide-and-Conquer Sorting",
        "description": "Build recursive thinking from base cases to recurrence trees, solve classic placement recursion challenges, implement N-Queens and Sudoku Solver backtracking, and code $O(N \\log N)$ Merge Sort & Quick Sort.",
        "learning_objectives": [
            "Design base cases, recursive subproblems, and stack-frame unwind transitions cleanly",
            "Prune state-space search trees in N-Queens, Permutations, and Sudoku Solver",
            "Implement Merge Sort ($O(N \\log N)$ worst-case) and in-place Quick Sort partitioning",
        ],
        "key_topics": ["Recursion Levels 1–3", "N-Queens & Sudoku", "Merge Sort", "Quick Sort"],
        "prerequisite_module_ids": ["jd-mod-2"],
        "range": (17, 23),
    },
    {
        "id": "jd-mod-4",
        "order": 4,
        "title": "OOP, Java Collections, Linked Lists, Stacks & Queues",
        "description": "Apply the four pillars of Java OOP (encapsulation, inheritance, polymorphism, abstraction), utilize `ArrayList` and the Collections Framework, reverse and inspect Linked Lists, and master LIFO Stacks & FIFO Queues.",
        "learning_objectives": [
            "Architect reusable Java classes using constructors, interfaces, and runtime polymorphism",
            "Solve Floyd cycle detection, palindrome check, and iterative/recursive LinkedList reversal",
            "Implement LIFO Stacks and FIFO/Circular Queues for interview problem patterns",
        ],
        "key_topics": ["Java OOPs", "ArrayList & Collections", "Linked List Mastery", "Stacks & Queues"],
        "prerequisite_module_ids": ["jd-mod-3"],
        "range": (24, 31),
    },
    {
        "id": "jd-mod-5",
        "order": 5,
        "title": "Trees, BSTs, Hashing Internals, Tries & Graph Algorithms",
        "description": "Traverse Binary Trees (Pre/In/Post/Level-order), query and delete in Binary Search Trees, build a generic `HashMap` from scratch with buckets and rehashing, implement prefix Tries, and master BFS, DFS, Dijkstra, Bellman-Ford, MST, and Topological Sort.",
        "learning_objectives": [
            "Compute tree height, diameter, and level-order views recursively and with Queues",
            "Design separate-chaining `HashMap` buckets with load-factor rehashing in $O(1)$ amortized time",
            "Implement prefix Tries and graph traversal, shortest paths, cycles, and MST algorithms",
        ],
        "key_topics": ["Binary Trees & BST", "HashSet & Custom HashMap", "Trie Prefix Trees", "Graphs (BFS/DFS/Shortest Path)"],
        "prerequisite_module_ids": ["jd-mod-4"],
        "range": (32, 39),
    },
]

JAVADSA_CAPSTONE_PROJECTS: List[Dict[str, Any]] = [
    {
        "id": "jd-cap-1",
        "module_id": "jd-mod-3",
        "title": "Capstone 1: Backtracking N-Queens & Merge Sort Benchmark Engine",
        "difficulty": "Intermediate",
        "estimated_hours": 5,
        "summary": "Implement a constraint-checked N-Queens backtracking solver in Java alongside an $O(N \\log N)$ Merge Sort utility verifying sorted invariants and inversion counts.",
        "deliverables": [
            "Safe-placement validator checking column, upper-left, and upper-right diagonals",
            "Recursive row-by-row N-Queens solver collecting all valid board layouts",
            "Divide-and-conquer `mergeSort(int[] arr, int si, int ei)` with linear `conquer()` merge",
        ],
        "starter_template": "public class BacktrackSort {\n    public static void mergeSort(int[] arr, int si, int ei) {\n        if (si >= ei) return;\n        int mid = si + (ei - si) / 2;\n        mergeSort(arr, si, mid);\n        mergeSort(arr, mid + 1, ei);\n        merge(arr, si, mid, ei);\n    }\n    private static void merge(int[] arr, int si, int mid, int ei) { /* two-pointer merge */ }\n}\n",
        "rubric": [
            {"criterion": "Backtracking Pruning & Base Case Accuracy", "max_points": 30},
            {"criterion": "Overflow-Safe Midpoint & Merge Logic", "max_points": 30},
            {"criterion": "Time & Auxiliary Space Analysis", "max_points": 20},
            {"criterion": "Clean Idiomatic Java Code", "max_points": 20},
        ],
    },
    {
        "id": "jd-cap-2",
        "module_id": "jd-mod-4",
        "title": "Capstone 2: Cycle-Safe Linked List & Two-Stack Queue Toolkit",
        "difficulty": "Intermediate",
        "estimated_hours": 6,
        "summary": "Build a Linked List utility supporting iterative/recursive reversal, Floyd's tortoise-and-hare cycle detection/removal, and an amortized $O(1)$ Queue built using two Stacks.",
        "deliverables": [
            "`reverseIterative(Node head)` and `reverseRecursive(Node head)` in $O(N)$ time",
            "Floyd cycle detection (`slow`/`fast` pointers) and cycle-start unlinking",
            "`QueueUsingStacks` passing FIFO enqueue/dequeue assertions",
        ],
        "starter_template": "class ListNode {\n    int val; ListNode next;\n    ListNode(int v) { this.val = v; }\n}\npublic class LinkedToolkit {\n    public static ListNode reverse(ListNode head) {\n        ListNode prev = null, curr = head;\n        while (curr != null) {\n            ListNode nxt = curr.next;\n            curr.next = prev; prev = curr; curr = nxt;\n        }\n        return prev;\n    }\n}\n",
        "rubric": [
            {"criterion": "Pointer Rewiring Without NullPointerException", "max_points": 35},
            {"criterion": "Floyd Cycle Detection & Removal Proof", "max_points": 25},
            {"criterion": "Stack-Backed Queue Amortized Complexity", "max_points": 25},
            {"criterion": "Unit Test Edge Cases (Empty, 1-Node)", "max_points": 15},
        ],
    },
    {
        "id": "jd-cap-3",
        "module_id": "jd-mod-5",
        "title": "Capstone 3: Custom Generic HashMap, Trie Autocomplete & Dijkstra Graph Router",
        "difficulty": "Advanced",
        "estimated_hours": 8,
        "summary": "Combine a generic separate-chaining `HashMap<K, V>` (with load-factor rehashing), a 26-branch lowercase prefix `Trie`, and a priority-queue Dijkstra shortest-path solver.",
        "deliverables": [
            "`HashMap<K, V>` supporting `put`, `get`, `remove`, and automatic `rehash()` at `lambda > 2.0`",
            "`Trie` implementing `insert(word)`, `search(word)`, and `startsWith(prefix)` in $O(L)$",
            "Adjacency-list Graph supporting BFS, DFS, cycle detection, and Dijkstra shortest paths",
        ],
        "starter_template": "import java.util.*;\n\nclass TrieNode {\n    TrieNode[] children = new TrieNode[26];\n    boolean eow = false;\n}\npublic class Trie {\n    private final TrieNode root = new TrieNode();\n    public void insert(String word) {\n        TrieNode cur = root;\n        for (char ch : word.toCharArray()) {\n            int idx = ch - 'a';\n            if (cur.children[idx] == null) cur.children[idx] = new TrieNode();\n            cur = cur.children[idx];\n        }\n        cur.eow = true;\n    }\n}\n",
        "rubric": [
            {"criterion": "HashMap Bucket Hashing & Rehash Correctness", "max_points": 30},
            {"criterion": "Trie Prefix & Word Termination Logic", "max_points": 30},
            {"criterion": "Graph BFS/DFS & Dijkstra Relaxation Accuracy", "max_points": 25},
            {"criterion": "Clean OOP Encapsulation & Generics", "max_points": 15},
        ],
    },
]

JAVADSA_LESSON_QUIZ_SPECS: Dict[int, QuizSpecTuple] = {
    1: (
        "How does Java achieve 'Write Once, Run Anywhere' (WORA) across Windows, macOS, and Linux?",
        [
            "`javac` compiles `.java` source into platform-independent `.class` bytecode, which the host JVM executes/JIT-compiles natively",
            "Java compiles directly into Windows `.exe` machine instructions only",
            "Java runs purely inside browser HTML comments without a runtime",
            "Every Java file must be rewritten in C before execution",
        ],
        0,
        "Java Pipeline: `Main.java` $\\xrightarrow{\\texttt{javac}}$ `Main.class` (Bytecode) $\\xrightarrow{\\text{JVM}}$ Native Execution",
        "Separating bytecode compilation from the OS-specific JVM makes Java both portable and fast via Just-In-Time (JIT) optimization.",
        "public class Main {\n    public static void main(String[] args) {\n        System.out.println(\"Hello, Java DSA!\");\n    }\n}",
    ),
    2: (
        "In Java, which statement accurately describes primitive types vs `Scanner` input?",
        [
            "Java is statically typed (e.g., `byte` 1B, `int` 4B, `long` 8B, `double` 8B, `boolean`); `Scanner(System.in)` reads typed tokens via `nextInt()`, `next()`, and `nextLine()`",
            "Java variables require no type declarations like `var` everywhere",
            "`int` in Java occupies 64 bytes by default",
            "`System.out.print` reads keyboard input",
        ],
        0,
        "Static Primitive Widths: `int` (4 bytes), `long` (8 bytes), `double` (8 bytes), `char` (2 bytes UTF-16)",
        "Choosing `long` instead of `int` prevents overflow when intermediate products exceed $2.14 \\times 10^9$.",
        "import java.util.Scanner;\nScanner sc = new Scanner(System.in);\nint n = sc.nextInt();",
    ),
    3: (
        "When writing a `switch` statement in Java, what happens if you omit `break;` at the end of a matching `case`?",
        [
            "Execution falls through sequentially into subsequent `case` blocks until a `break;` or closing brace `}` is reached",
            "The JVM automatically throws a `NullPointerException`",
            "The compiler deletes the `default` branch",
            "Java stops after the first line without entering any case",
        ],
        0,
        "Switch Fall-Through: Match `case` $\\rightarrow$ execute until `break;` (or use arrow `case 1 -> ...` in modern Java)",
        "Remembering `break;` prevents unintended multi-branch execution in menu-driven switch logic.",
        "switch (day) {\n    case 1: System.out.println(\"Mon\"); break;\n    default: System.out.println(\"Other\");\n}",
    ),
    4: (
        "How does a `do { ... } while (cond);` loop differ from `while (cond)` and `for` loops in Java?",
        [
            "`do-while` evaluates its condition *after* running the loop body, guaranteeing at least one execution even if `cond` starts `false`",
            "`do-while` skips the body unless `cond` is `true` twice",
            "`for` loops cannot declare loop counters",
            "`while` loops require semicolon after the opening brace",
        ],
        0,
        "Loop Taxonomy: Pre-check (`for`, `while`) vs Post-check (`do-while` runs $\\ge 1$ time)",
        "Use `do-while` for menu/retry prompts that must execute at least once before checking continuation.",
        "int i = 0;\ndo {\n    System.out.println(i++);\n} while (i < 3);",
    ),
    5: (
        "What systematic strategy solves 2D nested-loop star/number pattern problems cleanly?",
        [
            "Map outer loop to rows ($1..n$), inner loop to columns (often $1..i$ or $1..n-i+1$), and inspect boundary conditions (`i==1 || i==n || j==1 || j==m`)",
            "Guess random `System.out.print` statements without tracking row/column indices",
            "Use 10 separate `HashMap` tables per row",
            "Avoid nested loops completely",
        ],
        0,
        "Pattern Grid Decomposition: Outer `i` (Rows) $\\times$ Inner `j` (Columns / Leading Spaces / Values)",
        "Mastering outer-inner index relationships builds the exact indexing discipline needed later for 2D matrices and DP tables.",
        "for (int i = 1; i <= n; i++) {\n    for (int j = 1; j <= i; j++) System.out.print(\"* \");\n    System.out.println();\n}",
    ),
    6: (
        "In advanced symmetric patterns (Butterfly, Diamond, Palindromic Pyramid), why split each row into multiple sequential inner loops?",
        [
            "Breaking a row into `[left stars] + [center spaces] + [right stars]` keeps each sub-pattern's count formula simple (e.g., `2 * (n - i)` spaces)",
            "Because Java forbids `if` statements inside `for` loops",
            "To double the program's stack depth unnecessarily",
            "Because `System.out.println()` prints horizontally",
        ],
        0,
        "Symmetric Row Formula: Butterfly spaces $= 2(n - i)$; Pyramid spaces $= (n - i)$",
        "Symmetry across top/bottom halves is cleanly reused by reversing the outer loop from `n` down to `1`.",
        "int spaces = 2 * (n - i);\nfor (int s = 1; s <= spaces; s++) System.out.print(\" \");",
    ),
    7: (
        "How are Java method parameters passed, and how are local variables stored during recursive or nested method calls?",
        [
            "Java is strictly pass-by-value (primitives copy values; object references copy the reference), with each active call pushing a stack frame onto the JVM Call Stack",
            "Primitives are passed by C++ pointer reference `&x` automatically",
            "Method parameters are stored in CSS localStorage",
            "Calling a second method deletes the caller's local variables",
        ],
        0,
        "JVM Call Stack: Each invocation creates an isolated Stack Frame (locals + return address), popped upon `return`",
        "Understanding stack frames explains both why reassigning a primitive parameter doesn't mutate the caller and why deep recursion can trigger `StackOverflowError`.",
        "public static int factorial(int n) {\n    int fact = 1;\n    for (int i = 2; i <= n; i++) fact *= i;\n    return fact;\n}",
    ),
    8: (
        "When solving practice function problems (average, odd sum, GCD, Fibonacci), why extract helper methods instead of stuffing everything into `main()`?",
        [
            "Modular helper methods isolate edge cases, enable reuse across test inputs, and keep stack scopes clean and testable",
            "Because `main()` cannot contain `for` loops in Java",
            "Helper methods automatically convert $O(N^2)$ code into $O(1)$",
            "Java allows only 10 lines inside `main()`",
        ],
        0,
        "Modular Decomposition: Single-responsibility static helpers (`gcd(a, b)`, `isPrime(n)`) improve clarity & reuse",
        "Interviewers evaluate clean function boundaries and early return guards alongside raw algorithmic correctness.",
        "public static int gcd(int a, int b) {\n    while (b != 0) { int t = a % b; a = b; b = t; }\n    return a;\n}",
    ),
    9: (
        "Why does Big-O notation drop constant factors and lower-order terms (e.g., $3N^2 + 5N + 10 \\to O(N^2)$)?",
        [
            "Big-O measures asymptotic worst-case growth rate as input size $N \\to \\infty$, where the dominant term determines scalability across hardware",
            "Because constants never affect actual CPU execution time for $N=5$",
            "Because Space Complexity is always equal to $O(1)$",
            "Because $O(N^2)$ runs faster than $O(N \\log N)$ for large $N$",
        ],
        0,
        "Asymptotic Hierarchy: $O(1) < O(\\log N) < O(N) < O(N \\log N) < O(N^2) < O(2^N) < O(N!)$",
        "At $N = 10^5$, $O(N \\log N)$ completes in milliseconds while $O(N^2)$ requires $10^{10}$ operations and times out.",
        "// Nested loop over N*N pairs -> O(N^2) time, O(1) auxiliary space\nfor (int i = 0; i < n; i++) for (int j = 0; j < n; j++) count++;",
    ),
    10: (
        "What happens when you access `marks[5]` on a Java array declared as `int[] marks = new int[5];`?",
        [
            "Arrays are 0-indexed (`0..4`), so accessing index `5` throws `ArrayIndexOutOfBoundsException` at runtime",
            "Java wraps around silently to `marks[0]`",
            "Java automatically resizes the array to length 6",
            "It returns `null`",
        ],
        0,
        "Zero-Indexed Contiguous Array: Valid indices $0 \\le i < \\texttt{arr.length}$ with $O(1)$ address lookup",
        "Always guard loop bounds with `i < arr.length` rather than `<=` to avoid off-by-one crashes.",
        "int[] nums = {4, 8, 15, 16, 23};\nfor (int i = 0; i < nums.length; i++) sum += nums[i];",
    ),
    11: (
        "How is a 2D matrix `int[][] mat = new int[rows][cols];` indexed and traversed in Java?",
        [
            "By row index `0..rows-1` first and column index `0..cols-1` second (`mat[r][c]`), where `mat.length` is row count and `mat[0].length` is column count",
            "`mat[c][r]` with 1-based indexing",
            "`mat.size()` returns total bytes",
            "Every row must have length 1",
        ],
        0,
        "2D Matrix Indexing: `rows = mat.length`, `cols = mat[0].length`, cell access `mat[r][c]` in $O(1)$",
        "Checking `rows == 0` before reading `mat[0].length` avoids `ArrayIndexOutOfBoundsException` on empty inputs.",
        "for (int r = 0; r < mat.length; r++) {\n    for (int c = 0; c < mat[r].length; c++) if (mat[r][c] == target) return true;\n}",
    ),
    12: (
        "In Java, why must two `String` values be compared using `s1.equals(s2)` instead of `s1 == s2`?",
        [
            "`==` compares object memory references (addresses), whereas `.equals()` compares actual character contents; also `String` objects are immutable",
            "`==` only works for uppercase strings",
            "`.equals()` mutates `s1` in place",
            "`String` objects are mutable arrays in Java",
        ],
        0,
        "String Equality & Pool: `s1.equals(s2)` checks value equality; `==` checks reference identity",
        "Two `new String(\"abc\")` instances share identical characters yet reside at different heap addresses (`s1 == s2` is `false`).",
        "String a = new String(\"java\");\nString b = new String(\"java\");\nboolean sameText = a.equals(b); // true",
    ),
    13: (
        "Why does appending characters in a loop with `StringBuilder` run in $O(N)$ time whereas `str += ch` on an immutable `String` degrades to $O(N^2)$?",
        [
            "`String` is immutable so each `+=` allocates and copies the entire growing prefix ($1+2+\\dots+N$), whereas `StringBuilder` mutates a resizable internal character buffer in amortized $O(1)$ per append",
            "`StringBuilder` deletes characters after appending",
            "`String` concatenation runs on the GPU",
            "`StringBuilder` restricts strings to 8 characters",
        ],
        0,
        "Mutable Buffer: `StringBuilder sb = new StringBuilder(); sb.append(c);` $\\implies O(N)$ total build",
        "Reversing or constructing strings in placement interviews should always use `StringBuilder` or `char[]`.",
        "StringBuilder sb = new StringBuilder(\"hello\");\nsb.reverse();\nString out = sb.toString();",
    ),
    14: (
        "What precedence and short-circuit difference exists between bitwise `&` / `|` and logical `&&` / `||` in Java?",
        [
            "Logical `&&` and `||` operate on booleans and short-circuit evaluation once the result is known, while `&`, `|`, `^`, `~`, `<<`, `>>` operate bit-by-bit on integer binary representations",
            "`&&` performs binary XOR on integers",
            "`<< 1` divides an integer by 2",
            "Bitwise operators cannot be used on `int` values",
        ],
        0,
        "Bitwise Shifts: `x << k` $\\equiv x \\times 2^k$; `x >> k` $\\equiv \\lfloor x / 2^k \\rfloor$ (arithmetic shift)",
        "Short-circuiting (`idx < n && arr[idx] == target`) prevents out-of-bounds exceptions safely.",
        "int doubled = 5 << 1;  // 10\nint halved = 10 >> 1;  // 5",
    ),
    15: (
        "In Java Bit Manipulation, using `bitMask = 1 << pos`, which expressions implement **Get Bit**, **Set Bit**, and **Clear Bit**?",
        [
            "Get: `(n & bitMask) != 0`; Set: `n | bitMask`; Clear: `n & (~bitMask)`",
            "Get: `n + bitMask`; Set: `n ^ 0`; Clear: `n << pos`",
            "Get: `n | bitMask`; Set: `n & ~bitMask`; Clear: `n & bitMask`",
            "All three use `n % 2` only",
        ],
        0,
        "Bitmask Operations ($O(1)$): Get `n & (1<<i)`, Set `n | (1<<i)`, Clear `n & ~(1<<i)`, Toggle `n ^ (1<<i)`",
        "Mastering bitmasks unlocks power-of-two checks (`(n & (n - 1)) == 0`) and subset enumeration in $O(1)$ per mask op.",
        "int bitMask = 1 << pos;\nint setVal = n | bitMask;\nint clrVal = n & (~bitMask);",
    ),
    16: (
        "How do Bubble Sort, Selection Sort, and Insertion Sort differ in their inner-loop work, and what is their worst-case time complexity?",
        [
            "All three run in $O(N^2)$ worst-case time and $O(1)$ space: Bubble swaps adjacent inversions, Selection places one minimum per pass, and Insertion shifts elements into a growing sorted prefix",
            "All three run in $O(N \\log N)$ worst-case time",
            "Insertion Sort takes $O(N^2)$ even on an already-sorted array",
            "Selection Sort requires $O(N)$ extra heap memory",
        ],
        0,
        "Elementary Sorts ($O(N^2)$ worst, $O(1)$ space): Insertion Sort reaches $O(N)$ best-case on nearly sorted arrays",
        "Understanding why $O(N^2)$ sorts bottleneck at $N > 10^4$ motivates divide-and-conquer Merge Sort and Quick Sort.",
        "for (int i = 1; i < arr.length; i++) {\n    int key = arr[i], j = i - 1;\n    while (j >= 0 && arr[j] > key) { arr[j + 1] = arr[j]; j--; }\n    arr[j + 1] = key;\n}",
    ),
    17: (
        "What two essential components prevent a recursive function from overflowing the JVM call stack?",
        [
            "A well-defined **Base Case** that terminates without recursing, plus a **Recursive Step** that strictly shrinks the problem toward the base case",
            "Infinite `while(true)` loops inside every base case",
            "Omitting parameters from the method signature",
            "Making every recursive call return `void` without conditions",
        ],
        0,
        "Recursion Contract: Base Case (termination) + Faith/Assumption Step $f(n) \\leftarrow f(n-1)$",
        "Tracing the call stack downward and return values upward makes recursion predictable and easy to debug.",
        "public static int fib(int n) {\n    if (n <= 1) return n;\n    return fib(n - 1) + fib(n - 2);\n}",
    ),
    18: (
        "When solving classic recursion problems like Tower of Hanoi, Reverse String, and Subsequences of a string, how many recursive branches appear in Subsequences (`2^N`)?",
        [
            "At each index, two choices branch out: either **include** `currChar` or **exclude** `currChar`, producing $2^N$ leaf subsequences",
            "Only 1 branch per character ($O(N)$ total states)",
            "Three choices per index ($3^N$)",
            "Zero branches because recursion skips characters",
        ],
        0,
        "Include/Exclude Tree: $T(n) = 2T(n-1) + O(1) \\implies O(2^n)$ subsequences",
        "Using a `HashSet<String>` alongside include/exclude recursion cleanly produces unique subsequences.",
        "void subseq(String s, int idx, String cur) {\n    if (idx == s.length()) { System.out.println(cur); return; }\n    subseq(s, idx + 1, cur + s.charAt(idx));\n    subseq(s, idx + 1, cur);\n}",
    ),
    19: (
        "What distinguishes advanced placement recursion problems (Permutations, Grid Maze Paths, Tiling, Subsets) from linear single-branch recursion?",
        [
            "They explore multi-branch decision trees over remaining choices or 2D grid coordinates, summing or collecting valid base-case completions",
            "They forbid using base cases",
            "They execute strictly in $O(1)$ time for $N!$ permutations",
            "They replace `int` with `boolean` only",
        ],
        0,
        "Combinatorial Recurrences: Permutations $N!$, Grid Paths $\\binom{n+m-2}{n-1}$",
        "Recognizing overlapping subproblems in grid paths and tiling naturally motivates Memoization / Dynamic Programming next.",
        "int countPaths(int i, int j, int n, int m) {\n    if (i == n || j == m) return 0;\n    if (i == n - 1 && j == m - 1) return 1;\n    return countPaths(i + 1, j, n, m) + countPaths(i, j + 1, n, m);\n}",
    ),
    20: (
        "In the N-Queens Backtracking algorithm, why must you undo (`board[r][c] = '.'`) after returning from the recursive call?",
        [
            "To restore the shared board state cleanly before trying the next candidate column or row so previous partial placements do not pollute sibling branches",
            "To permanently erase valid solutions already saved",
            "Because Java arrays forbid storing `'Q'`",
            "To turn $O(N!)$ into $O(1)$",
        ],
        0,
        "Backtracking Pattern: Choose (`place Q`) $\\rightarrow$ Explore (`recurse(col+1)`) $\\rightarrow$ Unchoose (`restore '.'`)",
        "Checking `isSafe()` before recursing prunes invalid diagonal/row conflicts immediately instead of checking full boards at the leaves.",
        "board[row][col] = 'Q';\nhelper(board, allBoards, col + 1);\nboard[row][col] = '.'; // backtrack",
    ),
    21: (
        "How does the Backtracking Sudoku Solver decide whether placing digit `'1'..'9'` in an empty cell `(r, c)` leads to a solution?",
        [
            "It verifies row, column, and $3\\times 3$ subgrid (`sr = (r/3)*3, sc = (c/3)*3`) safety, recurses forward, and if downstream cells fail (`false`), resets `.` to try the next digit",
            "It fills every empty cell with `'9'` without checking subgrids",
            "It deletes filled clue digits given in the input",
            "It sorts rows alphabetically",
        ],
        0,
        "Subgrid Box Origin: $\\text{sr} = 3\\lfloor r/3 \\rfloor,\\; \\text{sc} = 3\\lfloor c/3 \\rfloor$; propagate boolean return on success",
        "Returning `true` up the recursion chain locks in the valid solved board without backtracking past the solution.",
        "int sr = (row / 3) * 3, sc = (col / 3) * 3;\nfor (int i = sr; i < sr + 3; i++) for (int j = sc; j < sc + 3; j++) if (board[i][j] == ch) return false;",
    ),
    22: (
        "What are the time and auxiliary space complexities of Merge Sort, and why compute midpoint as `si + (ei - si) / 2`?",
        [
            "Merge Sort guarantees $O(N \\log N)$ time in best, average, and worst cases with $O(N)$ merge space; `si + (ei - si) / 2` prevents integer overflow when `si + ei > Integer.MAX_VALUE`",
            "Merge Sort is $O(N^2)$ worst case and $O(1)$ space",
            "`(si + ei) / 2` never overflows in 32-bit `int`",
            "Merge Sort skips dividing the array",
        ],
        0,
        "Divide & Conquer Merge: $T(N) = 2T(N/2) + O(N) \\implies \\Theta(N \\log N)$ time, $O(N)$ extra array",
        "Merge Sort is stable and immune to adversarial input ordering, making it ideal when predictable $O(N \\log N)$ latency is required.",
        "int mid = si + (ei - si) / 2;\ndivide(arr, si, mid);\ndivide(arr, mid + 1, ei);\nconquer(arr, si, mid, ei);",
    ),
    23: (
        "How does Quick Sort achieve $O(N \\log N)$ *average* time with $O(1)$ extra array space, and when does its $O(N^2)$ worst case occur?",
        [
            "Its `partition()` rearranges elements around a pivot in-place; worst-case $O(N^2)$ occurs when the pivot is consistently the smallest or largest element (e.g., already-sorted input with last-element pivot)",
            "Quick Sort always allocates an extra $O(N)$ merge buffer",
            "Quick Sort's worst case is $O(\\log N)$",
            "Partitioning deletes duplicate elements",
        ],
        0,
        "In-Place Partition: Average $\\Theta(N \\log N)$ with $O(\\log N)$ stack; Worst $O(N^2)$ on unbalanced pivots",
        "Randomizing pivot selection or using median-of-three avoids pathological $O(N^2)$ pivots on sorted inputs.",
        "int pidx = partition(arr, low, high);\nquickSort(arr, low, pidx - 1);\nquickSort(arr, pidx + 1, high);",
    ),
    24: (
        "Which four core principles define Object-Oriented Programming (OOP) in Java?",
        [
            "Encapsulation (access modifiers + getters/setters), Inheritance (`extends`), Polymorphism (compile-time overloading & runtime overriding), and Abstraction (`abstract` classes & `interface`s)",
            "Recursion, Bitmasking, Bubble Sort, and Arrays",
            "HTML, CSS, SQL, and JSON",
            "Static global variables with zero classes",
        ],
        0,
        "4 OOP Pillars: Encapsulation + Inheritance + Polymorphism (Overload/Override) + Abstraction",
        "Interfaces enable multiple inheritance of type in Java while decoupling specifications from concrete implementations.",
        "interface Shape { double area(); }\nclass Circle implements Shape {\n    double r; Circle(double r) { this.r = r; }\n    public double area() { return Math.PI * r * r; }\n}",
    ),
    25: (
        "Why is `ArrayList<Integer>` preferred over a raw `int[]` array when the number of elements grows dynamically at runtime?",
        [
            "`ArrayList` resizes its internal backing array automatically (amortized $O(1)$ `add`), supports rich methods (`get`, `set`, `remove`, `size`), and uses wrapper objects (`Integer`)",
            "`ArrayList` holds primitive `int` directly without wrapper classes",
            "`ArrayList` forbids random index access (`get(i)` is $O(N)$)",
            "`ArrayList` has a fixed unchangeable capacity of 5",
        ],
        0,
        "Dynamic Array: `ArrayList<T>` gives $O(1)$ `get(i)`, amortized $O(1)$ `add(x)`, and `Collections.sort(list)`",
        "Note that inserting or removing near the front (`add(0, x)`) shifts elements in $O(N)$ time.",
        "ArrayList<Integer> list = new ArrayList<>();\nlist.add(10); list.add(20);\nCollections.sort(list);",
    ),
    26: (
        "How is the Java Collections Framework organized across its root `Collection` and `Map` hierarchies?",
        [
            "`Collection` branches into `List` (`ArrayList`, `LinkedList`), `Set` (`HashSet`, `TreeSet`), and `Queue` (`LinkedList`, `PriorityQueue`, `ArrayDeque`), while `Map` (`HashMap`, `TreeMap`) stores key-value pairs",
            "Every collection class inherits from `HashMap`",
            "`Set` allows duplicate elements while `List` forbids duplicates",
            "`PriorityQueue` strictly preserves FIFO insertion order",
        ],
        0,
        "Collections Map: `List` (ordered/dups) · `Set` (unique) · `Queue` (FIFO/Heap) · `Map` (K-V pairs)",
        "Picking the right collection interface immediately optimizes lookup, ordering, and deduplication complexity.",
        "Map<String, Integer> freq = new HashMap<>();\nfreq.put(\"java\", freq.getOrDefault(\"java\", 0) + 1);",
    ),
    27: (
        "How does a Singly Linked List differ from an ArrayList in insertion/deletion and random access complexity?",
        [
            "LinkedList inserts/deletes at head (or known node) in $O(1)$ pointer rewiring without contiguous memory, but random `k`-th lookup takes $O(N)$ traversal",
            "LinkedList supports $O(1)$ index access `get(k)`",
            "ArrayList has non-contiguous nodes linked by pointers",
            "LinkedList always uses less memory per `int` than `int[]`",
        ],
        0,
        "Linked List Trade-off: $O(1)$ head insert/delete vs $O(N)$ index traversal (`Node { data, next }`)",
        "Always check `head == null` and `head.next == null` edge cases before dereferencing `.next`.",
        "class Node { String data; Node next; Node(String d) { this.data = d; } }",
    ),
    28: (
        "When reversing a Linked List iteratively in $O(N)$ time and $O(1)$ space, what three pointer variables coordinate each step?",
        [
            "`prev` (initialized `null`), `curr` (initialized `head`), and `next = curr.next` (saved before reversing `curr.next = prev`)",
            "Only a single `head` pointer without saving `curr.next`",
            "A full copy of all nodes into an external array",
            "`slow` and `fast` moving backward",
        ],
        0,
        "In-Place Reversal: Save `nxt = curr.next` $\\to$ Flip `curr.next = prev` $\\to$ Advance `prev = curr; curr = nxt`",
        "At termination (`curr == null`), `prev` points to the new head of the reversed list.",
        "Node prev = null, curr = head;\nwhile (curr != null) { Node nxt = curr.next; curr.next = prev; prev = curr; curr = nxt; }\nhead = prev;",
    ),
    29: (
        "How do you solve the three flagship placement Linked List problems (Nth Node from End, Palindrome List, Cycle Detection)?",
        [
            "Nth from end: two pointers `n` apart (or `size - n + 1`); Palindrome: find middle, reverse second half, compare halves; Cycle: Floyd's `slow` (+1) & `fast` (+2) pointers",
            "Convert every list to a binary tree first",
            "Sort the linked list values numerically before checking palindrome",
            "Use nested $O(N^3)$ loops",
        ],
        0,
        "Two-Pointer LL Toolkit: Tortoise (`+1`) & Hare (`+2`) finds midpoint ($O(N)$) and detects cycles ($O(1)$ space)",
        "Floyd's algorithm avoids $O(N)$ HashSet space while solving cycle detection cleanly in interviews.",
        "ListNode slow = head, fast = head;\nwhile (fast != null && fast.next != null) { slow = slow.next; fast = fast.next.next; if (slow == fast) return true; }",
    ),
    30: (
        "What discipline governs a Stack (`push`, `pop`, `peek`), and how is `pushAtBottom` implemented cleanly?",
        [
            "Last-In First-Out (LIFO) in $O(1)$ per top op; `pushAtBottom` pops elements recursively until empty, pushes the target at the bottom, and re-pushes popped items on unwind",
            "First-In First-Out (FIFO)",
            "Stacks allow random removal from the middle in $O(1)$",
            "`peek()` deletes the top element permanently",
        ],
        0,
        "LIFO Stack Ops: `push` $O(1)$, `pop` $O(1)$, `peek` $O(1)$ via `ArrayList`, `LinkedList`, or `ArrayDeque`",
        "`ArrayDeque<Integer>` is preferred over legacy `java.util.Stack` in modern Java for single-threaded stack workloads.",
        "Deque<Integer> st = new ArrayDeque<>();\nst.push(10); st.push(20);\nint top = st.peek(); // 20",
    ),
    31: (
        "Why does a linear array Queue suffer $O(N)$ `remove()` shifts, and how does a Circular Array Queue fix this?",
        [
            "Advancing `front = (front + 1) % size` and `rear = (rear + 1) % size` wraps indices around the fixed buffer so both `add` and `remove` run in $O(1)$ time",
            "Circular queues double capacity after every `peek()`",
            "Linear array queues run `remove()` in $O(1)$ without moving `front`",
            "Queues follow LIFO order",
        ],
        0,
        "Circular Queue Modulo: `rear = (rear + 1) % cap; front = (front + 1) % cap` $\\implies O(1)$ FIFO",
        "A Queue can also be simulated using two Stacks (`O(N)` push or amortized `O(1)` pop).",
        "Queue<Integer> q = new ArrayDeque<>();\nq.offer(1); q.offer(2);\nint first = q.poll(); // 1",
    ),
    32: (
        "In Binary Tree traversals, what is the visitation order for Preorder, Inorder, Postorder, and Level-Order (BFS)?",
        [
            "Preorder (`Root-L-R`), Inorder (`L-Root-R`), Postorder (`L-R-Root`) via recursion/DFS; Level-Order visits level-by-level using a FIFO `Queue`",
            "Level-order uses a LIFO Stack to visit leaves before the root",
            "Inorder visits Root before Left child",
            "Postorder visits Root first",
        ],
        0,
        "Tree Traversals ($O(N)$): DFS (`Pre`, `In`, `Post`) vs Queue-driven BFS Level Order (`null` delimiter for newline)",
        "Computing tree Diameter in $O(N)$ returns a combined `TreeInfo(height, diam)` object in one postorder pass instead of $O(N^2)$ nested height calls.",
        "void inorder(Node root) {\n    if (root == null) return;\n    inorder(root.left); System.out.print(root.data + \" \"); inorder(root.right);\n}",
    ),
    33: (
        "What invariant defines a Binary Search Tree (BST), and what traversal prints BST keys in sorted ascending order?",
        [
            "For every node, all left-subtree keys $< \\text{node.data} <$ all right-subtree keys; **Inorder traversal** produces sorted ascending output in $O(N)$",
            "Preorder traversal prints BST keys sorted ascending",
            "Left-subtree keys must exceed the root key",
            "BST search always requires $O(N^2)$ time",
        ],
        0,
        "BST Invariant: $L < \\text{Root} < R \\implies O(H)$ search/insert/delete ($O(\\log N)$ balanced, $O(N)$ skewed)",
        "When deleting a BST node with 2 children, replace its value with its **Inorder Successor** (leftmost node in right subtree) and delete that successor.",
        "boolean searchBST(Node root, int key) {\n    if (root == null) return false;\n    if (root.data == key) return true;\n    return key < root.data ? searchBST(root.left, key) : searchBST(root.right, key);\n}",
    ),
    34: (
        "Why is `HashSet<T>` ideal for distinct-element checks and set intersections in Java?",
        [
            "Backed by a hash table, `add`, `contains`, and `remove` run in $O(1)$ average time while automatically rejecting duplicate elements",
            "`HashSet` maintains strict sorted ascending order on iteration",
            "`HashSet.contains()` scans all elements in $O(N)$",
            "`HashSet` stores duplicate keys twice",
        ],
        0,
        "HashSet Contract: Unique unordered elements with $O(1)$ average `add()`, `contains()`, and `remove()`",
        "Iterating over a `HashSet` uses `for (T item : set)` or `Iterator<T>` since indices do not exist.",
        "Set<Integer> seen = new HashSet<>();\nseen.add(1); seen.add(2); seen.add(1);\nint uniqueCount = seen.size(); // 2",
    ),
    35: (
        "How does `HashMap<K, V>` behave on duplicate key insertion (`map.put(k, newVal)`), and how do you iterate entries cleanly?",
        [
            "If `k` already exists, `put` overwrites the existing value and keeps the key unique; iterate entries with `for (Map.Entry<K, V> e : map.entrySet())`",
            "Duplicate `put` creates two separate entries with the same key",
            "`HashMap` throws an exception if a key is updated",
            "`map.get(k)` returns an index integer automatically",
        ],
        0,
        "HashMap Operations: $O(1)$ avg `put(k,v)`, `get(k)`, `containsKey(k)`, `remove(k)`",
        "Using `map.getOrDefault(k, 0) + 1` makes frequency counting concise and null-safe.",
        "for (Map.Entry<String, Integer> e : map.entrySet()) {\n    System.out.println(e.getKey() + \" -> \" + e.getValue());\n}",
    ),
    36: (
        "When implementing `HashMap<K, V>` from scratch with an array of `LinkedList<Node>` buckets, why trigger `rehash()` when load factor $\\lambda = n / N$ exceeds threshold $k$?",
        [
            "Doubling the bucket array size $N$ and re-hashing existing keys keeps average bucket chain length $\\lambda = n/N$ small, preserving $O(1)$ amortized lookup",
            "Rehashing deletes half of the stored keys to save RAM",
            "Rehashing converts the array into a single linked list",
            "Bucket chains always stay length 0 without rehashing",
        ],
        0,
        "Separate Chaining & Rehash: `bi = Math.abs(key.hashCode()) % N`; rehash ($N \\to 2N$) when $n / N > k$",
        "A good hash function spreads keys uniformly across buckets; in worst-case collision storms all keys land in one bucket ($O(N)$).",
        "int bi = Math.abs(key.hashCode()) % N;\n// On n / (double) N > 2.0 -> double N and re-insert all nodes",
    ),
    37: (
        "How does using a `HashMap<Integer, Integer>` solve 'Subarray Sum Equal to K' in $O(N)$ time instead of $O(N^2)$ nested loops?",
        [
            "Store prefix-sum frequencies `(prefixSum -> count)`: if `prefixSum - k` appeared `c` times earlier, `c` valid subarrays end at the current index",
            "Sort the array first and take the middle element",
            "Use a `HashSet` to discard all negative numbers",
            "Multiply all prefix sums together",
        ],
        0,
        "Prefix Sum + HashMap: Initialize `map.put(0, 1)`; accumulate `ans += map.getOrDefault(sum - k, 0)`",
        "Initializing `(0 -> 1)` ensures subarrays starting right from index `0` are counted accurately.",
        "Map<Integer, Integer> map = new HashMap<>();\nmap.put(0, 1);\n// ans += map.getOrDefault(sum - k, 0); map.put(sum, map.getOrDefault(sum, 0) + 1);",
    ),
    38: (
        "What makes a **Trie** (Prefix Tree) faster and cleaner than a `HashMap` for autocomplete, word-break, and `startsWith(prefix)` queries?",
        [
            "Words share common character paths from the root, giving $O(L)$ lookup/prefix checks independent of dictionary size $N$",
            "Tries sort integers in $O(1)$ without character nodes",
            "Tries take $O(N \\cdot L)$ time per prefix query",
            "Tries only store numeric floating-point keys",
        ],
        0,
        "Trie Node: `TrieNode[26] children` + `boolean eow` $\\implies O(L)$ `insert`, `search`, `startsWith`",
        "Unique-substrings count equals the total number of Trie nodes created across all suffixes of a string!",
        "boolean startsWith(String prefix) {\n    TrieNode cur = root;\n    for (char c : prefix.toCharArray()) { cur = cur.children[c - 'a']; if (cur == null) return false; }\n    return true;\n}",
    ),
    39: (
        "In Graph Data Structures, which algorithms solve (a) Unweighted Shortest Path, (b) DAG Dependency Ordering, (c) Weighted Non-Negative Shortest Path, and (d) Minimum Spanning Tree?",
        [
            "(a) BFS with Queue, (b) Topological Sort (DFS / Kahn's in-degree), (c) Dijkstra with `PriorityQueue`, and (d) Prim's / Kruskal's MST",
            "(a) Quick Sort, (b) Binary Search, (c) Bubble Sort, (d) HashSet",
            "Dijkstra works accurately even with negative-weight cycles",
            "DFS guarantees unweighted shortest paths on every graph",
        ],
        0,
        "Graph Mastery Map: BFS (shortest hops) · TopoSort (DAG) · Dijkstra $O((V+E)\\log V)$ · Bellman-Ford (neg edges) · Prim's MST",
        "Choosing between adjacency list ($O(V + E)$ space) and adjacency matrix ($O(V^2)$) keeps sparse graph traversals scalable.",
        "PriorityQueue<Pair> pq = new PriorityQueue<>();\n// Relax edge: if (dist[u] + wt < dist[v]) { dist[v] = dist[u] + wt; pq.add(new Pair(v, dist[v])); }",
    ),
}

JAVADSA_FINAL_EXAM_ORDERS: List[int] = [
    1, 3, 5, 7, 9, 10, 11, 12, 13, 15,
    16, 17, 20, 22, 23, 24, 26, 28, 29, 30,
    31, 32, 33, 36, 39,
]


@lru_cache(maxsize=1)
def get_javadsa_course_catalog() -> Dict[str, Any]:
    return build_course_catalog(
        course_id=JAVADSA_COURSE_ID,
        course_title=JAVADSA_COURSE_TITLE,
        playlist_id=JAVADSA_PLAYLIST_ID,
        playlist_url=JAVADSA_PLAYLIST_URL,
        instructor=JAVADSA_INSTRUCTOR,
        thumbnail_url=JAVADSA_THUMBNAIL_URL,
        playlist_filename="javadsa_playlist_data.json",
        modules=JAVADSA_MODULES,
        quiz_specs=JAVADSA_LESSON_QUIZ_SPECS,
        id_prefix="javadsa",
        curriculum_label="Apna College Java & DSA Placement Academy",
        capstone_projects=JAVADSA_CAPSTONE_PROJECTS,
        concept_heading="Java Semantics, Data Structure & Complexity",
        takeaway_guidance="Always verify Big-O time/space bounds, null/empty boundary cases, and iterative vs recursive stack trade-offs.",
    )


def get_javadsa_lesson_by_id(lesson_id: str) -> Optional[Dict[str, Any]]:
    return find_lesson_in_catalog(get_javadsa_course_catalog(), lesson_id)


def get_javadsa_quiz_bank(include_answers: bool = False) -> List[Dict[str, Any]]:
    return filter_quiz_bank_from_catalog(get_javadsa_course_catalog(), include_answers=include_answers)


def get_javadsa_final_exam_questions(include_answers: bool = False) -> List[Dict[str, Any]]:
    return select_exam_questions_from_catalog(
        get_javadsa_course_catalog(),
        JAVADSA_FINAL_EXAM_ORDERS,
        include_answers=include_answers,
    )
