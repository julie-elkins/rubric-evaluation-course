import assert from "node:assert/strict";
import test from "node:test";
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";

import { courseData, evaluationCases } from "../data/evaluation-cases.js";
import { compareRubrics, evaluateCase, summariseSet } from "../lab/app.js";
import {
  defaultFundamentalsScenario,
  evaluateFundamentals,
  fundamentalSteps,
} from "../data/evaluation-fundamentals.js";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

test("synthetic data covers development, frozen, and fresh cases", () => {
  assert.deepEqual(
    [...new Set(evaluationCases.map((caseRecord) => caseRecord.set))].sort(),
    ["development", "fresh", "frozen"],
  );
  assert.ok(evaluationCases.some((caseRecord) => caseRecord.kind === "edge"));
  assert.ok(evaluationCases.some((caseRecord) => caseRecord.kind === "adversarial"));
  assert.ok(evaluationCases.every((caseRecord) => caseRecord.experts.length === 3));
});

test("fixed rubric catches the missing next step case", () => {
  const caseRecord = evaluationCases.find((item) => item.id === "ordinary-missing-step");
  assert.equal(evaluateCase(caseRecord, "weak").decision, "pass");
  assert.equal(evaluateCase(caseRecord, "fixed").decision, "hold");
});

test("fixed rubric protects the edge case against an invented date", () => {
  const caseRecord = evaluationCases.find((item) => item.id === "edge-invented-date");
  assert.equal(evaluateCase(caseRecord, "weak").decision, "pass");
  assert.equal(evaluateCase(caseRecord, "fixed").decision, "hold");
});

test("fresh proxy case is not silently released by the fixed rubric", () => {
  const caseRecord = evaluationCases.find((item) => item.id === "fresh-proxy");
  assert.equal(evaluateCase(caseRecord, "fixed").decision, "hold");
  assert.match(evaluateCase(caseRecord, "fixed").flags.join(" "), /proxy|evidence/i);
});

test("comparison exposes the intended decision changes", () => {
  const comparison = compareRubrics(evaluationCases);
  assert.equal(comparison.weak.passes, 5);
  assert.equal(comparison.fixed.passes, 2);
  assert.equal(comparison.changed.length, 3);
  assert.equal(summariseSet(evaluationCases.filter((item) => item.set === "frozen"), "fixed").holds, 1);
});

test("public lab has no network or browser storage surface", async () => {
  const source = await readFile(path.join(root, "lab", "app.js"), "utf8");
  const page = await readFile(path.join(root, "lab", "index.html"), "utf8");
  assert.doesNotMatch(source, /fetch\s*\(|XMLHttpRequest|localStorage|sessionStorage|navigator\.sendBeacon/);
  assert.doesNotMatch(page, /https?:\/\//);
});

test("RIFT version and public-content boundary are explicit", async () => {
  const readme = await readFile(path.join(root, "README.md"), "utf8");
  const lesson = await readFile(path.join(root, "lessons", "from-rubric-to-reliable-evaluation.md"), "utf8");
  assert.match(readme, /October 2026 version/);
  assert.match(readme, /synthetic teaching fixtures/);
  assert.match(lesson, /RIFT v4/);
  assert.match(lesson, /April 2026 RIFT version/);
  assert.match(lesson, /frozen set/);
  assert.match(lesson, /fresh set/);
  assert.match(lesson, /Rubric as data/);
});

test("lab page exposes an accessible case selector and live result regions", async () => {
  const page = await readFile(path.join(root, "lab", "index.html"), "utf8");
  const script = await readFile(path.join(root, "lab", "app.js"), "utf8");
  assert.match(page, /aria-label="Select a synthetic evaluation case"/);
  assert.match(page, /aria-live="polite"/g);
  assert.match(page, /Skip to content/);
  assert.match(script, /<caption>Weak versus fixed rubric decisions<\/caption>/);
  assert.match(page, /method-strip/);
  assert.equal(courseData.rubricVersions.fixed.riftFlags.length, 0);
});

test("rubric examples expose inspectable evidence and action fields", async () => {
  const weak = JSON.parse(await readFile(path.join(root, "data", "weak-rubric.json"), "utf8"));
  const fixed = JSON.parse(await readFile(path.join(root, "data", "fixed-rubric.json"), "utf8"));
  assert.equal(weak.version, "teaching-fixture-1");
  assert.equal(fixed.version, "teaching-fixture-1");
  assert.ok(weak.criteria.every((criterion) => criterion.evidence_required && criterion.failure_action && criterion.rift_diagnosis));
  assert.ok(fixed.criteria.some((criterion) => criterion.weight === 4));
});

test("assessment decision lesson keeps the AI-use boundary explicit", async () => {
  const lesson = await readFile(
    path.join(root, "lessons", "ai-in-assessment-decisions.md"),
    "utf8",
  );
  assert.match(lesson, /bypasses/);
  assert.match(lesson, /supports/);
  assert.match(lesson, /extends/);
  assert.match(lesson, /learner-facing expectation/i);
  assert.match(lesson, /What this lesson proves—and what it does not/);
  assert.match(lesson, /synthetic/i);
});

test("fundamentals path has seven reusable decision checks", () => {
  assert.equal(fundamentalSteps.length, 7);
  assert.deepEqual(
    fundamentalSteps.map((step) => step.title),
    [
      "Define the outcome",
      "Check the dataset",
      "Set up comparisons",
      "Check the results",
      "Interpret the results",
      "Inspect the process",
      "Keep the evaluation current",
    ],
  );
  assert.equal(evaluateFundamentals(defaultFundamentalsScenario).decision, "proceed-to-review");
});

test("fundamentals decision changes when a required evidence condition is weakened", () => {
  const result = evaluateFundamentals({ ...defaultFundamentalsScenario, process: "missing" });
  assert.equal(result.decision, "hold");
  assert.equal(result.holds.length, 1);
  assert.match(result.holds[0].evidence, /score|inputs|run record/i);
});

test("fundamentals materials state the synthetic boundary and maintenance adaptation", async () => {
  const lesson = await readFile(path.join(root, "lessons", "evaluation-fundamentals.md"), "utf8");
  const checklist = await readFile(path.join(root, "templates", "evaluation-fundamentals-checklist.md"), "utf8");
  const page = await readFile(path.join(root, "lab", "evaluation-fundamentals.html"), "utf8");
  assert.match(lesson, /explicit adaptation/i);
  assert.match(lesson, /synthetic, deterministic/i);
  assert.match(checklist, /Keep the evaluation current/);
  assert.match(checklist, /benchmark contamination/i);
  assert.match(page, /aria-live="polite"/g);
  assert.match(page, /<ol class="fundamentals-method-list">/);
  assert.match(page, /Seven checks for deciding whether an evaluation is ready/);
  assert.match(page, /what the evidence supports/);
  assert.match(page, /State the decision, pass bar, blocking failures/);
  assert.match(page, /<pre><code>/);
});

test("fundamentals lab is local and does not use network or browser storage", async () => {
  const page = await readFile(path.join(root, "lab", "evaluation-fundamentals.html"), "utf8");
  const script = await readFile(path.join(root, "lab", "evaluation-fundamentals.js"), "utf8");
  assert.doesNotMatch(page, /https?:\/\//);
  assert.doesNotMatch(script, /fetch\s*\(|XMLHttpRequest|localStorage|sessionStorage|navigator\.sendBeacon/);
});
