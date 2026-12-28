import type { LessonContent, LessonTestResult } from '@/types/lesson'
import { LESSON_WF_01 } from './wf01'

function parseHtml(code: string): Document {
  return new DOMParser().parseFromString(code, 'text/html')
}

export const LESSON_WF_02: LessonContent = {
  id: 'wf-02',
  code: '02',
  title: 'Links, Lists & Images',
  moduleLabel: 'Web Foundations · HTML',
  objective: 'Build an accessible navigation list using `<ul>`, `<li>`, `<a href>`, and an `<img>` with `alt` text.',
  explanation:
    'Navigation links belong inside an unordered list (`<ul>` with `<li>` items) so screen readers announce how many links exist. Every `<img>` needs a descriptive `alt` attribute for accessibility.',
  xpReward: 50,
  noSolutionBonusXp: 25,
  teachSlides: [
    {
      mood: 'happy',
      title: 'Lists group related links',
      body: 'Wrap navigation items in `<ul>` and `<li>` with `<a href="...">` inside each item.',
      example: `<ul>\n  <li><a href="https://github.com">GitHub</a></li>\n</ul>`,
    },
    {
      mood: 'teaching',
      title: 'Always describe images with alt',
      body: 'If an image fails to load or a learner uses a screen reader, the `alt` attribute reads out what the image shows.',
      example: `<img src="/assets/buddy.png" alt="Buddy mascot" />`,
    },
  ],
  quickChecks: [
    {
      kind: 'predict',
      prompt: 'What does `alt="HackLab logo"` do on an `<img>` tag?',
      snippet: `<img src="/logo.png" alt="HackLab logo" />`,
      options: [
        { id: 'a', label: 'Provides accessible text for screen readers and broken images', isCorrect: true, feedback: 'Correct! Every meaningful image needs `alt`.' },
        { id: 'b', label: 'Resizes the image to 100px', isCorrect: false, feedback: 'CSS controls size; `alt` provides text description.' },
      ],
    },
    {
      kind: 'fix',
      prompt: 'Fix this broken external link:',
      buggyCode: `<a link="https://hacklab.in">HackLab</a>`,
      options: [
        { id: 'a', label: 'Change `link=` to `href=`', isCorrect: true, feedback: 'Yes! Anchor tags use `href`.' },
        { id: 'b', label: 'Change `<a>` to `<p>`', isCorrect: false, feedback: 'Use `<a href="...">` for links.' },
      ],
    },
    {
      kind: 'arrange',
      prompt: 'Order a semantic navigation list item:',
      items: [
        { id: '1', label: '1. `<nav>` container', correctOrder: 1 },
        { id: '2', label: '2. `<ul>` list', correctOrder: 2 },
        { id: '3', label: '3. `<li><a href="#projects">Projects</a></li>`', correctOrder: 3 },
      ],
    },
  ],
  starterCode: `<nav>
  <!-- Add a <ul> with 2 <li><a href="..."> links and an <img> with alt -->
</nav>`,
  solutionCode: `<nav aria-label="Primary">
  <img src="/assets/buddy.png" alt="Buddy mascot" />
  <ul>
    <li><a href="#about">About</a></li>
    <li><a href="#projects">Projects</a></li>
  </ul>
</nav>`,
  solutionReasoning: 'Wrapping links in `<ul>`/`<li>` gives clear list semantics, and `alt` ensures the `<img>` is accessible.',
  hints: [
    'Add a `<ul>` inside `<nav>` with two `<li>` items.',
    'Put `<a href="#about">About</a>` inside each `<li>`.',
    'Add `<img src="/assets/buddy.png" alt="Buddy mascot" />` for the image check.',
  ],
  taskPrompt: 'Add a `<ul>` with at least 2 `<li><a href="...">` links and an `<img>` with non-empty `alt` text.',
  bonusPrompt: 'Bonus (3rd Star): Add `aria-label="Primary"` to `<nav>`.',
  runTests: (code) => {
    const doc = parseHtml(code)
    const links = doc.querySelectorAll('nav ul li a[href]')
    const img = doc.querySelector('img[alt]')
    const hasAlt = Boolean(img && img.getAttribute('alt')?.trim())
    const results: LessonTestResult[] = [
      {
        id: 't1',
        label: 'At least 2 `<li><a href="...">` links inside `<ul>`',
        passed: links.length >= 2,
        message: links.length >= 2 ? `Found ${links.length} list links.` : `Found ${links.length} links inside \`nav ul li\`; need at least 2.`,
      },
      {
        id: 't2',
        label: '`<img>` has non-empty `alt` attribute',
        passed: hasAlt,
        message: hasAlt ? 'Accessible `alt` text found.' : 'Add an `<img>` with a non-empty `alt="..."` attribute.',
      },
    ]
    return { results, bonusPassed: Boolean(doc.querySelector('nav[aria-label]')) }
  },
}

