const phases = [
  {id:1,title:"Python & programming foundations",level:"Beginner",icon:"Py",desc:"Learn to write readable Python programs and solve problems.",topics:[
    ["Getting started with Python","Install Python, run scripts, use an editor and understand the interpreter."],
    ["Syntax, variables and data types","Indentation, comments, naming, strings, integers, floats and booleans."],
    ["Input, output and type conversion","input(), print(), int(), float(), str() and f-strings."],
    ["Operators and expressions","Arithmetic, comparison, logical, assignment, membership and identity operators."],
    ["Strings","Indexing, slicing, methods, formatting, searching and immutability."],
    ["Conditions","if, elif, else, nested conditions and truthiness."],
    ["Loops","for, while, range(), break, continue and nested loops."],
    ["Collections","Lists, tuples, sets, dictionaries, methods and comprehensions."],
    ["Functions","Parameters, return values, defaults, scope, *args and **kwargs."],
    ["Modules, packages and exceptions","Imports, pip, virtual environments, try/except and file handling."],
    ["OOP foundations","Classes, objects, attributes, methods, inheritance and encapsulation."],
    ["Git and GitHub basics","Commits, branches, README files, repositories and .gitignore."]
  ]},
  {id:"dsa",title:"Data Structures & Algorithms (DSA)",level:"Intermediate",icon:"DSA",desc:"Build problem-solving skills from core data structures to advanced algorithms. Start with complexity and arrays, then progress through trees, graphs, dynamic programming, and interview patterns.",topics:[
    ["DSA roadmap, data types and abstract data types","Understand data structures vs algorithms, ADTs, operations, use cases, and how to choose a structure for a problem."],
    ["Time and space complexity","Learn input size, operation counting, best/average/worst case, Big O, Big Omega, Big Theta, auxiliary space, recursion-stack space, and amortized analysis."],
    ["Python tools for DSA","Practise lists, tuples, dictionaries and sets, plus collections.deque, Counter, defaultdict, heapq, bisect, sorting keys, and custom implementations."],
    ["Arrays and dynamic arrays","Learn traversal, insertion/deletion costs, update/search, reverse, rotate, remove duplicates, maximum/minimum, subarrays, and in-place operations."],
    ["Strings and character processing","Practise character counts, anagrams, palindrome checks, normalization, substrings, immutable strings, and efficient concatenation."],
    ["Matrices and grid problems","Represent 2D arrays, traverse rows/columns/diagonals, transpose/rotate matrices, search sorted matrices, and explore grid neighbours."],
    ["Prefix sums and difference arrays","Build prefix sums, range-sum queries, prefix frequency counts, 2D prefix sums, and difference arrays for range updates."],
    ["Two pointers and sliding window","Recognize opposite-direction and same-direction pointers, fixed/variable windows, pair-sum patterns, longest/shortest valid substring, and window frequency maps."],
    ["Searching algorithms","Implement linear and binary search, first/last occurrence, lower/upper bounds, search in rotated arrays, and binary search on an answer space."],
    ["Sorting algorithms","Understand bubble, selection, insertion, merge, quick and heap sort; learn stability, in-place sorting, comparison lower bounds, counting sort, radix sort, and bucket-sort concepts."],
    ["Hashing and hash tables","Use dictionaries and sets for lookup, frequency maps, duplicate detection, pair-sum problems, and understand hashing, collisions, and average-case costs."],
    ["Linked lists","Implement singly, doubly and circular linked lists; insert/delete/search, reverse links, find the middle, merge sorted lists, and detect/remove cycles."],
    ["Stacks and monotonic stacks","Implement a stack, balance brackets, evaluate expressions, understand call stacks, and solve next-greater-element, histogram, and monotonic-stack patterns."],
    ["Queues, deques and monotonic queues","Implement queues and circular queues, use deque, understand BFS queues, and solve sliding-window maximum and queue simulation problems."],
    ["Recursion and recurrence relations","Define base/recursive cases, trace the call stack, analyse recursive time/space, understand recurrence trees, and introduce the Master Theorem."],
    ["Backtracking and search-space pruning","Generate subsets, permutations and combinations; solve maze/path, N-Queens and constraint problems; use choose-explore-unchoose and pruning."],
    ["Binary trees and traversals","Learn tree terminology, height/depth, recursive and iterative preorder/inorder/postorder, level-order BFS, node counts, height, diameter, and balanced-tree checks."],
    ["Binary search trees and balanced trees","Implement search, insert and delete in a BST; validate BST properties and understand AVL trees, red-black trees, rotations, and trade-offs conceptually."],
    ["Heaps and priority queues","Understand min/max heaps, heapify, push/pop, heap sort, top-K elements, kth largest/smallest, merge-K lists, and Python heapq."],
    ["Tries and prefix search","Implement a prefix tree for insert/search/prefix queries, word dictionaries, autocomplete, and understand time/space trade-offs."],
    ["Graph foundations and traversals","Model directed/undirected and weighted graphs using adjacency lists/matrices; implement BFS, DFS, connected components, visited tracking, and cycle detection."],
    ["Graph algorithms","Study topological sorting, unweighted shortest paths, Dijkstra, Bellman-Ford, Floyd-Warshall, minimum spanning trees with Prim/Kruskal, union-find, and strongly connected components."],
    ["Disjoint Set Union (Union-Find)","Implement make/find/union, path compression and union by size/rank; use DSU for connectivity queries, cycle detection, and Kruskal's algorithm."],
    ["Greedy algorithms","Learn local-choice reasoning, interval scheduling, activity selection, merge intervals, job scheduling concepts, Huffman coding, and how to prove or test greedy choices."],
    ["Dynamic programming foundations","Recognize overlapping subproblems and optimal substructure; define states/transitions/base cases; implement memoization and tabulation; compare space/time complexity."],
    ["Dynamic programming patterns","Practise Fibonacci/stairs, coin change, knapsack, grid paths, LIS, LCS, edit distance, subset sum, partitioning, tree DP, and an introduction to bitmask DP."],
    ["Bit manipulation","Use bitwise AND/OR/XOR/NOT/shifts, masks, set/clear/test/toggle bits, count set bits, XOR tricks, and power-of-two checks."],
    ["Math and number-theory algorithms","Practise GCD/LCM and Euclid's algorithm, prime tests, Sieve of Eratosthenes, divisors, modular arithmetic, fast exponentiation, and basic combinatorics."],
    ["String matching algorithms","Compare naive matching, KMP prefix-function/LPS, Rabin-Karp rolling hash, and Z algorithm; understand when exact pattern matching is useful."],
    ["Range-query data structures","Learn when to use prefix sums, sparse tables, Fenwick/Binary Indexed Trees, segment trees, point updates, range queries, and lazy propagation concepts."],
    ["Intervals, sweep line and coordinate compression","Merge and insert intervals, process events in order, use sweep-line thinking, compress large values, and understand overlap/counting problems."],
    ["Divide and conquer and selection","Break problems into subproblems; study merge sort, quicksort partitioning, quickselect, binary search, and combine results correctly."],
    ["Advanced and optional algorithm techniques","Get an overview of randomized algorithms, branch and bound, offline queries, computational geometry basics, and how to decide whether advanced methods are needed."],
    ["Problem-solving patterns and interview practice","Read constraints, choose a brute-force baseline, identify patterns, test edge cases, prove correctness, explain complexity, and practise easy-to-medium problems consistently."],
    ["Implement, test and compare solutions","Implement core structures yourself, compare custom implementations with Python built-ins, write unit tests, benchmark representative inputs, and document trade-offs." ]
  ]},
  {id:2,title:"Mathematics, statistics & problem solving",level:"Beginner",icon:"∑",desc:"Build the maths intuition needed to understand ML models.",topics:[
    ["Algebra and functions","Equations, functions, exponents, logarithms and graphs."],
    ["Linear algebra","Vectors, matrices, dot products, matrix multiplication and norms."],
    ["Calculus essentials","Derivatives, gradients, chain rule and the idea of optimization."],
    ["Descriptive statistics","Mean, median, mode, variance, standard deviation and percentiles."],
    ["Probability","Events, conditional probability, Bayes' theorem and common distributions."],
    ["Sampling and inference","Samples, populations, confidence intervals and hypothesis tests."],
    ["Correlation and experiments","Correlation vs causation, confounding, A/B testing and p-values."],
    ["Algorithmic thinking","Big-O intuition, searching, sorting and problem decomposition."]
  ]},
  {id:3,title:"Data analysis with Python",level:"Beginner",icon:"▥",desc:"Load, clean, explore and communicate insights from data.",topics:[
    ["NumPy","Arrays, shapes, indexing, vectorization, broadcasting and random numbers."],
    ["Pandas essentials","Series, DataFrames, reading CSV/Excel and inspecting data."],
    ["Data cleaning","Missing values, duplicates, types, outliers and inconsistent categories."],
    ["Grouping and joins","groupby, aggregation, merge, concat, pivot tables and sorting."],
    ["Exploratory data analysis","Ask questions, summarize distributions and spot relationships."],
    ["Visualization","Matplotlib, Seaborn, chart selection, labels and readable plots."],
    ["SQL for analytics","SELECT, filtering, joins, aggregation, subqueries and window functions."],
    ["Notebook workflow","Jupyter/Colab, reproducibility, documentation and environment setup."]
  ]},
  {id:4,title:"Machine learning fundamentals",level:"Intermediate",icon:"ML",desc:"Train, evaluate and improve models on real datasets.",topics:[
    ["ML workflow and problem framing","Define target, features, baseline, data leakage and success metric."],
    ["Data splitting and preprocessing","Train/validation/test sets, scaling, encoding and pipelines."],
    ["Regression","Linear regression, regularization, MAE, MSE, RMSE and R²."],
    ["Classification","Logistic regression, k-NN, decision trees and support vector machines."],
    ["Model evaluation","Confusion matrix, precision, recall, F1, ROC-AUC and threshold choice."],
    ["Ensemble methods","Random forests, gradient boosting, XGBoost/LightGBM concepts."],
    ["Unsupervised learning","K-means, hierarchical clustering, PCA and anomaly detection."],
    ["Feature engineering","Feature selection, transformations, encoding and domain knowledge."],
    ["Cross-validation and tuning","k-fold validation, grid/random search and overfitting control."],
    ["Imbalanced data and fairness","Class weights, resampling, bias, fairness and responsible use."],
    ["Scikit-learn pipelines","Compose preprocessing and estimators; persist models safely."]
  ]},
  {id:5,title:"Deep learning & neural networks",level:"Intermediate",icon:"◉",desc:"Understand neural networks and train them using modern frameworks.",topics:[
    ["Neural network basics","Neurons, layers, activations, weights, biases and loss functions."],
    ["Backpropagation and optimization","Gradients, gradient descent, SGD, Adam and learning rates."],
    ["PyTorch or TensorFlow","Tensors, datasets, data loaders, training loops and checkpoints."],
    ["Training practice","Batch size, epochs, initialization, regularization and early stopping."],
    ["Convolutional neural networks","Convolutions, pooling, image classification and augmentation."],
    ["Sequence models","RNNs, LSTMs and their limitations."],
    ["Transformers foundations","Attention, embeddings, positional information and encoder/decoder ideas."],
    ["Experiment tracking","Track configurations, metrics, random seeds and model versions."]
  ]},
  {id:6,title:"Specializations: NLP & computer vision",level:"Advanced",icon:"✳",desc:"Choose a domain and build deeper practical skills.",topics:[
    ["Natural language processing","Tokenization, normalization, n-grams and text classification."],
    ["Embeddings and semantic similarity","Represent text numerically and compare semantic meaning."],
    ["Transfer learning","Fine-tune pretrained models and evaluate domain performance."],
    ["Computer vision pipelines","Image preprocessing, augmentation, detection and segmentation concepts."],
    ["Object detection","Understand bounding boxes, IoU, precision/recall and common model families."],
    ["Evaluation and deployment risks","Data shift, privacy, error analysis and human review."]
  ]},
  {id:7,title:"Generative AI, LLMs & RAG",level:"Advanced",icon:"✧",desc:"Build grounded applications using language models and retrieval.",topics:[
    ["Generative AI foundations","Tokens, context windows, inference, temperature and model limitations."],
    ["Prompt design and evaluation","Clear instructions, examples, structured outputs and test cases."],
    ["Using model APIs","Authentication, rate limits, cost awareness, error handling and secret management."],
    ["Embeddings and vector search","Chunking, embedding models, similarity search and metadata filters."],
    ["Retrieval-augmented generation","Ingestion, retrieval, grounded generation, citations and evaluation."],
    ["Agents and tool use","Tool calling, state, permissions, bounded loops and human approval."],
    ["Fine-tuning overview","When to prompt, use RAG or fine-tune; dataset quality and evaluation."],
    ["Safety and responsible AI","Prompt injection, privacy, hallucinations, bias and safeguards."]
  ]},
  {id:8,title:"Deployment, MLOps & production",level:"Advanced",icon:"↗",desc:"Turn experiments into reliable, maintainable applications.",topics:[
    ["Build an API","FastAPI/Flask basics, request validation and prediction endpoints."],
    ["Build a user interface","Streamlit or a frontend that calls a backend API."],
    ["Model serving","Load artifacts, version models, handle latency and test endpoints."],
    ["Docker and environments","Dependencies, containers, configuration and reproducible builds."],
    ["CI/CD and testing","Unit tests, data validation, automated checks and release workflows."],
    ["Monitoring and drift","Track latency, errors, data drift and model quality over time."],
    ["Cloud fundamentals","Storage, compute, permissions, deployment and cost controls."],
    ["Security and governance","Secrets, access control, licensing, documentation and auditability."]
  ]},
  {id:9,title:"Capstone, portfolio & interview preparation",level:"Advanced",icon:"★",desc:"Demonstrate end-to-end skills with well-documented projects.",topics:[
    ["Define a capstone problem","Identify users, constraints, target metric and baseline."],
    ["Build a reproducible pipeline","Data version, preprocessing, training, evaluation and artifact saving."],
    ["Create a usable demo","API or UI, input validation, error states and accessible design."],
    ["Write project documentation","README, architecture, setup, limitations, dataset source and screenshots."],
    ["Portfolio polish","Pin strongest repositories, add clear summaries and meaningful commits."],
    ["Interview preparation","Python, SQL, statistics, ML fundamentals and project explanations."],
    ["Responsible release","Check data rights, privacy, security, limitations and deployment cost."]
  ]}
];

