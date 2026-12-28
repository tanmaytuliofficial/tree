import type { LessonContent, LessonTestResult } from '@/types/lesson'

function parseHtml(code: string): Document {
  const parser = new DOMParser()
  return parser.parseFromString(code, 'text/html')
}

export const LESSON_WF_01: LessonContent = {
  id: 'wf-01',
  code: '01',
  title: 'Semantic HTML & Document Structure',
  moduleLabel: 'Web Foundations · HTML',
  objective: 'Structure a webpage using `<header>`, `<main>`, `<footer>`, and one primary `<h1>` heading.',
  explanation:
    'Browsers can display text inside plain `<div>` tags, but screen readers, search engines, and teammates rely on semantic landmarks like `<header>`, `<main>`, and `<footer>` to understand the layout of your page.',
  xpReward: 50,
  noSolutionBonusXp: 25,
  teachSlides: [
    {
      mood: 'happy',
      title: 'Every webpage starts with a clean skeleton',
      body: 'Instead of wrapping everything in plain `<div>` boxes, HTML gives us semantic landmarks like `<header>`, `<main>`, and `<footer>` so browsers and screen readers know what each section does.',
      example: `<header>\n  <h1>HackLab Portfolio</h1>\n</header>`,
    },
    {
      mood: 'teaching',
      title: 'One primary heading per page',
      body: 'Use a single `<h1>` for the main page title inside `<header>`, and place your core content inside `<main>` using `<p>` or `<section>` tags.',
      example: `<main>\n  <p>Building real projects on TREE.</p>\n</main>`,
    },
    {
      mood: 'thinking',
      title: 'Close the page with a footer',
      body: 'A `<footer>` sits below `<main>` and holds helpful links like your GitHub profile. Let us do 3 quick checks before opening the editor!',
      example: `<footer>\n  <a href="https://github.com">GitHub</a>\n</footer>`,
    },
  ],
  quickChecks: [
    {
      kind: 'predict',
      prompt: 'Predict the screen-reader landmark structure of this HTML snippet:',
      snippet: `<header><h1>TREE</h1></header>\n<main><p>Hello</p></main>`,
      options: [
        {
          id: 'a',
          label: 'One banner/header landmark and one main content landmark',
          isCorrect: true,
          feedback: 'Correct! `<header>` and `<main>` expose clear landmarks to assistive tech.',
        },
        {
          id: 'b',
          label: 'Two generic unlabeled boxes with no landmarks',
          isCorrect: false,
          feedback: 'That happens with `<div>` tags—semantic tags create real landmarks.',
        },
      ],
    },
    {
      kind: 'fix',
      prompt: 'Spot and fix the accessibility bug in this heading hierarchy:',
      buggyCode: `<header>\n  <h1>Site Title</h1>\n  <h1>Welcome</h1>\n</header>`,
      options: [
        {
          id: 'a',
          label: 'Keep one `<h1>` for the main title and change the second to `<h2>` or `<p>`',
          isCorrect: true,
          feedback: 'Exactly! Keeping one primary `<h1>` makes page navigation clear.',
        },
        {
          id: 'b',
          label: 'Delete `<header>` completely',
          isCorrect: false,
          feedback: 'Keep `<header>`—just avoid having multiple `<h1>` elements.',
        },
      ],
    },
    {
      kind: 'arrange',
      prompt: 'Arrange the semantic page landmarks from top to bottom:',
      items: [
        { id: '1', label: '1. `<header>` with primary `<h1>`', correctOrder: 1 },
        { id: '2', label: '2. `<main>` with core content', correctOrder: 2 },
        { id: '3', label: '3. `<footer>` with GitHub link', correctOrder: 3 },
      ],
    },
  ],
  starterCode: `<!doctype html>
<html lang="en">
  <body>
    <header>
      <h1>HackLab Portfolio</h1>
    </header>
    <main>
      <p>Building real projects on TREE.</p>
    </main>
    <!-- Add a <footer> with an <a> link below -->
  </body>
</html>`,
  solutionCode: `<!doctype html>
<html lang="en">
  <body>
    <header>
      <h1>HackLab Portfolio</h1>
    </header>
    <main>
      <p>Building real projects on TREE.</p>
      <section>
        <h2>Featured Project</h2>
        <p>Semantic HTML page built on TREE.</p>
      </section>
    </main>
    <footer>
      <a href="https://github.com">GitHub</a>
    </footer>
  </body>
</html>`,
  solutionReasoning:
    'Placing `<footer>` after `</main>` with an `<a href="...">` link completes the three-part semantic landmark structure, while adding a `<section>` inside `<main>` organizes your content cleanly for the bonus star.',
  hints: [
    'Look right below `</main>`: you need to add an opening `<footer>` and closing `</footer>` tag.',
    'Inside `<footer>`, add an anchor link like `<a href="https://github.com">GitHub</a>`.',
    'Bonus Star: add a `<section>` element inside `<main>` to earn all 3 stars!',
  ],
  taskPrompt: 'Add a `<footer>` element below `</main>` containing an `<a>` link with an `href` attribute.',
  bonusPrompt: 'Bonus (3rd Star): Add a `<section>` element inside `<main>` to group your content.',
  runTests: (code: string) => {
    const doc = parseHtml(code)
    const h1s = doc.querySelectorAll('h1')
    const header = doc.querySelector('header')
    const main = doc.querySelector('main')
    const footer = doc.querySelector('footer')
    const footerLink = footer?.querySelector('a[href]')
    const sectionInMain = main?.querySelector('section')

    const results: LessonTestResult[] = [
      {
        id: 't1',
        label: 'Single primary `<h1>` heading',
        passed: h1s.length === 1 && (h1s[0]?.textContent?.trim().length ?? 0) > 0,
        message:
          h1s.length === 1
            ? 'Found 1 non-empty `<h1>`.'
            : `Expected 1 \`<h1>\` with text, found ${h1s.length}.`,
      },
      {
        id: 't2',
        label: '`<header>` and `<main>` landmarks present',
        passed: Boolean(header && main),
        message:
          header && main
            ? 'Both `<header>` and `<main>` landmarks found.'
            : 'Make sure both `<header>` and `<main>` exist in the document.',
      },
      {
        id: 't3',
        label: '`<footer>` contains an `<a href="...">` link',
        passed: Boolean(footer && footerLink && footerLink.textContent?.trim()),
        message: !footer
          ? 'Missing `<footer>` element below `</main>`.'
          : !footerLink
            ? 'Found `<footer>`, but it needs an `<a href="...">` link inside.'
            : 'Footer landmark and link verified.',
      },
    ]

    return {
      results,
      bonusPassed: Boolean(sectionInMain),
    }
  },
}