export const LESSON_WF_03: LessonContent = {
  id: 'wf-03',
  code: '03',
  title: 'Forms & Inputs',
  moduleLabel: 'Web Foundations · HTML',
  objective: 'Create an accessible form with `<label for>`, `<input id required>`, and a submit `<button>`.',
  explanation:
    'Every form field needs a `<label>` connected via `for` matching the input `id`. Using `type="email"` and `required` gives instant built-in browser validation.',
  xpReward: 50,
  noSolutionBonusXp: 25,
  teachSlides: [
    {
      mood: 'teaching',
      title: 'Connect labels to inputs',
      body: 'Match `<label for="email">` with `<input id="email">` so clicking the label focuses the input.',
      example: `<label for="email">Email</label>\n<input id="email" type="email" required />`,
    },
    {
      mood: 'happy',
      title: 'Clear submit button',
      body: 'Place a `<button type="submit">` inside `<form>` so keyboard users can press Enter to submit.',
      example: `<button type="submit">Join Sprint</button>`,
    },
  ],
  quickChecks: [
    {
      kind: 'predict',
      prompt: 'What happens when a user clicks `<label for="user-name">Name</label>`?',
      snippet: `<label for="user-name">Name</label>\n<input id="user-name" type="text" />`,
      options: [
        { id: 'a', label: 'The matching `<input id="user-name">` receives focus', isCorrect: true, feedback: 'Correct! Matching `for` and `id` improves usability and accessibility.' },
        { id: 'b', label: 'The form submits immediately', isCorrect: false, feedback: 'Only a submit button submits the form.' },
      ],
    },
    {
      kind: 'fix',
      prompt: 'Why is this label disconnected?',
      buggyCode: `<label for="mail">Email</label>\n<input id="email" type="email" />`,
      options: [
        { id: 'a', label: 'Change `for="mail"` to `for="email"` so it matches `id="email"`', isCorrect: true, feedback: 'Spot on!' },
        { id: 'b', label: 'Remove `type="email"`', isCorrect: false, feedback: 'Keep `type="email"` for validation.' },
      ],
    },
    {
      kind: 'arrange',
      prompt: 'Order a clean form field:',
      items: [
        { id: '1', label: '1. `<form>`', correctOrder: 1 },
        { id: '2', label: '2. `<label for="email">` + `<input id="email" required />`', correctOrder: 2 },
        { id: '3', label: '3. `<button type="submit">Submit</button>`', correctOrder: 3 },
      ],
    },
  ],
  starterCode: `<form>
  <!-- Add a <label for="email">, <input id="email" type="email" required />, and <button type="submit"> -->
</form>`,
  solutionCode: `<form>
  <label for="email">Email</label>
  <input id="email" type="email" placeholder="you@hacklab.in" required />
  <button type="submit">Join</button>
</form>`,
  solutionReasoning: 'Matching `for="email"` to `id="email"` links the label, `type="email"` + `required` validates input, and `type="submit"` enables form submission.',
  hints: [
    'Add `<label for="email">Email</label>` inside `<form>`.',
    'Add `<input id="email" type="email" required />`.',
    'Add `<button type="submit">Join</button>` and `placeholder="..."` for the bonus star.',
  ],
  taskPrompt: 'Build a `<form>` with `<label for="email">`, `<input id="email" type="email" required />`, and `<button type="submit">`.',
  bonusPrompt: 'Bonus (3rd Star): Add a `placeholder` attribute to your `<input>`.',
  runTests: (code) => {
    const doc = parseHtml(code)
    const label = doc.querySelector('form label[for="email"]')
    const input = doc.querySelector('form input#email[type="email"][required]')
    const btn = doc.querySelector('form button[type="submit"]')
    const results: LessonTestResult[] = [
      { id: 't1', label: '`<label for="email">` present', passed: Boolean(label), message: label ? 'Label found.' : 'Add `<label for="email">`.' },
      { id: 't2', label: '`<input id="email" type="email" required>` present', passed: Boolean(input), message: input ? 'Email input verified.' : 'Add `<input id="email" type="email" required />`.' },
      { id: 't3', label: '`<button type="submit">` present', passed: Boolean(btn), message: btn ? 'Submit button found.' : 'Add `<button type="submit">`.' },
    ]
    return { results, bonusPassed: Boolean(input?.getAttribute('placeholder')?.trim()) }
  },
}

