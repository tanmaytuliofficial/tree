import type { LessonContent, LessonTestResult } from '@/types/lesson'

function parseHtml(code: string): Document {
  return new DOMParser().parseFromString(code, 'text/html')
}

export const LESSON_WF_05: LessonContent = {
  id: 'wf-05',
  code: '05',
  title: 'Flexbox Layout',
  moduleLabel: 'Web Foundations · CSS',
  objective: 'Align navigation items horizontally with `display: flex`, `justify-content`, and `gap`.',
  explanation:
    'Flexbox arranges child elements in a single row or column. `display: flex` activates flex layout, `gap` spaces items evenly, and `justify-content: space-between` pushes groups apart.',
  xpReward: 50,
  noSolutionBonusXp: 25,
  teachSlides: [
    {
      mood: 'teaching',
      title: 'One-line row alignment',
      body: 'Set `display: flex;` on a container to place its children side by side.',
      example: `.navbar {\n  display: flex;\n  justify-content: space-between;\n  gap: 16px;\n}`,
    },
  ],
  quickChecks: [
    {
      kind: 'predict',
      prompt: 'What does `gap: 12px` do inside a flex container?',
      snippet: `.row { display: flex; gap: 12px; }`,
      options: [
        { id: 'a', label: 'Adds 12px of space between adjacent flex items', isCorrect: true, feedback: 'Clean spacing without messy margins!' },
        { id: 'b', label: 'Hides the flex container', isCorrect: false, feedback: '`gap` controls spacing between items.' },
      ],
    },
  ],
  starterCode: `<style>
  .navbar {
    /* Style .navbar here */
  }
</style>
<nav class="navbar">
  <span>TREE</span>
  <a href="#tracks">Tracks</a>
</nav>`,
  solutionCode: `<style>
  .navbar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 16px;
  }
</style>
<nav class="navbar">
  <span>TREE</span>
  <a href="#tracks">Tracks</a>
</nav>`,
  solutionReasoning: '`display: flex` + `justify-content: space-between` + `gap` aligns the brand and link cleanly.',
  hints: [
    'Add `display: flex;` inside `.navbar`.',
    'Add `justify-content: space-between;` and `gap: 16px;`.',
    'Add `align-items: center;` for the bonus star.',
  ],
  taskPrompt: 'Configure `.navbar` with `display: flex`, `justify-content`, and `gap`.',
  bonusPrompt: 'Bonus (3rd Star): Add `align-items: center;` to `.navbar`.',
  runTests: (code) => {
    const clean = code.replace(/\/\*[\s\S]*?\*\//g, '')
    const hasFlex = /\.navbar[\s\S]*display\s*:\s*flex/i.test(clean)
    const hasJustify = /\.navbar[\s\S]*justify-content\s*:/i.test(clean)
    const hasGap = /\.navbar[\s\S]*gap\s*:/i.test(clean)
    const results: LessonTestResult[] = [
      { id: 't1', label: '`.navbar` uses `display: flex`', passed: hasFlex, message: hasFlex ? 'Flex enabled.' : 'Add `display: flex;` to `.navbar`.' },
      { id: 't2', label: '`.navbar` sets `justify-content`', passed: hasJustify, message: hasJustify ? 'Justification set.' : 'Add `justify-content: space-between;`.' },
      { id: 't3', label: '`.navbar` sets `gap`', passed: hasGap, message: hasGap ? 'Gap verified.' : 'Add `gap: 16px;`.' },
    ]
    return { results, bonusPassed: /align-items\s*:\s*center/i.test(clean) }
  },
}

export const LESSON_WF_06: LessonContent = {
  id: 'wf-06',
  code: '06',
  title: 'Responsive Grids (360px)',
  moduleLabel: 'Web Foundations · CSS',
  objective: 'Build a mobile-first CSS Grid that stacks in 1 column on phones and expands to 2+ columns on desktop.',
  explanation:
    'Mobile-first CSS starts with a clean 1-column layout for 360px screens, then uses a `@media (min-width: 640px)` query or `auto-fit` to expand into multiple columns on wider screens.',
  xpReward: 50,
  noSolutionBonusXp: 25,
  teachSlides: [
    {
      mood: 'teaching',
      title: 'Mobile-first CSS Grid',
      body: 'Start with `display: grid; grid-template-columns: 1fr; gap: 16px;` and add a `@media (min-width: 640px)` rule for 2 columns.',
      example: `.grid { display: grid; grid-template-columns: 1fr; gap: 16px; }\n@media (min-width: 640px) { .grid { grid-template-columns: 1fr 1fr; } }`,
    },
  ],
  quickChecks: [
    {
      kind: 'predict',
      prompt: 'On a 360px phone, how many columns does `grid-template-columns: 1fr;` render?',
      snippet: `.grid { display: grid; grid-template-columns: 1fr; }`,
      options: [
        { id: 'a', label: '1 full-width column (zero horizontal overflow)', isCorrect: true, feedback: 'Exactly! Mobile-first avoids cramped columns.' },
        { id: 'b', label: '4 columns', isCorrect: false, feedback: '`1fr` is 1 single column.' },
      ],
    },
  ],
  starterCode: `<style>
  .grid {
    /* Add display: grid and gap: 16px */
  }
</style>
<div class="grid">
  <div>Card A</div>
  <div>Card B</div>
</div>`,
  solutionCode: `<style>
  .grid {
    display: grid;
    grid-template-columns: 1fr;
    gap: 16px;
  }
  @media (min-width: 640px) {
    .grid {
      grid-template-columns: 1fr 1fr;
    }
  }
</style>
<div class="grid">
  <div>Card A</div>
  <div>Card B</div>
</div>`,
  solutionReasoning: '1 column by default fits 360px cleanly, and `@media (min-width: 640px)` expands to 2 columns on larger screens.',
  hints: [
    'Add `display: grid;` and `gap: 16px;` to `.grid`.',
    'Add `grid-template-columns: 1fr;`.',
    'Add `@media (min-width: 640px)` for the bonus star.',
  ],
  taskPrompt: 'Configure `.grid` with `display: grid`, `grid-template-columns`, and `gap`.',
  bonusPrompt: 'Bonus (3rd Star): Add a `@media` breakpoint for wider screens.',
  runTests: (code) => {
    const hasGrid = /\.grid[\s\S]*display\s*:\s*grid/i.test(code)
    const hasCols = /grid-template-columns\s*:/i.test(code)
    const hasGap = /\.grid[\s\S]*gap\s*:/i.test(code)
    const results: LessonTestResult[] = [
      { id: 't1', label: '`.grid` uses `display: grid`', passed: hasGrid, message: hasGrid ? 'Grid enabled.' : 'Add `display: grid;` to `.grid`.' },
      { id: 't2', label: 'Sets `grid-template-columns`', passed: hasCols, message: hasCols ? 'Columns defined.' : 'Add `grid-template-columns: 1fr;`.' },
      { id: 't3', label: 'Sets `gap`', passed: hasGap, message: hasGap ? 'Gap verified.' : 'Add `gap: 16px;`.' },
    ]
    return { results, bonusPassed: /@media\s*\(/i.test(code) }
  },
}

export const LESSON_WF_07: LessonContent = {
  id: 'wf-07',
  code: '07',
  title: 'JS Variables & Functions',
  moduleLabel: 'Web Foundations · JavaScript',
  objective: 'Write a `const` variable and a reusable `function greet(name)` inside a `<script>` tag.',
  explanation:
    'JavaScript brings logic to your page. Use `const` for values that stay fixed, `let` for values that change, and `function` blocks to reuse logic cleanly.',
  xpReward: 60,
  noSolutionBonusXp: 25,
  teachSlides: [
    {
      mood: 'teaching',
      title: 'Functions take inputs and return outputs',
      body: 'Define `function greet(name) { return "Hello, " + name; }` and call it whenever you need a greeting.',
      example: `<script>\n  const app = "TREE";\n  function greet(name) {\n    return "Hello, " + name;\n  }\n</script>`,
    },
  ],
  quickChecks: [
    {
      kind: 'predict',
      prompt: 'What does `greet("Ava")` return?',
      snippet: `function greet(name) { return "Hi " + name; }`,
      options: [
        { id: 'a', label: '"Hi Ava"', isCorrect: true, feedback: 'Correct!' },
        { id: 'b', label: '"name"', isCorrect: false, feedback: '`name` is a parameter replaced by `"Ava"`.' },
      ],
    },
  ],
  starterCode: `<p id="out"></p>
<script>
  // Define const title and function greet(name)
</script>`,
  solutionCode: `<p id="out"></p>
<script>
  const title = "TREE";
  function greet(name) {
    return "Hello, " + name + " from " + title;
  }
  document.getElementById("out").textContent = greet("Builder");
</script>`,
  solutionReasoning: 'Declaring `const title` and `function greet(name)` with a `return` statement creates clean reusable JS.',
  hints: [
    'Inside `<script>`, declare `const title = "TREE";`.',
    'Write `function greet(name) { return "Hello, " + name; }`.',
    'Update `#out` with `document.getElementById("out").textContent = greet("Builder");` for the bonus star.',
  ],
  taskPrompt: 'Inside `<script>`, define a `const` variable and a `function greet(name)` that returns a string.',
  bonusPrompt: 'Bonus (3rd Star): Render `greet(...)` into `#out` using `.textContent`.',
  runTests: (code) => {
    const hasConst = /const\s+\w+\s*=/.test(code)
    const hasFn = /function\s+greet\s*\(\s*\w+\s*\)/.test(code)
    const hasReturn = /return\s+/.test(code)
    const results: LessonTestResult[] = [
      { id: 't1', label: 'Declares a `const` variable', passed: hasConst, message: hasConst ? '`const` found.' : 'Add a `const` declaration inside `<script>`.' },
      { id: 't2', label: 'Defines `function greet(name)`', passed: hasFn, message: hasFn ? '`greet` function found.' : 'Define `function greet(name)`.' },
      { id: 't3', label: 'Function returns a value', passed: hasReturn, message: hasReturn ? '`return` found.' : 'Add a `return` statement inside `greet`.' },
    ]
    return { results, bonusPassed: /textContent\s*=/.test(code) }
  },
}

export const LESSON_WF_P1: LessonContent = {
  id: 'wf-p1',
  code: 'P1',
  title: 'Project 1: Event Landing Page',
  moduleLabel: 'Web Foundations · Project 1',
  objective: 'Build a responsive Club Event Landing Page with hero `<header>`, schedule `<section>`, and registration `<form>`.',
  explanation:
    'Project 1 combines HTML landmarks, Flexbox/Grid CSS, and an accessible registration form into a real hackathon event page.',
  xpReward: 100,
  noSolutionBonusXp: 40,
  teachSlides: [
    {
      mood: 'celebrating',
      title: 'Project 1: Ship an Event Page',
      body: 'Combine a hero `<header>`, a `.schedule` grid `<section>`, and a `<form>` with `<input type="email" required>` + `<button type="submit">`.',
      example: `<header><h1>HackLab Build Night</h1></header>`,
    },
  ],
  quickChecks: [
    {
      kind: 'predict',
      prompt: 'Which 3 sections belong on a clean event landing page?',
      snippet: `<header>Hero</header>\n<main><section class="schedule">...</section><form>...</form></main>`,
      options: [
        { id: 'a', label: 'Hero header, schedule/details section, and signup form', isCorrect: true, feedback: 'Spot on! Let us build it.' },
        { id: 'b', label: 'Only a blank script tag', isCorrect: false, feedback: 'Users need event details and signup!' },
      ],
    },
  ],
  starterCode: `<style>
  .schedule { /* Add display: grid and gap */ }
</style>
<header>
  <h1>HackLab Build Night</h1>
</header>
<!-- Add <main> with .schedule section and a <form> with email input + submit button -->`,
  solutionCode: `<style>
  .schedule { display: grid; grid-template-columns: 1fr; gap: 12px; }
</style>
<header>
  <h1>HackLab Build Night</h1>
</header>
<main>
  <section class="schedule">
    <p>6:00 PM — Kickoff & Team Matching</p>
    <p>8:00 PM — Live Demos</p>
  </section>
  <form>
    <label for="rsvp">Email</label>
    <input id="rsvp" type="email" required />
    <button type="submit">RSVP</button>
  </form>
</main>
<footer>
  <a href="https://hacklab.in">HackLab</a>
</footer>`,
  solutionReasoning: 'Uniting semantic sections, CSS grid, and a validated RSVP form produces a shippable event landing page.',
  hints: [
    'Style `.schedule` with `display: grid;` and `gap: 12px;`.',
    'Add `<main><section class="schedule">...</section></main>`.',
    'Add a `<form>` with `<input type="email" required />` and `<button type="submit">`.',
  ],
  taskPrompt: 'Build the Event Landing Page with `<h1>`, `.schedule` (`display: grid`), and an email RSVP `<form>`.',
  bonusPrompt: 'Bonus (3rd Star): Include a `<footer>` with an `<a href="...">` link.',
  runTests: (code) => {
    const doc = parseHtml(code)
    const hasGrid = /\.schedule[\s\S]*display\s*:\s*grid/i.test(code)
    const hasSchedule = Boolean(doc.querySelector('main .schedule'))
    const hasForm = Boolean(doc.querySelector('form input[type="email"][required]') && doc.querySelector('form button[type="submit"]'))
    const results: LessonTestResult[] = [
      { id: 't1', label: '`.schedule` uses `display: grid`', passed: hasGrid && hasSchedule, message: hasGrid && hasSchedule ? 'Schedule grid verified.' : 'Add `.schedule` inside `<main>` with `display: grid`.' },
      { id: 't2', label: 'Includes `<h1>` event title', passed: doc.querySelectorAll('h1').length === 1, message: 'Single `<h1>` verified.' },
      { id: 't3', label: 'RSVP `<form>` with email + submit', passed: hasForm, message: hasForm ? 'RSVP form verified.' : 'Add `<form>` with `<input type="email" required>` and `<button type="submit">`.' },
    ]
    return { results, bonusPassed: Boolean(doc.querySelector('footer a[href]')) }
  },
}

export const LESSON_WF_B2: LessonContent = {
  id: 'wf-b2',
  code: 'B2',
  title: 'Boss: Mobile-First Card Grid',
  moduleLabel: 'Web Foundations · Module 2 Boss',
  objective: 'Create a responsive `.cards` grid with 3 `.card` items styled with `padding`, `border`, and `gap`.',
  explanation:
    'Module 2 Boss! Build a crisp 3-card showcase that stacks cleanly on 360px phones and expands on desktop.',
  xpReward: 90,
  noSolutionBonusXp: 35,
  teachSlides: [
    {
      mood: 'celebrating',
      title: 'Module 2 Boss Challenge',
      body: 'Combine `.cards { display: grid; gap: 16px; }` with 3 `.card` elements.',
      example: `<div class="cards">\n  <article class="card">One</article>\n</div>`,
    },
  ],
  quickChecks: [
    {
      kind: 'predict',
      prompt: 'Which CSS unit adapts cleanly to any screen width without fixed pixel overflow?',
      snippet: `grid-template-columns: 1fr;`,
      options: [
        { id: 'a', label: '`1fr` (fractional unit)', isCorrect: true, feedback: 'Yes! `1fr` fills available space safely.' },
        { id: 'b', label: '`900px` fixed width', isCorrect: false, feedback: 'Fixed 900px overflows 360px phones!' },
      ],
    },
  ],
  starterCode: `<style>
  .cards { /* Add display: grid and gap */ }
  .card { /* Add padding and border */ }
</style>
<div class="cards">
  <article class="card">HTML</article>
  <!-- Add 2 more .card items -->
</div>`,
  solutionCode: `<style>
  .cards { display: grid; grid-template-columns: 1fr; gap: 16px; }
  @media (min-width: 640px) { .cards { grid-template-columns: repeat(3, 1fr); } }
  .card { padding: 16px; border: 1px solid #232A26; border-radius: 10px; }
</style>
<div class="cards">
  <article class="card">HTML</article>
  <article class="card">CSS</article>
  <article class="card">JavaScript</article>
</div>`,
  solutionReasoning: 'Three `.card` articles inside a mobile-first `.cards` grid guarantee zero overflow on 360px and 3 columns on desktop.',
  hints: [
    'Add `display: grid;` and `gap: 16px;` to `.cards`.',
    'Add `padding: 16px;` and `border: 1px solid #232A26;` to `.card`.',
    'Add 2 more `<article class="card">` items and a `@media` query for the bonus star.',
  ],
  taskPrompt: 'Style `.cards` (`display: grid`, `gap`), `.card` (`padding`, `border`), and render 3 `.card` items.',
  bonusPrompt: 'Bonus (3rd Star): Add a `@media (min-width: 640px)` rule.',
  runTests: (code) => {
    const doc = parseHtml(code)
    const count = doc.querySelectorAll('.cards .card').length
    const hasGrid = /\.cards[\s\S]*display\s*:\s*grid/i.test(code) && /\.cards[\s\S]*gap\s*:/i.test(code)
    const hasCardCss = /\.card[\s\S]*padding\s*:/i.test(code) && /\.card[\s\S]*border\s*:/i.test(code)
    const results: LessonTestResult[] = [
      { id: 't1', label: '`.cards` uses `display: grid` + `gap`', passed: hasGrid, message: hasGrid ? 'Grid verified.' : 'Add `display: grid` and `gap` to `.cards`.' },
      { id: 't2', label: '`.card` sets `padding` + `border`', passed: hasCardCss, message: hasCardCss ? 'Card box model verified.' : 'Add `padding` and `border` to `.card`.' },
      { id: 't3', label: '3 `.card` items rendered', passed: count >= 3, message: count >= 3 ? `Found ${count} cards.` : `Found ${count} cards; need 3.` },
    ]
    return { results, bonusPassed: /@media\s*\(/i.test(code) }
  },
}

export const PART2_LESSONS: LessonContent[] = [
  LESSON_WF_05,
  LESSON_WF_06,
  LESSON_WF_07,
  LESSON_WF_P1,
  LESSON_WF_B2,
]