const dailyPrograms = [
  {
    "day": 1,
    "title": "Python Basics & Variables",
    "topics": "Introduction, getting started, syntax, comments, print(), variables and simple assignments",
    "lessonUrl": "https://www.w3schools.com/python/python_variables.asp",
    "lessonLabel": "Open W3Schools: Python Variables ↗",
    "tasks": [
      {
        "id": "d1p1",
        "file": "day1_program1.py",
        "title": "Hello Python",
        "desc": "Write your first program and display several lines of output.",
        "steps": [
          "Create a file named day1_program1.py.",
          "Use print() to display a welcome message for your Python learning journey.",
          "Print a second line that names one reason you want to learn Python.",
          "Add a comment above the code explaining what the program does.",
          "Run the file and check that every line appears in the right order."
        ]
      },
      {
        "id": "d1p2",
        "file": "day1_program2.py",
        "title": "Personal introduction",
        "desc": "Display a small introduction using variables and print().",
        "steps": [
          "Create day1_program2.py.",
          "Create variables for your name, college/course, and learning goal. Use valid Python variable names.",
          "Use print() to display each value with a clear label.",
          "Add a comment that explains the purpose of your variables.",
          "Change one value and run the program again to see how the output changes."
        ]
      },
      {
        "id": "d1p3",
        "file": "day1_program3.py",
        "title": "Multiple assignment challenge",
        "desc": "Store a student profile, assign several values, and practise valid variable names.",
        "steps": [
          "Create day1_program3.py.",
          "Create separate variables for a student name, branch, semester, and daily study minutes. Use descriptive names without spaces.",
          "Assign two or three related values in one multiple-assignment statement, and print them with clear labels.",
          "Swap the values of two variables using multiple assignment and print the values before and after the swap.",
          "Add a comment that lists examples of invalid variable names (such as names containing spaces or starting with a digit); keep these examples as comments, because invalid names would cause a syntax error."
        ]
      }
    ]
  },
  {
    "day": 2,
    "title": "Data Types, Numbers & Casting",
    "topics": "type(), str/int/float/bool, numeric operations, input()",
    "lessonUrl": "https://www.w3schools.com/python/python_datatypes.asp",
    "lessonLabel": "Open matching W3Schools lesson ↗",
    "tasks": [
      {
        "id": "d2p1",
        "file": "day2_program1.py",
        "title": "Data type inspector",
        "desc": "Ask for values and inspect their types.",
        "steps": [
          "Create day3_program1.py.",
          "Create one example each of a string, integer, float, and Boolean value.",
          "Use type() to display the type of each value.",
          "Ask the user to enter a number, then convert it to an integer or float.",
          "Print both the converted value and its type."
        ]
      },
      {
        "id": "d2p2",
        "file": "day2_program2.py",
        "title": "Temperature converter",
        "desc": "Convert Celsius to Fahrenheit.",
        "steps": [
          "Create day3_program2.py.",
          "Ask the user for a Celsius temperature and convert the input to float.",
          "Use the Celsius-to-Fahrenheit formula: multiply by 9/5, then add 32.",
          "Display both temperatures with readable labels and rounded output.",
          "Test with 0, 25, and a negative temperature."
        ]
      },
      {
        "id": "d2p3",
        "file": "day2_program3.py",
        "title": "Simple number calculator",
        "desc": "Read two numbers and calculate basic results.",
        "steps": [
          "Create day3_program3.py.",
          "Ask for two numeric inputs and convert them to float.",
          "Calculate sum, difference, product, and quotient.",
          "Check whether the second number is zero before dividing.",
          "Display each result and test with both whole numbers and decimals."
        ]
      }
    ]
  },
  {
    "day": 3,
    "title": "Python Strings",
    "topics": "Quotes, indexing, slicing, len(), methods, membership, escaping",
    "lessonUrl": "https://www.w3schools.com/python/python_strings.asp",
    "lessonLabel": "Open matching W3Schools lesson ↗",
    "tasks": [
      {
        "id": "d3p1",
        "file": "day3_program1.py",
        "title": "String analyzer",
        "desc": "Inspect the length, case, first character, and reversed text.",
        "steps": [
          "Create day4_program1.py.",
          "Ask the user to type a sentence and store it in a string variable.",
          "Display its length, uppercase version, and lowercase version.",
          "Check that the string is not empty before displaying its first and last characters.",
          "Reverse the string using slicing and test with a one-character input too."
        ]
      },
      {
        "id": "d3p2",
        "file": "day3_program2.py",
        "title": "Name formatter",
        "desc": "Clean up and format a person's name.",
        "steps": [
          "Create day4_program2.py.",
          "Ask for a full name; intentionally test by entering extra spaces around it.",
          "Remove leading and trailing whitespace using strip().",
          "Use title() to display the name in title case.",
          "Display the name length and test whether a chosen substring is present using in."
        ]
      },
      {
        "id": "d3p3",
        "file": "day3_program3.py",
        "title": "Palindrome checker",
        "desc": "Check whether a word reads the same forward and backward.",
        "steps": [
          "Create day4_program3.py.",
          "Ask the user for one word and normalize it with strip() and lower().",
          "Create a reversed version with slicing, but do not use a built-in palindrome checker.",
          "Compare the normalized word with its reversed version using ==.",
          "Display a clear result and test words such as level, python, and Madam."
        ]
      }
    ]
  },
  {
    "day": 4,
    "title": "Booleans & Operators",
    "topics": "True/False, bool(), arithmetic, comparison, logical, membership, identity",
    "lessonUrl": "https://www.w3schools.com/python/python_operators.asp",
    "lessonLabel": "Open matching W3Schools lesson ↗",
    "tasks": [
      {
        "id": "d4p1",
        "file": "day4_program1.py",
        "title": "Operator calculator",
        "desc": "Practise the main arithmetic operators with two numbers.",
        "steps": [
          "Create day5_program1.py.",
          "Ask for two integers and convert the inputs.",
          "Calculate addition, subtraction, multiplication, remainder, exponent, and floor division.",
          "Use a zero check before remainder or division operations that need a non-zero second number.",
          "Display the results and predict each answer before running the code."
        ]
      },
      {
        "id": "d4p2",
        "file": "day4_program2.py",
        "title": "Age requirement checker",
        "desc": "Check two different age conditions.",
        "steps": [
          "Create day5_program2.py.",
          "Ask for an age and convert it to int.",
          "Use a comparison to check whether the person is 18 or older.",
          "Use and to check whether the age is between 18 and 60 inclusive.",
          "Print each result separately and test ages 15, 18, 60, and 65."
        ]
      },
      {
        "id": "d4p3",
        "file": "day4_program3.py",
        "title": "Student pass checker",
        "desc": "Pass only when all three subject marks meet the minimum.",
        "steps": [
          "Create day5_program3.py.",
          "Ask for marks in three subjects and convert them to integers.",
          "Calculate and display total and average.",
          "Compare each mark against 35 and combine all three comparisons with and.",
          "Use if-else to print PASS or FAIL; test a case where one subject mark is below 35."
        ]
      }
    ]
  },
  {
    "day": 5,
    "title": "if, elif, else & match",
    "topics": "Conditional logic, nested conditions, shorthand conditions, match-case",
    "lessonUrl": "https://www.w3schools.com/python/python_conditions.asp",
    "lessonLabel": "Open matching W3Schools lesson ↗",
    "tasks": [
      {
        "id": "d5p1",
        "file": "day5_program1.py",
        "title": "Grade calculator",
        "desc": "Convert marks into a grade using multiple conditions.",
        "steps": [
          "Create day6_program1.py.",
          "Ask for a mark from 0 to 100 and convert it to int.",
          "Use if/elif/else ranges to assign grades such as A, B, C, or Needs Improvement.",
          "Handle marks below 0 or above 100 as invalid input.",
          "Test values near every grade boundary."
        ]
      },
      {
        "id": "d5p2",
        "file": "day5_program2.py",
        "title": "Largest of three numbers",
        "desc": "Find the largest of three user-entered values.",
        "steps": [
          "Create day6_program2.py.",
          "Ask for three numbers and convert them to float.",
          "Use if/elif/else comparisons to identify the largest value.",
          "Consider what should happen if two or all three numbers are equal.",
          "Print the largest number and test positive, negative, and equal inputs."
        ]
      },
      {
        "id": "d5p3",
        "file": "day5_program3.py",
        "title": "Simple menu using match",
        "desc": "Display a result based on a menu choice.",
        "steps": [
          "Create day6_program3.py.",
          "Display a menu with three choices such as greeting, help, and exit.",
          "Ask the user for a choice as a string or integer.",
          "Use match/case if your Python version supports it; include a default case for an unknown choice.",
          "Run the program for each option and for an invalid option."
        ]
      }
    ]
  },
  {
    "day": 6,
    "title": "while Loops",
    "topics": "while, break, continue, loop conditions",
    "lessonUrl": "https://www.w3schools.com/python/python_while_loops.asp",
    "lessonLabel": "Open matching W3Schools lesson ↗",
    "tasks": [
      {
        "id": "d6p1",
        "file": "day6_program1.py",
        "title": "Countdown timer",
        "desc": "Print a countdown to zero.",
        "steps": [
          "Create day7_program1.py.",
          "Ask the user for a starting integer.",
          "Use a while loop that repeats while the number is greater than or equal to zero.",
          "Print the current number and decrease it each time through the loop.",
          "Test with 5 and 0, and make sure the loop ends."
        ]
      },
      {
        "id": "d6p2",
        "file": "day6_program2.py",
        "title": "Number guessing loop",
        "desc": "Let the user guess a fixed secret number.",
        "steps": [
          "Create day7_program2.py.",
          "Choose a secret integer and initialize a guess variable so the loop can start.",
          "Use while to keep asking for guesses until the number is correct.",
          "Tell the user whether each guess is too low or too high.",
          "Count the attempts and print the count when the correct number is guessed."
        ]
      },
      {
        "id": "d6p3",
        "file": "day6_program3.py",
        "title": "Menu-driven calculator",
        "desc": "Repeat a small calculator menu until the user chooses to exit.",
        "steps": [
          "Create day7_program3.py.",
          "Display a menu inside a while loop with options for add, subtract, and exit.",
          "Read the choice and request numbers when an arithmetic option is selected.",
          "Use break to leave the loop when the exit option is chosen.",
          "Test every menu choice and make sure invalid choices do not crash the program."
        ]
      }
    ]
  },
  {
    "day": 7,
    "title": "for Loops & range()",
    "topics": "for, range(), looping through strings, break and continue",
    "lessonUrl": "https://www.w3schools.com/python/python_for_loops.asp",
    "lessonLabel": "Open matching W3Schools lesson ↗",
    "tasks": [
      {
        "id": "d7p1",
        "file": "day7_program1.py",
        "title": "Multiplication table",
        "desc": "Print the multiplication table of a chosen number.",
        "steps": [
          "Create day8_program1.py.",
          "Ask for a number and convert it to int.",
          "Use a for loop with range() to produce multipliers from 1 to 10.",
          "Calculate and print each multiplication line.",
          "Check that your range includes 10 by choosing the correct stop value."
        ]
      },
      {
        "id": "d7p2",
        "file": "day7_program2.py",
        "title": "Sum from 1 to N",
        "desc": "Calculate the sum of a sequence of integers.",
        "steps": [
          "Create day8_program2.py.",
          "Ask for a positive integer N.",
          "Start a total variable at zero.",
          "Use for and range() to visit every integer from 1 through N and add it to total.",
          "Print the result and test small values such as 1, 5, and 10."
        ]
      },
      {
        "id": "d7p3",
        "file": "day7_program3.py",
        "title": "Vowel counter",
        "desc": "Count vowels in a user-entered sentence using a loop.",
        "steps": [
          "Create day8_program3.py.",
          "Ask the user for a sentence and convert it to lowercase.",
          "Create a variable to store the vowel count.",
          "Loop through every character and increase the count when it is one of a, e, i, o, or u.",
          "Print the count and test uppercase and lowercase inputs."
        ]
      }
    ]
  },
  {
    "day": 8,
    "title": "Lists: Create, Access & Update",
    "topics": "List creation, indexes, negative indexes, slices, updates",
    "lessonUrl": "https://www.w3schools.com/python/python_lists.asp",
    "lessonLabel": "Open matching W3Schools lesson ↗",
    "tasks": [
      {
        "id": "d8p1",
        "file": "day8_program1.py",
        "title": "Subject list",
        "desc": "Create and display a list of subjects.",
        "steps": [
          "Create day9_program1.py.",
          "Create a list containing at least five subject names.",
          "Print the full list and access its first, third, and last elements using indexes.",
          "Print a slice containing the middle subjects.",
          "Test a negative index and explain which item it returns."
        ]
      },
      {
        "id": "d8p2",
        "file": "day8_program2.py",
        "title": "Shopping basket editor",
        "desc": "Add and update items in a shopping list.",
        "steps": [
          "Create day9_program2.py.",
          "Create a list of three grocery items.",
          "Display one item by index and change one item to a different product.",
          "Add one more item by assigning to a new index or by using a list method you have learned.",
          "Print the final basket and check the length of the list."
        ]
      },
      {
        "id": "d8p3",
        "file": "day8_program3.py",
        "title": "Marks summary",
        "desc": "Find the minimum, maximum, and total of marks in a list.",
        "steps": [
          "Create day9_program3.py.",
          "Create a list of numeric marks.",
          "Use max() and min() to get the highest and lowest marks.",
          "Use sum() and len() to calculate the total and average.",
          "Print the summary and test a list containing only one mark."
        ]
      }
    ]
  },
  {
    "day": 9,
    "title": "List Methods & Comprehensions",
    "topics": "append, insert, remove, pop, sort, copy, list comprehension",
    "lessonUrl": "https://www.w3schools.com/python/python_lists_methods.asp",
    "lessonLabel": "Open matching W3Schools lesson ↗",
    "tasks": [
      {
        "id": "d9p1",
        "file": "day9_program1.py",
        "title": "To-do list manager",
        "desc": "Add, remove, and sort tasks in a list.",
        "steps": [
          "Create day10_program1.py.",
          "Start with a list of three tasks.",
          "Append a new task and insert another task at a chosen position.",
          "Remove one task using remove() or pop(), then sort the remaining tasks alphabetically.",
          "Print the list after each important change."
        ]
      },
      {
        "id": "d9p2",
        "file": "day9_program2.py",
        "title": "Filter passing marks",
        "desc": "Create a new list containing only passing marks.",
        "steps": [
          "Create day10_program2.py.",
          "Prepare a list of marks with both passing and failing values.",
          "Use a list comprehension to create a new list containing marks greater than or equal to 35.",
          "Display the original and filtered lists.",
          "Count how many students passed using len() on the filtered list."
        ]
      },
      {
        "id": "d9p3",
        "file": "day9_program3.py",
        "title": "Squares list",
        "desc": "Create squares of numbers using a list comprehension.",
        "steps": [
          "Create day10_program3.py.",
          "Use range() to represent integers from 1 through 10.",
          "Use a list comprehension to calculate the square of each number.",
          "Create a second comprehension that keeps only even squares or squares of even numbers.",
          "Print both lists and explain the expression before the for keyword."
        ]
      }
    ]
  },
  {
    "day": 10,
    "title": "Tuples",
    "topics": "Tuple creation, indexing, slicing, unpacking, tuple methods",
    "lessonUrl": "https://www.w3schools.com/python/python_tuples.asp",
    "lessonLabel": "Open matching W3Schools lesson ↗",
    "tasks": [
      {
        "id": "d10p1",
        "file": "day10_program1.py",
        "title": "Coordinate viewer",
        "desc": "Store and display a coordinate as a tuple.",
        "steps": [
          "Create day11_program1.py.",
          "Create a tuple containing x and y coordinates.",
          "Print the tuple and display each coordinate by index.",
          "Unpack the tuple into two named variables and print them.",
          "Try changing an item and observe the error; explain why tuples cannot be modified."
        ]
      },
      {
        "id": "d10p2",
        "file": "day10_program2.py",
        "title": "Student record tuple",
        "desc": "Represent a fixed student record using a tuple.",
        "steps": [
          "Create day11_program2.py.",
          "Create a tuple with a student's name, roll number, and course.",
          "Unpack the tuple into clearly named variables.",
          "Print a formatted student record.",
          "Create a new tuple with an updated course rather than changing the old tuple."
        ]
      },
      {
        "id": "d10p3",
        "file": "day10_program3.py",
        "title": "Tuple search",
        "desc": "Count repeated values and search for a value in a tuple.",
        "steps": [
          "Create day11_program3.py.",
          "Create a tuple with repeated numbers or words.",
          "Ask the user which value they want to search for.",
          "Use in to check membership and count() to count occurrences where possible.",
          "Print both results and test a value that does not occur."
        ]
      }
    ]
  },
  {
    "day": 11,
    "title": "Sets & Set Operations",
    "topics": "Unique values, add/remove, union, intersection, difference",
    "lessonUrl": "https://www.w3schools.com/python/python_sets.asp",
    "lessonLabel": "Open matching W3Schools lesson ↗",
    "tasks": [
      {
        "id": "d11p1",
        "file": "day11_program1.py",
        "title": "Remove duplicate marks",
        "desc": "Find unique values from a list.",
        "steps": [
          "Create day12_program1.py.",
          "Create a list of numbers with repeated values.",
          "Convert the list into a set to remove duplicates.",
          "Display the original list and the unique values.",
          "Convert the set back to a list if you need a list output; do not rely on set order."
        ]
      },
      {
        "id": "d11p2",
        "file": "day11_program2.py",
        "title": "Common interests",
        "desc": "Find common items between two groups.",
        "steps": [
          "Create day12_program2.py.",
          "Create two sets representing interests of two friends.",
          "Use intersection to find shared interests.",
          "Use union to find all distinct interests and difference to find interests only in the first set.",
          "Print each result with a clear label."
        ]
      },
      {
        "id": "d11p3",
        "file": "day11_program3.py",
        "title": "Course enrollment set",
        "desc": "Update a set of enrolled courses.",
        "steps": [
          "Create day12_program3.py.",
          "Create a set of course codes.",
          "Add a course and safely remove another course using discard().",
          "Check whether a course is present using in.",
          "Display the final set and explain why duplicate course codes do not appear."
        ]
      }
    ]
  },
  {
    "day": 12,
    "title": "Dictionaries",
    "topics": "Key-value pairs, access, update, loop, methods",
    "lessonUrl": "https://www.w3schools.com/python/python_dictionaries.asp",
    "lessonLabel": "Open matching W3Schools lesson ↗",
    "tasks": [
      {
        "id": "d12p1",
        "file": "day12_program1.py",
        "title": "Student profile dictionary",
        "desc": "Store a student's details in a dictionary.",
        "steps": [
          "Create day13_program1.py.",
          "Create a dictionary with name, branch, semester, and CGPA keys.",
          "Read and print values using their keys.",
          "Update one value and add a new key such as email or graduation year.",
          "Loop through the dictionary with items() and print every key and value."
        ]
      },
      {
        "id": "d12p2",
        "file": "day12_program2.py",
        "title": "Product inventory",
        "desc": "Track product prices and stock quantities.",
        "steps": [
          "Create day13_program2.py.",
          "Create a dictionary where each product name maps to a stock quantity.",
          "Ask for a product name and check whether it exists in the dictionary.",
          "If it exists, display the quantity; otherwise, print a not-found message.",
          "Update one product's stock and print the dictionary after the change."
        ]
      },
      {
        "id": "d12p3",
        "file": "day12_program3.py",
        "title": "Word frequency counter",
        "desc": "Count how often each word appears in a sentence.",
        "steps": [
          "Create day13_program3.py.",
          "Ask the user to enter a sentence, lowercase it, and split it into words.",
          "Start with an empty dictionary for word counts.",
          "Loop over the words and increment the count for each word, creating a key when it first appears.",
          "Print the word counts and test a sentence with repeated words."
        ]
      }
    ]
  },
  {
    "day": 13,
    "title": "Functions: def, Parameters & return",
    "topics": "Defining functions, calling functions, arguments, return values",
    "lessonUrl": "https://www.w3schools.com/python/python_functions.asp",
    "lessonLabel": "Open matching W3Schools lesson ↗",
    "tasks": [
      {
        "id": "d13p1",
        "file": "day13_program1.py",
        "title": "Reusable greeting function",
        "desc": "Write a function that greets a user by name.",
        "steps": [
          "Create day14_program1.py.",
          "Define a function that accepts a name parameter.",
          "Make the function return a greeting string rather than printing inside the function.",
          "Ask for a name, call the function, and print the returned result.",
          "Call the same function with two different names to prove it is reusable."
        ]
      },
      {
        "id": "d13p2",
        "file": "day13_program2.py",
        "title": "Calculator functions",
        "desc": "Separate calculator operations into functions.",
        "steps": [
          "Create day14_program2.py.",
          "Define separate functions for addition, subtraction, and multiplication.",
          "Give each function two parameters and return its calculated result.",
          "Ask for two numbers and call each function with those values.",
          "Print the returned answers and check each function with another test case."
        ]
      },
      {
        "id": "d13p3",
        "file": "day13_program3.py",
        "title": "Marks average function",
        "desc": "Calculate a student's average using a function.",
        "steps": [
          "Create day14_program3.py.",
          "Define a function that accepts a collection of marks.",
          "Inside the function, calculate the average from the total and count; handle an empty collection sensibly.",
          "Return the average to the calling code.",
          "Call the function for two different mark lists and display the results."
        ]
      }
    ]
  },
  {
    "day": 14,
    "title": "Function Arguments, lambda & Recursion",
    "topics": "Default/keyword arguments, *args, lambda, recursion",
    "lessonUrl": "https://www.w3schools.com/python/python_lambda.asp",
    "lessonLabel": "Open matching W3Schools lesson ↗",
    "tasks": [
      {
        "id": "d14p1",
        "file": "day14_program1.py",
        "title": "Bill calculator with default argument",
        "desc": "Use a default discount rate in a function.",
        "steps": [
          "Create day15_program1.py.",
          "Define a function that accepts price and a discount parameter with a default value.",
          "Calculate the discounted price and return it.",
          "Call the function once using the default discount and once with a custom discount.",
          "Print the outputs and explain when default arguments are useful."
        ]
      },
      {
        "id": "d14p2",
        "file": "day14_program2.py",
        "title": "Flexible total with *args",
        "desc": "Create a function that accepts any number of scores.",
        "steps": [
          "Create day15_program2.py.",
          "Define a function with *args so it receives multiple numeric values.",
          "Calculate the total of the received values and return it.",
          "Call the function with three values and then with five values.",
          "Print the totals and try calling the function with no values."
        ]
      },
      {
        "id": "d14p3",
        "file": "day14_program3.py",
        "title": "Lambda and factorial practice",
        "desc": "Use a lambda expression and a recursive function.",
        "steps": [
          "Create day15_program3.py.",
          "Create a small lambda function that doubles a number and call it.",
          "Define a factorial function that calls itself with a smaller number.",
          "Set a base case so the recursion stops; decide how to handle negative input.",
          "Test values 0, 1, 5, and a negative number."
        ]
      }
    ]
  },
  {
    "day": 15,
    "title": "Arrays & Sequence Operations",
    "topics": "array module, indexing, looping, sorting and built-ins",
    "lessonUrl": "https://www.w3schools.com/python/python_arrays.asp",
    "lessonLabel": "Open matching W3Schools lesson ↗",
    "tasks": [
      {
        "id": "d15p1",
        "file": "day15_program1.py",
        "title": "Numeric array manager",
        "desc": "Store numeric values in an array.",
        "steps": [
          "Create day16_program1.py.",
          "Import array from Python's standard array module.",
          "Create an integer array with several values.",
          "Display the array, access an element by index, then append another integer.",
          "Loop over the array and print each value; use compatible values for the chosen array type."
        ]
      },
      {
        "id": "d15p2",
        "file": "day15_program2.py",
        "title": "Array statistics",
        "desc": "Calculate simple statistics from an array.",
        "steps": [
          "Create day16_program2.py.",
          "Create an integer array containing test scores.",
          "Use sum() and len() to calculate the average.",
          "Find the maximum and minimum values using built-in functions.",
          "Print the summary and test the program with a different array of values."
        ]
      },
      {
        "id": "d15p3",
        "file": "day15_program3.py",
        "title": "Sort and search values",
        "desc": "Sort numeric values and look for a target.",
        "steps": [
          "Create day16_program3.py.",
          "Create an array or list of numbers and display the original values.",
          "Sort the values and print the sorted order.",
          "Ask the user for a target number and check whether it appears in the sequence.",
          "Display a not-found message for an absent target and explain that array/list sorting may mutate the sequence."
        ]
      }
    ]
  },
  {
    "day": 16,
    "title": "Classes & Objects",
    "topics": "class, objects, __init__, self, attributes and methods",
    "lessonUrl": "https://www.w3schools.com/python/python_classes.asp",
    "lessonLabel": "Open matching W3Schools lesson ↗",
    "tasks": [
      {
        "id": "d16p1",
        "file": "day16_program1.py",
        "title": "Student class",
        "desc": "Create a class to represent a student.",
        "steps": [
          "Create day17_program1.py.",
          "Define a Student class with an initializer that stores a name and course.",
          "Add a method that returns a short student description.",
          "Create two student objects with different values and call the method on each.",
          "Print the descriptions and identify the attributes and methods in your code."
        ]
      },
      {
        "id": "d16p2",
        "file": "day16_program2.py",
        "title": "Rectangle class",
        "desc": "Calculate rectangle measurements using an object.",
        "steps": [
          "Create day17_program2.py.",
          "Define a Rectangle class that stores length and width in its initializer.",
          "Add one method that returns area and another that returns perimeter.",
          "Create an object using user-provided dimensions and call both methods.",
          "Test with different dimensions and explain the role of self."
        ]
      },
      {
        "id": "d16p3",
        "file": "day16_program3.py",
        "title": "Bank account simulation",
        "desc": "Model basic deposit and withdrawal operations.",
        "steps": [
          "Create day17_program3.py.",
          "Define a BankAccount class with an owner and starting balance.",
          "Add deposit and withdraw methods; prevent deposits of negative values and withdrawals beyond the available balance.",
          "Create an account and perform a sequence of transactions.",
          "Print the balance after each operation and test insufficient funds."
        ]
      }
    ]
  },
  {
    "day": 17,
    "title": "Inheritance, Iterators & Scope",
    "topics": "Parent/child classes, method overriding, iter(), next(), scope",
    "lessonUrl": "https://www.w3schools.com/python/python_inheritance.asp",
    "lessonLabel": "Open matching W3Schools lesson ↗",
    "tasks": [
      {
        "id": "d17p1",
        "file": "day17_program1.py",
        "title": "Person and student inheritance",
        "desc": "Reuse fields from a parent class.",
        "steps": [
          "Create day18_program1.py.",
          "Define a Person class with a name and a method that introduces the person.",
          "Define a Student class that inherits from Person and adds a course.",
          "Create a Student object and call methods from both classes.",
          "Print the inherited name and added course."
        ]
      },
      {
        "id": "d17p2",
        "file": "day17_program2.py",
        "title": "Method overriding",
        "desc": "Create two related classes with different behaviours.",
        "steps": [
          "Create day18_program2.py.",
          "Define a base Notification class with a send method that returns a general message.",
          "Create EmailNotification and SMSNotification child classes that override send().",
          "Create objects of both child classes and call send().",
          "Compare the returned messages to understand method overriding."
        ]
      },
      {
        "id": "d17p3",
        "file": "day17_program3.py",
        "title": "Iterator and scope practice",
        "desc": "Manually move through an iterable and experiment with scope.",
        "steps": [
          "Create day18_program3.py.",
          "Create a list of three daily tasks and get an iterator using iter().",
          "Call next() repeatedly to retrieve items; handle the end of the iterator safely.",
          "Create a function with a local variable and show that it cannot be accessed outside the function.",
          "Optionally create a small global counter updated inside a function using global, then explain why globals should be used sparingly."
        ]
      }
    ]
  },
  {
    "day": 18,
    "title": "Modules, Imports & PIP",
    "topics": "import, from-import, standard library modules, pip and packages",
    "lessonUrl": "https://www.w3schools.com/python/python_modules.asp",
    "lessonLabel": "Open matching W3Schools lesson ↗",
    "tasks": [
      {
        "id": "d18p1",
        "file": "day18_program1.py",
        "title": "Math module toolkit",
        "desc": "Use functions from the math module.",
        "steps": [
          "Create day19_program1.py.",
          "Import the math module.",
          "Ask for a positive number and display its square root and rounded-up/rounded-down values.",
          "Use qualified names such as math.sqrt rather than reimplementing the math functions.",
          "Test valid values and decide how you will handle a negative number before taking its square root."
        ]
      },
      {
        "id": "d18p2",
        "file": "day18_program2.py",
        "title": "Random dice simulator",
        "desc": "Use random values to simulate dice rolls.",
        "steps": [
          "Create day19_program2.py.",
          "Import the random module.",
          "Generate a random integer between 1 and 6 to represent a die roll.",
          "Ask how many rolls to simulate and loop that many times.",
          "Count how many times each face occurs and print the results."
        ]
      },
      {
        "id": "d18p3",
        "file": "day18_program3.py",
        "title": "Create and import your own module",
        "desc": "Split reusable code into two Python files.",
        "steps": [
          "Create two files in the same folder: helpers.py and day19_program3.py.",
          "In helpers.py, define two small functions such as greeting() and square().",
          "Import helpers in day19_program3.py and call both functions.",
          "Run day19_program3.py from the project folder so Python can locate the module.",
          "Read the W3Schools PIP lesson and learn the purpose of pip install; do not install unknown packages just for this exercise."
        ]
      }
    ]
  },
  {
    "day": 19,
    "title": "Dates, Math & Random",
    "topics": "datetime, date arithmetic, math functions and random choices",
    "lessonUrl": "https://www.w3schools.com/python/python_datetime.asp",
    "lessonLabel": "Open matching W3Schools lesson ↗",
    "tasks": [
      {
        "id": "d19p1",
        "file": "day19_program1.py",
        "title": "Current date display",
        "desc": "Display today's date in a readable format.",
        "steps": [
          "Create day20_program1.py.",
          "Import date or datetime from the datetime module.",
          "Get the current date from the system.",
          "Format the date as day-month-year or another readable format.",
          "Print the original date object and formatted string so you can compare them."
        ]
      },
      {
        "id": "d19p2",
        "file": "day19_program2.py",
        "title": "Days until a birthday",
        "desc": "Calculate the days from today to a chosen date.",
        "steps": [
          "Create day20_program2.py.",
          "Ask the user for a future date in a clearly documented format such as YYYY-MM-DD.",
          "Parse the input with datetime.strptime and handle invalid dates.",
          "Subtract today's date from the chosen date to get a time difference.",
          "Display the number of days; decide what to do if the chosen date is in the past."
        ]
      },
      {
        "id": "d19p3",
        "file": "day19_program3.py",
        "title": "Dice and random choice",
        "desc": "Create a small random game.",
        "steps": [
          "Create day20_program3.py.",
          "Import random and create a list of possible choices.",
          "Use random.choice to select one item and randint to simulate a die roll.",
          "Ask the user to guess the die result, then compare guess and result.",
          "Display the result and run the game several times."
        ]
      }
    ]
  },
  {
    "day": 20,
    "title": "JSON Data",
    "topics": "json.dumps, json.loads, reading and writing JSON data",
    "lessonUrl": "https://www.w3schools.com/python/python_json.asp",
    "lessonLabel": "Open matching W3Schools lesson ↗",
    "tasks": [
      {
        "id": "d20p1",
        "file": "day20_program1.py",
        "title": "Convert profile to JSON",
        "desc": "Convert a Python dictionary into a JSON string.",
        "steps": [
          "Create day21_program1.py.",
          "Import json and create a dictionary for a student profile.",
          "Use json.dumps() to convert the dictionary to a JSON-formatted string.",
          "Print the JSON string with indentation so it is easy to read.",
          "Use json.loads() on that string and display the decoded dictionary."
        ]
      },
      {
        "id": "d20p2",
        "file": "day20_program2.py",
        "title": "Save tasks to a JSON file",
        "desc": "Store a to-do list in a file that persists between runs.",
        "steps": [
          "Create day21_program2.py.",
          "Create a list of task dictionaries containing task name and completion status.",
          "Open a file named tasks.json in write mode using a with statement.",
          "Use json.dump() to write the task list to the file with indentation.",
          "Open the file in a text editor to confirm that the content is valid JSON."
        ]
      },
      {
        "id": "d20p3",
        "file": "day20_program3.py",
        "title": "Load and summarize JSON",
        "desc": "Read JSON data and summarize its contents.",
        "steps": [
          "Create day21_program3.py.",
          "Use the tasks.json file from the previous exercise, or create a small sample JSON file first.",
          "Open the file and decode its content with json.load().",
          "Count total tasks and completed tasks by looping over the loaded list.",
          "Handle a missing file or invalid JSON with a clear error message."
        ]
      }
    ]
  },
  {
    "day": 21,
    "title": "Regular Expressions (RegEx)",
    "topics": "re.search, re.findall, re.sub, pattern matching and validation",
    "lessonUrl": "https://www.w3schools.com/python/python_regex.asp",
    "lessonLabel": "Open matching W3Schools lesson ↗",
    "tasks": [
      {
        "id": "d21p1",
        "file": "day21_program1.py",
        "title": "Find numbers in text",
        "desc": "Extract every integer from a sentence.",
        "steps": [
          "Create day22_program1.py.",
          "Import the re module and ask for a sentence containing numbers.",
          "Use re.findall() with a pattern that matches one or more digits.",
          "Print the list of matched number strings.",
          "Test text with no numbers, one number, and several numbers."
        ]
      },
      {
        "id": "d21p2",
        "file": "day21_program2.py",
        "title": "Basic email format checker",
        "desc": "Check whether an email looks like a plausible address.",
        "steps": [
          "Create day22_program2.py.",
          "Ask for an email address and remove surrounding whitespace.",
          "Use re.fullmatch() with a simple pattern for non-space text, an @ symbol, and a domain separator.",
          "Print a basic format-valid/invalid message.",
          "Test common valid and invalid examples; remember that a simple regex does not guarantee an email account exists."
        ]
      },
      {
        "id": "d21p3",
        "file": "day21_program3.py",
        "title": "Text cleanup with RegEx",
        "desc": "Replace repeated whitespace and remove selected characters.",
        "steps": [
          "Create day22_program3.py.",
          "Ask for a sentence with irregular spaces or punctuation.",
          "Use re.sub() to replace runs of whitespace with a single space.",
          "Use a second substitution to remove a character pattern you choose, such as repeated punctuation.",
          "Print the original and cleaned text and compare the results."
        ]
      }
    ]
  },
  {
    "day": 22,
    "title": "Exceptions & Error Handling",
    "topics": "try, except, else, finally and raising exceptions",
    "lessonUrl": "https://www.w3schools.com/python/python_try_except.asp",
    "lessonLabel": "Open matching W3Schools lesson ↗",
    "tasks": [
      {
        "id": "d22p1",
        "file": "day22_program1.py",
        "title": "Safe division",
        "desc": "Prevent a calculator from crashing on invalid division.",
        "steps": [
          "Create day23_program1.py.",
          "Ask for two numbers and convert them to float inside a try block.",
          "Catch ValueError if a user enters something that cannot be converted to a number.",
          "Check for a zero divisor before performing division and display a meaningful message.",
          "Test valid numbers, text input, and zero as the divisor."
        ]
      },
      {
        "id": "d22p2",
        "file": "day22_program2.py",
        "title": "Validated marks input",
        "desc": "Keep asking until the user enters valid marks.",
        "steps": [
          "Create day23_program2.py.",
          "Use a loop to ask for marks between 0 and 100.",
          "Convert the input to int inside try/except so text input is handled.",
          "Use a range condition to accept only valid marks; otherwise, explain the allowed range and ask again.",
          "Exit the loop once valid input is received and display the accepted mark."
        ]
      },
      {
        "id": "d22p3",
        "file": "day22_program3.py",
        "title": "Safe file reader",
        "desc": "Read a text file without an unhandled missing-file error.",
        "steps": [
          "Create day23_program3.py.",
          "Ask for a file path or use a known practice filename such as notes.txt.",
          "Try to open and read the file using a with statement.",
          "Catch FileNotFoundError and show the user how to create the missing file.",
          "Use finally to print a short completion message, regardless of whether reading succeeded."
        ]
      }
    ]
  },
  {
    "day": 23,
    "title": "User Input & String Formatting",
    "topics": "input validation, f-strings, format(), readable output",
    "lessonUrl": "https://www.w3schools.com/python/python_string_formatting.asp",
    "lessonLabel": "Open matching W3Schools lesson ↗",
    "tasks": [
      {
        "id": "d23p1",
        "file": "day23_program1.py",
        "title": "Formatted student report",
        "desc": "Create a readable report using user input and f-strings.",
        "steps": [
          "Create day24_program1.py.",
          "Ask for a student's name, course, and marks.",
          "Convert marks to a numeric type and calculate a simple percentage or average.",
          "Use f-strings to align the output into a short report with labels and rounded numeric values.",
          "Test names containing spaces and marks with decimal values if allowed."
        ]
      },
      {
        "id": "d23p2",
        "file": "day23_program2.py",
        "title": "Shopping receipt",
        "desc": "Print an itemized receipt from user input.",
        "steps": [
          "Create day24_program2.py.",
          "Ask for two product names, prices, and quantities.",
          "Calculate the line total for each product and the grand total.",
          "Use formatted strings to show prices to two decimal places.",
          "Display a receipt with a heading, item lines, and total; test quantities greater than one."
        ]
      },
      {
        "id": "d23p3",
        "file": "day23_program3.py",
        "title": "Input validation mini form",
        "desc": "Collect and validate a few profile fields.",
        "steps": [
          "Create day24_program3.py.",
          "Ask for a non-empty name and an age.",
          "Use strip() to reject a name that contains only whitespace.",
          "Convert the age inside try/except and check that it is within a sensible range.",
          "Display a formatted summary only when the inputs are valid."
        ]
      }
    ]
  },
  {
    "day": 24,
    "title": "File Handling: Open & Read",
    "topics": "open(), with, read(), readline(), readlines()",
    "lessonUrl": "https://www.w3schools.com/python/python_file_handling.asp",
    "lessonLabel": "Open matching W3Schools lesson ↗",
    "tasks": [
      {
        "id": "d24p1",
        "file": "day24_program1.py",
        "title": "Read a notes file",
        "desc": "Read all text from a file and display it.",
        "steps": [
          "Create a text file named notes.txt in the same folder as your Python script.",
          "Write a few lines of sample notes into notes.txt using a text editor.",
          "Create day25_program1.py and open the file in read mode using with.",
          "Read and display the whole file content.",
          "Change the test to readline() or readlines() and compare the result."
        ]
      },
      {
        "id": "d24p2",
        "file": "day24_program2.py",
        "title": "Count lines and words",
        "desc": "Calculate basic statistics from a text file.",
        "steps": [
          "Create day25_program2.py and use notes.txt or another practice text file.",
          "Read the file content with a with statement.",
          "Split the content into lines and words; count each collection with len().",
          "Print the number of lines, words, and characters.",
          "Test an empty file and a file that contains blank lines."
        ]
      },
      {
        "id": "d24p3",
        "file": "day24_program3.py",
        "title": "Search a notes file",
        "desc": "Find whether a user-provided word appears in a file.",
        "steps": [
          "Create day25_program3.py.",
          "Read the content of notes.txt and convert it to lowercase for a case-insensitive search.",
          "Ask the user for a keyword and normalize it with strip() and lower().",
          "Check whether the keyword occurs in the content and count occurrences if appropriate.",
          "Print a result for both found and not-found searches."
        ]
      }
    ]
  },
  {
    "day": 25,
    "title": "File Writing & Creating Files",
    "topics": "write mode, append mode, create files, careful deletion",
    "lessonUrl": "https://www.w3schools.com/python/python_file_write.asp",
    "lessonLabel": "Open matching W3Schools lesson ↗",
    "tasks": [
      {
        "id": "d25p1",
        "file": "day25_program1.py",
        "title": "Personal study journal",
        "desc": "Append a daily note to a text file.",
        "steps": [
          "Create day26_program1.py.",
          "Ask the user to enter a short study note.",
          "Open study_journal.txt in append mode using with.",
          "Write the note followed by a newline so each session is on a separate line.",
          "Run the program twice and open the file to confirm that the earlier note remains."
        ]
      },
      {
        "id": "d25p2",
        "file": "day25_program2.py",
        "title": "Generate a report file",
        "desc": "Write calculated program results to a file.",
        "steps": [
          "Create day26_program2.py.",
          "Collect three subject marks and calculate total and average.",
          "Format the result as a multi-line string.",
          "Open marks_report.txt in write mode and write the report content.",
          "Open the file separately to verify the saved output; remember write mode replaces existing content."
        ]
      },
      {
        "id": "d25p3",
        "file": "day25_program3.py",
        "title": "Safe practice-file cleanup",
        "desc": "Learn to remove only a dedicated test file.",
        "steps": [
          "Create day26_program3.py and use a test filename you created just for this exercise, such as temporary_test.txt.",
          "Import os and check whether that exact test file exists.",
          "Ask for explicit confirmation before deleting it; do not use a path to personal or important files.",
          "Delete only the dedicated test file after confirmation, and handle FileNotFoundError if it disappeared.",
          "Test first with confirmation set to no, then test the deletion with a disposable file."
        ]
      }
    ]
  },
  {
    "day": 26,
    "title": "Comprehensions, map, filter & Sorting",
    "topics": "List comprehensions, lambda with map/filter, sorted and key functions",
    "lessonUrl": "https://www.w3schools.com/python/python_lists_comprehension.asp",
    "lessonLabel": "Open matching W3Schools lesson ↗",
    "tasks": [
      {
        "id": "d26p1",
        "file": "day26_program1.py",
        "title": "Transform a list of prices",
        "desc": "Apply a discount to every price using a comprehension.",
        "steps": [
          "Create day27_program1.py.",
          "Create a list of product prices.",
          "Use a list comprehension to calculate each price after a chosen discount percentage.",
          "Round the displayed values to two decimal places.",
          "Print original and discounted lists side by side or on separate lines."
        ]
      },
      {
        "id": "d26p2",
        "file": "day26_program2.py",
        "title": "Filter with lambda",
        "desc": "Filter numeric values using filter() and a lambda expression.",
        "steps": [
          "Create day27_program2.py.",
          "Create a list of integers containing both even and odd numbers.",
          "Use filter() with a lambda condition to select even values.",
          "Convert the filter result to a list so you can display it.",
          "Repeat with a different condition, such as numbers greater than 10."
        ]
      },
      {
        "id": "d26p3",
        "file": "day26_program3.py",
        "title": "Sort students by marks",
        "desc": "Sort a list of dictionaries by a selected field.",
        "steps": [
          "Create day27_program3.py.",
          "Create a list of dictionaries where each dictionary stores a student's name and mark.",
          "Use sorted() with a key function or lambda to order students by marks.",
          "Print the ranking and decide whether the order should be ascending or descending.",
          "Test students with tied marks and explain how sorted() differs from list.sort()."
        ]
      }
    ]
  },
  {
    "day": 27,
    "title": "Built-ins & Collections Review",
    "topics": "enumerate, zip, sorted, sum, any, all, membership and slicing",
    "lessonUrl": "https://www.w3schools.com/python/python_lists.asp",
    "lessonLabel": "Open matching W3Schools lesson ↗",
    "tasks": [
      {
        "id": "d27p1",
        "file": "day27_program1.py",
        "title": "Number analysis report",
        "desc": "Use built-in functions to summarize a list.",
        "steps": [
          "Create day28_program1.py.",
          "Create a list of numbers entered by the user or written directly in the program.",
          "Use sum(), min(), max(), and len() to produce a short summary.",
          "Use any() and all() to test two clearly defined properties of the numbers.",
          "Handle an empty list without dividing by zero or calling min/max on it."
        ]
      },
      {
        "id": "d27p2",
        "file": "day27_program2.py",
        "title": "Subject marks using zip",
        "desc": "Pair subject names with marks.",
        "steps": [
          "Create day28_program2.py.",
          "Create one list of subject names and another list of marks of equal length.",
          "Use zip() to pair the names and marks in a loop.",
          "Use enumerate() if you also want to print a serial number for each subject.",
          "Calculate a total and average and verify the lists have matching lengths."
        ]
      },
      {
        "id": "d27p3",
        "file": "day27_program3.py",
        "title": "Reverse and slice challenge",
        "desc": "Practise slicing and membership with collections.",
        "steps": [
          "Create day28_program3.py.",
          "Create a list of daily study topics.",
          "Display the first three items, last two items, and reversed list using slicing.",
          "Ask for a topic and check whether it exists in the list using in.",
          "Print a message when the topic exists and a different message when it does not."
        ]
      }
    ]
  },
  {
    "day": 28,
    "title": "Mini Projects: Combine Python Basics",
    "topics": "Combine conditions, loops, functions, collections and files",
    "lessonUrl": "https://www.w3schools.com/python/",
    "lessonLabel": "Open matching W3Schools lesson ↗",
    "tasks": [
      {
        "id": "d28p1",
        "file": "day28_program1.py",
        "title": "Command-line quiz game",
        "desc": "Build a small quiz with questions, answers, and a final score.",
        "steps": [
          "Create day29_program1.py.",
          "Store at least five questions and correct answers in a suitable list or dictionary structure.",
          "Loop through the questions, collect answers, and compare answers after normalizing case and whitespace.",
          "Keep track of the score and show feedback after each question.",
          "Display the final score and percentage; run the quiz more than once to test it."
        ]
      },
      {
        "id": "d28p2",
        "file": "day28_program2.py",
        "title": "Expense tracker",
        "desc": "Record expenses and calculate spending by category.",
        "steps": [
          "Create day29_program2.py.",
          "Represent each expense with a description, category, and amount, using a list of dictionaries.",
          "Write a function to add an expense and another to calculate the total spending.",
          "Show the total and a breakdown grouped by category.",
          "Add input validation so negative amounts and non-numeric values are rejected."
        ]
      },
      {
        "id": "d28p3",
        "file": "day28_program3.py",
        "title": "Contact book",
        "desc": "Create a simple in-memory contact manager.",
        "steps": [
          "Create day29_program3.py.",
          "Use a dictionary to map contact names to phone numbers or email addresses.",
          "Create a menu that can add a contact, search for a contact, list contacts, and exit.",
          "Use functions to keep each menu operation separate.",
          "Handle missing contacts and repeated names without crashing."
        ]
      }
    ]
  },
  {
    "day": 29,
    "title": "Capstone: Personal Study Tracker",
    "topics": "Combine functions, lists/dictionaries, dates, JSON and exceptions",
    "lessonUrl": "https://www.w3schools.com/python/",
    "lessonLabel": "Open matching W3Schools lesson ↗",
    "tasks": [
      {
        "id": "d29p1",
        "file": "day29_program1.py",
        "title": "Study tracker: add and list tasks",
        "desc": "Build the first part of a study tracker.",
        "steps": [
          "Create day30_program1.py.",
          "Create a menu with options to add a study task, list tasks, and exit.",
          "Represent each task with a title, topic, and completion status in a dictionary.",
          "Store tasks in a list and create separate functions for adding and displaying them.",
          "Test adding multiple tasks and displaying an empty task list."
        ]
      },
      {
        "id": "d29p2",
        "file": "day29_program2.py",
        "title": "Study tracker: save and load",
        "desc": "Persist tasks so they remain after the program closes.",
        "steps": [
          "Extend the study tracker or create day30_program2.py.",
          "Use the json module and a dedicated file named study_tasks.json.",
          "Write one function to save the task list and another to load it when the program starts.",
          "Handle the case where the file does not exist yet or contains invalid JSON.",
          "Run the program, add tasks, exit, reopen it, and confirm tasks are restored."
        ]
      },
      {
        "id": "d29p3",
        "file": "day29_program3.py",
        "title": "Study tracker: summary report",
        "desc": "Calculate progress and provide a meaningful summary.",
        "steps": [
          "Extend the tracker with day30_program3.py or continue editing your existing file.",
          "Add a function that counts total tasks and completed tasks.",
          "Calculate completion percentage while protecting against division by zero.",
          "Show a report with today's date, total tasks, completed tasks, and remaining tasks.",
          "Test an empty tracker, a tracker with all tasks incomplete, and one with all tasks completed; document the project in a README."
        ]
      }
    ]
  },
  {
    "day": 30,
    "title": "Final Review & GitHub Portfolio",
    "topics": "Review Python fundamentals, test programs, document and organize a GitHub-ready project",
    "lessonUrl": "https://www.w3schools.com/python/",
    "lessonLabel": "Review W3Schools Python tutorials ↗",
    "tasks": [
      {
        "title": "Python foundations mock test",
        "desc": "Create a command-line quiz that checks knowledge of variables, strings, conditions, loops, lists, and functions.",
        "steps": [
          "Create day30_program1.py and write at least ten short questions with a correct answer stored for each question.",
          "Use a list or dictionary to keep the question data organized instead of writing repeated blocks of code.",
          "Use a loop to ask every question, normalize text answers with strip() and lower(), and count correct answers.",
          "Put repeated work in one or more functions and show a final score and percentage.",
          "Test correct answers, incorrect answers, and empty input; make sure the quiz completes without crashing."
        ],
        "id": "d30p1",
        "file": "day30_program1.py"
      },
      {
        "title": "Reusable gradebook module",
        "desc": "Combine functions, a module, validation, and JSON storage in a small gradebook.",
        "steps": [
          "Create gradebook.py with functions for adding a student record and calculating an average.",
          "Create day30_program2.py and import the functions from gradebook.py.",
          "Represent each student record with a dictionary and keep records in a list.",
          "Save the records to a dedicated gradebook.json file using json.dump() and load them again with json.load().",
          "Use try/except for invalid marks or file errors and test by closing and reopening the program."
        ],
        "id": "d30p2",
        "file": "day30_program2.py"
      },
      {
        "title": "GitHub project readiness checker",
        "desc": "Check that a project folder contains the basic files needed for a clean repository.",
        "steps": [
          "Create day30_program3.py inside a practice project folder.",
          "Use pathlib or os to check whether files such as README.md, a main Python file, and .gitignore exist in that folder.",
          "Print a checklist showing which expected files exist and which are missing.",
          "Optionally check that README.md is not empty by reading its text, handling file errors safely.",
          "Create the missing files manually, rerun the checker, and never include passwords, API keys, or private data in the repository."
        ],
        "id": "d30p3",
        "file": "day30_program3.py"
      }
    ]
  }
];

