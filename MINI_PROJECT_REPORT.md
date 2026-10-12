# Mini Project Report Outline

## Project title
**AI/ML Pathway — Personalized Learning and Progress Tracking System**

## 1. Abstract
AI/ML Pathway is a responsive web application designed to help learners follow a structured path from programming fundamentals through Data Structures & Algorithms (DSA), data analysis, and advanced Artificial Intelligence and Machine Learning topics. It combines a syllabus tracker, personalized weekly planner, coding practice, quizzes, focus timer, project portfolio tracker, progress analytics, and exportable learning reports. The current application is implemented with HTML, CSS, and vanilla JavaScript, with browser local storage used to retain progress on the current device.

## 2. Problem statement
Learners often use separate websites, notes, and spreadsheets to follow a technical syllabus and track their progress. This can make it difficult to decide what to study next, maintain a consistent routine, and see progress over time. The project brings these activities into one simple dashboard.

## 3. Objectives
- Provide an organized beginner-to-advanced AI/ML syllabus, including a dedicated DSA phase with core and advanced algorithm topics.
- Let learners record topic, task, and portfolio project completion.
- Generate a weekly plan based on available time, days per week, learning level, career goal, and unfinished topics.
- Assess Python foundations using a 30-question bank, with 10 randomly selected questions per attempt, answer explanations, and saved result history.
- Track focus sessions and daily activity.
- Visualize topic completion and logged study time.
- Export and restore learning progress.

## 4. Technologies used
- **HTML5:** application structure, forms, navigation and page sections.
- **CSS3:** responsive layout, visual styling, charts and mobile adjustments.
- **JavaScript:** syllabus data, planner rules, quiz evaluation, timer, recommendations, analytics and file export/import.
- **localStorage:** local progress persistence in the user's browser.

No server, database, paid API, or external JavaScript library is required for the current version.

## 5. Main modules
1. Dashboard and overall progress summary.
2. Complete syllabus with search, level filters, and topic completion, including a comprehensive DSA phase.
3. Daily coding tasks with ordered instructions to help learners write their own solutions, plus a 30-question Python foundations bank that randomly selects 10 questions per attempt and explains each answer after submission.
4. Personalized weekly study planner and focus timer.
5. Rule-based next-topic recommendation engine.
6. Analytics: quiz history, stage completion and seven-day study-time chart.
7. Project and GitHub portfolio tracker.
8. Learning resource directory.
9. CSV/JSON export and JSON backup import.

## 6. Recommendation and planning logic
The current recommendation engine uses transparent rules, rather than a trained machine-learning model. It recommends review of Python foundations when the latest quiz score is below 70%, otherwise it suggests the next incomplete syllabus topic. If the syllabus is marked complete, it recommends an unfinished portfolio project. Weekly plans select the next incomplete topics and distribute them across the selected number of study days. Career-goal settings are used to contextualize recommendations.

## 7. Data stored
The browser stores completed topic keys, completed practice task IDs, completed project IDs, learner preferences, the generated plan, activity dates, focus-session durations, and quiz attempts. This data remains in the current browser profile and does not automatically synchronize with another device or user account.

## 8. Testing checklist
- Confirm all navigation sections open correctly.
- Search the syllabus and filter by learning level.
- Mark and unmark a topic, coding task, and project.
- Generate a plan with different study durations and days per week.
- Complete a quiz and verify score, explanation, and history.
- Start, pause, reset, and save a focus session.
- Verify the analytics summaries and stage progress.
- Export a JSON backup and CSV summary; import a JSON backup.
- Check the layout at desktop and mobile widths.

## 9. Current limitations
- Progress is local to one browser/device and there are no user accounts or server-side database.
- The recommendation engine is rule-based; the app does not train or call a machine-learning model.
- The built-in question bank currently focuses on Python foundations; topic-specific statistics, data science, and ML quizzes can be added later.
- Study time is counted only for saved focus-timer sessions, not for passive time spent browsing lessons.

## 10. Future enhancements
- Add a Python Flask/FastAPI backend and SQLite/PostgreSQL database for user accounts and synchronized progress.
- Add topic-specific quizzes and revision scheduling.
- Gather consented, privacy-aware learning data and evaluate a genuine ML model for topic recommendation.
- Add downloadable PDF reports and richer portfolio integrations.
- Add automated tests and deploy the app to a hosting platform.

## 11. Conclusion
AI/ML Pathway gives learners a single interface to organize study, practise Python, track progress, and plan portfolio work. Its modular front-end architecture can be extended with a backend and a properly evaluated machine-learning recommendation model in a future version.


## Daily Python Practice Module
The Daily Practice module contains a 30-day sequence aligned to W3Schools Python tutorial topics. Day 1 begins with Python basics and variables, Day 2 covers data types/numbers/casting, Day 3 covers strings, and Day 4 covers Booleans/operators, following the learner’s current schedule. Every day provides exactly three coding exercises, a relevant W3Schools lesson link, a suggested Python filename for each exercise, and a progressive list of implementation steps rather than full source solutions. Users can move between days, mark each program complete, and preserve this progress in browser local storage. The curriculum covers fundamentals, variables, types, strings, operators, conditions, loops, lists, tuples, sets, dictionaries, functions, lambda/recursion, arrays, OOP, inheritance, iterators, scope, modules, dates/math/random, JSON, RegEx, exceptions, formatting, file handling and capstone practice.

## DSA syllabus coverage
The DSA phase introduces abstract data types and complexity analysis, Python structures and utility modules, arrays, strings, matrices, prefix sums, two pointers, sliding windows, search and sort, hashing, linked lists, stacks, queues, recursion, backtracking, binary trees, BSTs, heaps, tries, graph traversal and advanced graph algorithms, union-find, greedy algorithms, dynamic programming, bit manipulation, number theory, string matching, range-query structures, sweep-line/interval methods, divide and conquer, and interview problem-solving/testing practices. Advanced topics are presented as later-stage extensions after the fundamentals.