export const LESSON_WF_04: LessonContent = {
  id: 'wf-04',
  code: '04',
  title: 'CSS Box Model & Type',
  moduleLabel: 'Web Foundations · CSS',
  objective: 'Style a `.card` with `padding`, `border`, `border-radius`, and readable typography.',
  explanation:
    'Every HTML element is a rectangular box made of Content, Padding (inside space), Border, and Margin (outside space). Setting `box-sizing: border-box` keeps widths predictable.',
  xpReward: 50,
  noSolutionBonusXp: 25,
  teachSlides: [
    {
      mood: 'teaching',
      title: 'Padding vs Margin',
      body: 'Padding adds breathing room inside the border; margin adds space outside the border between neighboring elements.',
      example: `.card {\n  padding: 16px;\n  border: 1px solid #232A26;\n  border-radius: 10px;\n}`,
    },
    {
      mood: 'happy',
      title: 'Consistent line-height',
      body: 'Body text feels calm and readable when `line-height` is around `1.5` to `1.6`.',
      example: `body { line-height: 1.55; }`,
    },
  ],
  quickChecks: [
    {
      kind: 'predict',
      prompt: 'Which property adds space INSIDE a card border?',
      snippet: `.card { padding: 16px; margin: 24px; }`,
      options: [
        { id: 'a', label: '`padding: 16px`', isCorrect: true, feedback: 'Yes! Padding is inside the border.' },
        { id: 'b', label: '`margin: 24px`', isCorrect: false, feedback: 'Margin pushes outside elements away.' },
      ],
    },
    {
      kind: 'fix',
      prompt: 'Why is the border invisible here?',
      buggyCode: `.card { border: 1px #232A26; }`,
      options: [
        { id: 'a', label: 'Add the border style `solid`: `border: 1px solid #232A26;`', isCorrect: true, feedback: 'Right! `border` needs width, style, and color.' },
        { id: 'b', label: 'Change `#232A26` to `0px`', isCorrect: false, feedback: 'It needs `solid`!' },
      ],
    },
    {
      kind: 'arrange',
      prompt: 'Order Box Model layers from inside out:',
      items: [
        { id: '1', label: '1. Content', correctOrder: 1 },
        { id: '2', label: '2. Padding', correctOrder: 2 },
        { id: '3', label: '3. Border & Margin', correctOrder: 3 },
      ],
    },
  ],
  starterCode: `<style>
  .card {
    /* Add padding, border, and border-radius */
  }
</style>
<div class="card">
  <h2>Web Foundations</h2>
  <p>Box model spacing keeps cards sharp.</p>
</div>`,
  solutionCode: `<style>
  .card {
    padding: 16px;
    border: 1px solid #232A26;
    border-radius: 10px;
    line-height: 1.5;
  }
</style>
<div class="card">
  <h2>Web Foundations</h2>
  <p>Box model spacing keeps cards sharp.</p>
</div>`,
  solutionReasoning: 'Adding `padding`, `1px solid` border, and `border-radius` gives the card crisp structure, while `line-height` improves readability.',
  hints: [
    'Inside `.card { ... }`, add `padding: 16px;`.',
    'Add `border: 1px solid #232A26;` and `border-radius: 10px;`.',
    'Add `line-height: 1.5;` for the bonus star.',
  ],
  taskPrompt: 'Style `.card` with `padding`, `border`, and `border-radius` inside `<style>`.',
  bonusPrompt: 'Bonus (3rd Star): Set `line-height` inside `.card`.',
  runTests: (code) => {
    const hasPadding = /\.card[\s\S]*padding\s*:/i.test(code)
    const hasBorder = /\.card[\s\S]*border\s*:/i.test(code)
    const hasRadius = /\.card[\s\S]*border-radius\s*:/i.test(code)
    const hasLineHeight = /line-height\s*:/i.test(code)
    const results: LessonTestResult[] = [
      { id: 't1', label: '`.card` sets `padding`', passed: hasPadding, message: hasPadding ? 'Padding verified.' : 'Add `padding: 16px;` to `.card`.' },
      { id: 't2', label: '`.card` sets `border`', passed: hasBorder, message: hasBorder ? 'Border verified.' : 'Add `border: 1px solid #232A26;` to `.card`.' },
      { id: 't3', label: '`.card` sets `border-radius`', passed: hasRadius, message: hasRadius ? 'Border radius verified.' : 'Add `border-radius: 10px;` to `.card`.' },
    ]
    return { results, bonusPassed: hasLineHeight }
  },
}