const questions = [
  {q:"Which operator checks whether two values are equal?",options:["=","==","!=","<="],answer:1,why:"== compares values. A single = assigns a value to a variable."},
  {q:"What does int('12') return?",options:["The string '12'","The integer 12","The float 12.0","An error every time"],answer:1,why:"int() converts a valid integer-form string to an integer."},
  {q:"Which expression is True when both conditions are True?",options:["or","not","and","is not"],answer:2,why:"The logical operator and requires both sides to be True."},
  {q:"What is the result of 17 % 5?",options:["3","2","5","3.4"],answer:1,why:"% returns the remainder. 17 divided by 5 leaves a remainder of 2."},
  {q:"Which Python collection stores key-value pairs?",options:["List","Tuple","Set","Dictionary"],answer:3,why:"Dictionaries store values under keys, such as {'name': 'Sam'}."},
  {q:"Which keyword is used to define a function?",options:["function","def","fun","define"],answer:1,why:"Python functions are declared with def, followed by the function name and parentheses."},
  {q:"Which statement about a Python list is correct?",options:["Lists cannot change after creation","Lists can store only numbers","Lists are mutable","Lists use curly braces"],answer:2,why:"Lists are mutable, which means you can change, add, or remove their items."},
  {q:"Which list method adds one item to the end of a list?",options:["insert_end()","append()","addlast()","push()"],answer:1,why:"list.append(item) adds one item at the end of a list."},
  {q:"What is the index of the first item in a Python list?",options:["-1","1","0","It has no index"],answer:2,why:"Python uses zero-based indexing, so the first item is at index 0."},
  {q:"Which built-in function returns the number of items or characters?",options:["size()","countall()","len()","measure()"],answer:2,why:"len(value) returns the number of items in a collection or characters in a string."},
  {q:"What type of value does input() return before conversion?",options:["Always an integer","Always a Boolean","A string","A list"],answer:2,why:"input() returns text. Convert it with int() or float() when numeric input is needed."},
  {q:"Which keyword means 'else if' in Python?",options:["elseif","elif","else if","case"],answer:1,why:"Python uses elif to test another condition after an if or earlier elif condition."},
  {q:"What values are produced by list(range(3))?",options:["[1, 2, 3]","[0, 1, 2]","[0, 1, 2, 3]","[3]"],answer:1,why:"range(3) starts at 0 and stops before 3, producing 0, 1, and 2."},
  {q:"What does break do inside a loop?",options:["Skips only the current iteration","Ends the nearest loop","Restarts the program","Pauses the loop forever"],answer:1,why:"break immediately exits the nearest enclosing loop."},
  {q:"What does continue do inside a loop?",options:["Exits the whole program","Ends the function","Skips to the next loop iteration","Repeats the previous line"],answer:2,why:"continue skips the rest of the current iteration and moves to the next one."},
  {q:"What is the main purpose of return in a function?",options:["To display text only","To send a result back to the caller","To start a loop","To import a module"],answer:1,why:"return ends the function call and passes a value back to the code that called it."},
  {q:"What does float('3.5') return?",options:["The string '3.5'","The integer 3","The floating-point number 3.5","The Boolean True"],answer:2,why:"float() converts a valid numeric string into a floating-point number."},
  {q:"Which statement about Python strings is correct?",options:["Strings are immutable","Strings can only contain letters","Strings cannot be sliced","Strings are dictionaries"],answer:0,why:"Strings are immutable: methods and operations produce new strings rather than changing the original string in place."},
  {q:"What does the strip() string method normally do?",options:["Removes all vowels","Removes whitespace at the beginning and end","Makes the string uppercase","Reverses the string"],answer:1,why:"strip() removes leading and trailing whitespace by default; it does not remove spaces between words."},
  {q:"What does the expression 'py' in 'python' evaluate to?",options:["True","False","None","An error"],answer:0,why:"The in operator checks membership. The substring 'py' appears at the beginning of 'python'."},
  {q:"What is a key property of a set?",options:["It preserves duplicate items","It stores only key-value pairs","It stores unique elements","It can contain only strings"],answer:2,why:"A set stores unique elements, so duplicate values are removed."},
  {q:"How do you usually access a value in a dictionary named student using the key 'name'?",options:["student.name()","student['name']","student( name )","student->name"],answer:1,why:"Square brackets with a key, such as student['name'], access the corresponding dictionary value."},
  {q:"Which structure is commonly used to handle an exception?",options:["if/then","try/except","for/catch","def/finally only"],answer:1,why:"try/except lets you handle specific runtime errors without immediately stopping the program."},
  {q:"Which keyword lets you bring a module into your Python program?",options:["include","using","import","require"],answer:2,why:"Use import to access modules, for example import math."},
  {q:"Which keyword defines a class in Python?",options:["object","class","struct","new"],answer:1,why:"A class is declared with the class keyword, followed by its name and a colon."},
  {q:"What is the usual purpose of __init__ in a Python class?",options:["To delete an object","To initialize a new instance's attributes","To import packages","To repeat a method"],answer:1,why:"__init__ initializes an instance after it is created, often by setting its attributes."},
  {q:"In an instance method, what does self conventionally refer to?",options:["The current instance","The parent class only","The whole Python interpreter","The return value"],answer:0,why:"self is the conventional first parameter name for an instance method and refers to the current object."},
  {q:"What is the result of 2 ** 4?",options:["6","8","16","24"],answer:2,why:"** is the exponentiation operator, so 2 ** 4 means 2 raised to the power 4, which is 16."},
  {q:"What is the result of 17 // 5?",options:["3","2","3.4","4"],answer:0,why:"// performs floor division. For positive numbers, 17 // 5 is 3."},
  {q:"What is a list comprehension commonly used for?",options:["Creating a list from an iterable using a compact expression","Defining a class","Handling a network connection","Installing Python"],answer:0,why:"A list comprehension builds a new list from an iterable, optionally transforming or filtering items."}
];

