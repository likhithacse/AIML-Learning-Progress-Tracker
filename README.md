# AI/ML Pathway — Personalized Learning and Progress Tracker

A responsive mini-project built with HTML, CSS and vanilla JavaScript for students learning AI/ML from beginner to advanced. No backend or API key is required.

## Features
- Ten-stage AI/ML syllabus, with topic search, difficulty filters and completion tracking
- Dedicated Data Structures & Algorithms (DSA) phase with complexity analysis, Python data-structure tools, arrays, strings, searching, sorting, hashing, linked lists, stacks/queues, recursion/backtracking, trees, heaps, tries, graphs, greedy methods, dynamic programming, bit manipulation, number theory, string matching, range-query structures, and interview problem-solving patterns
- Personalized weekly plan based on saved progress, current level, career goal, daily study time and days per week
- Rule-based topic recommendation using incomplete syllabus topics and recent quiz performance
- A 30-day Python program plan aligned with W3Schools topics: exactly 3 coding programs each day (90 total), each with step-by-step instructions but no full solution; includes links to relevant W3Schools lessons. Days match the learning sequence: Day 1 Python basics and variables, Day 2 data types/numbers/casting, Day 3 strings, Day 4 Booleans/operators, then conditions, loops, collections, functions, OOP, modules, JSON, RegEx, exceptions, files, and projects. The 30-question Python foundations bank randomly selects 10 questions per attempt, with explanations and saved quiz history
- Quiz history and average quiz score
- Focus timer (25/45/60 minutes), saved study sessions and a daily activity streak
- Analytics charts for study time over the last seven days and progress by syllabus stage
- Portfolio project tracker and learning resource links
- Export a full JSON backup or CSV report; import a JSON backup
- Progress stored in browser localStorage; migrates earlier `aiml-pathway-progress-v1` topic/task/project records when available
- Responsive layout for desktop and mobile

## Run locally
1. Download and extract `ai_ml_learning_app.zip`.
2. Open the extracted `ai_ml_learning_app` folder in Visual Studio Code.
3. Double-click `index.html` to open it in a modern browser, or install the **Live Server** VS Code extension and choose **Open with Live Server**.
4. Open Daily Practice, choose Day 1 through Day 30, read that day’s linked W3Schools lesson, then complete the three programs. Use Previous day/Next day to move through the sequence. Use the Study Planner to set your goal and schedule, then mark topics/tasks as you complete them.

No Python, Node.js, database, server, or API credentials are required for this version.

## Project structure
- `index.html` — page structure, navigation and UI sections
- `style.css` — responsive visual design
- `app.js` — syllabus content, local progress storage, planner logic, quizzes, timer, recommendations, analytics and exports

## Important notes
- Data remains in the current browser and device; it does not sync between devices or users.
- The recommendation engine is **rule-based**, not a trained machine-learning model. This makes the app a web development / learning analytics mini-project with a foundation to add ML later.
- The timer logs elapsed time only when you click **Save completed session**. Keep the browser tab open while timing.
- Export a JSON backup periodically if you want to preserve or move your progress.
- The syllabus and projects are educational suggestions; follow course requirements and check dataset licensing before publishing work.

## DSA learning phase
The syllabus now includes a dedicated DSA phase immediately after Python foundations. It progresses from complexity and Python's built-in collections to core data structures and algorithms, followed by advanced/interview topics. The advanced items (such as segment trees, KMP, and bitmask DP) are later-stage study goals; learners should first become comfortable with arrays, strings, hashing, stacks/queues, recursion, sorting/searching, trees, graphs, greedy algorithms and foundational dynamic programming.