export const LESSON_WF_B1: LessonContent = {
  id: 'wf-b1',
  code: 'B1',
  title: 'Boss: Accessible Bio Page',
  moduleLabel: 'Web Foundations · Module 1 Boss',
  objective: 'Combine `<header>`, `<main>`, `<section>`, `<footer>`, `<h1>`, and an accessible `<img>` in one bio page.',
  explanation:
    'Module 1 Boss! Build a complete, accessible personal bio page from scratch using everything from Lessons 1–4. Retry freely until every check passes.',
  xpReward: 90,
  noSolutionBonusXp: 35,
  teachSlides: [
    {
      mood: 'celebrating',
      title: 'Module 1 Boss Challenge',
      body: 'Combine semantic landmarks (`<header>`, `<main>`, `<footer>`), one `<h1>`, an accessible `<img>`, and a styled `.bio-card`.',
      example: `<header><h1>Your Name</h1></header>`,
    },
  ],
  quickChecks: [
    {
      kind: 'predict',
      prompt: 'Which set of landmarks gives a bio page full accessibility?',
      snippet: `<header>...</header>\n<main><section>...</section></main>\n<footer>...</footer>`,
      options: [
        { id: 'a', label: '`<header>`, `<main>`, and `<footer>` with one `<h1>`', isCorrect: true, feedback: 'Ready for the Boss build!' },
        { id: 'b', label: 'Three nested `<div>` elements', isCorrect: false, feedback: 'Use semantic landmarks.' },
      ],
    },
  ],
  starterCode: `<style>
  .bio-card { padding: 16px; }
</style>
<header>
  <h1>Builder Bio</h1>
</header>
<!-- Add <main> with .bio-card, an <img> with alt, and <footer> with an <a> link -->`,
  solutionCode: `<style>
  .bio-card { padding: 16px; border: 1px solid #232A26; border-radius: 10px; }
</style>
<header>
  <h1>Builder Bio</h1>
</header>
<main>
  <section class="bio-card">
    <img src="/assets/buddy.png" alt="Builder avatar" />
    <p>Learning Web Foundations on TREE.</p>
  </section>
</main>
<footer>
  <a href="https://github.com">GitHub</a>
</footer>`,
  solutionReasoning: 'All semantic landmarks, accessible `alt` text, and `.bio-card` styling work together in one clean bio page.',
  hints: [
    'Add `<main><section class="bio-card">...</section></main>` below `</header>`.',
    'Include `<img src="/assets/buddy.png" alt="Builder avatar" />` inside `.bio-card`.',
    'Add `<footer><a href="https://github.com">GitHub</a></footer>` at the bottom.',
  ],
  taskPrompt: 'Build a complete bio page with `<header>`, `<main>`, `<img>` (with `alt`), and `<footer>` (with `<a>`).',
  bonusPrompt: 'Bonus (3rd Star): Use `<section class="bio-card">` inside `<main>`.',
  runTests: (code) => {
    const doc = parseHtml(code)
    const hasLandmarks = Boolean(doc.querySelector('header') && doc.querySelector('main') && doc.querySelector('footer a[href]'))
    const hasH1 = doc.querySelectorAll('h1').length === 1
    const img = doc.querySelector('img[alt]')
    const hasImg = Boolean(img && img.getAttribute('alt')?.trim())
    const results: LessonTestResult[] = [
      { id: 't1', label: 'Single `<h1>` heading', passed: hasH1, message: hasH1 ? 'Verified 1 `<h1>`.' : 'Include exactly one `<h1>`.' },
      { id: 't2', label: '`<header>`, `<main>`, and `<footer><a href>`', passed: hasLandmarks, message: hasLandmarks ? 'All landmarks verified.' : 'Include `<header>`, `<main>`, and `<footer>` with `<a href>`.' },
      { id: 't3', label: 'Accessible `<img>` with `alt`', passed: hasImg, message: hasImg ? 'Image alt verified.' : 'Add an `<img>` with non-empty `alt`.' },
    ]
    return { results, bonusPassed: Boolean(doc.querySelector('main section.bio-card')) }
  },
}

export const PART1_LESSONS: LessonContent[] = [
  LESSON_WF_01,
  LESSON_WF_02,
  LESSON_WF_03,
  LESSON_WF_04,
  LESSON_WF_B1,
]
