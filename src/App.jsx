import React, { useState } from "react";
import {
  ChevronDown,
  ChevronRight,
  Check,
  Clock,
  Target,
  FileText,
  Play,
  Pause,
  RotateCcw,
  Award,
  Briefcase,
  Code,
  Database,
  TestTube,
  Zap,
  Download,
  Upload,
  BookOpen,
  Timer,
  Coffee,
  Brain,
} from "lucide-react";

const roadmapData = {
  preWeek: {
    title: "Pre-Week 0: Immediate Actions",
    subtitle: "Do Today - Before Starting",
    icon: Zap,
    days: [
      {
        id: "pre-1",
        title: "Action 1: Book ISTQB Exam",
        duration: "30 minutes",
        objective: "Create deadline urgency - 40% of London jobs mention ISTQB",
        tasks: [
          {
            title: "Schedule ISTQB Foundation Level exam for 2-3 weeks out",
            details:
              "Book via Pearson VUE or BCS website. Having a fixed date creates urgency and structures your study schedule.",
            resources: [
              "https://www.bcs.org/qualifications-and-certifications/certifications-for-professionals/software-testing-certifications/",
              "https://home.pearsonvue.com/",
            ],
          },
        ],
      },
      {
        id: "pre-2",
        title: "Action 2: Create Draft CV",
        duration: "2 hours",
        objective:
          "Have a working CV ready to iterate on throughout the program",
        tasks: [
          {
            title: "Build 1-page CV highlighting CS degree and dev experience",
            details:
              "Keep it concise. One page maximum. Focus on transferable skills.",
          },
          {
            title:
              "Write professional summary (3 lines mentioning QA transition)",
            details:
              "Example: 'Software developer with 2 years experience transitioning to QA Automation. Building portfolio with Playwright and TypeScript. ISTQB certified.'",
          },
          {
            title: "Create technical skills section",
            details:
              "List languages you know + 'learning Playwright'. Be honest about proficiency levels.",
          },
          {
            title: "Add experience section with QA mindset framing",
            details:
              "Reframe past work: 'Identified and resolved bugs' instead of 'Fixed code'. Think testing perspective.",
          },
          {
            title: "Add education and portfolio placeholder",
            details:
              "Portfolio section: 'Currently building - [GitHub link]'. Update as you progress.",
          },
          {
            title: "Save as PDF and DOCX",
            details: "Some ATS systems prefer DOCX. Always have both ready.",
          },
        ],
      },
      {
        id: "pre-3",
        title: "Action 3: LinkedIn Quick Update",
        duration: "30 minutes",
        objective: "Signal to recruiters you're transitioning to QA",
        tasks: [
          {
            title:
              "Update headline with QA Automation, Playwright, ISTQB Candidate",
            details:
              "Headline is searchable. Include keywords recruiters search for.",
          },
          {
            title: "Turn on 'Open to Work' (recruiters only)",
            details:
              "Shows green badge to recruiters only, not your current employer.",
          },
          {
            title: "Add GitHub link to Featured section",
            details: "Even if empty now - you'll populate it this week.",
          },
          {
            title: "Set job preferences to Junior QA roles in London",
            details:
              "LinkedIn will suggest relevant jobs and alert recruiters.",
          },
        ],
      },
      {
        id: "pre-4",
        title: "Action 4: Set Up GitHub",
        duration: "30 minutes",
        objective: "Establish professional online presence for your portfolio",
        tasks: [
          {
            title: "Create account with professional username",
            details:
              "Use firstname-lastname format. Avoid numbers or nicknames.",
          },
          {
            title: "Add profile photo",
            details:
              "Professional headshot. Same photo as LinkedIn for consistency.",
          },
          {
            title: "Create public repo: qa-automation-portfolio",
            details:
              "This will house all your test projects. Make it public from day one.",
          },
          {
            title: "Write basic README",
            details:
              "State you're building a QA automation portfolio. Update weekly.",
          },
        ],
      },
      {
        id: "pre-5",
        title: "Action 5: Job Search Setup",
        duration: "30 minutes",
        objective: "Prepare infrastructure for systematic job hunting",
        tasks: [
          {
            title:
              "Create Excel tracker with columns: Company, Role, Applied Date, Status, Salary, Location, Notes",
            details:
              "Track everything. You'll apply to 50+ jobs - memory won't suffice.",
          },
          {
            title: "Set up job alerts on LinkedIn, Indeed, Glassdoor",
            details:
              "Keywords: 'Junior QA', 'QA Automation', 'Playwright', 'SDET'. Location: London.",
          },
          {
            title: "List 20 target companies",
            details:
              "Research companies you'd love to work for. Check their careers pages directly.",
          },
        ],
      },
    ],
  },
  week1: {
    title: "Week 1: JavaScript/TypeScript + Portfolio Launch",
    subtitle: "8 hours/day",
    icon: Code,
    days: [
      {
        id: "d1",
        title: "Day 1 (Monday) - JavaScript Arrays & Objects + Go Public",
        duration: "8 hours",
        objective: "Master JS data structures + create online visibility",
        tasks: [
          {
            title: "Hour 1-2: Array Methods",
            details:
              "Learn and practice map(), filter(), reduce(), find(), some(), every(). Create 10 exercises that transform arrays of user data. These are critical for test data manipulation.",
            resources: ["https://javascript.info/array-methods"],
            goal: "Fluency with array transformations",
          },
          {
            title: "Hour 3-4: Objects & Destructuring",
            details:
              "Master object creation, nested objects, destructuring, spread operator. Build 10 exercises manipulating user/product objects.",
            why: "API responses are objects - you need to extract and validate data",
          },
          {
            title: "Hour 5-6: Advanced Object Patterns",
            details:
              "Learn Object.keys(), Object.values(), Object.entries(), optional chaining (?.), nullish coalescing (??). Practice transforming API response-like objects.",
          },
          {
            title: "Hour 7: Mini Project - Fetch JSONPlaceholder API",
            details:
              "Fetch data from https://jsonplaceholder.typicode.com/users. Get users, extract specific fields, filter by criteria, display results.",
            resources: ["https://jsonplaceholder.typicode.com/"],
          },
          {
            title: "Hour 8: Push code to GitHub, apply to 5 Easy Apply jobs",
            details:
              "Push your practice code (even if messy). Make repo public. Apply to 5 jobs to overcome application paralysis.",
            goal: "Test the waters, start building momentum",
          },
        ],
        deliverables: [
          "20 JavaScript exercises completed",
          "API fetch script working",
          "Code on GitHub",
          "5 applications submitted",
        ],
      },
      {
        id: "d2",
        title: "Day 2 (Tuesday) - Async JavaScript",
        duration: "8 hours",
        objective: "Master promises and async/await for API testing",
        tasks: [
          {
            title: "Hour 1-2: Promises Fundamentals",
            details:
              "Understand promise states, .then(), .catch(), .finally(), chaining. Convert 5 callback functions to promises.",
            why: "Common mistake to learn: Forgetting to return in .then()",
          },
          {
            title: "Hour 3-4: Async/Await",
            details:
              "Rewrite promise chains using modern syntax. Learn async functions, await keyword, try/catch error handling. Convert all your promise code to async/await.",
          },
          {
            title: "Hour 5-6: Parallel Requests",
            details:
              "Learn Promise.all(), Promise.allSettled(), Promise.race(). Understand failure scenarios - what happens when one promise rejects?",
          },
          {
            title: "Hour 7-8: Build Async Project",
            details:
              "Fetch from 3 JSONPlaceholder endpoints simultaneously (/users, /posts, /comments). Combine the data. Implement retry logic (3 attempts with exponential backoff). Handle errors gracefully.",
          },
        ],
        deliverables: [
          "15 async/await exercises",
          "Retry logic implemented",
          "Multi-endpoint async project working",
        ],
      },
      {
        id: "d3",
        title: "Day 3 (Wednesday) - DOM, Events & Playwright Setup",
        duration: "8 hours",
        objective:
          "DOM manipulation understanding + Playwright environment ready",
        tasks: [
          {
            title: "Hour 1-2: DOM Basics",
            details:
              "Learn querySelector, querySelectorAll, createElement, appendChild. Create 5 DOM manipulation examples.",
            why: "Understanding DOM helps you choose better selectors in Playwright",
          },
          {
            title: "Hour 2-3: Event Handling",
            details:
              "Learn addEventListener, event bubbling vs capturing, event.preventDefault(). Build interactive click counter and form with validation.",
            why: "Event bubbling understanding prevents flaky tests",
          },
          {
            title: "Hour 4-5: Node.js Setup",
            details:
              "Install Node.js v20 LTS. Learn package.json, npm install, CommonJS vs ES Modules. Create first Node script and run it.",
          },
          {
            title: "Hour 6-7: Playwright Installation",
            details:
              "Run: npm init playwright@latest. Explore project structure, playwright.config.ts, example tests. Execute example tests, open HTML report.",
          },
          {
            title: "Hour 8: First 5 Playwright Tests",
            details:
              "Test site: https://example.com or https://duckduckgo.com. Write tests for: Navigation, Element visibility, Clicking links, Form input, Text assertions.",
          },
        ],
        deliverables: [
          "5 DOM manipulation examples",
          "Event bubbling demo",
          "Playwright installed",
          "5 Playwright tests passing",
        ],
      },
      {
        id: "d4",
        title: "Day 4 (Thursday) - TypeScript Essentials",
        duration: "8 hours",
        objective: "TypeScript for type-safe testing",
        tasks: [
          {
            title: "Hour 1-3: TypeScript Basics",
            details:
              "Install TypeScript, @types/node. Learn primitive types (string, number, boolean), arrays and objects, interfaces, union types, function signatures. Convert 5 JavaScript files from Days 1-2 to TypeScript.",
          },
          {
            title: "Hour 3-5: TypeScript for Testing",
            details:
              "Learn typing API responses, generics (basic understanding), enums for test data. Create interfaces for user/product data structures.",
          },
          {
            title: "Hour 5-7: Practical Conversion",
            details:
              "Convert 5 more JavaScript files with proper type annotations. Fix all TypeScript compiler errors.",
          },
          {
            title: "Hour 8: TypeScript with Playwright",
            details:
              "Create basic typed Page Objects. Build a simple Page Object class with proper types. Write 5 tests using your typed Page Object.",
          },
        ],
        deliverables: [
          "10 JavaScript files converted to TypeScript",
          "All type errors resolved",
          "Basic Page Object with types",
          "5 typed tests passing",
        ],
      },
      {
        id: "d5",
        title: "Day 5 (Friday) - ISTQB Exam Day",
        duration: "8 hours",
        objective: "Pass ISTQB certification",
        tasks: [
          {
            title: "Hour 1-3: ISTQB Focused Review",
            details:
              "Study weak areas from practice exams. Focus on: Test processes (planning, execution, completion), Test levels (component, integration, system, acceptance), Test types (functional, non-functional, black-box, white-box).",
            resources: ["ISTQB Syllabus v4.0", "ISTQB Glossary"],
          },
          {
            title: "Hour 3-5: Practice Exams",
            details:
              "Take 2 full practice exams (40 questions each, 60 minutes). Target score: 75%+ (pass is 65%). Review ALL incorrect answers - understand why.",
          },
          {
            title: "Hour 5-6: Weak Area Deep Dive",
            details:
              "Identify patterns in your mistakes. Create flashcards for difficult concepts. Focus on terminology and definitions.",
          },
          {
            title: "Hour 6-7: Exam Strategy",
            details:
              "Time management: 2.25 min/question. Elimination strategy. Read questions twice. Watch for absolute words like 'always'/'never'.",
          },
          {
            title: "Hour 7-8: TAKE EXAM or Continue Playwright",
            details:
              "Option A: Take ISTQB exam (90 minutes, 40 questions). Update CV and LinkedIn immediately if you pass. Option B: Take final practice exam, write 10 more Playwright tests, install Playwright VS Code extension.",
          },
        ],
        deliverables: [
          "2-3 practice exams completed",
          "ISTQB CERTIFIED (if exam today)",
          "Week 1 complete",
        ],
      },
    ],
  },
  week2: {
    title: "Week 2: Playwright Mastery + SQL + API Testing",
    subtitle: "8 hours/day",
    icon: TestTube,
    days: [
      {
        id: "d6",
        title: "Day 6 (Monday) - Playwright Selectors & Assertions",
        duration: "8 hours",
        objective: "Master Playwright locator strategies",
        tasks: [
          {
            title: "Hour 1-3: Accessibility-First Selectors",
            details:
              "Learn getByRole(), getByText(), getByLabel(), getByPlaceholder(). These selectors mirror user behavior and are more resilient. Write 15 tests using different selectors on https://demo.playwright.dev/todomvc",
            why: "Avoid CSS selectors (.btn-primary) - they're brittle",
            resources: ["https://demo.playwright.dev/todomvc"],
          },
          {
            title: "Hour 3-5: Assertions Deep Dive",
            details:
              "Master visibility: toBeVisible(), toBeHidden(). Text: toHaveText(), toContainText(). State: toBeEnabled(), toBeChecked(), toHaveValue(). Count: toHaveCount(). Add comprehensive assertions to your TodoMVC tests.",
          },
          {
            title: "Hour 5-7: Auto-Waiting & Timeouts",
            details:
              "Understand what Playwright waits for automatically (attached, visible, stable, enabled). Learn when to configure timeouts. NEVER use waitForTimeout() with arbitrary values. Test dynamic content that loads with delays.",
          },
          {
            title: "Hour 8: TodoMVC Test Suite",
            details:
              "Build comprehensive test suite: Add todo, Mark complete, Filter (all, active, completed), Edit todo, Delete todo, Multiple todos, Edge cases. Write 10 tests total.",
          },
        ],
        deliverables: [
          "15 tests using various selectors",
          "TodoMVC suite (10 tests) passing",
          "Selector strategy notes",
        ],
      },
      {
        id: "d7",
        title: "Day 7 (Tuesday) - Page Object Model",
        duration: "8 hours",
        objective: "Implement maintainable test architecture",
        tasks: [
          {
            title: "Hour 1-2: POM Theory & Trade-offs",
            details:
              "Understand when to use Page Objects and when NOT to. Benefits: maintainability, reusability. Downsides: over-abstraction, overhead.",
            resources: ["Martin Fowler's Page Object article"],
            why: "When is POM overkill? Critical thinking required.",
          },
          {
            title: "Hour 2-4: Build Page Objects for SauceDemo",
            details:
              "Site: https://www.saucedemo.com (Login: standard_user / secret_sauce). Build: Base Page, Login Page (locators as getters, login method), Products Page (add to cart, sort, navigate), Cart Page (view items, remove, checkout). Pattern: Locators as getters, actions as methods.",
            resources: ["https://www.saucedemo.com"],
          },
          {
            title: "Hour 4-6: Refactor Tests to Use POM",
            details:
              "Rewrite 10 tests from Day 6 to use Page Objects. Compare before/after - which is more readable? Tests should read like business requirements.",
          },
          {
            title: "Hour 6-8: Advanced POM Patterns",
            details:
              "Implement fixtures for Page Objects. Learn Playwright fixtures - inject Page Objects into tests. Build fixture file that provides loginPage, productsPage, cartPage. Benefit: No more 'new LoginPage(page)' in every test.",
          },
        ],
        deliverables: [
          "3-4 Page Object classes",
          "10 tests refactored to use POM",
          "Fixtures implemented",
          "POM trade-offs documented",
        ],
      },
      {
        id: "d8",
        title: "Day 8 (Wednesday) - SQL Fundamentals",
        duration: "8 hours",
        objective: "Database querying for test validation",
        tasks: [
          {
            title: "Hour 1-3: SQL Basics (SQLBolt Lessons 1-6)",
            details:
              "Learn SELECT, WHERE, ORDER BY, LIMIT, DISTINCT. Write 15 SELECT queries with different filters.",
            resources: ["https://sqlbolt.com/"],
          },
          {
            title: "Hour 3-5: SQL JOINs (SQLBolt Lessons 7-12)",
            details:
              "Learn INNER JOIN, LEFT JOIN, RIGHT JOIN, handling NULLs. Write 10 JOIN queries.",
            why: "Test scenarios often require checking related data across tables",
          },
          {
            title: "Hour 5-7: SQL Aggregations (SQLBolt Lessons 13-18)",
            details:
              "Learn COUNT, SUM, AVG, MIN, MAX, GROUP BY, HAVING, subqueries. Write 10 aggregation queries. Use case: Validating order totals, inventory counts, user statistics.",
          },
          {
            title: "Hour 8: PostgreSQL Setup",
            details:
              "Option A: Install PostgreSQL locally. Option B (recommended): docker run -d --name postgres-test -e POSTGRES_PASSWORD=testpass -p 5432:5432 postgres:15. Connect with psql or GUI (pgAdmin, DBeaver, TablePlus). Create test database with products table. Insert 20 test products.",
          },
        ],
        deliverables: [
          "SQLBolt Lessons 1-18 completed",
          "35 SQL queries written",
          "PostgreSQL running",
          "Test database with 20 products",
          "SQL cheat sheet",
        ],
      },
      {
        id: "d9",
        title: "Day 9 (Thursday) - API Testing with Existing Backend",
        duration: "8 hours",
        objective: "Test real API without building from scratch",
        tasks: [
          {
            title: "Hour 1-2: Deploy API Locally",
            details:
              "Option A (Recommended): docker run -d --name restful-booker -p 3001:3001 mwinteringham/restfulbooker. Option B: Clone RealWorld API. Read API documentation to understand endpoints.",
            why: "You're learning to TEST, not BUILD",
          },
          {
            title: "Hour 2-3: Playwright API Testing Setup",
            details:
              "Create first API tests with Playwright. Learn request context. Write test to authenticate (get token). Write test to GET list of resources. Pattern: Use beforeAll hook to get auth token once.",
          },
          {
            title: "Hour 3-5: Comprehensive CRUD Testing",
            details:
              "Test all CRUD operations: CREATE (POST new resource, validate response), READ (GET resource by ID, validate fields), UPDATE (PUT/PATCH resource, verify changes), DELETE (Remove resource, verify 404 on subsequent GET). Write validation tests for missing required fields.",
          },
          {
            title: "Hour 5-7: Schema Validation & Advanced Tests",
            details:
              "Install Zod (npm install zod). Create TypeScript interfaces and Zod schemas for API responses. Write tests for: Response schema validation, Response time assertions (<200ms), Concurrent requests (5 simultaneous POST requests).",
            goal: "Professional-grade API testing",
          },
          {
            title: "Hour 7-8: Documentation",
            details:
              "Write comprehensive README: Setup instructions, how to run tests, test coverage table, why you used existing API vs building your own.",
          },
        ],
        deliverables: [
          "API running locally",
          "20 API tests passing",
          "Authentication tested",
          "CRUD fully covered",
          "Schema validation implemented",
          "Professional README",
        ],
      },
      {
        id: "d10",
        title: "Day 10 (Friday) - Portfolio Publish + APPLICATION RAMP-UP",
        duration: "8 hours",
        objective: "Polish portfolio + START APPLYING HEAVILY",
        tasks: [
          {
            title: "Hour 1-2: Polish GitHub Repository",
            details:
              "Update main README with project descriptions. Add badges (tests passing, CI/CD status). Clean up code (remove console.logs, fix linting). Add professional descriptions to each folder. Commit with good messages: 'feat: add comprehensive API testing suite'. Pin repository on your profile.",
          },
          {
            title: "Hour 2-3: Update CV with Portfolio",
            details:
              "Add Portfolio Projects section (place BEFORE Experience). Include API Testing Framework with bullet points (20+ tests, Docker, CI/CD, etc.). Add E-commerce Test Suite placeholder. Update Professional summary to mention portfolio. Save as CV_v2_With_Portfolio.pdf",
          },
          {
            title: "Hour 3-4: LinkedIn Update",
            details:
              "Headline: Add 'Building Portfolio | 25+ Automated Tests'. About section: Mention portfolio prominently with GitHub link. Featured section: Add GitHub repo. Skills: Add Playwright, API Testing, TypeScript. Post status update announcing your portfolio project.",
          },
          {
            title: "Hour 4-8: APPLY TO 15 JOBS",
            details:
              "You now have: CS degree, 2 years dev experience, 25+ tests on GitHub, ISTQB certification, API testing demonstrated, Docker + CI/CD. THIS IS SUFFICIENT. Sources: LinkedIn (5), Indeed (5), Direct company websites (5). Target roles: Junior QA Automation Engineer, Junior QA Engineer, Graduate QA Engineer. Time per application: 10-15 minutes.",
            goal: "15 applications in 4 hours",
          },
        ],
        deliverables: [
          "GitHub polished and professional",
          "CV updated (v2 with portfolio)",
          "LinkedIn updated",
          "15 APPLICATIONS SUBMITTED",
          "Job tracker updated",
        ],
      },
    ],
  },
  week3: {
    title: "Week 3: BDD Project + Continued Applications",
    subtitle: "8 hours/day",
    icon: FileText,
    days: [
      {
        id: "d11",
        title: "Day 11 (Monday) - BDD/Cucumber Fundamentals + Applications",
        duration: "8 hours",
        objective: "Learn Gherkin and BDD methodology",
        tasks: [
          {
            title: "Hour 1-2: BDD Theory",
            details:
              "Understand Behavior-Driven Development philosophy. Study 'Three Amigos' concept (Product Owner, Developer, QA). Learn when to use BDD vs when NOT to.",
            resources: ["Martin Fowler's 'Given-When-Then' article"],
            why: "BDD adds overhead - when is it worth it? Critical thinking required.",
          },
          {
            title: "Hour 2-3: Gherkin Syntax",
            details:
              "Learn Feature, Scenario, Given, When, Then, And, But, Background. Write 10 feature files for different scenarios. Best practices: Describe BEHAVIOR not implementation. Don't mention UI elements. Write from user perspective.",
          },
          {
            title: "Hour 3-5: Cucumber Setup",
            details:
              "Install @cucumber/cucumber. Create project structure (features/, step-definitions/, support/). Configure cucumber.config.js. Create World file (shared context for tests). Create Hooks file (Before/After each scenario).",
          },
          {
            title: "Hour 5-7: First Feature - Login",
            details:
              "Site: https://www.saucedemo.com. Write 6 login scenarios in Gherkin: Successful login, Invalid credentials, Locked user, Empty username, Empty password, Multiple users (Scenario Outline). Implement step definitions. Run tests and generate HTML report.",
          },
          {
            title: "Hour 7-8: Apply to 10 More Jobs",
            details:
              "Target BDD-heavy companies: Consultancies, financial services, healthcare. Update CV: Add 'Learning BDD with Cucumber'. Mention in cover letter that you're building BDD test suite. Total applications now: 25",
          },
        ],
        deliverables: [
          "BDD theory understood",
          "10 Gherkin feature files",
          "Cucumber configured",
          "Login feature (6 scenarios) passing",
          "HTML report generated",
          "10 applications submitted",
        ],
      },
      {
        id: "d12",
        title: "Day 12 (Tuesday) - BDD: Products & Cart Features",
        duration: "8 hours",
        objective: "Expand BDD test suite",
        tasks: [
          {
            title: "Hour 1-3: Products Feature",
            details:
              "Create products.feature with 8 scenarios: View product list, Sort by price (low to high), Sort by price (high to low), Sort by name (A to Z), Sort by name (Z to A), View product details, Add single product to cart, Add multiple products. Implement step definitions and ProductsPage Page Object.",
          },
          {
            title: "Hour 3-5: Cart Feature",
            details:
              "Create cart.feature with 7 scenarios: View empty cart, View cart with items, Remove item from cart, Cart badge updates correctly, Continue shopping, Proceed to checkout, Cart persists across pages. Implement step definitions and CartPage Page Object.",
          },
          {
            title: "Hour 5-7: Page Objects Integration",
            details:
              "Refactor step definitions to use Page Objects. Create LoginPage, ProductsPage, CartPage classes. Steps call Page Objects, Page Objects interact with browser. Goal: Separation of concerns.",
          },
          {
            title: "Hour 8: Code Organization",
            details:
              "Ensure clean folder hierarchy. Run all tests (should have 21 scenarios: 6 login + 8 products + 7 cart). Generate HTML and JSON reports. Verify all tests passing.",
          },
        ],
        deliverables: [
          "Products feature (8 scenarios)",
          "Cart feature (7 scenarios)",
          "Page Objects integrated",
          "21 total scenarios passing",
        ],
      },
      {
        id: "d13",
        title: "Day 13 (Wednesday) - Checkout Feature + Mobile Testing",
        duration: "8 hours",
        objective: "Complete E2E flows + mobile testing",
        tasks: [
          {
            title: "Hour 1-3: Checkout Feature",
            details:
              "Create checkout.feature with 7 scenarios: Complete checkout with valid info, Missing first name validation, Missing last name validation, Missing postal code validation, Review order before submitting, Cancel at step one, Cancel at step two. Implement CheckoutStepOnePage, CheckoutStepTwoPage, CheckoutCompletePage.",
          },
          {
            title: "Hour 3-5: Mobile Testing Setup",
            details:
              "Update playwright.config.ts to include devices. Add iPhone 13, iPad Pro, Samsung Galaxy S21 configurations. Update Cucumber World to accept device parameter. Create cucumber-mobile.config.js.",
          },
          {
            title: "Hour 5-7: Mobile Test Execution",
            details:
              "Run tests on Desktop (default), iPhone 13, iPad Pro. Debug any mobile-specific issues. Document mobile testing approach.",
          },
          {
            title: "Hour 7-8: Test Data Management",
            details:
              "Create test-data/ folder. Create users.json (test user credentials). Create checkout.json (customer data). Refactor step definitions to load data from JSON files. Benefit: Separation of test logic and test data.",
          },
        ],
        deliverables: [
          "Checkout feature (7 scenarios)",
          "3 Page Objects for checkout",
          "Mobile testing configured (3 devices)",
          "28 scenarios passing on all devices",
          "Test data externalized",
        ],
      },
      {
        id: "d14",
        title: "Day 14 (Thursday) - Test Strategy Document + Docker",
        duration: "8 hours",
        objective: "Professional documentation + containerization",
        tasks: [
          {
            title: "Hour 1-3: Test Strategy Document",
            details:
              "Write comprehensive test strategy (4-5 pages). Sections: Overview, Scope (in/out), Test Levels, Test Approach (BDD, POM), Entry & Exit Criteria, Risk Assessment, Test Execution Strategy, Defect Management, Test Automation Metrics, Tools & Technologies, Test Deliverables, Roles & Responsibilities, Assumptions & Dependencies, Approval.",
            goal: "Professional-grade documentation that hiring managers expect",
          },
          {
            title: "Hour 3-5: Docker Setup",
            details:
              "Create Dockerfile based on Playwright image. Build Docker image. Test: Run tests inside container. Create .dockerignore file. Create docker-compose.yml with services for different devices. Goal: Anyone can run your tests with single command.",
          },
          {
            title: "Hour 5-7: Docker Compose",
            details:
              "Set up multi-device testing with Docker Compose. Create services for desktop, mobile, tablet. Configure volume mounting to extract reports. Test all services. Document Docker commands in README.",
          },
          {
            title: "Hour 7-8: README Polish",
            details:
              "Write comprehensive README.md: Project overview with badges, Features list, Tech stack, Test coverage table, Quick start guide, Running tests, Docker instructions, Project structure, CI/CD info, Documentation links, Contact info. Optional: Screenshots or architecture diagram.",
          },
        ],
        deliverables: [
          "Test Strategy document (4-5 pages)",
          "Dockerfile working",
          "Docker Compose configured",
          "Tests run in container",
          "Professional README",
        ],
      },
      {
        id: "d15",
        title: "Day 15 (Friday) - CI/CD + Major Application Push",
        duration: "8 hours",
        objective: "Automate everything + massive application push",
        tasks: [
          {
            title: "Hour 1-3: CI/CD Setup",
            details:
              "Create .github/workflows/playwright.yml. Configure: Trigger on push to main, pull requests, schedule (9 AM weekdays). Matrix strategy for 3 devices. Install dependencies and Playwright. Run tests. Upload artifacts (reports, screenshots on failure). Optional: Add test summary comments on PRs. Push and verify workflow runs.",
          },
          {
            title: "Hour 3-4: Code Quality & Polish",
            details:
              "Install ESLint and Prettier. Run linter and fix all issues. Format all code consistently. Remove console.logs, commented code. Add JSDoc comments to complex functions. Commit: 'feat: complete BDD E2E test suite with mobile testing and CI/CD'. Verify CI/CD passes.",
          },
          {
            title: "Hour 4-5: Portfolio Updates",
            details:
              "Update main README with E-commerce BDD project. Update CV (v3) with completed BDD project. Update LinkedIn with project completion. Post LinkedIn announcement. Create screenshots of reports for portfolio.",
          },
          {
            title: "Hour 5-6: CV & LinkedIn",
            details:
              "CV: Add Portfolio Projects section with both projects (E2E + API). LinkedIn: Update headline, about, featured section. Create LinkedIn post announcing project completion. Goal: Maximum visibility.",
          },
          {
            title: "Hour 6-8: MASSIVE APPLICATION PUSH",
            details:
              "You now have: 2 complete portfolio projects, 45+ automated tests, BDD + API testing, Mobile testing, Docker + CI/CD, Test strategy document, ISTQB certification. Apply to 15 more jobs. Target: Fintech, E-commerce, Consultancies, Scale-ups. Total applications: 40",
            goal: "PROJECT 1 COMPLETE",
          },
        ],
        deliverables: [
          "CI/CD working perfectly",
          "Code quality excellent",
          "Portfolio fully updated",
          "CV v3 with complete portfolio",
          "LinkedIn updated and post published",
          "15 more applications",
          "PROJECT 1 COMPLETE",
        ],
      },
    ],
  },
  week4: {
    title: "Week 4: Backend Testing Deep Dive + Interview Prep",
    subtitle: "8 hours/day",
    icon: Database,
    days: [
      {
        id: "d16",
        title: "Day 16 (Monday) - Authentication & Complex APIs",
        duration: "8 hours",
        objective: "Test complex authentication patterns",
        tasks: [
          {
            title: "Hour 1-3: Authentication Testing",
            details:
              "Test authentication flows on existing APIs. Options: Auth0 Developer Sandbox, GitHub API with OAuth, Stripe Test API. Handle: JWT tokens, OAuth flows, Session management, Protected endpoints. Write 15 authentication tests.",
          },
          {
            title: "Hour 3-5: Complex API Operations",
            details:
              "Test advanced API scenarios: Pagination (handling large result sets), Search and filtering, Rate limiting behavior, Error handling (400, 401, 403, 404, 500 responses). Write 15 advanced API tests.",
          },
          {
            title: "Hour 5-7: API Testing Best Practices",
            details:
              "Create helper functions for common operations. Build test data builders. Create custom assertions. Add request/response logging for debugging. Refactor earlier API tests to use helpers.",
          },
          {
            title: "Hour 7-8: Apply to 5 Jobs",
            details:
              "Focus on backend-heavy companies. Highlight API testing skills. Total applications: 45",
          },
        ],
        deliverables: [
          "15 authentication tests",
          "15 advanced API tests",
          "Helper functions created",
          "5 more applications",
        ],
      },
      {
        id: "d17",
        title: "Day 17 (Tuesday) - Database Testing",
        duration: "8 hours",
        objective: "Validate backend data changes",
        tasks: [
          {
            title: "Hour 1-3: Database Validation Patterns",
            details:
              "Install PostgreSQL client library for Node. Connect tests to database. Pattern: Make API call → verify change in database. Write tests that validate: Record creation, Record updates, Record deletion, Relationship integrity.",
          },
          {
            title: "Hour 3-5: Test Data Isolation",
            details:
              "Ensure tests don't interfere with each other. Strategies: Create test data before each test, Clean up after each test, Use unique identifiers (timestamps, UUIDs), Transactions and rollbacks. Implement proper test isolation.",
          },
          {
            title: "Hour 5-7: SQL Injection Testing",
            details:
              "Test that API handles malicious input. Write tests with SQL injection attempts. Verify API properly escapes/sanitizes input. Document security testing approach.",
          },
          {
            title: "Hour 7-8: Documentation",
            details:
              "Document database testing approach. Update README with database setup instructions. Explain test data strategy.",
          },
        ],
        deliverables: [
          "Database connection working",
          "10 database validation tests",
          "Test isolation implemented",
          "SQL injection tests",
          "Documentation updated",
        ],
      },
      {
        id: "d18",
        title: "Day 18 (Wednesday) - Java/Selenium Awareness + Performance",
        duration: "8 hours",
        objective: "Interview readiness for legacy stacks",
        tasks: [
          {
            title: "Hour 1-3: Java Basics for QA",
            details:
              "Learn to READ Java code (not write fluently). Study: Java syntax basics (classes, methods, imports), How to read Java test code, Common patterns in Java tests.",
            why: "35% of London jobs still use Java/Selenium. You need awareness level.",
            goal: "Understand Java when you see it in interviews",
          },
          {
            title: "Hour 3-5: Selenium Crash Course",
            details:
              "Install Selenium WebDriver for Java. Study: WebDriver interface, WebElement, PageFactory pattern. Write 1 example Selenium test (just to understand it). Run the test to see how it works.",
          },
          {
            title: "Hour 5-7: Playwright vs Selenium Comparison",
            details:
              "Create comparison document: Architecture differences (WebDriver HTTP vs Chrome DevTools Protocol), Auto-waiting differences, Speed comparison, Network control capabilities, When to use each. Prepare interview answer to 'Why Playwright over Selenium?'",
          },
          {
            title: "Hour 7-8: Read Real Selenium Code",
            details:
              "Find 5 Selenium test repos on GitHub. Read test files to understand structure. Goal: Familiarity, not expertise.",
          },
        ],
        deliverables: [
          "Java syntax basics understood",
          "1 Selenium test written",
          "Playwright vs Selenium comparison",
          "Interview answer prepared",
          "Familiarity with Selenium code",
        ],
      },
      {
        id: "d19",
        title: "Day 19 (Thursday) - Performance & Load Testing Basics",
        duration: "8 hours",
        objective: "Basic performance testing knowledge",
        tasks: [
          {
            title: "Hour 1-3: Performance Testing Concepts",
            details:
              "Study: Response time vs throughput, Latency, Concurrent users, Load testing vs stress testing vs spike testing. Goal: Interview-level understanding.",
          },
          {
            title: "Hour 3-5: Basic Load Testing",
            details:
              "Choose tool: k6 or Artillery. Install load testing tool. Write basic load test for your API. Run test with 10, 50, 100 concurrent users. Analyze results - what breaks first?",
          },
          {
            title: "Hour 5-7: Performance Assertions in Tests",
            details:
              "Add response time assertions to existing API tests. Pattern: expect(responseTime).toBeLessThan(200). Monitor which endpoints are slowest.",
          },
          {
            title: "Hour 7-8: Performance Testing Documentation",
            details:
              "Document performance testing approach. Write brief section in README. Note: This is basic level - room for future growth.",
          },
        ],
        deliverables: [
          "Performance concepts understood",
          "Basic load tests written",
          "Performance assertions added",
          "Documentation updated",
        ],
      },
      {
        id: "d20",
        title: "Day 20 (Friday) - Project 2 Completion + Applications",
        duration: "8 hours",
        objective: "Complete Project 2 and continue job applications",
        tasks: [
          {
            title: "Hour 1-2: Final Polish",
            details:
              "Complete all outstanding items. Review all test files for quality. Ensure all tests passing. Update all documentation. Optional: Create final demo video (impressive addition).",
          },
          {
            title: "Hour 2-3: Portfolio Integration",
            details:
              "Update main README with Project 2. Create separate README for Project 2. Update CV with Project 2. Goal: Cohesive portfolio presentation.",
          },
          {
            title: "Hour 3-4: Technical Blog Post",
            details:
              "Write 1500-word blog post about your journey. Topics: 'Building a QA Automation Portfolio in 4 Weeks', 'Why I Chose Playwright Over Selenium', 'BDD Testing: Lessons Learned'. Publish on Medium or Dev.to. Add to LinkedIn Featured section.",
          },
          {
            title: "Hour 4-8: Applications + Follow-ups",
            details:
              "Apply to 5 new jobs (total: 50). Follow up on Week 2 applications (polite email). Connect with 5 recruiters on LinkedIn. Send InMail to interesting companies.",
          },
        ],
        deliverables: [
          "Project 2 polished",
          "Portfolio integrated",
          "Blog post published",
          "5 more applications (total: 50)",
          "Follow-ups sent",
          "WEEK 4 COMPLETE",
        ],
      },
    ],
  },
  week5: {
    title: "Week 5: Interview Prep + Job Hunting",
    subtitle: "8 hours/day",
    icon: Briefcase,
    days: [
      {
        id: "d21",
        title: "Day 21 (Monday) - Interview Question Prep",
        duration: "8 hours",
        objective: "Master technical interview questions",
        tasks: [
          {
            title: "Hour 1-4: Prepare 20 QA Interview Questions",
            details:
              "Categories: Testing fundamentals (5), Automation strategy (5), Tools & technologies (5), Scenario-based (5). Example questions: What's the difference between smoke and regression testing? How do you decide what to automate? How do you handle flaky tests? Why Playwright over Selenium? For each: Write detailed answer, include examples from projects, practice out loud, time yourself (2-3 min per answer).",
          },
          {
            title: "Hour 4-6: STAR Method Practice",
            details:
              "STAR: Situation, Task, Action, Result. Prepare 5 stories: Time you found a critical bug, Time you disagreed with a developer, Time you had to learn something quickly, Time you improved a process, Time you dealt with conflicting priorities.",
          },
          {
            title: "Hour 6-8: Mock Interview Practice",
            details:
              "Option A: Find someone to do mock interview. Option B: Record yourself answering questions. Review your answers - are they clear and concise?",
          },
        ],
        deliverables: [
          "20 question answers written",
          "5 STAR stories prepared",
          "Mock interview completed",
        ],
      },
      {
        id: "d22",
        title: "Day 22 (Tuesday) - Technical Skills Deep Dive",
        duration: "8 hours",
        objective: "Solidify technical knowledge",
        tasks: [
          {
            title: "Hour 1-2: Playwright Deep Dive",
            details:
              "Review Playwright documentation. Study advanced topics you haven't used yet. Prepare to explain your framework architecture in interviews. Draw diagram of your test architecture.",
          },
          {
            title: "Hour 2-3: Testing Terminology Glossary",
            details:
              "Create glossary of 50 testing terms with clear definitions. Study ISTQB glossary. Practice explaining terms in your own words.",
          },
          {
            title: "Hour 3-4: Framework Explanation Practice",
            details:
              "Prepare to explain your projects. Practice 'Walk me through your test framework' answer. Prepare to live-code a simple test in interview. Record yourself explaining your projects.",
          },
          {
            title: "Hour 4-6: Study Company-Specific Tech",
            details:
              "Research tech stacks of companies you applied to. For each: Look up their tech stack, study unfamiliar tools, prepare questions to ask them.",
          },
          {
            title: "Hour 6-8: Create Portfolio Presentation",
            details:
              "Create slides presenting your portfolio (optional). Include: Background, Project overviews, Test coverage, Technologies used, Results/metrics. Goal: Be ready if asked to present your work.",
          },
        ],
        deliverables: [
          "Playwright knowledge solidified",
          "50-term glossary created",
          "Framework explanation practiced",
          "Company research done",
          "Portfolio presentation ready",
        ],
      },
      {
        id: "d23",
        title: "Day 23 (Wednesday) - Interview Readiness",
        duration: "8 hours",
        objective: "Final interview preparation",
        tasks: [
          {
            title: "Hour 1-3: Live Coding Practice",
            details:
              "Practice writing tests live (simulating interview). Set timer: 30 minutes per exercise. Write tests for: Simple login page, Form validation, API endpoint, Shopping cart flow. Practice explaining your thought process out loud.",
          },
          {
            title: "Hour 3-5: System Design for QA",
            details:
              "Prepare to discuss test strategy for new features. Practice scenarios: 'How would you test a payment feature?', 'How would you test search functionality?', 'How would you approach testing a mobile app?' For each: Describe approach, test types, priorities, risks.",
          },
          {
            title: "Hour 5-6: Questions to Ask Interviewers",
            details:
              "Prepare 10 questions. Categories: Team structure, Testing practices, Technology stack, Growth opportunities, Company culture.",
          },
          {
            title: "Hour 6-8: Final Technical Review",
            details:
              "Review weak areas. Go through practice exams, incorrect answers. Review notes from your learning. Practice explaining concepts simply.",
          },
        ],
        deliverables: [
          "Live coding practiced",
          "Test strategy scenarios prepared",
          "Questions to ask ready",
          "Technical review complete",
        ],
      },
      {
        id: "d24",
        title: "Day 24 (Thursday) - Active Interviewing / Applications",
        duration: "8 hours",
        objective: "Attend interviews or continue applications",
        tasks: [
          {
            title: "Option A - You Have Interviews",
            details:
              "Hour 1-2: Review company and role. Hour 3-5: Interview #1. Hour 6: Debrief and take notes. Hour 7-8: Send thank-you email, prepare for next interview.",
          },
          {
            title: "Option B - No Interviews Yet",
            details:
              "Hour 1-4: Apply to 10 more companies. Hour 5-6: Reach out to 10 recruiters directly. Hour 7-8: Update applications strategy.",
          },
          {
            title: "Regardless of Option",
            details:
              "Track all interviews in spreadsheet. Note questions asked. Follow up with thank-you emails within 24 hours. Continue learning if you have downtime.",
          },
        ],
        deliverables: [
          "Interviews attended OR applications sent",
          "Thank-you emails sent",
          "Interview notes taken",
        ],
      },
      {
        id: "d25",
        title: "Day 25 (Friday) - Negotiation Prep + Continued Search",
        duration: "8 hours",
        objective: "Be ready to negotiate offers",
        tasks: [
          {
            title: "Hour 1-3: Salary Research",
            details:
              "Research: Glassdoor salary data for target roles, LinkedIn Salary tool, Talk to recruiters about ranges. Know acceptable range: £28k-£38k for junior in London. Strategy: Always ask for 10-15% more than initial offer.",
          },
          {
            title: "Hour 3-5: Negotiation Practice",
            details:
              "Study negotiation tactics. Practice phrases: 'Based on my research and skills, I was expecting...', 'Is there flexibility in the salary range?', 'What would it take to get to £X?' Learn when to accept, when to push back.",
          },
          {
            title: "Hour 5-6: Decision Framework",
            details:
              "Create framework for evaluating offers. Criteria: Salary, Learning opportunities, Tech stack, Team size, Company stability, Commute/remote, Growth potential. Goal: Know what matters most to you.",
          },
          {
            title: "Hour 6-8: Flexible Time",
            details:
              "Option A: More interviews → Prep and attend. Option B: No offers yet → Apply to 10 more companies. Option C: Have offers → Evaluate and negotiate.",
          },
        ],
        deliverables: [
          "Salary research complete",
          "Negotiation practiced",
          "Decision framework created",
          "Active job hunting continuing",
        ],
      },
    ],
  },
};

