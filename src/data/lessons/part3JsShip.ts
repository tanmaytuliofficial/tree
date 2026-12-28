import type { LessonContent, LessonTestResult } from '@/types/lesson'

function parseHtml(code: string): Document {
  return new DOMParser().parseFromString(code, 'text/html')
}

export const LESSON_WF_08: LessonContent = {
  id: 'wf-08',
  code: '08',
  title: 'DOM & Click Events',
  moduleLabel: 'Web Foundations · JavaScript',
  objective: 'Select a button with `querySelector` and update text on `click` using `addEventListener`.',
  explanation:
    'The DOM (Document Object Model) lets JavaScript read and update HTML elements live. Attach `addEventListener("click", ...)` to react when a user clicks a button.',
  xpReward: 60,
  noSolutionBonusXp: 25,
  teachSlides: [
    {
      mood: 'teaching',
      title: 'Listen for user clicks',
      body: 'Select an element with `document.querySelector("#btn")` and attach `.addEventListener("click", () => { ... })`.',
      example: `btn.addEventListener("click", () => {\n  countEl.textContent = Number(countEl.textContent) + 1;\n});`,
    },
  ],
  quickChecks: [
    {
      kind: 'predict',
      prompt: 'Which method attaches a click handler without overwriting other listeners?',
      snippet: `btn.addEventListener("click", handleClick);`,
      options: [
        { id: 'a', label: '`addEventListener("click", ...)`', isCorrect: true, feedback: 'Yes! That is the standard DOM event API.' },
        { id: 'b', label: '`setInterval`', isCorrect: false, feedback: '`setInterval` runs on a timer, not on clicks.' },
      ],
    },
  ],
  starterCode: `<button id="inc">Count: <span id="val">0</span></button>
<script>
  // Select #inc and #val, and increment #val on click
</script>`,
  solutionCode: `<button id="inc" type="button">Count: <span id="val">0</span></button>
<script>
  const btn = document.querySelector("#inc");
  const val = document.querySelector("#val");
  btn.addEventListener("click", () => {
    val.textContent = String(Number(val.textContent) + 1);
  });
</script>`,
  solutionReasoning: 'Selecting `#inc` and `#val` and updating `val.textContent` inside `addEventListener("click", ...)` creates a working interactive counter.',
  hints: [
    'Select the button: `const btn = document.querySelector("#inc");`.',
    'Attach `btn.addEventListener("click", () => { ... });`.',
    'Update `val.textContent` inside the handler, and add `type="button"` for the bonus star.',
  ],
  taskPrompt: 'Select `#inc` and `#val`, attach `addEventListener("click", ...)`, and update `textContent`.',
  bonusPrompt: 'Bonus (3rd Star): Add `type="button"` to `#inc`.',
  runTests: (code) => {
    const doc = parseHtml(code)
    const hasSelect = /querySelector|getElementById/.test(code)
    const hasListener = /addEventListener\s*\(\s*["']click["']/.test(code)
    const hasTextUpdate = /textContent\s*=/.test(code)
    const results: LessonTestResult[] = [
      { id: 't1', label: 'Selects DOM elements', passed: hasSelect, message: hasSelect ? 'Selector found.' : 'Use `querySelector` or `getElementById`.' },
      { id: 't2', label: 'Attaches `click` event listener', passed: hasListener, message: hasListener ? 'Click listener found.' : 'Call `addEventListener("click", ...)`.' },
      { id: 't3', label: 'Updates `textContent` on click', passed: hasTextUpdate, message: hasTextUpdate ? 'DOM update found.' : 'Update `val.textContent` inside the listener.' },
    ]
    return { results, bonusPassed: Boolean(doc.querySelector('#inc[type="button"]')) }
  },
}

export const LESSON_WF_09: LessonContent = {
  id: 'wf-09',
  code: '09',
  title: 'Forms & LocalStorage',
  moduleLabel: 'Web Foundations · JavaScript',
  objective: 'Handle form `submit` with `event.preventDefault()` and save data to `localStorage`.',
  explanation:
    'By default, submitting a form reloads the page. Calling `e.preventDefault()` keeps the user on the page so JavaScript can validate the value and persist it with `localStorage.setItem()`.',
  xpReward: 60,
  noSolutionBonusXp: 25,
  teachSlides: [
    {
      mood: 'teaching',
      title: 'Prevent page reload and save',
      body: 'Call `e.preventDefault()` inside the `submit` listener, then store the value with `localStorage.setItem("note", val)`.',
      example: `form.addEventListener("submit", (e) => {\n  e.preventDefault();\n  localStorage.setItem("note", input.value);\n});`,
    },
  ],
  quickChecks: [
    {
      kind: 'predict',
      prompt: 'Why do we call `e.preventDefault()` in a form submit handler?',
      snippet: `form.addEventListener("submit", (e) => { e.preventDefault(); });`,
      options: [
        { id: 'a', label: 'Stops the browser from reloading the page so JS can handle the data', isCorrect: true, feedback: 'Exactly!' },
        { id: 'b', label: 'Clears localStorage', isCorrect: false, feedback: 'It prevents default form navigation.' },
      ],
    },
  ],
  starterCode: `<form id="note-form">
  <input id="note" type="text" required />
  <button type="submit">Save</button>
</form>
<script>
  // Listen for submit, call preventDefault(), and save to localStorage
</script>`,
  solutionCode: `<form id="note-form">
  <input id="note" type="text" required />
  <button type="submit">Save</button>
</form>
<script>
  const form = document.querySelector("#note-form");
  const input = document.querySelector("#note");
  const saved = localStorage.getItem("note");
  if (saved) input.value = saved;
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    localStorage.setItem("note", input.value.trim());
  });
</script>`,
  solutionReasoning: 'Calling `e.preventDefault()` + `localStorage.setItem` saves notes locally, and `localStorage.getItem` restores them on reload.',
  hints: [
    'Listen for `"submit"` on `#note-form`.',
    'Call `e.preventDefault()` at the top of the handler.',
    'Call `localStorage.setItem("note", ...)` and `localStorage.getItem("note")` for the bonus star.',
  ],
  taskPrompt: 'Handle `submit` on `#note-form`, call `preventDefault()`, and save with `localStorage.setItem()`.',
  bonusPrompt: 'Bonus (3rd Star): Restore the saved value on load with `localStorage.getItem()`.',
  runTests: (code) => {
    const hasSubmit = /addEventListener\s*\(\s*["']submit["']/.test(code)
    const hasPrevent = /preventDefault\s*\(\s*\)/.test(code)
    const hasSet = /localStorage\.setItem\s*\(/.test(code)
    const results: LessonTestResult[] = [
      { id: 't1', label: 'Listens for `submit` event', passed: hasSubmit, message: hasSubmit ? 'Submit listener found.' : 'Attach `addEventListener("submit", ...)`.' },
      { id: 't2', label: 'Calls `preventDefault()`', passed: hasPrevent, message: hasPrevent ? '`preventDefault()` verified.' : 'Call `e.preventDefault()` inside submit handler.' },
      { id: 't3', label: 'Persists with `localStorage.setItem`', passed: hasSet, message: hasSet ? '`localStorage.setItem` verified.' : 'Save the input value using `localStorage.setItem(...)`.' },
    ]
    return { results, bonusPassed: /localStorage\.getItem\s*\(/.test(code) }
  },
}

export const LESSON_WF_10: LessonContent = {
  id: 'wf-10',
  code: '10',
  title: 'Fetch API & JSON Data',
  moduleLabel: 'Web Foundations · JavaScript',
  objective: 'Write an `async` function that calls `fetch()`, awaits `res.json()`, and handles errors with `try/catch`.',
  explanation:
    'Web apps load live data from APIs using `fetch()`. Because network requests take time, we use `async` / `await` and wrap the request in `try / catch` to handle offline errors gracefully.',
  xpReward: 60,
  noSolutionBonusXp: 25,
  teachSlides: [
    {
      mood: 'teaching',
      title: 'Async fetch with try/catch',
      body: 'Await `fetch(url)`, check `res.ok`, parse `await res.json()`, and catch network errors cleanly.',
      example: `async function loadData() {\n  try {\n    const res = await fetch("/api/data.json");\n    return await res.json();\n  } catch (err) { console.error(err); }\n}`,
    },
  ],
  quickChecks: [
    {
      kind: 'predict',
      prompt: 'What does `await res.json()` return?',
      snippet: `const data = await res.json();`,
      options: [
        { id: 'a', label: 'A parsed JavaScript object or array from the JSON response', isCorrect: true, feedback: 'Spot on!' },
        { id: 'b', label: 'A CSS stylesheet', isCorrect: false, feedback: '`res.json()` parses JSON into JS data.' },
      ],
    },
  ],
  starterCode: `<script>
  // Write async function loadProjects() using fetch() and await res.json()
</script>`,
  solutionCode: `<script>
  async function loadProjects() {
    try {
      const res = await fetch("https://api.github.com/users/octocat/repos");
      if (!res.ok) throw new Error("Request failed");
      return await res.json();
    } catch (err) {
      return [];
    }
  }
</script>`,
  solutionReasoning: 'Combining `async/await`, `fetch()`, `res.json()`, and `try/catch` handles API calls safely.',
  hints: [
    'Define `async function loadProjects() { ... }`.',
    'Call `const res = await fetch(...)` and `await res.json()`.',
    'Wrap in `try { ... } catch (err) { ... }` for the bonus star.',
  ],
  taskPrompt: 'Write an `async` function calling `await fetch(...)` and `await res.json()`.',
  bonusPrompt: 'Bonus (3rd Star): Wrap your `fetch` call in `try { ... } catch`.',
  runTests: (code) => {
    const hasAsync = /async\s+function/.test(code)
    const hasFetch = /await\s+fetch\s*\(/.test(code)
    const hasJson = /\.json\s*\(\s*\)/.test(code)
    const results: LessonTestResult[] = [
      { id: 't1', label: 'Defines an `async function`', passed: hasAsync, message: hasAsync ? '`async function` found.' : 'Define `async function loadProjects()`.' },
      { id: 't2', label: 'Calls `await fetch(...)`', passed: hasFetch, message: hasFetch ? '`await fetch` verified.' : 'Call `await fetch(...)`.' },
      { id: 't3', label: 'Parses JSON with `.json()`', passed: hasJson, message: hasJson ? '`.json()` verified.' : 'Parse the response with `await res.json()`.' },
    ]
    return { results, bonusPassed: /try\s*\{[\s\S]*catch\s*\(/.test(code) }
  },
}

export const LESSON_WF_B3: LessonContent = {
  id: 'wf-b3',
  code: 'B3',
  title: 'Boss: Interactive Quiz App',
  moduleLabel: 'Web Foundations · Module 3 Boss',
  objective: 'Build an interactive quiz card with 2 answer `<button>`s, a `click` listener, and live `#score` feedback.',
  explanation:
    'Module 3 Boss! Wire HTML buttons to JavaScript click events and update the score message dynamically.',
  xpReward: 90,
  noSolutionBonusXp: 35,
  teachSlides: [
    {
      mood: 'celebrating',
      title: 'Module 3 Boss Challenge',
      body: 'Create a question, two answer buttons, and a `<script>` that updates `#result` on click.',
      example: `<p id="result">Pick an answer</p>`,
    },
  ],
  quickChecks: [
    {
      kind: 'predict',
      prompt: 'How should you prevent a quiz button from accidentally submitting a form?',
      snippet: `<button type="button">Option A</button>`,
      options: [
        { id: 'a', label: 'Set `type="button"`', isCorrect: true, feedback: 'Correct!' },
        { id: 'b', label: 'Set `type="submit"`', isCorrect: false, feedback: '`type="submit"` triggers form submission.' },
      ],
    },
  ],
  starterCode: `<div id="quiz">
  <p>Which HTML tag holds the main content?</p>
  <!-- Add 2 buttons and <p id="result"> -->
</div>
<script>
  // Attach click listeners to update #result.textContent
</script>`,
  solutionCode: `<div id="quiz">
  <p>Which HTML tag holds the main content?</p>
  <button id="opt-a" type="button">main</button>
  <button id="opt-b" type="button">footer</button>
  <p id="result">Score: 0</p>
</div>
<script>
  const result = document.querySelector("#result");
  document.querySelector("#opt-a").addEventListener("click", () => {
    result.textContent = "Score: 1 — Correct!";
  });
  document.querySelector("#opt-b").addEventListener("click", () => {
    result.textContent = "Score: 0 — Try main.";
  });
</script>`,
  solutionReasoning: 'Separate `type="button"` options with `addEventListener("click", ...)` keep interaction crisp and predictable.',
  hints: [
    'Add two `<button type="button">` elements and `<p id="result"></p>`.',
    'Attach `addEventListener("click", ...)` to update `#result.textContent`.',
    'Ensure both buttons have `type="button"` for the bonus star.',
  ],
  taskPrompt: 'Add 2 `<button>` choices, `<p id="result">`, and `click` listener(s) updating `textContent`.',
  bonusPrompt: 'Bonus (3rd Star): Set `type="button"` on all quiz buttons.',
  runTests: (code) => {
    const doc = parseHtml(code)
    const btns = doc.querySelectorAll('#quiz button')
    const hasResult = Boolean(doc.querySelector('#result'))
    const hasJs = /addEventListener\s*\(\s*["']click["']/.test(code) && /textContent\s*=/.test(code)
    const allTypeBtn = btns.length >= 2 && Array.from(btns).every((b) => b.getAttribute('type') === 'button')
    const results: LessonTestResult[] = [
      { id: 't1', label: 'At least 2 `<button>` choices in `#quiz`', passed: btns.length >= 2, message: btns.length >= 2 ? `Found ${btns.length} buttons.` : 'Add at least 2 `<button>` elements inside `#quiz`.' },
      { id: 't2', label: '`#result` element present', passed: hasResult, message: hasResult ? '`#result` found.' : 'Add `<p id="result"></p>`.' },
      { id: 't3', label: 'Click listener updates `textContent`', passed: hasJs, message: hasJs ? 'Interactive JS verified.' : 'Attach `addEventListener("click", ...)` and update `textContent`.' },
    ]
    return { results, bonusPassed: allTypeBtn }
  },
}

export const LESSON_WF_11: LessonContent = {
  id: 'wf-11',
  code: '11',
  title: 'Git Commits & GitHub',
  moduleLabel: 'Web Foundations · Ship',
  objective: 'Write a clean Git workflow script (`git status`, `git add`, `git commit -m`, `git push`) to publish code to GitHub.',
  explanation:
    'Before deploying a site, developers track snapshots with Git: check changes with `git status`, stage with `git add`, save a snapshot with `git commit -m "..."`, and push to GitHub with `git push`.',
  xpReward: 50,
  noSolutionBonusXp: 25,
  teachSlides: [
    {
      mood: 'teaching',
      title: 'The 4-command Git loop',
      body: 'Every feature follows: `git status` -> `git add .` -> `git commit -m "feat: ..."` -> `git push origin main`.',
      example: `git add .\ngit commit -m "feat: add portfolio footer"\ngit push origin main`,
    },
  ],
  quickChecks: [
    {
      kind: 'arrange',
      prompt: 'Order the Git publish sequence:',
      items: [
        { id: '1', label: '1. `git add .` (stage files)', correctOrder: 1 },
        { id: '2', label: '2. `git commit -m "feat: portfolio"`', correctOrder: 2 },
        { id: '3', label: '3. `git push origin main`', correctOrder: 3 },
      ],
    },
  ],
  starterCode: `# Write the Git commands to stage, commit, and push your project
`,
  solutionCode: `git status
git add .
git commit -m "feat: initial portfolio build"
git push origin main`,
  solutionReasoning: 'Staging with `git add`, committing with a descriptive `-m` message, and pushing to `origin main` publishes your code safely.',
  hints: [
    'Start with `git add .` to stage your files.',
    'Add `git commit -m "feat: ..."` to save a snapshot.',
    'Finish with `git push` (and include `git status` at the top for the bonus star).',
  ],
  taskPrompt: 'Write the Git commands for staging (`git add`), committing (`git commit -m "..."`), and pushing (`git push`).',
  bonusPrompt: 'Bonus (3rd Star): Include `git status` first to inspect changes.',
  runTests: (code) => {
    const hasAdd = /git\s+add\s+/i.test(code)
    const hasCommit = /git\s+commit\s+-m\s+["'][^"']+["']/i.test(code)
    const hasPush = /git\s+push/i.test(code)
    const results: LessonTestResult[] = [
      { id: 't1', label: 'Stages files with `git add`', passed: hasAdd, message: hasAdd ? '`git add` verified.' : 'Include `git add .`.' },
      { id: 't2', label: 'Commits with `git commit -m "..."`', passed: hasCommit, message: hasCommit ? '`git commit -m` verified.' : 'Include `git commit -m "feat: ..."`.' },
      { id: 't3', label: 'Pushes with `git push`', passed: hasPush, message: hasPush ? '`git push` verified.' : 'Include `git push origin main`.' },
    ]
    return { results, bonusPassed: /git\s+status/i.test(code) }
  },
}

export const LESSON_WF_12: LessonContent = {
  id: 'wf-12',
  code: '12',
  title: 'Deploy on Cloudflare Pages',
  moduleLabel: 'Web Foundations · Ship',
  objective: 'Configure a production build script and Cloudflare Pages settings (`build` command and `dist` output directory).',
  explanation:
    'Shipping means anyone can open your URL on their phone. Cloudflare Pages clones your GitHub repo, runs `npm run build`, and serves the `dist` folder globally over HTTPS.',
  xpReward: 50,
  noSolutionBonusXp: 25,
  teachSlides: [
    {
      mood: 'happy',
      title: 'Two settings to go live',
      body: 'Set Build command to `npm run build` and Output directory to `dist`—Cloudflare handles HTTPS and global caching automatically.',
      example: `{\n  "buildCommand": "npm run build",\n  "outputDirectory": "dist"\n}`,
    },
  ],
  quickChecks: [
    {
      kind: 'predict',
      prompt: 'Which folder does `vite build` output static production files into?',
      snippet: `npm run build -> dist/`,
      options: [
        { id: 'a', label: '`dist`', isCorrect: true, feedback: 'Correct! Set Build output directory to `dist`.' },
        { id: 'b', label: '`node_modules`', isCorrect: false, feedback: '`node_modules` holds installed packages, not the build output.' },
      ],
    },
  ],
  starterCode: `{
  "framework": "Vite",
  "buildCommand": "",
  "outputDirectory": ""
}`,
  solutionCode: `{
  "framework": "Vite",
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "branch": "main"
}`,
  solutionReasoning: 'Setting `buildCommand` to `npm run build` and `outputDirectory` to `dist` configures Cloudflare Pages for any Vite React app.',
  hints: [
    'Set `"buildCommand": "npm run build"`.',
    'Set `"outputDirectory": "dist"`.',
    'Add `"branch": "main"` for the bonus star.',
  ],
  taskPrompt: 'Fill in `"buildCommand": "npm run build"` and `"outputDirectory": "dist"` in the deployment config JSON.',
  bonusPrompt: 'Bonus (3rd Star): Specify `"branch": "main"`.',
  runTests: (code) => {
    let parsed: Record<string, string> | null = null
    try {
      parsed = JSON.parse(code) as Record<string, string>
    } catch {
      parsed = null
    }
    const validJson = Boolean(parsed)
    const hasBuild = parsed?.buildCommand?.trim() === 'npm run build'
    const hasDist = parsed?.outputDirectory?.trim() === 'dist'
    const results: LessonTestResult[] = [
      { id: 't1', label: 'Valid JSON configuration', passed: validJson, message: validJson ? 'Valid JSON.' : 'Fix JSON syntax errors.' },
      { id: 't2', label: '`buildCommand` is `npm run build`', passed: hasBuild, message: hasBuild ? 'Build command verified.' : 'Set `"buildCommand": "npm run build"`.' },
      { id: 't3', label: '`outputDirectory` is `dist`', passed: hasDist, message: hasDist ? 'Output directory verified.' : 'Set `"outputDirectory": "dist"`.' },
    ]
    return { results, bonusPassed: parsed?.branch?.trim() === 'main' }
  },
}

export const LESSON_WF_P2: LessonContent = {
  id: 'wf-p2',
  code: 'P2',
  title: 'Project 2: Live Portfolio (Capstone)',
  moduleLabel: 'Web Foundations · Capstone Project',
  objective: 'Ship your complete personal Developer Portfolio with semantic HTML, responsive `.projects` grid, interactive theme/filter JS, and GitHub link.',
  explanation:
    'The Web Foundations Capstone! Build a clean developer portfolio that introduces who you are, showcases at least 2 projects in a responsive grid, and includes a live interactive button.',
  xpReward: 150,
  noSolutionBonusXp: 50,
  teachSlides: [
    {
      mood: 'celebrating',
      title: 'Capstone: Your Live Portfolio',
      body: 'Bring together everything in Track 1: semantic `<header>`, `<main>`, `<footer>`, `.projects` grid, and an interactive `<script>` button.',
      example: `<header><h1>Your Name — Builder</h1></header>`,
    },
  ],
  quickChecks: [
    {
      kind: 'predict',
      prompt: 'What makes a portfolio ready to demo at a hackathon?',
      snippet: `<section class="projects">...</section>\n<footer><a href="https://github.com/...">GitHub</a></footer>`,
      options: [
        { id: 'a', label: 'Clear bio, real project cards, interactive UI, and working repo/live links', isCorrect: true, feedback: 'Let us ship your capstone!' },
        { id: 'b', label: 'Placeholder lorem ipsum text', isCorrect: false, feedback: 'Always ship real content!' },
      ],
    },
  ],
  starterCode: `<style>
  .projects { /* Add display: grid and gap */ }
</style>
<header>
  <h1>My Portfolio</h1>
</header>
<!-- Add <main> with .projects (2+ cards), interactive button script, and <footer> with GitHub link -->`,
  solutionCode: `<style>
  .projects { display: grid; grid-template-columns: 1fr; gap: 16px; }
  @media (min-width: 640px) { .projects { grid-template-columns: 1fr 1fr; } }
  .project-card { padding: 16px; border: 1px solid #232A26; border-radius: 10px; }
</style>
<header>
  <h1>Alex — Web Builder</h1>
  <button id="theme-btn" type="button">Highlight Projects</button>
</header>
<main>
  <section class="projects">
    <article class="project-card"><h2>Event Landing Page</h2></article>
    <article class="project-card"><h2>Interactive Quiz</h2></article>
  </section>
</main>
<footer>
  <a href="https://github.com">GitHub Profile</a>
</footer>
<script>
  document.querySelector("#theme-btn").addEventListener("click", () => {
    document.querySelector(".projects").style.borderColor = "#4ADE80";
  });
</script>`,
  solutionReasoning: 'This capstone unites semantic landmarks, responsive CSS grid, interactive JS, and a real footer link ready to deploy.',
  hints: [
    'Style `.projects` with `display: grid;` and `gap: 16px;`.',
    'Add 2+ `.project-card` items inside `<section class="projects">` inside `<main>`.',
    'Add `<footer><a href="https://github.com">GitHub</a></footer>` and an `addEventListener("click", ...)` script.',
  ],
  taskPrompt: 'Build your Portfolio with `<h1>`, `.projects` (`display: grid`, 2+ `.project-card`s), `<footer><a href>`, and a `click` listener.',
  bonusPrompt: 'Bonus (3rd Star): Include a `@media (min-width: 640px)` rule for desktop columns.',
  runTests: (code) => {
    const doc = parseHtml(code)
    const cards = doc.querySelectorAll('main .projects .project-card')
    const hasGrid = /\.projects[\s\S]*display\s*:\s*grid/i.test(code)
    const hasFooter = Boolean(doc.querySelector('footer a[href]'))
    const hasJs = /addEventListener\s*\(\s*["']click["']/.test(code)
    const results: LessonTestResult[] = [
      { id: 't1', label: '`.projects` grid with 2+ `.project-card` items', passed: hasGrid && cards.length >= 2, message: hasGrid && cards.length >= 2 ? `Verified ${cards.length} project cards.` : 'Add `.projects` (`display: grid`) with at least 2 `.project-card` items inside `<main>`.' },
      { id: 't2', label: 'Includes `<h1>` and `<footer><a href>`', passed: doc.querySelectorAll('h1').length === 1 && hasFooter, message: hasFooter ? 'Header and footer link verified.' : 'Add one `<h1>` and a `<footer>` with `<a href="...">`.' },
      { id: 't3', label: 'Includes interactive `click` listener', passed: hasJs, message: hasJs ? 'Interactive script verified.' : 'Add a `<script>` with `addEventListener("click", ...)`.' },
    ]
    return { results, bonusPassed: /@media\s*\(/i.test(code) }
  },
}

export const PART3_LESSONS: LessonContent[] = [
  LESSON_WF_08,
  LESSON_WF_09,
  LESSON_WF_10,
  LESSON_WF_B3,
  LESSON_WF_11,
  LESSON_WF_12,
  LESSON_WF_P2,
]
