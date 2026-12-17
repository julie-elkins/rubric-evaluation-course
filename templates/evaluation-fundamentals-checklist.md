# Evaluation Fundamentals Checklist

Use this checklist to review an existing evaluation or to design the evidence path for a
new one. Mark an item only when you can point to the artifact, record, or decision that
supports it. A blank box is a work item, not a passing result.

## 1. Define the outcome

- [ ] The decision this evaluation informs is written in one sentence.
- [ ] The pass bar is explicit.
- [ ] Blocking failures are named.
- [ ] The evidence a reviewer must inspect is identified.

**Observed evidence or gap:**

________________________________________________________________________________

**Next action:**

________________________________________________________________________________

## 2. Check the dataset

- [ ] The cases represent ordinary use.
- [ ] Important edge cases are included.
- [ ] Adversarial or proxy-gaming cases are included where relevant.
- [ ] Development, frozen, and fresh cases are distinguishable.
- [ ] Each case has a verified reference judgment or an explicit reason it does not.

**Observed evidence or gap:**

________________________________________________________________________________

**Next action:**

________________________________________________________________________________

## 3. Set up comparisons

- [ ] Model or system identifiers and versions are recorded.
- [ ] Prompts, tools, settings, and time limits are declared.
- [ ] Baseline and candidate conditions are comparable.
- [ ] The comparison can be rerun by another reviewer.

**Observed evidence or gap:**

________________________________________________________________________________

**Next action:**

________________________________________________________________________________

## 4. Check the results

- [ ] Deterministic checks are used where the requirement allows them.
- [ ] The metric is connected to the decision, not just convenient to calculate.
- [ ] Model-based judges, if used, are calibrated against expert labels.
- [ ] Disagreements and uncertainty remain visible.

**Observed evidence or gap:**

________________________________________________________________________________

**Next action:**

________________________________________________________________________________

## 5. Interpret the results

- [ ] Retries and human corrections are counted.
- [ ] Cost and latency are reported when they affect the decision.
- [ ] Rare failures that block release are not hidden by averages.
- [ ] The recommendation states what the evidence supports and what it does not.

**Observed evidence or gap:**

________________________________________________________________________________

**Next action:**

________________________________________________________________________________

## 6. Inspect the process

- [ ] Raw outputs or an appropriate redacted record are retained.
- [ ] Configuration, case-set identity, and trace or receipt identifiers are recorded.
- [ ] A reviewer can tell which checks actually ran.
- [ ] Sensitive prompts, traces, credentials, and private data stay out of public artifacts.

**Observed evidence or gap:**

________________________________________________________________________________

**Next action:**

________________________________________________________________________________

## 7. Keep the evaluation current

- [ ] Versions are pinned or otherwise identifiable.
- [ ] Model, provider, API, pricing, and data changes have a documented review path.
- [ ] Deprecations and compatibility changes are visible.
- [ ] Relevant changes trigger regression testing and a rerun.
- [ ] Older results have an interpretation rule after system changes.
- [ ] Benchmark contamination or overfitting is considered for public or reused cases.

**Observed evidence or gap:**

________________________________________________________________________________

**Next action:**

________________________________________________________________________________

## Decision record

- [ ] Decision: proceed, hold, or escalate for human review.
- [ ] Evidence reviewed:

________________________________________________________________________________

- [ ] Remaining uncertainty:

________________________________________________________________________________

- [ ] Owner and next review date:

________________________________________________________________________________

This checklist supports an evaluation-design conversation. Completing every box does not
prove live model quality, production safety, or suitability for a particular business
decision without the relevant domain and release reviews.