const projects = [
  {id:"p9",title:"DSA Visualizer & Algorithm Playground",level:"Intermediate",icon:"⌘",desc:"Build a small interactive web app that animates array operations, binary search, sorting, stack/queue operations, and graph traversal. Explain time and space complexity for each algorithm.",tags:["DSA","Algorithms","Visualization"],link:"https://visualgo.net/en"},
  {id:"p1",title:"Personal Study Tracker",level:"Beginner",icon:"◷",desc:"Build a study log that records topics, time spent and daily goals. Start with a command-line version, then add a browser interface.",tags:["Python","CSV/JSON","Basics"],link:"https://docs.python.org/3/tutorial/"},
  {id:"p2",title:"Exploratory Data Analysis Report",level:"Beginner",icon:"▥",desc:"Choose a public dataset, clean it with Pandas, visualize patterns and write five evidence-based findings.",tags:["Pandas","Matplotlib","EDA"],link:"https://pandas.pydata.org/docs/"},
  {id:"p3",title:"Student Score Predictor",level:"Intermediate",icon:"◈",desc:"Train a regression model, compare a baseline with improved models, and explain the limits of the predictions.",tags:["scikit-learn","Regression","Metrics"],link:"https://scikit-learn.org/stable/"},
  {id:"p4",title:"Customer Churn Classifier",level:"Intermediate",icon:"↗",desc:"Build a classification pipeline, evaluate recall and precision, inspect class imbalance and document fairness considerations.",tags:["Classification","Pipelines","Evaluation"],link:"https://scikit-learn.org/stable/"},
  {id:"p5",title:"Image Classifier",level:"Intermediate",icon:"▧",desc:"Use a small public image dataset and transfer learning. Track validation performance and inspect incorrect predictions.",tags:["PyTorch","CNN","Vision"],link:"https://pytorch.org/tutorials/"},
  {id:"p6",title:"Document Q&A with RAG",level:"Advanced",icon:"✧",desc:"Create a small retrieval-augmented assistant that answers from your own documents and shows sources. Evaluate retrieval and groundedness.",tags:["LLMs","Embeddings","RAG"],link:"https://huggingface.co/learn"},
  {id:"p7",title:"Deploy an ML Prediction API",level:"Advanced",icon:"⌘",desc:"Package a trained model behind an API, validate inputs, add tests and deploy a demo with configuration kept out of source code.",tags:["FastAPI","Testing","Deployment"],link:"https://fastapi.tiangolo.com/"},
  {id:"p8",title:"End-to-end ML Capstone",level:"Advanced",icon:"★",desc:"Pick a real problem, document data provenance, build a reproducible training pipeline, create a demo and explain limitations.",tags:["End-to-end","MLOps","Portfolio"],link:"https://mlflow.org/docs/latest/index.html"}
];