const storyPointOptions = [1, 2, 3, 5, 8, 13, 21];

const STORAGE_KEY = "qa-roadmap-tracker-state";

const loadFromStorage = () => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : null;
  } catch {
    return null;
  }
};

const saveToStorage = (data) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // Storage full or unavailable
  }
};

export default function QARoadmapTracker() {
  const savedState = loadFromStorage();

  const [expandedWeeks, setExpandedWeeks] = useState(
    savedState?.expandedWeeks || { preWeek: true }
  );
  const [expandedDays, setExpandedDays] = useState(
    savedState?.expandedDays || {}
  );
  const [taskStates, setTaskStates] = useState(savedState?.taskStates || {});
  const [dayPlans, setDayPlans] = useState(savedState?.dayPlans || {});
  const [timerData, setTimerData] = useState(savedState?.timerData || {});
  const [activeTimer, setActiveTimer] = useState(null);
  const [timerSeconds, setTimerSeconds] = useState(0);
  const [showPlanModal, setShowPlanModal] = useState(null);
  const [planForm, setPlanForm] = useState({
    intentions: "",
    breakdown: "",
    storyPoints: 3,
    estimatedHours: 8,
    estimatedMinutes: 0,
  });
  const [reflectionForm, setReflectionForm] = useState({
    actualWork: "",
    actualHours: 0,
    actualMinutes: 0,
    actualEffort: 3,
    lessonsLearned: "",
    blockers: "",
    mood: "neutral",
  });
  const [showReflectionModal, setShowReflectionModal] = useState(null);
  const [dayReflections, setDayReflections] = useState(
    savedState?.dayReflections || {}
  );

  // Pomodoro Timer State
  const [pomodoroMode, setPomodoroMode] = useState("work"); // 'work', 'shortBreak', 'longBreak'
  const [pomodoroSeconds, setPomodoroSeconds] = useState(25 * 60);
  const [pomodoroActive, setPomodoroActive] = useState(false);
  const [pomodoroCount, setPomodoroCount] = useState(0);
  const [showPomodoro, setShowPomodoro] = useState(false);

  // Save to localStorage whenever state changes
  React.useEffect(() => {
    saveToStorage({
      expandedWeeks,
      expandedDays,
      taskStates,
      dayPlans,
      timerData,
      dayReflections,
    });
  }, [
    expandedWeeks,
    expandedDays,
    taskStates,
    dayPlans,
    timerData,
    dayReflections,
  ]);

  React.useEffect(() => {
    let interval;
    if (activeTimer) {
      interval = setInterval(() => {
        setTimerSeconds((s) => s + 1);
        // Also update the stored time for this day
        setTimerData((prev) => ({
          ...prev,
          [activeTimer]: (prev[activeTimer] || 0) + 1,
        }));
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [activeTimer]);

  // Load timer seconds when switching active timer
  React.useEffect(() => {
    if (activeTimer) {
      setTimerSeconds(timerData[activeTimer] || 0);
    }
  }, [activeTimer]);

  const formatTime = (seconds) => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hrs.toString().padStart(2, "0")}:${mins
      .toString()
      .padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  const toggleWeek = (weekKey) => {
    setExpandedWeeks((prev) => ({ ...prev, [weekKey]: !prev[weekKey] }));
  };

  const toggleDay = (dayId) => {
    setExpandedDays((prev) => ({ ...prev, [dayId]: !prev[dayId] }));
  };

  const toggleTask = (dayId, taskIndex) => {
    const key = `${dayId}-${taskIndex}`;
    setTaskStates((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const getCompletionStats = (dayId, tasks) => {
    const completed = tasks.filter(
      (_, i) => taskStates[`${dayId}-${i}`] === true
    ).length;
    return {
      completed,
      total: tasks.length,
      percentage: Math.round((completed / tasks.length) * 100),
    };
  };

  const getWeekStats = (week) => {
    let totalTasks = 0;
    let completedTasks = 0;
    week.days.forEach((day) => {
      day.tasks.forEach((_, i) => {
        totalTasks++;
        if (taskStates[`${day.id}-${i}`] === true) completedTasks++;
      });
    });
    return {
      completed: completedTasks,
      total: totalTasks,
      percentage: totalTasks
        ? Math.round((completedTasks / totalTasks) * 100)
        : 0,
    };
  };

  const openPlanModal = (dayId) => {
    const existing = dayPlans[dayId] || {};
    setPlanForm({
      intentions: existing.intentions || "",
      breakdown: existing.breakdown || "",
      storyPoints: existing.storyPoints || 3,
      estimatedHours: existing.estimatedHours || 8,
      estimatedMinutes: existing.estimatedMinutes || 0,
    });
    setShowPlanModal(dayId);
  };

  const savePlan = () => {
    setDayPlans((prev) => ({ ...prev, [showPlanModal]: { ...planForm } }));
    setShowPlanModal(null);
  };

  const startTimer = (dayId) => {
    if (activeTimer === dayId) {
      setActiveTimer(null);
    } else {
      setTimerSeconds(timerData[dayId] || 0);
      setActiveTimer(dayId);
      if (!dayPlans[dayId]?.startTime) {
        setDayPlans((prev) => ({
          ...prev,
          [dayId]: { ...prev[dayId], startTime: Date.now() },
        }));
      }
    }
  };

  const resetTimer = () => {
    if (activeTimer) {
      setTimerData((prev) => ({ ...prev, [activeTimer]: 0 }));
    }
    setActiveTimer(null);
    setTimerSeconds(0);
  };

  const totalStats = Object.values(roadmapData).reduce(
    (acc, week) => {
      const stats = getWeekStats(week);
      return {
        completed: acc.completed + stats.completed,
        total: acc.total + stats.total,
      };
    },
    { completed: 0, total: 0 }
  );

  const clearAllData = () => {
    if (
      window.confirm(
        "Clear all progress, plans, and timer data? This cannot be undone."
      )
    ) {
      setExpandedWeeks({ preWeek: true });
      setExpandedDays({});
      setTaskStates({});
      setDayPlans({});
      setTimerData({});
      setDayReflections({});
      setActiveTimer(null);
      setTimerSeconds(0);
      localStorage.removeItem(STORAGE_KEY);
    }
  };

  const exportData = () => {
    const data = {
      exportDate: new Date().toISOString(),
      version: "1.0",
      expandedWeeks,
      expandedDays,
      taskStates,
      dayPlans,
      timerData,
      dayReflections,
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `qa-roadmap-backup-${
      new Date().toISOString().split("T")[0]
    }.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const importData = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = JSON.parse(e.target.result);

        if (!data.taskStates && !data.dayPlans) {
          alert("Invalid backup file format.");
          return;
        }

        if (
          window.confirm(
            `Import backup from ${
              data.exportDate
                ? new Date(data.exportDate).toLocaleDateString()
                : "unknown date"
            }? This will overwrite current progress.`
          )
        ) {
          setExpandedWeeks(data.expandedWeeks || { preWeek: true });
          setExpandedDays(data.expandedDays || {});
          setTaskStates(data.taskStates || {});
          setDayPlans(data.dayPlans || {});
          setTimerData(data.timerData || {});
          setDayReflections(data.dayReflections || {});
          setActiveTimer(null);
          setTimerSeconds(0);
        }
      } catch {
        alert("Failed to parse backup file. Make sure it's a valid JSON file.");
      }
    };
    reader.readAsText(file);
    event.target.value = "";
  };

  const fileInputRef = React.useRef(null);

  const openReflectionModal = (dayId) => {
    const existing = dayReflections[dayId] || {};
    setReflectionForm({
      actualWork: existing.actualWork || "",
      actualHours: existing.actualHours || 0,
      actualMinutes: existing.actualMinutes || 0,
      actualEffort: existing.actualEffort || 3,
      lessonsLearned: existing.lessonsLearned || "",
      blockers: existing.blockers || "",
      mood: existing.mood || "neutral",
    });
    setShowReflectionModal(dayId);
  };

  const saveReflection = () => {
    setDayReflections((prev) => ({
      ...prev,
      [showReflectionModal]: { ...reflectionForm },
    }));
    setShowReflectionModal(null);
  };

  const moodOptions = [
    { value: "frustrated", label: "😤", desc: "Frustrated" },
    { value: "struggling", label: "😓", desc: "Struggling" },
    { value: "neutral", label: "😐", desc: "Neutral" },
    { value: "good", label: "🙂", desc: "Good" },
    { value: "great", label: "🚀", desc: "Great" },
  ];

  // Pomodoro Timer Durations
  const pomodoroDurations = {
    work: 25 * 60,
    shortBreak: 5 * 60,
    longBreak: 15 * 60,
  };

  // Pomodoro Timer Effect
  React.useEffect(() => {
    let interval;
    if (pomodoroActive && pomodoroSeconds > 0) {
      interval = setInterval(() => {
        setPomodoroSeconds((s) => s - 1);
      }, 1000);
    } else if (pomodoroActive && pomodoroSeconds === 0) {
      // Timer completed
      setPomodoroActive(false);
      playNotificationSound();

      if (pomodoroMode === "work") {
        const newCount = pomodoroCount + 1;
        setPomodoroCount(newCount);
        // After 4 pomodoros, suggest long break
        if (newCount % 4 === 0) {
          setPomodoroMode("longBreak");
          setPomodoroSeconds(pomodoroDurations.longBreak);
        } else {
          setPomodoroMode("shortBreak");
          setPomodoroSeconds(pomodoroDurations.shortBreak);
        }
      } else {
        // Break finished, back to work
        setPomodoroMode("work");
        setPomodoroSeconds(pomodoroDurations.work);
      }
    }
    return () => clearInterval(interval);
  }, [pomodoroActive, pomodoroSeconds, pomodoroMode, pomodoroCount]);

  const playNotificationSound = () => {
    try {
      const audioContext = new (window.AudioContext ||
        window.webkitAudioContext)();
      const oscillator = audioContext.createOscillator();
      const gainNode = audioContext.createGain();

      oscillator.connect(gainNode);
      gainNode.connect(audioContext.destination);

      oscillator.frequency.value = 800;
      oscillator.type = "sine";
      gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(
        0.01,
        audioContext.currentTime + 0.5
      );

      oscillator.start(audioContext.currentTime);
      oscillator.stop(audioContext.currentTime + 0.5);
    } catch (e) {
      // Audio not supported
    }
  };

  const formatPomodoroTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs
      .toString()
      .padStart(2, "0")}`;
  };

  const togglePomodoro = () => {
    setPomodoroActive(!pomodoroActive);
  };

  const resetPomodoro = () => {
    setPomodoroActive(false);
    setPomodoroSeconds(pomodoroDurations[pomodoroMode]);
  };

  const setPomodoroTimer = (mode) => {
    setPomodoroMode(mode);
    setPomodoroSeconds(pomodoroDurations[mode]);
    setPomodoroActive(false);
  };

  const pomodoroProgress =
    ((pomodoroDurations[pomodoroMode] - pomodoroSeconds) /
      pomodoroDurations[pomodoroMode]) *
    100;

  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(135deg, #0f0f1a 0%, #1a1a2e 50%, #16213e 100%)",
        fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
        color: "#e0e0e0",
        padding: "24px",
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@300;400;500;600;700&family=Space+Grotesk:wght@400;500;600;700&display=swap');
        
        * { box-sizing: border-box; }
        
        .glow-border {
          border: 1px solid rgba(0, 255, 136, 0.3);
          box-shadow: 0 0 20px rgba(0, 255, 136, 0.1), inset 0 0 20px rgba(0, 255, 136, 0.05);
        }
        
        .progress-glow {
          box-shadow: 0 0 10px rgba(0, 255, 136, 0.5);
        }
        
        .hover-lift:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 30px rgba(0, 255, 136, 0.2);
        }
        
        .task-checkbox {
          appearance: none;
          width: 20px;
          height: 20px;
          border: 2px solid #00ff88;
          border-radius: 4px;
          cursor: pointer;
          position: relative;
          transition: all 0.2s;
        }
        
        .task-checkbox:checked {
          background: #00ff88;
        }
        
        .task-checkbox:checked::after {
          content: '✓';
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          color: #0f0f1a;
          font-weight: bold;
          font-size: 12px;
        }
        
        .modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0, 0, 0, 0.85);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 1000;
          backdrop-filter: blur(4px);
        }
        
        .modal-content {
          background: linear-gradient(145deg, #1a1a2e, #16213e);
          border: 1px solid rgba(0, 255, 136, 0.4);
          border-radius: 16px;
          padding: 32px;
          width: 90%;
          max-width: 600px;
          max-height: 90vh;
          overflow-y: auto;
          box-shadow: 0 0 60px rgba(0, 255, 136, 0.2);
        }
        
        textarea, input[type="number"] {
          width: 100%;
          background: rgba(0, 0, 0, 0.4);
          border: 1px solid rgba(0, 255, 136, 0.3);
          border-radius: 8px;
          padding: 12px;
          color: #e0e0e0;
          font-family: inherit;
          font-size: 14px;
          resize: vertical;
        }
        
        textarea:focus, input:focus {
          outline: none;
          border-color: #00ff88;
          box-shadow: 0 0 15px rgba(0, 255, 136, 0.3);
        }
        
        .story-point-btn {
          padding: 8px 16px;
          border: 2px solid rgba(0, 255, 136, 0.3);
          background: transparent;
          color: #e0e0e0;
          border-radius: 8px;
          cursor: pointer;
          transition: all 0.2s;
          font-family: inherit;
        }
        
        .story-point-btn:hover {
          border-color: #00ff88;
          background: rgba(0, 255, 136, 0.1);
        }
        
        .story-point-btn.selected {
          background: #00ff88;
          color: #0f0f1a;
          border-color: #00ff88;
        }
        
        .action-btn {
          padding: 12px 24px;
          border: none;
          border-radius: 8px;
          cursor: pointer;
          font-family: inherit;
          font-weight: 600;
          transition: all 0.2s;
        }
        
        .timer-display {
          font-size: 28px;
          font-weight: 700;
          color: #00ff88;
          text-shadow: 0 0 20px rgba(0, 255, 136, 0.5);
          font-variant-numeric: tabular-nums;
        }
        
        .scanline {
          position: relative;
          overflow: hidden;
        }
        
        .scanline::after {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 2px;
          background: linear-gradient(90deg, transparent, rgba(0, 255, 136, 0.3), transparent);
          animation: scan 3s linear infinite;
        }
        
        @keyframes scan {
          0% { top: 0; }
          100% { top: 100%; }
        }
        
        .pulse {
          animation: pulse 2s ease-in-out infinite;
        }
        
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.6; }
        }
      `}</style>

      {/* Header */}
      <div
        style={{
          textAlign: "center",
          marginBottom: "40px",
          padding: "32px",
          background:
            "linear-gradient(145deg, rgba(26, 26, 46, 0.8), rgba(22, 33, 62, 0.8))",
          borderRadius: "16px",
          position: "relative",
        }}
        className="glow-border scanline"
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "16px",
            marginBottom: "16px",
          }}
        >
          <Award size={40} color="#00ff88" />
          <h1
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: "36px",
              fontWeight: "700",
              margin: 0,
              background: "linear-gradient(90deg, #00ff88, #00d4ff)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            QA AUTOMATION ROADMAP
          </h1>
        </div>
        <p style={{ color: "#888", margin: "8px 0 24px", fontSize: "14px" }}>
          London Market | 5 Weeks | Target: Junior QA Automation Engineer |
          £28k-£38k
        </p>

        <button
          onClick={clearAllData}
          style={{
            position: "absolute",
            top: "16px",
            right: "16px",
            background: "rgba(255, 107, 107, 0.1)",
            border: "1px solid rgba(255, 107, 107, 0.3)",
            color: "#ff6b6b",
            padding: "8px 12px",
            borderRadius: "6px",
            fontSize: "11px",
            cursor: "pointer",
            fontFamily: "inherit",
          }}
        >
          Reset All
        </button>

        {/* Export/Import buttons */}
        <div
          style={{
            position: "absolute",
            top: "16px",
            left: "16px",
            display: "flex",
            gap: "8px",
          }}
        >
          <button
            onClick={exportData}
            style={{
              background: "rgba(0, 255, 136, 0.1)",
              border: "1px solid rgba(0, 255, 136, 0.3)",
              color: "#00ff88",
              padding: "8px 12px",
              borderRadius: "6px",
              fontSize: "11px",
              cursor: "pointer",
              fontFamily: "inherit",
              display: "flex",
              alignItems: "center",
              gap: "6px",
            }}
          >
            <Download size={14} />
            Export
          </button>
          <button
            onClick={() => fileInputRef.current?.click()}
            style={{
              background: "rgba(0, 212, 255, 0.1)",
              border: "1px solid rgba(0, 212, 255, 0.3)",
              color: "#00d4ff",
              padding: "8px 12px",
              borderRadius: "6px",
              fontSize: "11px",
              cursor: "pointer",
              fontFamily: "inherit",
              display: "flex",
              alignItems: "center",
              gap: "6px",
            }}
          >
            <Upload size={14} />
            Import
          </button>
          <button
            onClick={() => setShowPomodoro(!showPomodoro)}
            style={{
              background: showPomodoro
                ? "rgba(255, 107, 107, 0.2)"
                : "rgba(255, 107, 107, 0.1)",
              border: "1px solid rgba(255, 107, 107, 0.3)",
              color: "#ff6b6b",
              padding: "8px 12px",
              borderRadius: "6px",
              fontSize: "11px",
              cursor: "pointer",
              fontFamily: "inherit",
              display: "flex",
              alignItems: "center",
              gap: "6px",
            }}
          >
            <Timer size={14} />
            Pomodoro
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept=".json"
            onChange={importData}
            style={{ display: "none" }}
          />
        </div>

        {/* Global Progress */}
        <div style={{ maxWidth: "500px", margin: "0 auto" }}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              marginBottom: "8px",
              fontSize: "14px",
            }}
          >
            <span>Overall Progress</span>
            <span style={{ color: "#00ff88" }}>
              {totalStats.completed}/{totalStats.total} tasks
            </span>
          </div>
          <div
            style={{
              height: "12px",
              background: "rgba(0, 0, 0, 0.4)",
              borderRadius: "6px",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                height: "100%",
                width: `${(totalStats.completed / totalStats.total) * 100}%`,
                background: "linear-gradient(90deg, #00ff88, #00d4ff)",
                borderRadius: "6px",
                transition: "width 0.3s",
              }}
              className="progress-glow"
            />
          </div>
          <div
            style={{
              textAlign: "center",
              marginTop: "8px",
              fontSize: "24px",
              fontWeight: "700",
              color: "#00ff88",
            }}
          >
            {Math.round((totalStats.completed / totalStats.total) * 100)}%
          </div>
        </div>
      </div>

      {/* Active Timer Display */}
      {activeTimer && (
        <div
          style={{
            position: "fixed",
            top: "24px",
            right: "24px",
            background: "linear-gradient(145deg, #1a1a2e, #16213e)",
            padding: "16px 24px",
            borderRadius: "12px",
            zIndex: 100,
            display: "flex",
            alignItems: "center",
            gap: "16px",
          }}
          className="glow-border"
        >
          <Clock size={24} color="#00ff88" className="pulse" />
          <span className="timer-display">{formatTime(timerSeconds)}</span>
          <button
            onClick={() => setActiveTimer(null)}
            style={{
              background: "transparent",
              border: "none",
              cursor: "pointer",
              padding: "4px",
            }}
          >
            <Pause size={20} color="#ff6b6b" />
          </button>
          <button
            onClick={resetTimer}
            style={{
              background: "transparent",
              border: "none",
              cursor: "pointer",
              padding: "4px",
            }}
          >
            <RotateCcw size={20} color="#888" />
          </button>
        </div>
      )}

      {/* Pomodoro Timer Widget */}
      {showPomodoro && (
        <div
          style={{
            marginBottom: "24px",
            background:
              "linear-gradient(145deg, rgba(26, 26, 46, 0.8), rgba(22, 33, 62, 0.8))",
            borderRadius: "16px",
            padding: "24px",
            border: `2px solid ${
              pomodoroMode === "work"
                ? "rgba(255, 107, 107, 0.4)"
                : "rgba(0, 255, 136, 0.4)"
            }`,
            boxShadow:
              pomodoroMode === "work"
                ? "0 0 30px rgba(255, 107, 107, 0.15)"
                : "0 0 30px rgba(0, 255, 136, 0.15)",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: "20px",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              {pomodoroMode === "work" ? (
                <Brain size={28} color="#ff6b6b" />
              ) : (
                <Coffee size={28} color="#00ff88" />
              )}
              <div>
                <h3
                  style={{
                    margin: 0,
                    fontFamily: "'Space Grotesk', sans-serif",
                    fontSize: "20px",
                    color: pomodoroMode === "work" ? "#ff6b6b" : "#00ff88",
                  }}
                >
                  {pomodoroMode === "work"
                    ? "Focus Time"
                    : pomodoroMode === "shortBreak"
                    ? "Short Break"
                    : "Long Break"}
                </h3>
                <div style={{ fontSize: "12px", color: "#888" }}>
                  Pomodoros completed:{" "}
                  <span style={{ color: "#00ff88", fontWeight: "600" }}>
                    {pomodoroCount}
                  </span>
                </div>
              </div>
            </div>
            <button
              onClick={() => setShowPomodoro(false)}
              style={{
                background: "transparent",
                border: "none",
                color: "#666",
                cursor: "pointer",
                fontSize: "20px",
                padding: "4px",
              }}
            >
              ✕
            </button>
          </div>

          {/* Timer Display */}
          <div style={{ textAlign: "center", marginBottom: "24px" }}>
            <div
              style={{
                fontSize: "72px",
                fontWeight: "700",
                fontFamily: "'JetBrains Mono', monospace",
                color: pomodoroMode === "work" ? "#ff6b6b" : "#00ff88",
                textShadow:
                  pomodoroMode === "work"
                    ? "0 0 30px rgba(255, 107, 107, 0.5)"
                    : "0 0 30px rgba(0, 255, 136, 0.5)",
                letterSpacing: "4px",
              }}
            >
              {formatPomodoroTime(pomodoroSeconds)}
            </div>

            {/* Progress Bar */}
            <div
              style={{
                width: "100%",
                maxWidth: "300px",
                height: "6px",
                background: "rgba(0, 0, 0, 0.4)",
                borderRadius: "3px",
                margin: "16px auto 0",
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  height: "100%",
                  width: `${pomodoroProgress}%`,
                  background:
                    pomodoroMode === "work"
                      ? "linear-gradient(90deg, #ff6b6b, #ff8e8e)"
                      : "linear-gradient(90deg, #00ff88, #00d4ff)",
                  borderRadius: "3px",
                  transition: "width 1s linear",
                }}
              />
            </div>
          </div>

          {/* Mode Buttons */}
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              gap: "12px",
              marginBottom: "20px",
            }}
          >
            <button
              onClick={() => setPomodoroTimer("work")}
              style={{
                padding: "10px 20px",
                border:
                  pomodoroMode === "work"
                    ? "2px solid #ff6b6b"
                    : "2px solid rgba(255, 255, 255, 0.1)",
                background:
                  pomodoroMode === "work"
                    ? "rgba(255, 107, 107, 0.2)"
                    : "transparent",
                color: pomodoroMode === "work" ? "#ff6b6b" : "#888",
                borderRadius: "8px",
                cursor: "pointer",
                fontFamily: "inherit",
                fontSize: "13px",
                fontWeight: "600",
                display: "flex",
                alignItems: "center",
                gap: "6px",
              }}
            >
              <Brain size={16} />
              25 min
            </button>
            <button
              onClick={() => setPomodoroTimer("shortBreak")}
              style={{
                padding: "10px 20px",
                border:
                  pomodoroMode === "shortBreak"
                    ? "2px solid #00ff88"
                    : "2px solid rgba(255, 255, 255, 0.1)",
                background:
                  pomodoroMode === "shortBreak"
                    ? "rgba(0, 255, 136, 0.2)"
                    : "transparent",
                color: pomodoroMode === "shortBreak" ? "#00ff88" : "#888",
                borderRadius: "8px",
                cursor: "pointer",
                fontFamily: "inherit",
                fontSize: "13px",
                fontWeight: "600",
                display: "flex",
                alignItems: "center",
                gap: "6px",
              }}
            >
              <Coffee size={16} />5 min
            </button>
            <button
              onClick={() => setPomodoroTimer("longBreak")}
              style={{
                padding: "10px 20px",
                border:
                  pomodoroMode === "longBreak"
                    ? "2px solid #00d4ff"
                    : "2px solid rgba(255, 255, 255, 0.1)",
                background:
                  pomodoroMode === "longBreak"
                    ? "rgba(0, 212, 255, 0.2)"
                    : "transparent",
                color: pomodoroMode === "longBreak" ? "#00d4ff" : "#888",
                borderRadius: "8px",
                cursor: "pointer",
                fontFamily: "inherit",
                fontSize: "13px",
                fontWeight: "600",
                display: "flex",
                alignItems: "center",
                gap: "6px",
              }}
            >
              <Coffee size={16} />
              15 min
            </button>
          </div>

          {/* Control Buttons */}
          <div
            style={{ display: "flex", justifyContent: "center", gap: "16px" }}
          >
            <button
              onClick={togglePomodoro}
              style={{
                padding: "14px 40px",
                border: "none",
                background: pomodoroActive
                  ? "rgba(255, 107, 107, 0.3)"
                  : pomodoroMode === "work"
                  ? "linear-gradient(90deg, #ff6b6b, #ff8e8e)"
                  : "linear-gradient(90deg, #00ff88, #00d4ff)",
                color: pomodoroActive ? "#ff6b6b" : "#0f0f1a",
                borderRadius: "12px",
                cursor: "pointer",
                fontFamily: "inherit",
                fontSize: "16px",
                fontWeight: "700",
                display: "flex",
                alignItems: "center",
                gap: "8px",
                transition: "all 0.2s",
              }}
            >
              {pomodoroActive ? <Pause size={20} /> : <Play size={20} />}
              {pomodoroActive ? "Pause" : "Start"}
            </button>
            <button
              onClick={resetPomodoro}
              style={{
                padding: "14px 24px",
                border: "2px solid rgba(255, 255, 255, 0.2)",
                background: "transparent",
                color: "#888",
                borderRadius: "12px",
                cursor: "pointer",
                fontFamily: "inherit",
                fontSize: "16px",
                fontWeight: "600",
                display: "flex",
                alignItems: "center",
                gap: "8px",
              }}
            >
              <RotateCcw size={20} />
              Reset
            </button>
          </div>

          {/* Info Text */}
          <div
            style={{
              textAlign: "center",
              marginTop: "16px",
              fontSize: "12px",
              color: "#666",
            }}
          >
            {pomodoroMode === "work"
              ? "Focus on your task. After 4 pomodoros, take a long break."
              : "Take a break. Stretch, hydrate, rest your eyes."}
          </div>
        </div>
      )}

      {/* Weeks */}
      {Object.entries(roadmapData).map(([weekKey, week]) => {
        const weekStats = getWeekStats(week);
        const Icon = week.icon;

        return (
          <div
            key={weekKey}
            style={{
              marginBottom: "24px",
              background:
                "linear-gradient(145deg, rgba(26, 26, 46, 0.6), rgba(22, 33, 62, 0.6))",
              borderRadius: "12px",
              overflow: "hidden",
              transition: "all 0.3s",
            }}
            className="glow-border hover-lift"
          >
            {/* Week Header */}
            <div
              onClick={() => toggleWeek(weekKey)}
              style={{
                padding: "20px 24px",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                gap: "16px",
                background: expandedWeeks[weekKey]
                  ? "rgba(0, 255, 136, 0.05)"
                  : "transparent",
                borderBottom: expandedWeeks[weekKey]
                  ? "1px solid rgba(0, 255, 136, 0.2)"
                  : "none",
              }}
            >
              {expandedWeeks[weekKey] ? (
                <ChevronDown size={24} color="#00ff88" />
              ) : (
                <ChevronRight size={24} color="#00ff88" />
              )}
              <Icon size={28} color="#00ff88" />
              <div style={{ flex: 1 }}>
                <h2
                  style={{
                    margin: 0,
                    fontSize: "18px",
                    fontWeight: "600",
                    fontFamily: "'Space Grotesk', sans-serif",
                  }}
                >
                  {week.title}
                </h2>
                <span style={{ fontSize: "12px", color: "#888" }}>
                  {week.subtitle}
                </span>
              </div>
              <div style={{ textAlign: "right" }}>
                <div
                  style={{
                    fontSize: "14px",
                    color: "#00ff88",
                    fontWeight: "600",
                  }}
                >
                  {weekStats.percentage}%
                </div>
                <div style={{ fontSize: "11px", color: "#666" }}>
                  {weekStats.completed}/{weekStats.total}
                </div>
              </div>
              <div
                style={{
                  width: "60px",
                  height: "6px",
                  background: "rgba(0, 0, 0, 0.4)",
                  borderRadius: "3px",
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    height: "100%",
                    width: `${weekStats.percentage}%`,
                    background: "#00ff88",
                    transition: "width 0.3s",
                  }}
                />
              </div>
            </div>

            {/* Days */}
            {expandedWeeks[weekKey] && (
              <div style={{ padding: "16px" }}>
                {week.days.map((day) => {
                  const dayStats = getCompletionStats(day.id, day.tasks);
                  const plan = dayPlans[day.id];

                  return (
                    <div
                      key={day.id}
                      style={{
                        marginBottom: "12px",
                        background: "rgba(0, 0, 0, 0.3)",
                        borderRadius: "8px",
                        overflow: "hidden",
                        border: "1px solid rgba(255, 255, 255, 0.05)",
                      }}
                    >
                      {/* Day Header */}
                      <div
                        onClick={() => toggleDay(day.id)}
                        style={{
                          padding: "16px",
                          cursor: "pointer",
                          display: "flex",
                          alignItems: "center",
                          gap: "12px",
                          background: expandedDays[day.id]
                            ? "rgba(0, 255, 136, 0.03)"
                            : "transparent",
                        }}
                      >
                        {expandedDays[day.id] ? (
                          <ChevronDown size={18} color="#00d4ff" />
                        ) : (
                          <ChevronRight size={18} color="#00d4ff" />
                        )}
                        <div style={{ flex: 1 }}>
                          <div style={{ fontWeight: "500", fontSize: "15px" }}>
                            {day.title}
                          </div>
                          <div
                            style={{
                              fontSize: "12px",
                              color: "#666",
                              marginTop: "4px",
                            }}
                          >
                            <Clock
                              size={12}
                              style={{
                                marginRight: "4px",
                                verticalAlign: "middle",
                              }}
                            />
                            {day.duration}
                            {timerData[day.id] > 0 && (
                              <span
                                style={{ marginLeft: "12px", color: "#00d4ff" }}
                              >
                                ⏱ {formatTime(timerData[day.id])} spent
                              </span>
                            )}
                            {plan && (
                              <span
                                style={{ marginLeft: "12px", color: "#00ff88" }}
                              >
                                <Target
                                  size={12}
                                  style={{
                                    marginRight: "4px",
                                    verticalAlign: "middle",
                                  }}
                                />
                                {plan.storyPoints} SP
                              </span>
                            )}
                          </div>
                        </div>
                        <div
                          style={{
                            padding: "4px 12px",
                            background:
                              dayStats.percentage === 100
                                ? "rgba(0, 255, 136, 0.2)"
                                : "rgba(255, 255, 255, 0.05)",
                            borderRadius: "20px",
                            fontSize: "12px",
                            color:
                              dayStats.percentage === 100 ? "#00ff88" : "#888",
                          }}
                        >
                          {dayStats.completed}/{dayStats.total}
                        </div>
                      </div>

                      {/* Day Content */}
                      {expandedDays[day.id] && (
                        <div style={{ padding: "0 16px 16px" }}>
                          {/* Planning Section */}
                          <div
                            style={{
                              background: "rgba(0, 255, 136, 0.05)",
                              borderRadius: "8px",
                              padding: "16px",
                              marginBottom: "16px",
                              border: "1px dashed rgba(0, 255, 136, 0.3)",
                            }}
                          >
                            <div
                              style={{
                                display: "flex",
                                justifyContent: "space-between",
                                alignItems: "center",
                                marginBottom: "12px",
                              }}
                            >
                              <div
                                style={{
                                  display: "flex",
                                  alignItems: "center",
                                  gap: "8px",
                                }}
                              >
                                <Target size={18} color="#00ff88" />
                                <span
                                  style={{
                                    fontWeight: "600",
                                    color: "#00ff88",
                                  }}
                                >
                                  Pre-Task Planning
                                </span>
                              </div>
                              <div style={{ display: "flex", gap: "8px" }}>
                                <button
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    openPlanModal(day.id);
                                  }}
                                  className="action-btn"
                                  style={{
                                    background:
                                      "linear-gradient(90deg, #00ff88, #00d4ff)",
                                    color: "#0f0f1a",
                                    fontSize: "12px",
                                    padding: "8px 16px",
                                  }}
                                >
                                  {plan ? "Edit Plan" : "Set Plan"}
                                </button>
                                <button
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    startTimer(day.id);
                                  }}
                                  className="action-btn"
                                  style={{
                                    background:
                                      activeTimer === day.id
                                        ? "#ff6b6b"
                                        : "rgba(0, 255, 136, 0.2)",
                                    color:
                                      activeTimer === day.id
                                        ? "#fff"
                                        : "#00ff88",
                                    fontSize: "12px",
                                    padding: "8px 16px",
                                  }}
                                >
                                  {activeTimer === day.id ? (
                                    <Pause size={14} />
                                  ) : (
                                    <Play size={14} />
                                  )}
                                </button>
                              </div>
                            </div>

                            {plan ? (
                              <div style={{ fontSize: "13px" }}>
                                <div style={{ marginBottom: "12px" }}>
                                  <div
                                    style={{
                                      color: "#888",
                                      marginBottom: "4px",
                                      fontSize: "11px",
                                      textTransform: "uppercase",
                                      letterSpacing: "1px",
                                    }}
                                  >
                                    My Intentions
                                  </div>
                                  <div
                                    style={{
                                      color: "#e0e0e0",
                                      whiteSpace: "pre-wrap",
                                    }}
                                  >
                                    {plan.intentions || "—"}
                                  </div>
                                </div>
                                <div style={{ marginBottom: "12px" }}>
                                  <div
                                    style={{
                                      color: "#888",
                                      marginBottom: "4px",
                                      fontSize: "11px",
                                      textTransform: "uppercase",
                                      letterSpacing: "1px",
                                    }}
                                  >
                                    Task Breakdown
                                  </div>
                                  <div
                                    style={{
                                      color: "#e0e0e0",
                                      whiteSpace: "pre-wrap",
                                    }}
                                  >
                                    {plan.breakdown || "—"}
                                  </div>
                                </div>
                                <div style={{ display: "flex", gap: "24px" }}>
                                  <div>
                                    <span style={{ color: "#888" }}>
                                      Story Points:{" "}
                                    </span>
                                    <span
                                      style={{
                                        color: "#00ff88",
                                        fontWeight: "600",
                                      }}
                                    >
                                      {plan.storyPoints}
                                    </span>
                                  </div>
                                  <div>
                                    <span style={{ color: "#888" }}>
                                      Estimate:{" "}
                                    </span>
                                    <span
                                      style={{
                                        color: "#00d4ff",
                                        fontWeight: "600",
                                      }}
                                    >
                                      {plan.estimatedHours}h{" "}
                                      {plan.estimatedMinutes}m
                                    </span>
                                  </div>
                                </div>
                              </div>
                            ) : (
                              <div
                                style={{
                                  color: "#666",
                                  fontStyle: "italic",
                                  fontSize: "13px",
                                }}
                              >
                                Set your intentions and breakdown before
                                starting this task...
                              </div>
                            )}
                          </div>

                          {/* Objective */}
                          {day.objective && (
                            <div
                              style={{
                                background: "rgba(255, 193, 7, 0.1)",
                                borderRadius: "6px",
                                padding: "12px",
                                marginBottom: "16px",
                                border: "1px solid rgba(255, 193, 7, 0.3)",
                              }}
                            >
                              <div
                                style={{
                                  fontSize: "11px",
                                  color: "#ffc107",
                                  marginBottom: "4px",
                                  textTransform: "uppercase",
                                  letterSpacing: "1px",
                                }}
                              >
                                Objective
                              </div>
                              <div
                                style={{ fontSize: "14px", color: "#e0e0e0" }}
                              >
                                {day.objective}
                              </div>
                            </div>
                          )}

                          {/* Tasks */}
                          <div style={{ marginBottom: "16px" }}>
                            <div
                              style={{
                                fontSize: "12px",
                                color: "#888",
                                marginBottom: "8px",
                                textTransform: "uppercase",
                                letterSpacing: "1px",
                              }}
                            >
                              Tasks
                            </div>
                            {day.tasks.map((task, i) => {
                              const isObject = typeof task === "object";
                              const taskTitle = isObject ? task.title : task;
                              const taskKey = `${day.id}-${i}`;
                              const isExpanded =
                                taskStates[`${taskKey}-expanded`];

                              return (
                                <div
                                  key={i}
                                  style={{
                                    background: taskStates[taskKey]
                                      ? "rgba(0, 255, 136, 0.08)"
                                      : "rgba(255, 255, 255, 0.02)",
                                    borderRadius: "6px",
                                    marginBottom: "8px",
                                    overflow: "hidden",
                                    border:
                                      "1px solid rgba(255, 255, 255, 0.05)",
                                  }}
                                >
                                  <div
                                    style={{
                                      display: "flex",
                                      alignItems: "flex-start",
                                      gap: "12px",
                                      padding: "12px",
                                      cursor: "pointer",
                                    }}
                                  >
                                    <input
                                      type="checkbox"
                                      className="task-checkbox"
                                      checked={!!taskStates[taskKey]}
                                      onChange={(e) => {
                                        e.stopPropagation();
                                        toggleTask(day.id, i);
                                      }}
                                      onClick={(e) => e.stopPropagation()}
                                    />
                                    <div
                                      style={{ flex: 1 }}
                                      onClick={() =>
                                        isObject &&
                                        setTaskStates((prev) => ({
                                          ...prev,
                                          [`${taskKey}-expanded`]:
                                            !prev[`${taskKey}-expanded`],
                                        }))
                                      }
                                    >
                                      <div
                                        style={{
                                          fontSize: "13px",
                                          textDecoration: taskStates[taskKey]
                                            ? "line-through"
                                            : "none",
                                          color: taskStates[taskKey]
                                            ? "#666"
                                            : "#e0e0e0",
                                          display: "flex",
                                          alignItems: "center",
                                          gap: "8px",
                                        }}
                                      >
                                        {taskTitle}
                                        {isObject &&
                                          (task.details ||
                                            task.resources ||
                                            task.why ||
                                            task.goal) && (
                                            <span
                                              style={{
                                                color: "#00d4ff",
                                                fontSize: "11px",
                                              }}
                                            >
                                              {isExpanded ? "▼" : "▶"} details
                                            </span>
                                          )}
                                      </div>
                                    </div>
                                  </div>

                                  {/* Expanded Task Details */}
                                  {isObject && isExpanded && (
                                    <div
                                      style={{
                                        padding: "0 12px 12px 44px",
                                        borderTop:
                                          "1px solid rgba(255, 255, 255, 0.05)",
                                      }}
                                    >
                                      {task.details && (
                                        <div style={{ marginTop: "12px" }}>
                                          <div
                                            style={{
                                              fontSize: "11px",
                                              color: "#888",
                                              marginBottom: "4px",
                                              textTransform: "uppercase",
                                            }}
                                          >
                                            Details
                                          </div>
                                          <div
                                            style={{
                                              fontSize: "12px",
                                              color: "#b0b0b0",
                                              lineHeight: "1.5",
                                            }}
                                          >
                                            {task.details}
                                          </div>
                                        </div>
                                      )}
                                      {task.why && (
                                        <div style={{ marginTop: "12px" }}>
                                          <div
                                            style={{
                                              fontSize: "11px",
                                              color: "#ffc107",
                                              marginBottom: "4px",
                                              textTransform: "uppercase",
                                            }}
                                          >
                                            Why This Matters
                                          </div>
                                          <div
                                            style={{
                                              fontSize: "12px",
                                              color: "#ffc107",
                                              lineHeight: "1.5",
                                              opacity: 0.8,
                                            }}
                                          >
                                            {task.why}
                                          </div>
                                        </div>
                                      )}
                                      {task.goal && (
                                        <div style={{ marginTop: "12px" }}>
                                          <div
                                            style={{
                                              fontSize: "11px",
                                              color: "#00ff88",
                                              marginBottom: "4px",
                                              textTransform: "uppercase",
                                            }}
                                          >
                                            Goal
                                          </div>
                                          <div
                                            style={{
                                              fontSize: "12px",
                                              color: "#00ff88",
                                              lineHeight: "1.5",
                                              opacity: 0.8,
                                            }}
                                          >
                                            {task.goal}
                                          </div>
                                        </div>
                                      )}
                                      {task.resources &&
                                        task.resources.length > 0 && (
                                          <div style={{ marginTop: "12px" }}>
                                            <div
                                              style={{
                                                fontSize: "11px",
                                                color: "#00d4ff",
                                                marginBottom: "4px",
                                                textTransform: "uppercase",
                                              }}
                                            >
                                              Resources
                                            </div>
                                            {task.resources.map((res, ri) => (
                                              <a
                                                key={ri}
                                                href={
                                                  res.startsWith("http")
                                                    ? res
                                                    : "#"
                                                }
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                style={{
                                                  display: "block",
                                                  fontSize: "12px",
                                                  color: "#00d4ff",
                                                  marginBottom: "4px",
                                                  textDecoration: "none",
                                                  wordBreak: "break-all",
                                                }}
                                              >
                                                {res.startsWith("http")
                                                  ? "🔗 "
                                                  : "📖 "}
                                                {res}
                                              </a>
                                            ))}
                                          </div>
                                        )}
                                    </div>
                                  )}
                                </div>
                              );
                            })}
                          </div>

                          {/* Deliverables */}
                          {day.deliverables && (
                            <div style={{ marginBottom: "16px" }}>
                              <div
                                style={{
                                  fontSize: "12px",
                                  color: "#888",
                                  marginBottom: "8px",
                                  textTransform: "uppercase",
                                  letterSpacing: "1px",
                                }}
                              >
                                Deliverables
                              </div>
                              <div
                                style={{
                                  background: "rgba(0, 212, 255, 0.05)",
                                  borderRadius: "6px",
                                  padding: "12px",
                                  border: "1px solid rgba(0, 212, 255, 0.2)",
                                }}
                              >
                                {day.deliverables.map((d, i) => (
                                  <div
                                    key={i}
                                    style={{
                                      display: "flex",
                                      alignItems: "center",
                                      gap: "8px",
                                      fontSize: "13px",
                                      color: "#00d4ff",
                                      marginBottom:
                                        i < day.deliverables.length - 1
                                          ? "8px"
                                          : 0,
                                    }}
                                  >
                                    <Check size={14} />
                                    {d}
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}

                          {/* After / Reflection Section */}
                          <div
                            style={{
                              background: "rgba(255, 107, 107, 0.05)",
                              borderRadius: "8px",
                              padding: "16px",
                              border: "1px dashed rgba(255, 107, 107, 0.3)",
                            }}
                          >
                            <div
                              style={{
                                display: "flex",
                                justifyContent: "space-between",
                                alignItems: "center",
                                marginBottom: "12px",
                              }}
                            >
                              <div
                                style={{
                                  display: "flex",
                                  alignItems: "center",
                                  gap: "8px",
                                }}
                              >
                                <BookOpen size={18} color="#ff6b6b" />
                                <span
                                  style={{
                                    fontWeight: "600",
                                    color: "#ff6b6b",
                                  }}
                                >
                                  After: Reflection
                                </span>
                              </div>
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  openReflectionModal(day.id);
                                }}
                                className="action-btn"
                                style={{
                                  background:
                                    "linear-gradient(90deg, #ff6b6b, #ff8e8e)",
                                  color: "#0f0f1a",
                                  fontSize: "12px",
                                  padding: "8px 16px",
                                }}
                              >
                                {dayReflections[day.id]
                                  ? "Edit Reflection"
                                  : "Add Reflection"}
                              </button>
                            </div>

                            {dayReflections[day.id] ? (
                              <div style={{ fontSize: "13px" }}>
                                <div style={{ marginBottom: "12px" }}>
                                  <div
                                    style={{
                                      color: "#888",
                                      marginBottom: "4px",
                                      fontSize: "11px",
                                      textTransform: "uppercase",
                                      letterSpacing: "1px",
                                    }}
                                  >
                                    What I Actually Did
                                  </div>
                                  <div
                                    style={{
                                      color: "#e0e0e0",
                                      whiteSpace: "pre-wrap",
                                    }}
                                  >
                                    {dayReflections[day.id].actualWork || "—"}
                                  </div>
                                </div>

                                <div
                                  style={{
                                    display: "flex",
                                    gap: "24px",
                                    marginBottom: "12px",
                                    flexWrap: "wrap",
                                  }}
                                >
                                  <div>
                                    <span style={{ color: "#888" }}>
                                      Actual Time:{" "}
                                    </span>
                                    <span
                                      style={{
                                        color: "#ff6b6b",
                                        fontWeight: "600",
                                      }}
                                    >
                                      {dayReflections[day.id].actualHours}h{" "}
                                      {dayReflections[day.id].actualMinutes}m
                                    </span>
                                  </div>
                                  <div>
                                    <span style={{ color: "#888" }}>
                                      Actual Effort:{" "}
                                    </span>
                                    <span
                                      style={{
                                        color: "#ff6b6b",
                                        fontWeight: "600",
                                      }}
                                    >
                                      {dayReflections[day.id].actualEffort} SP
                                    </span>
                                  </div>
                                  <div>
                                    <span style={{ color: "#888" }}>
                                      Mood:{" "}
                                    </span>
                                    <span style={{ fontSize: "16px" }}>
                                      {moodOptions.find(
                                        (m) =>
                                          m.value ===
                                          dayReflections[day.id].mood
                                      )?.label || "😐"}
                                    </span>
                                  </div>
                                </div>

                                {dayReflections[day.id].lessonsLearned && (
                                  <div style={{ marginBottom: "12px" }}>
                                    <div
                                      style={{
                                        color: "#888",
                                        marginBottom: "4px",
                                        fontSize: "11px",
                                        textTransform: "uppercase",
                                        letterSpacing: "1px",
                                      }}
                                    >
                                      Lessons Learned
                                    </div>
                                    <div
                                      style={{
                                        color: "#e0e0e0",
                                        whiteSpace: "pre-wrap",
                                      }}
                                    >
                                      {dayReflections[day.id].lessonsLearned}
                                    </div>
                                  </div>
                                )}

                                {dayReflections[day.id].blockers && (
                                  <div>
                                    <div
                                      style={{
                                        color: "#888",
                                        marginBottom: "4px",
                                        fontSize: "11px",
                                        textTransform: "uppercase",
                                        letterSpacing: "1px",
                                      }}
                                    >
                                      Blockers / Challenges
                                    </div>
                                    <div
                                      style={{
                                        color: "#e0e0e0",
                                        whiteSpace: "pre-wrap",
                                      }}
                                    >
                                      {dayReflections[day.id].blockers}
                                    </div>
                                  </div>
                                )}

                                {/* Comparison with estimate */}
                                {plan && (
                                  <div
                                    style={{
                                      marginTop: "12px",
                                      padding: "10px",
                                      background: "rgba(0, 0, 0, 0.2)",
                                      borderRadius: "6px",
                                      fontSize: "12px",
                                    }}
                                  >
                                    <div
                                      style={{
                                        color: "#888",
                                        marginBottom: "6px",
                                        fontWeight: "600",
                                      }}
                                    >
                                      Estimate vs Actual
                                    </div>
                                    <div
                                      style={{
                                        display: "flex",
                                        gap: "20px",
                                        flexWrap: "wrap",
                                      }}
                                    >
                                      <div>
                                        <span style={{ color: "#666" }}>
                                          Time:{" "}
                                        </span>
                                        <span style={{ color: "#00d4ff" }}>
                                          {plan.estimatedHours}h{" "}
                                          {plan.estimatedMinutes}m
                                        </span>
                                        <span style={{ color: "#666" }}>
                                          {" "}
                                          →{" "}
                                        </span>
                                        <span style={{ color: "#ff6b6b" }}>
                                          {dayReflections[day.id].actualHours}h{" "}
                                          {dayReflections[day.id].actualMinutes}
                                          m
                                        </span>
                                      </div>
                                      <div>
                                        <span style={{ color: "#666" }}>
                                          Effort:{" "}
                                        </span>
                                        <span style={{ color: "#00d4ff" }}>
                                          {plan.storyPoints} SP
                                        </span>
                                        <span style={{ color: "#666" }}>
                                          {" "}
                                          →{" "}
                                        </span>
                                        <span style={{ color: "#ff6b6b" }}>
                                          {dayReflections[day.id].actualEffort}{" "}
                                          SP
                                        </span>
                                      </div>
                                    </div>
                                  </div>
                                )}
                              </div>
                            ) : (
                              <div
                                style={{
                                  color: "#666",
                                  fontStyle: "italic",
                                  fontSize: "13px",
                                }}
                              >
                                Complete this day and add your reflection on
                                what you actually did, how long it took, and
                                what you learned...
                              </div>
                            )}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        );
      })}

      {/* Plan Modal */}
      {showPlanModal && (
        <div className="modal-overlay" onClick={() => setShowPlanModal(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h3
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontSize: "24px",
                marginTop: 0,
                marginBottom: "24px",
                color: "#00ff88",
              }}
            >
              <Target
                size={24}
                style={{ marginRight: "12px", verticalAlign: "middle" }}
              />
              Pre-Task Planning
            </h3>

            <div style={{ marginBottom: "20px" }}>
              <label
                style={{
                  display: "block",
                  marginBottom: "8px",
                  fontSize: "14px",
                  color: "#888",
                }}
              >
                My Intentions
              </label>
              <textarea
                value={planForm.intentions}
                onChange={(e) =>
                  setPlanForm((p) => ({ ...p, intentions: e.target.value }))
                }
                placeholder="What do I want to achieve? What's my focus?"
                rows={3}
              />
            </div>

            <div style={{ marginBottom: "20px" }}>
              <label
                style={{
                  display: "block",
                  marginBottom: "8px",
                  fontSize: "14px",
                  color: "#888",
                }}
              >
                Task Breakdown (in my own words)
              </label>
              <textarea
                value={planForm.breakdown}
                onChange={(e) =>
                  setPlanForm((p) => ({ ...p, breakdown: e.target.value }))
                }
                placeholder="How will I approach this? What are the key steps?"
                rows={5}
              />
            </div>

            <div style={{ marginBottom: "20px" }}>
              <label
                style={{
                  display: "block",
                  marginBottom: "12px",
                  fontSize: "14px",
                  color: "#888",
                }}
              >
                Story Points Estimate
              </label>
              <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                {storyPointOptions.map((sp) => (
                  <button
                    key={sp}
                    onClick={() =>
                      setPlanForm((p) => ({ ...p, storyPoints: sp }))
                    }
                    className={`story-point-btn ${
                      planForm.storyPoints === sp ? "selected" : ""
                    }`}
                  >
                    {sp}
                  </button>
                ))}
              </div>
              <div
                style={{ fontSize: "11px", color: "#666", marginTop: "8px" }}
              >
                1 = Trivial | 3 = Small | 5 = Medium | 8 = Large | 13 = Very
                Large | 21 = Epic
              </div>
            </div>

            <div style={{ marginBottom: "24px" }}>
              <label
                style={{
                  display: "block",
                  marginBottom: "12px",
                  fontSize: "14px",
                  color: "#888",
                }}
              >
                Time Estimate
              </label>
              <div
                style={{ display: "flex", gap: "16px", alignItems: "center" }}
              >
                <div
                  style={{ display: "flex", alignItems: "center", gap: "8px" }}
                >
                  <input
                    type="number"
                    min="0"
                    max="24"
                    value={planForm.estimatedHours}
                    onChange={(e) =>
                      setPlanForm((p) => ({
                        ...p,
                        estimatedHours: parseInt(e.target.value) || 0,
                      }))
                    }
                    style={{ width: "80px" }}
                  />
                  <span style={{ color: "#888" }}>hours</span>
                </div>
                <div
                  style={{ display: "flex", alignItems: "center", gap: "8px" }}
                >
                  <input
                    type="number"
                    min="0"
                    max="59"
                    value={planForm.estimatedMinutes}
                    onChange={(e) =>
                      setPlanForm((p) => ({
                        ...p,
                        estimatedMinutes: parseInt(e.target.value) || 0,
                      }))
                    }
                    style={{ width: "80px" }}
                  />
                  <span style={{ color: "#888" }}>minutes</span>
                </div>
              </div>
            </div>

            <div
              style={{
                display: "flex",
                gap: "12px",
                justifyContent: "flex-end",
              }}
            >
              <button
                onClick={() => setShowPlanModal(null)}
                className="action-btn"
                style={{
                  background: "rgba(255, 255, 255, 0.1)",
                  color: "#888",
                }}
              >
                Cancel
              </button>
              <button
                onClick={savePlan}
                className="action-btn"
                style={{
                  background: "linear-gradient(90deg, #00ff88, #00d4ff)",
                  color: "#0f0f1a",
                }}
              >
                Save Plan
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Reflection Modal */}
      {showReflectionModal && (
        <div
          className="modal-overlay"
          onClick={() => setShowReflectionModal(null)}
        >
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h3
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontSize: "24px",
                marginTop: 0,
                marginBottom: "24px",
                color: "#ff6b6b",
              }}
            >
              <BookOpen
                size={24}
                style={{ marginRight: "12px", verticalAlign: "middle" }}
              />
              After: Reflection
            </h3>

            <div style={{ marginBottom: "20px" }}>
              <label
                style={{
                  display: "block",
                  marginBottom: "8px",
                  fontSize: "14px",
                  color: "#888",
                }}
              >
                What I Actually Did
              </label>
              <textarea
                value={reflectionForm.actualWork}
                onChange={(e) =>
                  setReflectionForm((p) => ({
                    ...p,
                    actualWork: e.target.value,
                  }))
                }
                placeholder="Describe what you actually accomplished. What went as planned? What changed?"
                rows={4}
              />
            </div>

            <div style={{ marginBottom: "20px" }}>
              <label
                style={{
                  display: "block",
                  marginBottom: "12px",
                  fontSize: "14px",
                  color: "#888",
                }}
              >
                Actual Time Spent
              </label>
              <div
                style={{ display: "flex", gap: "16px", alignItems: "center" }}
              >
                <div
                  style={{ display: "flex", alignItems: "center", gap: "8px" }}
                >
                  <input
                    type="number"
                    min="0"
                    max="24"
                    value={reflectionForm.actualHours}
                    onChange={(e) =>
                      setReflectionForm((p) => ({
                        ...p,
                        actualHours: parseInt(e.target.value) || 0,
                      }))
                    }
                    style={{ width: "80px" }}
                  />
                  <span style={{ color: "#888" }}>hours</span>
                </div>
                <div
                  style={{ display: "flex", alignItems: "center", gap: "8px" }}
                >
                  <input
                    type="number"
                    min="0"
                    max="59"
                    value={reflectionForm.actualMinutes}
                    onChange={(e) =>
                      setReflectionForm((p) => ({
                        ...p,
                        actualMinutes: parseInt(e.target.value) || 0,
                      }))
                    }
                    style={{ width: "80px" }}
                  />
                  <span style={{ color: "#888" }}>minutes</span>
                </div>
              </div>
            </div>

            <div style={{ marginBottom: "20px" }}>
              <label
                style={{
                  display: "block",
                  marginBottom: "12px",
                  fontSize: "14px",
                  color: "#888",
                }}
              >
                Actual Effort (Story Points)
              </label>
              <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                {storyPointOptions.map((sp) => (
                  <button
                    key={sp}
                    onClick={() =>
                      setReflectionForm((p) => ({ ...p, actualEffort: sp }))
                    }
                    className={`story-point-btn ${
                      reflectionForm.actualEffort === sp ? "selected" : ""
                    }`}
                    style={
                      reflectionForm.actualEffort === sp
                        ? { background: "#ff6b6b", borderColor: "#ff6b6b" }
                        : {}
                    }
                  >
                    {sp}
                  </button>
                ))}
              </div>
              <div
                style={{ fontSize: "11px", color: "#666", marginTop: "8px" }}
              >
                How hard was it really? Compare to your estimate.
              </div>
            </div>

            <div style={{ marginBottom: "20px" }}>
              <label
                style={{
                  display: "block",
                  marginBottom: "12px",
                  fontSize: "14px",
                  color: "#888",
                }}
              >
                How Did It Feel?
              </label>
              <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
                {moodOptions.map((mood) => (
                  <button
                    key={mood.value}
                    onClick={() =>
                      setReflectionForm((p) => ({ ...p, mood: mood.value }))
                    }
                    style={{
                      padding: "12px 16px",
                      border:
                        reflectionForm.mood === mood.value
                          ? "2px solid #ff6b6b"
                          : "2px solid rgba(255, 255, 255, 0.1)",
                      background:
                        reflectionForm.mood === mood.value
                          ? "rgba(255, 107, 107, 0.2)"
                          : "transparent",
                      borderRadius: "8px",
                      cursor: "pointer",
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      gap: "4px",
                    }}
                  >
                    <span style={{ fontSize: "24px" }}>{mood.label}</span>
                    <span style={{ fontSize: "10px", color: "#888" }}>
                      {mood.desc}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div style={{ marginBottom: "20px" }}>
              <label
                style={{
                  display: "block",
                  marginBottom: "8px",
                  fontSize: "14px",
                  color: "#888",
                }}
              >
                Lessons Learned
              </label>
              <textarea
                value={reflectionForm.lessonsLearned}
                onChange={(e) =>
                  setReflectionForm((p) => ({
                    ...p,
                    lessonsLearned: e.target.value,
                  }))
                }
                placeholder="What did you learn? What would you do differently?"
                rows={3}
              />
            </div>

            <div style={{ marginBottom: "24px" }}>
              <label
                style={{
                  display: "block",
                  marginBottom: "8px",
                  fontSize: "14px",
                  color: "#888",
                }}
              >
                Blockers / Challenges
              </label>
              <textarea
                value={reflectionForm.blockers}
                onChange={(e) =>
                  setReflectionForm((p) => ({ ...p, blockers: e.target.value }))
                }
                placeholder="What slowed you down? What obstacles did you face?"
                rows={3}
              />
            </div>

            <div
              style={{
                display: "flex",
                gap: "12px",
                justifyContent: "flex-end",
              }}
            >
              <button
                onClick={() => setShowReflectionModal(null)}
                className="action-btn"
                style={{
                  background: "rgba(255, 255, 255, 0.1)",
                  color: "#888",
                }}
              >
                Cancel
              </button>
              <button
                onClick={saveReflection}
                className="action-btn"
                style={{
                  background: "linear-gradient(90deg, #ff6b6b, #ff8e8e)",
                  color: "#0f0f1a",
                }}
              >
                Save Reflection
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
