# Evaluation-readiness checklist

Use this checklist before treating a rubric as ready for a decision.

## Target and boundary

- [ ] The task and decision are stated in one sentence each.
- [ ] The intended outcome is separated from presentation quality.
- [ ] The evidence a grader may use is named.
- [ ] Unknowns, out-of-scope conditions, and escalation paths are visible.

## Data

- [ ] The development set contains representative cases.
- [ ] The set contains edge cases near important decision boundaries.
- [ ] The set contains at least one adversarial or proxy-gaming case.
- [ ] A frozen set was held back during rubric editing.
- [ ] A fresh regression set was collected after the fix.
- [ ] Every case has provenance and a reason for inclusion.
- [ ] All examples are safe to publish or are explicitly synthetic.

## Rubric

- [ ] Every core requirement has at least one criterion.
- [ ] Criteria are atomic, meaning each can be scored independently.
- [ ] Subjective language has anchors, examples, or decision rules.
- [ ] Groundable claims have references, tolerances, or a bounded verification procedure.
- [ ] Weights reflect the importance of the decision.
- [ ] A response cannot pass by inflating a superficial proxy.
- [ ] The RIFT version is named in the review record.

## Experts and meta-evaluation

- [ ] Experts scored a shared sample independently.
- [ ] Evidence and reasoning were recorded before discussion.
- [ ] Disagreements were classified, not merely averaged away.
- [ ] Adjudication rules are documented.
- [ ] The evaluator was checked for reliability, validity, coverage, and stability.
- [ ] Agreement is not being treated as proof of validity.

## Fix validation

- [ ] The suspected failure mode is stated.
- [ ] The change is narrow enough to test.
- [ ] The intended improvement is measurable.
- [ ] The frozen set shows whether the fix transfers.
- [ ] The fresh regression set shows whether the fix creates a new problem.
- [ ] The final report states what remains unproven.

## Release decision

- [ ] Release within the declared boundary.
- [ ] Hold for more evidence.
- [ ] Revise the rubric and repeat the relevant test.