const resources = [
  {type:"DATA STRUCTURES & ALGORITHMS",title:"GeeksforGeeks DSA with Python",desc:"A Python-oriented learning guide for built-in structures, linked lists, trees, graphs, searching and algorithm practice.",url:"https://www.geeksforgeeks.org/dsa/python-data-structures-and-algorithms/",label:"Study DSA with Python ↗"},
  {type:"VISUAL LEARNING",title:"VisuAlgo",desc:"Explore visual simulations of sorting, trees, graphs, and other data structures to understand each operation step by step.",url:"https://visualgo.net/en",label:"Visualize algorithms ↗"},
  {type:"CODING PRACTICE",title:"LeetCode Study Plans",desc:"Practise curated problems grouped by data structures, algorithms, and dynamic programming. Start with easy problems and work upward.",url:"https://leetcode.com/studyplan/",label:"Open study plans ↗"},
  {type:"PYTHON · OFFICIAL",title:"Python Tutorial",desc:"The official tutorial for core syntax, data structures, functions, modules, files and exceptions.",url:"https://docs.python.org/3/tutorial/",label:"Open Python docs ↗"},
  {type:"PRACTICE · BEGINNER",title:"W3Schools Python",desc:"Beginner-friendly explanations and browser-based examples. Good for your current daily learning routine.",url:"https://www.w3schools.com/python/",label:"Start learning ↗"},
  {type:"DATA SCIENCE",title:"NumPy & Pandas",desc:"Official guides for numerical arrays, tabular data, data cleaning and analysis.",url:"https://pandas.pydata.org/docs/getting_started/index.html",label:"Read the guides ↗"},
  {type:"MACHINE LEARNING",title:"scikit-learn User Guide",desc:"Practical documentation covering preprocessing, supervised learning, clustering, metrics and pipelines.",url:"https://scikit-learn.org/stable/user_guide.html",label:"Explore ML topics ↗"},
  {type:"DEEP LEARNING",title:"PyTorch Tutorials",desc:"Learn tensors, datasets, model building, training loops and computer vision workflows.",url:"https://pytorch.org/tutorials/",label:"Open tutorials ↗"},
  {type:"GENERATIVE AI",title:"Hugging Face Learn",desc:"Courses and guides for transformers, datasets, tokenizers and modern open-model workflows.",url:"https://huggingface.co/learn",label:"Explore courses ↗"},
  {type:"SQL",title:"SQLBolt",desc:"Interactive lessons for SELECT queries, filtering, joins, aggregation and relational concepts.",url:"https://sqlbolt.com/",label:"Practise SQL ↗"},
  {type:"VERSION CONTROL",title:"GitHub Skills",desc:"Guided practice for repositories, Markdown, pull requests and collaboration.",url:"https://skills.github.com/",label:"Practise GitHub ↗"},
  {type:"DEPLOYMENT",title:"FastAPI Tutorial",desc:"Build Python APIs with request validation, documentation and production-oriented patterns.",url:"https://fastapi.tiangolo.com/tutorial/",label:"Build an API ↗"}
];

