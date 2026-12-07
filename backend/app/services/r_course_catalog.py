"""
Complete R Programming LMS Course Catalog (35 Video Lectures, Study Notes,
35 Post-Video Comprehension Quizzes, Practice Bank, Capstone Lab & Proctored Exam).
Built from verified playlist PLjVLYmrlmjGdmPrz0Lx7smkd0qIKHInOF (WsCube Tech).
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


R_PLAYLIST_ID = "PLjVLYmrlmjGdmPrz0Lx7smkd0qIKHInOF"
R_PLAYLIST_URL = f"https://www.youtube.com/playlist?list={R_PLAYLIST_ID}"
R_COURSE_ID = "course-ctf-r-35"
R_COURSE_TITLE = "Complete R Programming Tutorial — 35-Lecture Analytics & Visualization LMS"
R_INSTRUCTOR = "WsCube Tech • Curated Coding Task Factory LMS"
R_THUMBNAIL_URL = "/thumbnails/r-ctf-course-thumbnail.svg"

R_MODULES: List[Dict[str, Any]] = [
    {
        "id": "r-mod-1",
        "order": 1,
        "title": "RStudio Setup, Variables & Core Data Types",
        "description": "Understand why R excels in statistical computing, configure R and RStudio on Windows, run your first script, declare variables safely, and inspect or coerce atomic data types.",
        "learning_objectives": [
            "Navigate RStudio's four panes: Source Editor, Console, Environment, and Plots/Packages",
            "Declare R identifiers using `<-` and inspect numeric, integer, character, logical, and complex types",
            "Coerce values cleanly between types with `as.numeric()`, `as.integer()`, and `as.character()`",
        ],
        "key_topics": ["R & RStudio", "Variables & Rules", "Atomic Data Types", "Type Conversion"],
        "prerequisite_module_ids": [],
        "range": (1, 8),
    },
    {
        "id": "r-mod-2",
        "order": 2,
        "title": "Operators, Control Flow, Loops & R Functions",
        "description": "Apply arithmetic, relational, logical, and assignment operators; branch logic with `if-else` and `switch`; iterate using `for`, `while`, `repeat`, `next`, and `break`; and build custom and built-in R functions.",
        "learning_objectives": [
            "Combine vectorized relational and logical operators in conditional expressions",
            "Write `for`, `while`, and `repeat` loops with explicit `break` and `next` controls",
            "Read interactive user input via `readline()` and author reusable user-defined functions",
        ],
        "key_topics": ["R Operators", "If-Else & Switch", "For/While/Repeat Loops", "Custom & Built-in Functions"],
        "prerequisite_module_ids": ["r-mod-1"],
        "range": (9, 18),
    },
    {
        "id": "r-mod-3",
        "order": 3,
        "title": "R Data Structures: Vectors, Matrices, Data Frames & Factors",
        "description": "Master R's foundational 1-indexed structures: homogeneous atomic vectors and vector functions, heterogeneous lists, multi-dimensional arrays and matrices, tabular `data.frame` objects, and categorical `factor` levels.",
        "learning_objectives": [
            "Create, slice, and apply vector functions (`seq`, `rep`, `sort`, `sum`) over 1-based R vectors",
            "Contrast heterogeneous `list` indexing (`[` vs `[[`) against 2D homogeneous `matrix` structures",
            "Build tabular `data.frame` schemas and ordered categorical `factor` encodings",
        ],
        "key_topics": ["Vectors & Vector Ops", "Lists & Arrays", "Matrices", "Data Frames & Factors"],
        "prerequisite_module_ids": ["r-mod-2"],
        "range": (19, 25),
    },
    {
        "id": "r-mod-4",
        "order": 4,
        "title": "Data Importing & dplyr Transformation Pipelines",
        "description": "Ingest real-world datasets from CSV files, Excel workbooks, and MySQL relational databases, and reshape, filter, mutate, and summarize tabular records with `dplyr` pipelines.",
        "learning_objectives": [
            "Load delimited datasets with `read.csv()` and inspect schemas via `str()` and `summary()`",
            "Chain `dplyr` verbs (`filter`, `select`, `mutate`, `arrange`, `summarise`) with pipes",
            "Connect R to Excel spreadsheets (`readxl`) and MySQL tables (`RMySQL` / `DBI`)",
        ],
        "key_topics": ["CSV Import", "dplyr Verbs", "Excel Import", "MySQL Database I/O"],
        "prerequisite_module_ids": ["r-mod-3"],
        "range": (26, 29),
    },
    {
        "id": "r-mod-5",
        "order": 5,
        "title": "Statistical Data Visualization in R",
        "description": "Communicate analytical insights clearly using pie charts, grouped/stacked bar plots, frequency histograms, trend line graphs, bivariate scatter plots, and five-number summary boxplots.",
        "learning_objectives": [
            "Match categorical proportions, time trends, distributions, and outliers to the right R plot",
            "Customize axis labels, titles, color palettes, and legends across base R charts",
            "Diagnose skewness, spread, and outliers using `hist()`, `plot()`, and `boxplot()`",
        ],
        "key_topics": ["Pie & Bar Charts", "Histograms", "Line Graphs", "Scatter Plots & Boxplots"],
        "prerequisite_module_ids": ["r-mod-4"],
        "range": (30, 35),
    },
]

R_CAPSTONE_PROJECTS: List[Dict[str, Any]] = [
    {
        "id": "r-cap-1",
        "module_id": "r-mod-3",
        "title": "Capstone 1: Vectorized Student Cohort Data Frame & Factor Analyzer",
        "difficulty": "Intermediate",
        "estimated_hours": 4,
        "summary": "Construct an R `data.frame` storing student exam scores across subjects, encode honors tiers as ordered `factor` levels, and compute vectorized summary statistics without explicit loops.",
        "deliverables": [
            "Clean `data.frame` creation with typed numeric, character, and ordered `factor` columns",
            "Vectorized grade-point average calculation and conditional status tagging via `ifelse()`",
            "Custom R summary function returning cohort mean, median, and pass percentage",
        ],
        "starter_template": "students <- data.frame(\n  name = c('Aarav', 'Diya', 'Kabir', 'Meera'),\n  score = c(88, 94, 72, 65),\n  track = factor(c('ML', 'DS', 'ML', 'R'), levels = c('R', 'DS', 'ML'))\n)\nstudents$passed <- ifelse(students$score >= 70, TRUE, FALSE)\nmean(students$score)\n",
        "rubric": [
            {"criterion": "Data Frame & Ordered Factor Schema", "max_points": 30},
            {"criterion": "Vectorized Transformations (No Slow Loops)", "max_points": 30},
            {"criterion": "Custom Function Edge-Case Handling", "max_points": 20},
            {"criterion": "Readable Idiomatic R Style", "max_points": 20},
        ],
    },
    {
        "id": "r-cap-2",
        "module_id": "r-mod-4",
        "title": "Capstone 2: CSV & SQL Sales Ingestion with dplyr Aggregation Pipeline",
        "difficulty": "Intermediate",
        "estimated_hours": 5,
        "summary": "Build an end-to-end R ETL script that reads transaction CSV data, filters valid records, derives net revenue columns, and summarizes regional performance using `dplyr` verbs.",
        "deliverables": [
            "Typed CSV ingestion handling header verification and missing `NA` filtering",
            "`dplyr` pipeline combining `filter()`, `mutate()`, `group_by()`, and `summarise()`",
            "Sorted top-performing region report exported cleanly without row names",
        ],
        "starter_template": "library(dplyr)\n\nsummarize_sales <- function(df) {\n  df %>%\n    filter(!is.na(amount), amount > 0) %>%\n    mutate(net_amount = amount * 0.95) %>%\n    group_by(region) %>%\n    summarise(orders = n(), total_net = sum(net_amount), .groups = 'drop') %>%\n    arrange(desc(total_net))\n}\n",
        "rubric": [
            {"criterion": "CSV / DB Ingestion & NA Hygiene", "max_points": 30},
            {"criterion": "Correct dplyr Pipe Verb Composition", "max_points": 30},
            {"criterion": "Grouping & Summary Accuracy", "max_points": 20},
            {"criterion": "Clean Reproducible Script", "max_points": 20},
        ],
    },
    {
        "id": "r-cap-3",
        "module_id": "r-mod-5",
        "title": "Capstone 3: Multi-Chart Exploratory Visualization Suite in R",
        "difficulty": "Advanced",
        "estimated_hours": 5,
        "summary": "Produce a publication-ready exploratory report pairing a histogram, comparative boxplot, scatter correlation plot, and labeled bar chart over a numeric + categorical dataset.",
        "deliverables": [
            "Side-by-side layout via `par(mfrow = c(2, 2))` with consistent titles and axis labels",
            "Distribution inspection using `hist()` and outlier detection via `boxplot(y ~ group)`",
            "Bivariate trend visualization combining `plot()` with regression line `abline(lm(y ~ x))`",
        ],
        "starter_template": "par(mfrow = c(2, 2))\nhist(mtcars$mpg, main = 'MPG Distribution', xlab = 'MPG', col = 'steelblue')\nboxplot(mpg ~ cyl, data = mtcars, main = 'MPG by Cylinders', col = 'amber')\nplot(mtcars$wt, mtcars$mpg, main = 'Weight vs MPG', pch = 19)\nabline(lm(mpg ~ wt, data = mtcars), col = 'red', lwd = 2)\n",
        "rubric": [
            {"criterion": "Appropriate Chart Selection per Variable Type", "max_points": 30},
            {"criterion": "Axis Labels, Legends & Layout Clarity", "max_points": 30},
            {"criterion": "Outlier & Correlation Interpretation", "max_points": 25},
            {"criterion": "Clean R Graphics Code", "max_points": 15},
        ],
    },
]

R_LESSON_QUIZ_SPECS: Dict[int, QuizSpecTuple] = {
    1: (
        "What primary domain motivated the creation of the R programming language (as an open-source implementation of S)?",
        [
            "Statistical computing, data analysis, predictive modeling, and publication-grade data visualization",
            "Writing low-level BIOS firmware drivers in x86 assembly",
            "Building browser-only CSS animations",
            "Managing BIOS interrupt vector tables",
        ],
        0,
        "R Foundation: Open-source S descendant built for vectorized statistics, CRAN packages, and visualization",
        "R ships with native vectorization, statistical distributions, and rich CRAN ecosystems (`tidyverse`, `ggplot2`) tailored for data analysis.",
        "# Inspect built-in statistical summary in R\nsummary(c(12, 18, 25, 31, 40))",
    ),
    2: (
        "Which combination of strengths makes R especially attractive for data analysts and researchers?",
        [
            "Vectorized array math, 18,000+ CRAN packages (`dplyr`, `ggplot2`), cross-platform portability, and interactive RStudio workflows",
            "Mandatory manual memory `malloc`/`free` calls for every vector",
            "Zero support for CSV files or relational databases",
            "Inability to run outside Windows 98",
        ],
        0,
        "R Ecosystem Pillars: Vectorization + CRAN Packages + Reproducible Notebooks + Base/ggplot Graphics",
        "Analysts can ingest, transform, test hypotheses, and chart findings in a few concise lines of R.",
        "mean(c(10, 20, 30)); sd(c(10, 20, 30))",
    ),
    3: (
        "Why do beginners install both base R (CRAN) and RStudio Desktop together?",
        [
            "Base R supplies the language runtime and compiler/interpreter, while RStudio provides the integrated IDE (editor, console, workspace inspector, and plot viewer)",
            "RStudio works without installing R on the system",
            "Base R only renders HTML web pages",
            "RStudio replaces R with Python automatically",
        ],
        0,
        "Toolchain Split: Base R Engine (CRAN Runtime) + RStudio IDE (Editor, Console, Plots, Environment)",
        "RStudio sits on top of your installed R binary so you can write scripts, inspect variables, and view charts in one interface.",
        "# Verify active R version inside RStudio Console\nR.version.string",
    ),
    4: (
        "In R, what is the idiomatic assignment operator used to bind a value to a variable name?",
        [
            "`<-` (leftward arrow, e.g., `x <- 10`), though `=` also works at top level",
            "`:=` only inside Python strings",
            "`==` double equals for variable creation",
            "`->-` triple arrow",
        ],
        0,
        "Idiomatic Assignment: `x <- 42` binds `42` to symbol `x` in the active environment",
        "Using `<-` clearly separates variable binding from named function arguments (`mean(x, na.rm = TRUE)`).",
        "greeting <- 'Hello, R Programming!'\nprint(greeting)",
    ),
    5: (
        "In RStudio, what is the difference between executing a command in the Console vs saving it in an `.R` Script file?",
        [
            "The Console runs expressions immediately for quick exploration, whereas an `.R` script preserves reproducible multi-line workflows runnable via `Ctrl+Enter` or Source",
            "Scripts cannot contain variables or comments",
            "The Console deletes RStudio from disk after each command",
            "Only `.R` scripts support numbers",
        ],
        0,
        "RStudio Workflow: Script Editor (`.R` reproducible source) $\\xrightarrow{\\text{Ctrl+Enter}}$ Console Execution",
        "Keeping code in `.R` scripts ensures every cleaning step and chart can be re-run cleanly.",
        "# Run selected line in RStudio with Ctrl+Enter\ntotal <- 15 + 27\ncat('Total =', total, '\\n')",
    ),
    6: (
        "Which rule governs valid variable identifiers in R?",
        [
            "Names are case-sensitive, may include letters, digits, `.`, and `_`, cannot start with a digit or `_`, and must avoid reserved keywords like `TRUE` or `if`",
            "Variables must always begin with a `$` sign",
            "R variable names are case-insensitive (`Age` equals `age`)",
            "Spaces are allowed directly inside unquoted variable names",
        ],
        0,
        "Identifier Rules: Start with letter or non-digit-following `.`; case-sensitive (`score` $\\neq$ `Score`)",
        "Following clean snake_case (`student_score`) avoids accidental syntax errors or shadowing reserved words.",
        "student_score <- 92.5\nls()  # list active variables",
    ),
    7: (
        "Which are the core atomic data types returned by `class()` / `typeof()` in R?",
        [
            "`numeric` (double), `integer` (e.g., `5L`), `complex` (`2+3i`), `logical` (`TRUE`/`FALSE`), and `character` (`\"text\"`)",
            "Only `varchar` and `blob`",
            "`pointer` and `struct` only",
            "`tuple` and `dict` only",
        ],
        0,
        "Atomic Types: `numeric` (default double), `integer` (`L` suffix), `logical`, `character`, `complex`",
        "In R, plain `5` defaults to `numeric` (double precision) unless suffixed with `L` (`5L`) for explicit `integer`.",
        "x <- 10L; y <- 10.5; flag <- TRUE\nclass(x); class(y); class(flag)",
    ),
    8: (
        "What happens when you call `as.numeric(\"42.5\")` vs `as.numeric(\"abc\")` in R?",
        [
            "`\"42.5\"` converts cleanly to `42.5`, whereas non-numeric `\"abc\"` evaluates to `NA` with a coercion warning",
            "Both return `0` silently",
            "`\"abc\"` converts to ASCII sum `294`",
            "R crashes the operating system",
        ],
        0,
        "Explicit Coercion: `as.numeric()`, `as.integer()`, `as.character()`, `as.logical()` (invalid casts $\\to$ `NA`)",
        "Checking for `NA` after type conversion catches dirty string values early in data cleaning pipelines.",
        "val <- as.numeric('42.5')\nis.na(suppressWarnings(as.numeric('abc')))",
    ),
    9: (
        "In R, what does the `%/%` operator compute vs `%%`?",
        [
            "`%/%` performs integer division (quotient) while `%%` computes the remainder (modulo)",
            "`%/%` computes matrix inverse and `%%` joins strings",
            "Both perform exponential power",
            "Both are comment delimiters",
        ],
        0,
        "Arithmetic Operators: `17 %/% 5 == 3` (integer quotient), `17 %% 5 == 2` (remainder), `^` (power)",
        "Distinguishing `%/%`, `%%`, and `/` prevents subtle bugs in numeric binning and parity checks.",
        "17 %/% 5   # 3\n17 %% 5    # 2",
    ),
    10: (
        "What syntax rule must be followed for `else` in a multi-line R `if-else` block?",
        [
            "The `else` keyword must appear on the exact same line as the closing brace `}` of the `if` block (`} else {`)",
            "`else` must be placed in a separate `.R` file",
            "R uses `elif:` without braces",
            "`else` must be written in ALL CAPS (`ELSE`)",
        ],
        0,
        "R Block Rule: `if (cond) { ... } else { ... }` (closing `}` and `else` share one line at top level)",
        "At top level, R evaluates complete statements line by line, so a bare `else` on a new line triggers a syntax error.",
        "score <- 85\nif (score >= 75) {\n  grade <- 'Distinction'\n} else {\n  grade <- 'Pass'\n}",
    ),
    11: (
        "How does R's `switch(expr, ...)` statement behave when `expr` is an integer index vs a character string?",
        [
            "With an integer `k`, `switch` returns the `k`-th positional argument; with a string key, it matches the named argument directly",
            "`switch` only accepts floating-point matrices",
            "`switch` executes every branch sequentially without stopping",
            "`switch` deletes variables in the workspace",
        ],
        0,
        "Switch Dispatch: `switch(2, 'A', 'B', 'C')` $\\to$ `'B'`; `switch('mul', add=x+y, mul=x*y)`",
        "Unlike C/Java, R's `switch()` does not fall through between cases—it evaluates and returns only the matched branch.",
        "op <- 'mul'\nres <- switch(op, add = 4 + 3, mul = 4 * 3, 0)",
    ),
    12: (
        "Inside an R loop, how do `next` and `break` alter execution flow?",
        [
            "`next` skips the remainder of the current iteration and jumps to the next iteration, whereas `break` terminates the loop immediately",
            "`next` terminates RStudio while `break` restarts the loop from 1",
            "Both behave identically as no-ops",
            "`break` only works inside `switch()`",
        ],
        0,
        "Loop Control: `next` $\\equiv$ skip current step (like Python `continue`); `break` $\\equiv$ exit loop immediately",
        "Using `next` avoids deeply nested `if` blocks inside data-processing loops.",
        "for (i in 1:6) {\n  if (i == 3) next\n  if (i == 5) break\n  print(i)\n}",
    ),
    13: (
        "How does R's `for` loop iterate over a sequence such as `1:5`?",
        [
            "`for (v in 1:5)` binds `v` sequentially to each element `1, 2, 3, 4, 5` (inclusive of both endpoints)",
            "`1:5` excludes `5` and iterates `1..4`",
            "R `for` loops require C-style `(int i=0; i<5; i++)` headers",
            "`for` loops can only iterate over integers and never character vectors",
        ],
        0,
        "Inclusive Sequence Iteration: `for (item in vec)` iterates every element; `1:5` includes `5`",
        "Remember R uses 1-based inclusive ranges (`1:n`), unlike 0-based half-open ranges in Python or Java.",
        "fruits <- c('apple', 'banana', 'mango')\nfor (f in fruits) cat(f, '\\n')",
    ),
    14: (
        "What characterizes R's `repeat { ... }` loop compared to `for` and `while`?",
        [
            "`repeat` executes its body indefinitely with no header condition, so it MUST include an explicit `if (cond) break` guard to terminate",
            "`repeat` runs at most once and never repeats",
            "`repeat` checks its condition before the first iteration",
            "`repeat` disables `break` statements",
        ],
        0,
        "Post-Test Infinite Loop: `repeat { step(); if (done) break }`",
        "Always verify a reachable `break` condition inside `repeat` to avoid infinite loops.",
        "cnt <- 1\nrepeat {\n  if (cnt > 3) break\n  print(cnt)\n  cnt <- cnt + 1\n}",
    ),
    15: (
        "When is a `while (cond)` loop preferred over a `for` loop in R?",
        [
            "When the exact number of iterations is unknown beforehand and execution should continue only as long as `cond` stays `TRUE`",
            "When iterating over a fixed-length vector of column names",
            "When you want the body to run even if `cond` is initially `FALSE`",
            "Only when plotting pie charts",
        ],
        0,
        "Pre-Test Conditional Loop: `while (condition) { update_state() }`",
        "Be sure loop state progresses toward falsifying `condition` on every pass.",
        "n <- 1\nwhile (n <= 4) {\n  print(n * n)\n  n <- n + 1\n}",
    ),
    16: (
        "Which function reads interactive keyboard input from a user in R, and what data type does it return by default?",
        [
            "`readline(prompt = ...)` returns a single `character` string, which should be cast with `as.numeric()` or `as.integer()` for math",
            "`scanf()` returns a matrix",
            "`readline()` always returns a boolean factor",
            "`input()` returns a MySQL connection",
        ],
        0,
        "Interactive Input: `raw <- readline('Enter age: '); age <- as.integer(raw)`",
        "Because `readline()` always produces text, explicit conversion prevents string-arithmetic type errors.",
        "# Convert text prompt input cleanly before arithmetic\nparse_age <- function(raw_str) as.integer(raw_str)",
    ),
    17: (
        "How does an R user-defined function determine its return value?",
        [
            "It returns either the value passed to an explicit `return(val)` call or automatically returns the last evaluated expression in the function body",
            "R functions can never return any values",
            "Functions must write outputs to CSV before returning",
            "Only built-in functions can accept arguments",
        ],
        0,
        "R Function Return: `f <- function(a, b = 10) { a + b }` (explicit `return()` or last expression)",
        "Default parameter values (`b = 10`) and lazy evaluation make R functions expressive and concise.",
        "calc_area <- function(w, h = 1) {\n  return(w * h)\n}",
    ),
    18: (
        "Which category belongs to R's standard Built-In Functions?",
        [
            "Math/Stat (`abs`, `sqrt`, `mean`, `median`, `sd`), String (`toupper`, `substr`, `grep`), and Sequence (`seq`, `rep`, `sort`) functions",
            "Only HTML DOM query selectors",
            "Only CUDA GPU thread barrier intrinsics",
            "Built-in functions require manual C compilation first",
        ],
        0,
        "Base R Toolkit: `sqrt()`, `round()`, `nchar()`, `paste0()`, `mean()`, `seq()` work out of the box",
        "Leveraging built-in C-backed R functions yields cleaner and dramatically faster code than manual loops.",
        "nums <- seq(2, 10, by = 2)\nc(total = sum(nums), avg = mean(nums))",
    ),
    19: (
        "What happens if you combine different types inside a single atomic R vector `c(10, \"hello\", TRUE)`?",
        [
            "Because atomic vectors must be homogeneous, R automatically coerces all elements to the most flexible common type (`character`)",
            "R stores them as mixed integer and string pointers inside the vector",
            "R drops `\"hello\"` silently",
            "R throws a compile-time linker error",
        ],
        0,
        "Vector Homogeneity Coercion Hierarchy: `logical` $\\to$ `integer` $\\to$ `numeric` $\\to$ `character`",
        "Notice also that R vectors are 1-indexed (`v[1]` is the first element, while `v[-1]` excludes the first element!).",
        "v <- c(10, 20, 30, 40)\nv[1]     # 10 (1-based index)\nv[-1]    # 20 30 40",
    ),
    20: (
        "How does an R `list` differ from an atomic vector, and what is the difference between `lst[1]` and `lst[[1]]`?",
        [
            "A `list` can hold heterogeneous types (vectors, matrices, functions); `lst[1]` returns a sub-list of length 1, whereas `lst[[1]]` extracts the inner element itself",
            "`list` elements must all have identical length and type",
            "`lst[1]` and `lst[[1]]` always return identical objects",
            "`list` does not support named keys",
        ],
        0,
        "List Extraction: `lst[k]` $\\to$ sublist container; `lst[[k]]` or `lst$name` $\\to$ unwrapped value",
        "Mastering `[` vs `[[` avoids unexpected `list` wrapper errors when passing fields into arithmetic functions.",
        "profile <- list(name = 'Riya', scores = c(85, 92))\nprofile[['scores']]",
    ),
    21: (
        "What are handy vectorized functions (`seq`, `rep`, `sort`, `order`, `any`, `all`) designed for on R vectors?",
        [
            "Generating sequences, repeating patterns, sorting values or indices, and testing logical predicates across entire vectors in one call",
            "Deleting packages from CRAN",
            "Drawing 3D OpenGL meshes",
            "Connecting to MySQL ports",
        ],
        0,
        "Vector Utilities: `rep(x, times=3)`, `sort(x, decreasing=TRUE)`, `any(x > 90)`",
        "Vectorized utilities eliminate boilerplate loops and keep analytical scripts concise.",
        "rep(c('A', 'B'), each = 2)\nsort(c(40, 10, 30), decreasing = TRUE)",
    ),
    22: (
        "How does an R `array` generalize vectors and matrices?",
        [
            "An `array(data, dim = c(rows, cols, layers))` stores homogeneous data across 2, 3, or $k$ dimensions",
            "An `array` stores only heterogeneous JSON strings",
            "An `array` is restricted strictly to 1 dimension",
            "An `array` cannot be indexed by `[r, c, d]`",
        ],
        0,
        "N-Dimensional Homogeneous Array: `array(1:12, dim = c(2, 3, 2))` indexed by `[row, col, slice]`",
        "Arrays share the same column-major storage order as R matrices.",
        "arr <- array(1:12, dim = c(2, 3, 2))\narr[1, 2, 2]",
    ),
    23: (
        "By default in R's `matrix(data, nrow, ncol)`, in what order are elements filled unless `byrow = TRUE` is specified?",
        [
            "Column-wise (top to bottom down the first column, then the next column)",
            "Row-wise from right to left",
            "Random diagonal order",
            "Reverse alphabetical order",
        ],
        0,
        "Matrix Storage: `matrix(1:6, nrow = 2, ncol = 3)` fills column-major; pass `byrow = TRUE` for row-major",
        "Knowing column-major default prevents transposed confusion when reshaping numeric vectors into matrices.",
        "m <- matrix(1:6, nrow = 2, ncol = 3, byrow = TRUE)\nm[2, 3]",
    ),
    24: (
        "Why is `data.frame` the workhorse tabular structure in R data analysis?",
        [
            "Each column is a homogeneous vector of equal length, while different columns can hold different types (e.g., character names alongside numeric scores and logical flags)",
            "Every cell in the entire table must be a character string",
            "Columns can have wildly unequal row counts",
            "`data.frame` cannot be filtered or summarized",
        ],
        0,
        "Tabular Schema: `data.frame` = list of equal-length columns supporting mixed column types (`df$col`, `df[r, c]`)",
        "Because each column is a true vector, vectorized column operations like `df$net <- df$gross * 0.9` run effortlessly.",
        "df <- data.frame(id = 1:3, dept = c('AI', 'DS', 'R'), salary = c(90, 85, 80))\ndf[df$salary > 82, ]",
    ),
    25: (
        "What are R `factor` objects used for, and why do they matter in statistical modeling and plots?",
        [
            "Factors encode categorical variables as integer codes mapped to fixed `levels` (optionally `ordered = TRUE`), ensuring models and charts treat categories properly",
            "Factors multiply floating-point numbers by 100",
            "Factors convert CSV files into PNG images",
            "Factors replace numeric regression targets with random text",
        ],
        0,
        "Categorical Encoding: `factor(vec, levels = c('Low', 'Med', 'High'), ordered = TRUE)`",
        "Setting explicit factor levels controls category ordering in bar plots, boxplots, and regression reference baselines.",
        "tier <- factor(c('Med', 'High', 'Low'), levels = c('Low', 'Med', 'High'), ordered = TRUE)\nlevels(tier)",
    ),
    26: (
        "When loading tabular datasets with `read.csv('data.csv')`, what best practices verify the imported data frame?",
        [
            "Inspect `head(df)`, `str(df)` for column types, `summary(df)` for distributions/NAs, and verify `header = TRUE`",
            "Delete all column headers before reading",
            "Convert every numeric column into a pie chart immediately",
            "Assume zero missing values without checking",
        ],
        0,
        "CSV Ingestion Hygiene: `df <- read.csv('file.csv', stringsAsFactors = FALSE); str(df); summary(df)`",
        "Running `str()` and `summary()` immediately reveals misparsed numeric strings or unexpected `NA` counts.",
        "# Verify imported schema and missing values\ncolSums(is.na(mtcars))",
    ),
    27: (
        "In R's `dplyr` package, which five core verbs handle the vast majority of tabular data manipulation tasks?",
        [
            "`select()` (columns), `filter()` (rows), `mutate()` (new/updated columns), `arrange()` (sorting), and `summarise()` (paired with `group_by()`)",
            "`pie()`, `hist()`, `boxplot()`, `lines()`, `points()`",
            "`install.packages()`, `library()`, `setwd()`, `getwd()`, `rm()`",
            "`for()`, `while()`, `repeat()`, `next()`, `break()`",
        ],
        0,
        "dplyr Grammar: `df %>% filter(...) %>% select(...) %>% mutate(...) %>% group_by(...) %>% summarise(...)`",
        "Chaining single-purpose `dplyr` verbs with `%>%` (or native `|>`) makes complex data transformations self-documenting.",
        "# Conceptual dplyr pipeline\n# df %>% filter(score >= 75) %>% group_by(track) %>% summarise(avg = mean(score))",
    ),
    28: (
        "Which CRAN package provides fast, dependency-light `.xlsx` and `.xls` spreadsheet importing without requiring Java?",
        [
            "`readxl` (`readxl::read_excel('workbook.xlsx', sheet = 1)`)",
            "`ggplot2`",
            "`stringr`",
            "`lubridate`",
        ],
        0,
        "Excel Ingestion: `library(readxl); df <- read_excel('sales.xlsx', sheet = 'Q1')`",
        "Specifying `sheet` by name or index lets scripts pull exact tabs cleanly from multi-sheet business workbooks.",
        "# library(readxl)\n# q1_df <- read_excel('report.xlsx', sheet = 1)",
    ),
    29: (
        "What standard two-step pattern connects R to a MySQL database to query or import tables safely?",
        [
            "Open a connection via `DBI::dbConnect(RMySQL::MySQL(), ...)` -> query with `dbGetQuery(con, 'SELECT ...')` or `dbReadTable()` -> close via `dbDisconnect(con)`",
            "Open `.ibd` binary files in `read.csv()`",
            "Paste SQL tables into `readline()` prompts",
            "Leave database connections open indefinitely without credentials",
        ],
        0,
        "DBI + RMySQL Lifecycle: `con <- dbConnect(...)` $\\to$ `dbGetQuery(con, sql)` $\\to$ `dbDisconnect(con)`",
        "Using `DBI` parameterized queries and closing connections cleanly avoids connection leaks and SQL injection.",
        "# con <- DBI::dbConnect(RMySQL::MySQL(), dbname='analytics', host='localhost', user='root')\n# rows <- DBI::dbGetQuery(con, 'SELECT * FROM orders LIMIT 100')\n# DBI::dbDisconnect(con)",
    ),
    30: (
        "When creating a `pie(x, labels)` chart in base R, what do `x` and `labels` represent and when should bar charts be preferred instead?",
        [
            "`x` supplies positive category values converted into angular slices and `labels` names each slice; bar charts are preferred when comparing many categories or small differences accurately",
            "`x` must contain negative numbers only",
            "Pie charts show bivariate continuous correlation better than scatter plots",
            "`labels` defines the font size in pixels",
        ],
        0,
        "Pie Chart Call: `pie(counts, labels = paste0(names, ' ', pct, '%'), col = rainbow(length(counts)))`",
        "Adding percentages directly to slice labels makes part-to-whole pie charts readable for small category counts (3–5 slices).",
        "shares <- c(45, 30, 25)\npie(shares, labels = c('Python 45%', 'R 30%', 'Java 25%'), main = 'Cohort Share')",
    ),
    31: (
        "How does `barplot()` work in R, and what parameter flips vertical bars into horizontal bars?",
        [
            "`barplot(heights, names.arg = labels)` plots categorical magnitudes, and setting `horiz = TRUE` renders horizontal bars (ideal for long category names)",
            "`vertical = FALSE` with `pie = TRUE`",
            "`barplot()` only plots continuous kernel densities",
            "`stack = FALSE` deletes all labels",
        ],
        0,
        "Bar Chart: `barplot(vals, names.arg = cats, horiz = TRUE, beside = TRUE)`",
        "Grouped (`beside = TRUE`) and stacked matrix bar plots compare multi-series counts across categories cleanly.",
        "barplot(c(80, 95, 70), names.arg = c('SQL', 'R', 'Excel'), col = 'goldenrod', main = 'Scores')",
    ),
    32: (
        "How does a Histogram (`hist(x)`) differ fundamentally from a Bar Chart (`barplot()`)?",
        [
            "`hist(x)` bins a single *continuous* numeric variable into adjacent frequency intervals, whereas `barplot()` displays discrete *categorical* counts or values",
            "Histograms only accept text strings",
            "Bar charts automatically compute probability density curves",
            "Both are identical aliases in R",
        ],
        0,
        "Continuous Distribution: `hist(x, breaks = 10, xlab = 'Value', col = 'lightblue')`",
        "Adjusting `breaks` reveals skewness, modality, and spread across numeric measurements.",
        "hist(mtcars$mpg, breaks = 8, main = 'MPG Histogram', xlab = 'Miles/Gallon')",
    ),
    33: (
        "In base R `plot(x, y, type = ...)`, which `type` argument draws connected points for a time-series Line Graph, and how do you overlay extra lines?",
        [
            "Use `type = 'l'` (lines) or `type = 'o'` (overplotted points + lines), and add extra series onto the existing axes using `lines(x2, y2)`",
            "Use `type = 'pie'` and overlay with `hist()`",
            "Call `plot()` a second time without `lines()` to merge series automatically",
            "Use `type = 'box'`",
        ],
        0,
        "Line Graph: `plot(t, y1, type = 'o', col = 'blue'); lines(t, y2, type = 'o', col = 'red')`",
        "Because calling `plot()` creates a fresh canvas, `lines()` and `points()` are essential for multi-series comparisons.",
        "x <- 1:5; y <- c(10, 14, 13, 19, 24)\nplot(x, y, type = 'o', col = 'orange', main = 'Trend')",
    ),
    34: (
        "What relationship does a Scatter Plot (`plot(x, y)`) reveal, and how do you add a linear best-fit trendline in R?",
        [
            "It displays the joint relationship (positive, negative, non-linear correlation, or clusters) between two continuous variables; add a trendline with `abline(lm(y ~ x))`",
            "It shows category frequencies as pie wedges",
            "It plots single-variable five-number quartiles only",
            "It requires categorical string axes on both dimensions",
        ],
        0,
        "Bivariate Correlation: `plot(x, y, pch = 19); abline(lm(y ~ x), col = 'red')`",
        "Inspecting scatter plots before fitting regressions catches non-linear curves and influential outliers.",
        "plot(mtcars$wt, mtcars$mpg, pch = 19, xlab = 'Weight', ylab = 'MPG')\nabline(lm(mpg ~ wt, data = mtcars), col = 'red')",
    ),
    35: (
        "Which five summary statistics and diagnostic features does `boxplot()` display simultaneously?",
        [
            "Minimum whisker, First Quartile ($Q_1$), Median ($Q_2$), Third Quartile ($Q_3$), Maximum whisker, and plotted individual Outliers beyond $1.5 \\times IQR$",
            "Only the arithmetic mean and sample size",
            "Only cumulative pie percentages",
            "Time-series moving averages only",
        ],
        0,
        "Five-Number Summary + Outliers: Box spans $[Q_1, Q_3]$ ($IQR = Q_3 - Q_1$); points beyond $1.5 \\times IQR$ are outliers",
        "Using formula syntax `boxplot(value ~ group, data = df)` compares spread and outliers across multiple groups in one figure.",
        "boxplot(mpg ~ cyl, data = mtcars, main = 'MPG by Cylinder Count', xlab = 'Cylinders', ylab = 'MPG')",
    ),
}

R_FINAL_EXAM_ORDERS: List[int] = [
    1, 4, 6, 7, 8, 9, 10, 11, 12, 14,
    17, 19, 20, 23, 24, 25, 27, 29, 32, 35,
]


@lru_cache(maxsize=1)
def get_r_course_catalog() -> Dict[str, Any]:
    return build_course_catalog(
        course_id=R_COURSE_ID,
        course_title=R_COURSE_TITLE,
        playlist_id=R_PLAYLIST_ID,
        playlist_url=R_PLAYLIST_URL,
        instructor=R_INSTRUCTOR,
        thumbnail_url=R_THUMBNAIL_URL,
        playlist_filename="r_playlist_data.json",
        modules=R_MODULES,
        quiz_specs=R_LESSON_QUIZ_SPECS,
        id_prefix="r",
        curriculum_label="WsCube Tech R Programming Academy",
        capstone_projects=R_CAPSTONE_PROJECTS,
        concept_heading="R Syntax, Vectorization & Statistical Principle",
        takeaway_guidance="Remember R vectors are 1-indexed, atomic vectors coerce to a common type, and dplyr/base graphics thrive on vectorized operations.",
    )


def get_r_lesson_by_id(lesson_id: str) -> Optional[Dict[str, Any]]:
    return find_lesson_in_catalog(get_r_course_catalog(), lesson_id)


def get_r_quiz_bank(include_answers: bool = False) -> List[Dict[str, Any]]:
    return filter_quiz_bank_from_catalog(get_r_course_catalog(), include_answers=include_answers)


def get_r_final_exam_questions(include_answers: bool = False) -> List[Dict[str, Any]]:
    return select_exam_questions_from_catalog(
        get_r_course_catalog(),
        R_FINAL_EXAM_ORDERS,
        include_answers=include_answers,
    )
