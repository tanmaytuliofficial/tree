import { DOMParser } from 'linkedom'
import { ALL_TRACK1_LESSONS } from '../src/data/lessons/index.ts'

// Provide browser-compatible DOMParser for Node verification
;(globalThis as unknown as { DOMParser: typeof DOMParser }).DOMParser = DOMParser

let failures = 0

console.log(`Verifying ${ALL_TRACK1_LESSONS.length} Web Foundations nodes...\n`)

for (const lesson of ALL_TRACK1_LESSONS) {
  const starterRun = lesson.runTests(lesson.starterCode)
  const starterFailed = starterRun.results.some((r) => !r.passed)

  const solutionRun = lesson.runTests(lesson.solutionCode)
  const solutionPassed = solutionRun.results.every((r) => r.passed)

  if (!starterFailed) {
    console.error(`FAIL [${lesson.id}] Starter code unexpectedly passed all tests!`)
    failures++
  }
  if (!solutionPassed || !solutionRun.bonusPassed) {
    console.error(
      `FAIL [${lesson.id}] Solution failed:`,
      solutionRun.results.filter((r) => !r.passed),
      'bonusPassed:',
      solutionRun.bonusPassed
    )
    failures++
  }

  if (starterFailed && solutionPassed && solutionRun.bonusPassed) {
    console.log(
      `PASS [${lesson.id}] (${lesson.code}: ${lesson.title}) — starter fails, solution + bonus pass (${solutionRun.results.length} checks)`
    )
  }
}

if (failures > 0) {
  console.error(`\nVerification failed with ${failures} issue(s).`)
  process.exit(1)
}

console.log(`\nALL ${ALL_TRACK1_LESSONS.length}/17 NODES VERIFIED CLEANLY!`)