const STORAGE_KEY = "aiml-pathway-progress-v2";
const DEFAULT_PROFILE = { level: "Beginner", goal: "AI/ML Engineer", hours: 1, days: 5 };
const EMPTY_STATE = { topics: [], tasks: [], projects: [], profile: DEFAULT_PROFILE, plan: null, activityDays: [], sessions: [], quizAttempts: [], currentProgramDay: 1 };
function freshState(){ return {topics:[],tasks:[],projects:[],profile:{...DEFAULT_PROFILE},plan:null,activityDays:[],sessions:[],quizAttempts:[],currentProgramDay:1}; }
function loadState(){
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || localStorage.getItem("aiml-pathway-progress-v1") || "null");
    if (!saved) return freshState();
    return {
      ...EMPTY_STATE, ...saved,
      profile:{...DEFAULT_PROFILE, ...(saved.profile || {})},
      topics:Array.isArray(saved.topics)?saved.topics:[],
      tasks:Array.isArray(saved.tasks)?saved.tasks.map(id=>({c1:"d1p2",c2:"d4p2",c3:"d4p3",c4:"d3p1",c5:"d4p1"}[id]||id)).filter((id,index,all)=>all.indexOf(id)===index):[],
      currentProgramDay:Number.isInteger(Number(saved.currentProgramDay))&&Number(saved.currentProgramDay)>=1&&Number(saved.currentProgramDay)<=30?Number(saved.currentProgramDay):1,
      projects:Array.isArray(saved.projects)?saved.projects:[],
      activityDays:Array.isArray(saved.activityDays)?saved.activityDays:[],
      sessions:Array.isArray(saved.sessions)?saved.sessions:[],
      quizAttempts:Array.isArray(saved.quizAttempts)?saved.quizAttempts:[]
    };
  } catch { return freshState(); }
}
let state = loadState();
let quizAnswers = {};
let quizGrade = null;
const QUESTIONS_PER_ATTEMPT = 10;
let activeQuestions = pickQuizQuestions();
function pickQuizQuestions(){
  const pool = [...questions];
  for(let i=pool.length-1;i>0;i--){
    const j=Math.floor(Math.random()*(i+1));
    [pool[i],pool[j]]=[pool[j],pool[i]];
  }
  return pool.slice(0,Math.min(QUESTIONS_PER_ATTEMPT,pool.length));
}
let timerInterval = null;
let timerRunning = false;
let timerDuration = 1500;
let timerRemaining = 1500;

function localDateKey(date = new Date()) {
  const y=date.getFullYear(),m=String(date.getMonth()+1).padStart(2,"0"),d=String(date.getDate()).padStart(2,"0");
  return `${y}-${m}-${d}`;
}
function parseLocalDate(key){ const [y,m,d]=key.split("-").map(Number); return new Date(y,m-1,d); }
function formatDate(key, options={month:"short",day:"numeric"}){ return parseLocalDate(key).toLocaleDateString(undefined,options); }
function recordActivity(){
  const today=localDateKey();
  if(!state.activityDays.includes(today)) state.activityDays.push(today);
  state.activityDays.sort();
}
function currentStreak(){
  const days=new Set(state.activityDays); let cursor=parseLocalDate(localDateKey());
  if(!days.has(localDateKey(cursor))){ cursor.setDate(cursor.getDate()-1); if(!days.has(localDateKey(cursor))) return 0; }
  let streak=0;
  while(days.has(localDateKey(cursor))){ streak++; cursor.setDate(cursor.getDate()-1); }
  return streak;
}
function totalStudySeconds(){ return state.sessions.reduce((sum,s)=>sum+(Number(s.seconds)||0),0); }
function formatDuration(seconds){
  seconds=Math.max(0,Math.floor(seconds));
  const hours=Math.floor(seconds/3600),minutes=Math.floor((seconds%3600)/60);
  return hours?`${hours}h ${minutes}m`:`${minutes}m`;
}
function allTopics(){ return phases.flatMap(p=>p.topics.map((t,i)=>({key:`${p.id}-${i}`,title:t[0],desc:t[1],phase:p,index:i}))); }
function saveState(){
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); }
  catch { const status=document.getElementById("timer-status"); if(status) status.textContent="Browser storage is unavailable. Your progress may not persist after closing this page."; }
  updateStats();
}
function updateStats(){
  const topics=allTopics(),done=topics.filter(t=>state.topics.includes(t.key)).length;
  const percent=topics.length?Math.round(done/topics.length*100):0;
  document.getElementById("stat-completed").textContent=done;
  document.getElementById("stat-topic-total").textContent=`of ${topics.length} topics`;
  document.getElementById("stat-percent").textContent=percent+"%";
  document.getElementById("stat-bar").style.width=percent+"%";
  document.getElementById("stat-practice").textContent=state.tasks.length;
  document.getElementById("stat-projects").textContent=state.projects.length;
  const study=document.getElementById("stat-study-time"); if(study) study.textContent=formatDuration(totalStudySeconds());
  const streak=document.getElementById("stat-streak"); if(streak) streak.textContent=`${currentStreak()} day${currentStreak()===1?"":"s"}`;
  const sp=document.getElementById("syllabus-percent"); if(sp) sp.textContent=percent+"%";
  renderDashboardPhases();
  renderRecommendation("dashboard-recommendation");
  renderRecommendation("planner-recommendation");
  renderRecommendation("analytics-recommendation");
}
function renderDashboardPhases(){
  const el=document.getElementById("dashboard-phases"); if(!el) return;
  el.innerHTML=phases.slice(0,6).map((p,phaseIndex)=>{
    const keys=p.topics.map((_,i)=>`${p.id}-${i}`),done=keys.filter(k=>state.topics.includes(k)).length,percent=Math.round(done/keys.length*100);
    return `<article class="phase-card"><div class="phase-top"><span class="phase-num">STAGE ${String(phaseIndex+1).padStart(2,"0")}</span><span class="phase-icon">${p.icon}</span></div><h3>${p.title}</h3><p>${p.desc}</p><div class="progress-row"><span>${done} of ${keys.length} topics</span><span>${percent}%</span></div><div class="progress-track"><span style="width:${percent}%"></span></div></article>`;
  }).join("");
}
function renderSyllabus(){
  const search=(document.getElementById("topic-search").value||"").toLowerCase(),level=document.getElementById("level-filter").value;
  const el=document.getElementById("syllabus-list"); let count=0;
  el.innerHTML=phases.map((p,phaseIndex)=>{
    if(level!=="all"&&p.level!==level) return "";
    const topics=p.topics.map((t,i)=>({t,key:`${p.id}-${i}`})).filter(x=>(x.t[0]+" "+x.t[1]+" "+p.title).toLowerCase().includes(search));
    if(!topics.length) return ""; count+=topics.length;
    const done=topics.filter(x=>state.topics.includes(x.key)).length;
    return `<article class="module"><div class="module-header" role="button" tabindex="0" aria-expanded="true"><div class="module-badge">${p.icon}</div><div class="module-info"><h3>Stage ${phaseIndex+1}: ${p.title}</h3><p>${p.desc}</p></div><span class="module-meta">${done}/${topics.length} complete</span><span class="chevron">⌄</span></div><div class="module-topics">${topics.map(x=>`<label class="topic-row"><input type="checkbox" data-topic="${x.key}" ${state.topics.includes(x.key)?"checked":""}><span class="topic-copy"><strong>${x.t[0]}</strong><p>${x.t[1]}</p></span><span class="level-tag">${p.level}</span></label>`).join("")}</div></article>`;
  }).join("");
  if(!count) el.innerHTML='<div class="empty-state">No topics match your search. Try another keyword or level.</div>';
  el.querySelectorAll("[data-topic]").forEach(cb=>cb.addEventListener("change",e=>{
    const key=e.target.dataset.topic; state.topics=e.target.checked?[...new Set([...state.topics,key])]:state.topics.filter(k=>k!==key);
    if(e.target.checked) recordActivity(); saveState(); renderSyllabus(); renderPlanner(); renderAnalytics();
  }));
  el.querySelectorAll(".module-header").forEach(header=>{
    const toggle=()=>{const topics=header.nextElementSibling;const hidden=topics.style.display==="none";topics.style.display=hidden?"":"none";header.setAttribute("aria-expanded",String(hidden));header.querySelector(".chevron").textContent=hidden?"⌄":"›";};
    header.addEventListener("click",toggle);header.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();toggle();}});
  });
}
function renderCodingTasks(){
  const el=document.getElementById("coding-tasks");
  const select=document.getElementById("program-day-select");
  const previous=document.getElementById("previous-program-day"), next=document.getElementById("next-program-day");
  const day=dailyPrograms.find(item=>item.day===currentProgramDay)||dailyPrograms[0];
  if(select){
    if(!select.options.length) select.innerHTML=dailyPrograms.map(item=>`<option value="${item.day}">Day ${item.day} — ${item.title}</option>`).join("");
    select.value=String(day.day);
  }
  if(previous) previous.disabled=day.day===1;
  if(next) next.disabled=day.day===dailyPrograms.length;
  const completed=day.tasks.filter(t=>state.tasks.includes(t.id)).length;
  const overview=document.getElementById("program-day-overview");
  if(overview) overview.innerHTML=`<div class="program-day-meta"><span class="program-day-badge">DAY ${String(day.day).padStart(2,"0")}</span><span class="day-progress" id="day-program-progress">${completed}/3 programs completed</span></div><h4>${day.title}</h4><p>${day.topics}</p><a href="${day.lessonUrl}" target="_blank" rel="noopener noreferrer">${day.lessonLabel}</a>`;
  el.innerHTML=day.tasks.map((t,i)=>`<div class="task-item daily-program-card"><input type="checkbox" data-task="${t.id}" aria-label="Mark Day ${day.day} Program ${i+1} complete" ${state.tasks.includes(t.id)?"checked":""}><div class="task-content"><div class="program-title-row"><span class="program-number">PROGRAM ${i+1}</span><span class="program-filename">${t.file}</span></div><strong>${t.title}</strong><p>${t.desc}</p><button class="steps-btn" data-steps="${t.id}" aria-expanded="false" aria-controls="steps-${t.id}">Show coding steps ↓</button><div class="steps-panel" id="steps-${t.id}" hidden><p class="steps-intro">Follow these steps in order. Write the Python code yourself; no complete solution is given.</p><ol>${t.steps.map(step=>`<li>${step}</li>`).join("")}</ol></div></div></div>`).join("");
  el.querySelectorAll("[data-task]").forEach(cb=>cb.addEventListener("change",e=>{
    const id=e.target.dataset.task;state.tasks=e.target.checked?[...new Set([...state.tasks,id])]:state.tasks.filter(x=>x!==id);
    if(e.target.checked)recordActivity();saveState();renderAnalytics();
    const count=day.tasks.filter(t=>state.tasks.includes(t.id)).length;
    const progress=document.getElementById("day-program-progress");if(progress)progress.textContent=`${count}/3 programs completed`;
  }));
  el.querySelectorAll("[data-steps]").forEach(btn=>btn.addEventListener("click",()=>{const panel=document.getElementById("steps-"+btn.dataset.steps);const willOpen=panel.hidden;panel.hidden=!willOpen;btn.setAttribute("aria-expanded",String(willOpen));btn.textContent=willOpen?"Hide coding steps ↑":"Show coding steps ↓";}));
}
function chooseProgramDay(day){
  currentProgramDay=Math.max(1,Math.min(dailyPrograms.length,Number(day)||1));
  state.currentProgramDay=currentProgramDay;saveState();renderCodingTasks();
}
function renderQuiz(){
  const el=document.getElementById("quiz-area"); if(!el) return;
  el.innerHTML=`<div class="progress-row"><span>${activeQuestions.length} questions this round</span><span>${questions.length}-question bank</span></div><p class="muted small">Each attempt randomly selects ${Math.min(QUESTIONS_PER_ATTEMPT,questions.length)} questions from the Python foundations bank. Answer every question, submit to see explanations, then try again for a new set.</p><div class="quiz-form">${activeQuestions.map((q,qi)=>`<div class="quiz-block"><p class="quiz-question">${qi+1}. ${q.q}</p><div>${q.options.map((o,i)=>`<label class="quiz-option ${quizGrade&&i===q.answer?"answer-correct":""}"><input type="radio" name="quiz-${qi}" value="${i}" ${quizAnswers[qi]===i?"checked":""} ${quizGrade!==null?"disabled":""}>${o}</label>`).join("")}</div>${quizGrade!==null?`<div class="quiz-explanation ${quizAnswers[qi]===q.answer?"correct":"incorrect"}">${quizAnswers[qi]===q.answer?"Correct. ":`Correct answer: ${q.options[q.answer]}. `}${q.why}</div>`:""}</div>`).join("")}</div><div id="quiz-feedback" class="quiz-feedback">${quizGrade!==null?`Your score: ${quizGrade.score}/${activeQuestions.length} (${quizGrade.percent}%). ${quizGrade.percent>=70?"Good work! Keep going.":"Review the explanations and practise again."}`:""}</div><div class="quiz-controls">${quizGrade===null?'<button class="primary-btn" id="submit-quiz">Submit quiz</button>':'<button class="primary-btn" id="retry-quiz">Try a new set</button>'}</div>`;
  el.querySelectorAll('input[type="radio"]').forEach(r=>r.addEventListener("change",e=>{const qi=Number(e.target.name.split("-")[1]);quizAnswers[qi]=Number(e.target.value);}));
  const submit=document.getElementById("submit-quiz");
  if(submit) submit.addEventListener("click",()=>{
    if(Object.keys(quizAnswers).length<activeQuestions.length){const feedback=document.getElementById("quiz-feedback");feedback.textContent="Please answer all questions before submitting.";feedback.className="quiz-feedback incorrect";return;}
    const score=activeQuestions.reduce((n,q,i)=>n+(quizAnswers[i]===q.answer?1:0),0),percent=Math.round(score/activeQuestions.length*100);
    quizGrade={score,percent};state.quizAttempts.push({date:localDateKey(),score,total:activeQuestions.length,percent,bankSize:questions.length});recordActivity();saveState();renderQuiz();renderAnalytics();
  });
  const retry=document.getElementById("retry-quiz"); if(retry) retry.addEventListener("click",()=>{quizAnswers={};quizGrade=null;activeQuestions=pickQuizQuestions();renderQuiz();});
}
function renderProjects(){
  const search=(document.getElementById("project-search").value||"").toLowerCase(),level=document.getElementById("project-level").value,el=document.getElementById("projects-grid");
  const list=projects.filter(p=>(level==="all"||p.level===level)&&(p.title+" "+p.desc+" "+p.tags.join(" ")).toLowerCase().includes(search));
  el.innerHTML=list.length?list.map(p=>`<article class="project-card"><div class="project-icon">${p.icon}</div><h3>${p.title}</h3><p>${p.desc}</p><div class="tag-row">${p.tags.map(t=>`<span class="tag">${t}</span>`).join("")}<span class="tag">${p.level}</span></div><div class="project-bottom"><label><input type="checkbox" data-project="${p.id}" ${state.projects.includes(p.id)?"checked":""}> Completed</label><a href="${p.link}" target="_blank" rel="noopener noreferrer">Reference ↗</a></div></article>`).join(""):'<div class="empty-state">No projects match your search.</div>';
  el.querySelectorAll("[data-project]").forEach(cb=>cb.addEventListener("change",e=>{const id=e.target.dataset.project;state.projects=e.target.checked?[...new Set([...state.projects,id])]:state.projects.filter(x=>x!==id);if(e.target.checked)recordActivity();saveState();renderAnalytics();}));
}
function renderResources(){document.getElementById("resources-grid").innerHTML=resources.map(r=>`<article class="resource-card"><span class="resource-type">${r.type}</span><h3>${r.title}</h3><p>${r.desc}</p><a href="${r.url}" target="_blank" rel="noopener noreferrer">${r.label}</a></article>`).join("");}

function getRecommendation(){
  const topicList=allTopics();
  const next=topicList.find(t=>!state.topics.includes(t.key));
  const latest=state.quizAttempts[state.quizAttempts.length-1];
  const goal=state.profile.goal||DEFAULT_PROFILE.goal;
  if(latest && latest.percent<70){
    const python=topicList.find(t=>t.phase.id===1&&!state.topics.includes(t.key));
    return {title:"Strengthen your foundations",body:`Your latest Python quiz score was ${latest.percent}%. Review fundamental concepts and retake the quiz before adding more difficult material.`,action:python?`Start with ${python.title}`:"Review the Python foundations and retake the quiz",topic:python,button:"Review syllabus"};
  }
  if(next){
    let reason=`This is the next incomplete topic in your roadmap. It supports your goal of becoming a ${goal}.`;
    if(goal==="Data Scientist"&&next.phase.id===3) reason="You are ready to develop practical data-analysis skills relevant to a Data Scientist role.";
    if(goal==="Generative AI Developer"&&next.phase.id===7) reason="Your saved progress suggests you are ready to study LLMs, embeddings, and retrieval-augmented generation.";
    return {title:"Your recommended next topic",body:reason,action:next.title,topic:next,button:"Open syllabus"};
  }
  const project=projects.find(p=>!state.projects.includes(p.id));
  return {title:"Turn your learning into a portfolio",body:"You have marked every syllabus topic complete. Build and document a project to demonstrate your skills.",action:project?project.title:"Review your strongest projects",topic:null,project,button:"Open projects"};
}
function renderRecommendation(containerId){
  const el=document.getElementById(containerId); if(!el) return;
  const r=getRecommendation();
  el.innerHTML=`<div class="recommendation-icon">✦</div><div class="recommendation-copy"><p class="eyebrow">RULE-BASED RECOMMENDATION</p><h3>${r.title}</h3><p>${r.body}</p><strong>${r.action}</strong></div><button class="secondary-btn recommendation-action">${r.button} →</button>`;
  el.querySelector(".recommendation-action").addEventListener("click",()=>go(r.project?"projects":"syllabus"));
}
function fillProfile(){
  document.getElementById("profile-level").value=state.profile.level;
  document.getElementById("profile-goal").value=state.profile.goal;
  document.getElementById("profile-hours").value=String(state.profile.hours);
  document.getElementById("profile-days").value=String(state.profile.days);
}
function makeWeeklyPlan(){
  state.profile={level:document.getElementById("profile-level").value,goal:document.getElementById("profile-goal").value,hours:Number(document.getElementById("profile-hours").value),days:Number(document.getElementById("profile-days").value)};
  const pending=allTopics().filter(t=>!state.topics.includes(t.key));
  const perDay=state.profile.hours>=2?2:1;
  const limit=state.profile.days*perDay;
  state.plan={generatedAt:localDateKey(),topicKeys:pending.slice(0,limit).map(t=>t.key),goal:state.profile.goal,hours:state.profile.hours,days:state.profile.days};
  saveState(); renderPlanner();
}
function renderPlanner(){
  const list=document.getElementById("weekly-plan");if(!list)return;
  const summary=document.getElementById("plan-summary");
  if(!state.plan){summary.textContent="Generate a plan to get started.";list.innerHTML='<div class="empty-state">Set your learning profile above and choose “Generate my weekly plan”. Your plan will be saved on this device.</div>';return;}
  const plan=state.plan,selected=Number(plan.days)||5,hours=Number(plan.hours)||1;
  summary.textContent=`${selected} study days · ${hours} hour${hours===1?"":"s"} per day · Goal: ${plan.goal||state.profile.goal}`;
  const topics=allTopics(),slots=[];
  for(let i=0;i<selected;i++){
    const date=new Date();date.setHours(0,0,0,0);date.setDate(date.getDate()+Math.round(i*6/Math.max(1,selected-1)));
    const keys=(plan.topicKeys||[]).slice(i*(hours>=2?2:1),(i+1)*(hours>=2?2:1));
    slots.push({date:localDateKey(date),keys});
  }
  list.innerHTML=slots.map((slot,idx)=>{
    const items=slot.keys.map(key=>topics.find(t=>t.key===key)).filter(Boolean);
    const done=items.filter(t=>state.topics.includes(t.key)).length;
    let inner=items.length?items.map(t=>`<label class="plan-topic"><input type="checkbox" data-plan-topic="${t.key}" ${state.topics.includes(t.key)?"checked":""}><span><strong>${t.title}</strong><small>${t.phase.title}</small></span><em>${state.topics.includes(t.key)?"Done":"Topic"}</em></label>`).join(""):`<div class="plan-rest"><strong>${plan.topicKeys.length?"Revision and coding practice":"Choose a portfolio project"}</strong><p>${plan.topicKeys.length?"Review your notes, solve one coding exercise, and explain the topic without looking at the answer.":"All syllabus topics are marked complete. Use this day to build, test, or document a portfolio project."}</p><button class="hint-btn plan-project-link">${plan.topicKeys.length?"Open daily practice":"Browse projects"} →</button></div>`;
    return `<article class="day-card"><div class="day-card-top"><span class="day-number">DAY ${String(idx+1).padStart(2,"0")}</span><span class="day-date">${formatDate(slot.date,{weekday:"short",month:"short",day:"numeric"})}</span></div><div class="day-card-title"><h3>${idx===0?"Start here":idx===selected-1?"Weekly review":"Study session"}</h3><span class="day-done">${done}/${items.length||0}</span></div><div class="plan-topic-list">${inner}</div><div class="day-card-footer"><span>Suggested time</span><strong>${hours}h</strong></div></article>`;
  }).join("");
  list.querySelectorAll("[data-plan-topic]").forEach(cb=>cb.addEventListener("change",e=>{
    const key=e.target.dataset.planTopic;state.topics=e.target.checked?[...new Set([...state.topics,key])]:state.topics.filter(k=>k!==key);if(e.target.checked)recordActivity();saveState();renderPlanner();renderSyllabus();renderAnalytics();
  }));
  list.querySelectorAll(".plan-project-link").forEach(btn=>btn.addEventListener("click",()=>go(plan.topicKeys.length?"daily":"projects")));
}

function renderAnalytics(){
  const topics=allTopics(),completed=topics.filter(t=>state.topics.includes(t.key)).length;
  const avg=state.quizAttempts.length?Math.round(state.quizAttempts.reduce((n,a)=>n+a.percent,0)/state.quizAttempts.length):null;
  const stats=document.getElementById("analytics-stats");if(!stats)return;
  stats.innerHTML=[
    ["Syllabus complete",`${Math.round(completed/topics.length*100)}%`],
    ["Total study time",formatDuration(totalStudySeconds())],
    ["Quiz attempts",String(state.quizAttempts.length)],
    ["Average quiz score",avg===null?"—":`${avg}%`]
  ].map(([label,value])=>`<div class="analytics-stat"><span>${label}</span><strong>${value}</strong></div>`).join("");
  const dates=[];for(let i=6;i>=0;i--){const d=new Date();d.setHours(0,0,0,0);d.setDate(d.getDate()-i);dates.push(localDateKey(d));}
  const times=dates.map(date=>state.sessions.filter(s=>s.date===date).reduce((n,s)=>n+(Number(s.seconds)||0),0));
  const max=Math.max(...times,60);
  document.getElementById("study-chart").innerHTML=`<div class="chart-bars">${dates.map((d,i)=>`<div class="bar-column"><div class="bar-value">${times[i]>=3600?(times[i]/3600).toFixed(1)+"h":Math.round(times[i]/60)+"m"}</div><div class="bar-track"><span style="height:${Math.max(times[i]?5:0, times[i]/max*100)}%"></span></div><small>${formatDate(d,{weekday:"short"})}</small></div>`).join("")}</div><p class="chart-footnote">Logged focus sessions only. Untracked study time is not included.</p>`;
  document.getElementById("stage-chart").innerHTML=phases.map((p,phaseIndex)=>{const done=p.topics.filter((_,i)=>state.topics.includes(`${p.id}-${i}`)).length,pct=Math.round(done/p.topics.length*100);return `<div class="stage-row"><div><span>${phaseIndex+1}. ${p.title}</span><strong>${pct}%</strong></div><div class="progress-track"><span style="width:${pct}%"></span></div></div>`;}).join("");
  const history=document.getElementById("quiz-history");
  history.innerHTML=state.quizAttempts.length?[...state.quizAttempts].reverse().slice(0,8).map(a=>`<div class="history-row"><div><strong>${formatDate(a.date,{year:"numeric",month:"short",day:"numeric"})}</strong><small>${a.score}/${a.total} correct</small></div><span class="score-pill ${a.percent>=70?"score-good":"score-low"}">${a.percent}%</span></div>`).join(""):'<div class="empty-state compact-empty">No quiz attempts yet. Complete the Python basics quiz in Daily practice to see your history.</div>';
  renderRecommendation("analytics-recommendation");
}
function downloadBlob(content,type,filename){
  const blob=new Blob([content],{type}),url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download=filename;document.body.appendChild(a);a.click();a.remove();URL.revokeObjectURL(url);
}
function exportJSON(){
  const report={app:"AI/ML Pathway",exportedAt:new Date().toISOString(),profile:state.profile,progress:{topics:state.topics,practiceTasks:state.tasks,completedProjects:state.projects,currentProgramDay:state.currentProgramDay},study:{activityDays:state.activityDays,sessions:state.sessions,weeklyPlan:state.plan},quizAttempts:state.quizAttempts};
  downloadBlob(JSON.stringify(report,null,2),"application/json",`aiml-pathway-backup-${localDateKey()}.json`);
}
function csvCell(value){const s=String(value??"");return `"${s.replace(/"/g,'""')}"`;}
function exportCSV(){
  const topics=allTopics(),rows=[["Section","Item","Status","Details"],...topics.map(t=>["Syllabus",t.title,state.topics.includes(t.key)?"Completed":"Not completed",t.phase.title]),...dailyPrograms.flatMap(day=>day.tasks.map(t=>["Daily Python program",`Day ${day.day}: ${t.title}`,state.tasks.includes(t.id)?"Completed":"Not completed",`${day.title} — ${t.desc}`])),...projects.map(p=>["Project",p.title,state.projects.includes(p.id)?"Completed":"Not completed",p.level]),...state.quizAttempts.map((q,i)=>["Quiz attempt",`Attempt ${i+1}`,`${q.percent}%`,`${q.score}/${q.total} on ${q.date}`]),...state.sessions.map((ss,i)=>["Study session",`Session ${i+1}`,formatDuration(ss.seconds),ss.date])];
  downloadBlob(rows.map(row=>row.map(csvCell).join(",")).join("\r\n"),"text/csv;charset=utf-8",`aiml-pathway-report-${localDateKey()}.csv`);
}
function importJSON(file){
  const reader=new FileReader();reader.onload=()=>{
    try{
      const data=JSON.parse(reader.result),incoming=data.progress?{topics:data.progress.topics,tasks:data.progress.practiceTasks,projects:data.progress.completedProjects,currentProgramDay:data.progress.currentProgramDay,profile:data.profile,activityDays:data.study?.activityDays,sessions:data.study?.sessions,plan:data.study?.weeklyPlan,quizAttempts:data.quizAttempts}:data;
      if(!incoming||!Array.isArray(incoming.topics)||!Array.isArray(incoming.tasks)||!Array.isArray(incoming.projects))throw new Error("This file does not look like an AI/ML Pathway backup.");
      state={...EMPTY_STATE,...state,...incoming,profile:{...DEFAULT_PROFILE,...(incoming.profile||{})},topics:incoming.topics,tasks:incoming.tasks,projects:incoming.projects,activityDays:incoming.activityDays||[],sessions:incoming.sessions||[],quizAttempts:incoming.quizAttempts||[],currentProgramDay:Number(incoming.currentProgramDay)||1};
      currentProgramDay=Math.max(1,Math.min(dailyPrograms.length,Number(state.currentProgramDay)||1));
      saveState();fillProfile();renderSyllabus();renderCodingTasks();renderProjects();renderPlanner();renderAnalytics();alert("Backup imported successfully.");
    }catch(err){alert(`Could not import this backup: ${err.message}`);}
  };reader.readAsText(file);
}

function displayTimer(){const mins=Math.floor(timerRemaining/60),secs=timerRemaining%60;document.getElementById("timer-display").textContent=`${String(mins).padStart(2,"0")}:${String(secs).padStart(2,"0")}`;const ring=document.querySelector(".timer-ring");if(ring){const progress=timerDuration?Math.max(0,Math.min(100,(timerDuration-timerRemaining)/timerDuration*100)):0;ring.style.background=`conic-gradient(#7862ea ${progress}%, #e9e4ff ${progress}%)`;}}
function setTimerStatus(text){document.getElementById("timer-status").textContent=text;}
function startTimer(){
  if(timerRunning)return;
  if(timerRemaining<=0){timerDuration=Number(document.getElementById("timer-duration").value);timerRemaining=timerDuration;displayTimer();}
  timerRunning=true;document.getElementById("timer-start").disabled=true;document.getElementById("timer-pause").disabled=false;document.getElementById("timer-save").disabled=true;setTimerStatus("Focus session running. Keep this tab open for the most accurate timer.");
  timerInterval=setInterval(()=>{timerRemaining=Math.max(0,timerRemaining-1);displayTimer();if(timerRemaining===0){pauseTimer();setTimerStatus("Focus session complete. Save it below to add it to your study history.");document.getElementById("timer-save").disabled=false;}},1000);
}
function pauseTimer(){if(timerInterval)clearInterval(timerInterval);timerInterval=null;timerRunning=false;document.getElementById("timer-start").disabled=false;document.getElementById("timer-pause").disabled=true;}
function resetTimer(){pauseTimer();timerDuration=Number(document.getElementById("timer-duration").value);timerRemaining=timerDuration;displayTimer();document.getElementById("timer-save").disabled=true;setTimerStatus("Timer reset. Ready when you are.");}
function saveTimerSession(){
  pauseTimer();const elapsed=timerDuration-timerRemaining;
  if(elapsed<=0){setTimerStatus("Start a timer before saving a session.");return;}
  state.sessions.push({date:localDateKey(),seconds:elapsed,goal:state.profile.goal});recordActivity();saveState();renderAnalytics();document.getElementById("timer-save").disabled=true;timerDuration=Number(document.getElementById("timer-duration").value);timerRemaining=timerDuration;displayTimer();setTimerStatus(`Saved ${formatDuration(elapsed)} of focus time. Great work!`);
}
function go(view){
  document.querySelectorAll(".view").forEach(v=>v.classList.toggle("active",v.id==="view-"+view));
  document.querySelectorAll(".nav-link").forEach(b=>b.classList.toggle("active",b.dataset.view===view));
  const titles={dashboard:"Dashboard",syllabus:"Complete syllabus",daily:"Daily practice",planner:"Study planner",analytics:"Analytics & reports",projects:"Projects & portfolio",resources:"Learning resources"};
  document.getElementById("page-title").textContent=titles[view]||"Dashboard";
  if(view==="syllabus")renderSyllabus();if(view==="daily"){renderCodingTasks();renderQuiz();}if(view==="projects")renderProjects();if(view==="planner"){fillProfile();renderPlanner();}if(view==="analytics")renderAnalytics();
  window.scrollTo({top:0,behavior:"smooth"});
}

document.querySelectorAll(".nav-link").forEach(b=>b.addEventListener("click",()=>go(b.dataset.view)));
document.querySelectorAll("[data-go]").forEach(b=>b.addEventListener("click",()=>go(b.dataset.go)));
document.getElementById("topic-search").addEventListener("input",renderSyllabus);
let currentProgramDay=Number(state.currentProgramDay)||1;
document.getElementById("program-day-select").addEventListener("change",e=>chooseProgramDay(e.target.value));
document.getElementById("previous-program-day").addEventListener("click",()=>chooseProgramDay(currentProgramDay-1));
document.getElementById("next-program-day").addEventListener("click",()=>chooseProgramDay(currentProgramDay+1));
document.getElementById("level-filter").addEventListener("change",renderSyllabus);
document.getElementById("project-search").addEventListener("input",renderProjects);
document.getElementById("project-level").addEventListener("change",renderProjects);
document.getElementById("profile-form").addEventListener("submit",e=>{e.preventDefault();makeWeeklyPlan();});
document.getElementById("timer-duration").addEventListener("change",()=>{if(!timerRunning)resetTimer();});
document.getElementById("timer-start").addEventListener("click",startTimer);
document.getElementById("timer-pause").addEventListener("click",()=>{pauseTimer();setTimerStatus("Timer paused. Resume when you are ready, or save the session.");document.getElementById("timer-save").disabled=timerDuration===timerRemaining;});
document.getElementById("timer-reset").addEventListener("click",resetTimer);
document.getElementById("timer-save").addEventListener("click",saveTimerSession);
document.getElementById("export-json").addEventListener("click",exportJSON);
document.getElementById("export-csv").addEventListener("click",exportCSV);
document.getElementById("import-json").addEventListener("change",e=>{if(e.target.files&&e.target.files[0])importJSON(e.target.files[0]);e.target.value="";});
document.getElementById("reset-progress").addEventListener("click",()=>{
  if(confirm("Clear all saved topics, practice tasks, projects, quiz results, study sessions, and planner preferences on this device?")){
    pauseTimer();state=freshState();currentProgramDay=1;quizAnswers={};quizGrade=null;
    try{localStorage.removeItem(STORAGE_KEY);localStorage.removeItem("aiml-pathway-progress-v1");}catch{}
    fillProfile();saveState();renderSyllabus();renderCodingTasks();renderProjects();renderQuiz();renderPlanner();renderAnalytics();resetTimer();
  }
});
fillProfile();displayTimer();renderDashboardPhases();renderSyllabus();renderCodingTasks();renderQuiz();renderProjects();renderResources();renderPlanner();renderAnalytics();updateStats();
