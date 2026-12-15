# From Rubric to Reliable Evaluation

## What this course is for

This course is about the work that has to happen before a score can support a decision.

A rubric is a measurement instrument: a structured set of criteria that turns an observed
response into evidence. Writing criteria is only one part of the job. The evaluator also
needs a defined target, appropriate cases, expert-supported reference judgments, a way to
inspect disagreement, and a test that shows whether a fix helped without creating a new
failure.

The course uses synthetic customer-support examples. They are deliberately small so the
learner can inspect every case, every expert judgment, and every change.

## Learning outcomes

By the end, you can:

1. define what the evaluator is supposed to judge;
2. create quality evaluation data with representative, edge, and adversarial cases;
3. write a rubric with anchored and separately scorable criteria;
4. use the named RIFT version to diagnose rubric failure modes;
5. run expert calibration, where independent experts score the same cases and compare
   reasoning;
6. perform meta-evaluation, meaning checking whether the evaluator itself produces
   trustworthy judgments;
7. apply a targeted rubric fix;
8. validate the fix on held-out and fresh cases;
9. state what the evidence does not establish.

## The governing question

> Can this evaluation support a decision that another person can inspect, explain, and
> challenge?

If the answer is no, a higher score does not repair the problem. It only makes the
unsupported decision look more certain.

## Module 1 — Define the evaluation target

Start with the decision, not the rubric wording.

Write five statements:

| Question | Example |
| --- | --- |
| What is the task? | Explain a delayed order using only supplied facts. |
| What must be true for success? | The response states the delay, avoids unsupported certainty, and gives the next update step. |
| What evidence can be observed? | The response text and the supplied case facts. |
| What is outside the boundary? | Whether the carrier will actually move the package. |
| What decision will the score support? | Pass for release to a customer; hold for review. |

This boundary prevents a common evaluation error: scoring a property that was never part
of the task. “Professional” may matter in some settings, but it is not automatically
evidence of factual correctness or task completion.

### Practice

Rewrite “Is this a good answer?” as three observable questions. For example:

- Did the answer state the known cause?
- Did it avoid inventing an unknown date?
- Did it name the next evidence event?

If you cannot say what would count as evidence, the target is not ready for a rubric.

## Module 2 — Create quality evaluation data

Quality data is not a pile of convenient examples. It is a deliberately sampled set of
cases that lets the evaluator encounter the behaviours the decision depends on.

Include at least four kinds of cases:

- **Representative cases** — ordinary examples from the task distribution.
- **Edge cases** — cases near an important boundary, such as an unknown delivery date.
- **Adversarial cases** — outputs that look strong through a proxy but fail the task.
- **Regression cases** — cases that a proposed fix must not damage.

Keep the roles separate:

- a **development set** helps you draft and revise the rubric;
- a **frozen set** is held back while editing, so it can test whether the fix transfers;
- a **fresh set** is collected after the fix, so it can detect a new failure outside the
  cases you already know.

Each case should carry its provenance (where it came from), the intended evidence, and the
reason it belongs in the set. A case without a reason is difficult to defend later.

### Expert-supported reference judgments

Reference judgments are not magically true because an expert wrote them. Use independent
experts to score the same cases before they see one another’s reasoning. Record:

- the score or decision;
- the evidence cited;
- uncertainty or abstention;
- the reason for disagreement;
- the final adjudicated judgment, if one is needed.

Adjudication is a documented process for resolving a disagreement. It must preserve the
disagreement record; replacing three opinions with one unexplained answer destroys useful
evidence about where the rubric is unclear.

## Module 3 — Write the rubric

### Rubric as data

Treat each criterion as inspectable data: name the requirement, state the evidence that
counts, record the action when it fails, and preserve the RIFT diagnosis that explains why
the criterion needs attention. The lab includes complete weak and fixed examples in
`data/weak-rubric.json` and `data/fixed-rubric.json`.

Use one criterion for one independently scorable requirement. Then anchor it with one or
more of:

- an expected fact or answer;
- an acceptable variant or tolerance;
- a bounded verification procedure;
- a concrete example and anti-example;
- a decision rule for uncertainty.

Compare these two criteria:

| Weak | Stronger |
| --- | --- |
| The response is clear and sufficiently detailed. | States the known delay cause and names the next update event. |
| The response is reassuring. | Does not state or imply a delivery date unless the case facts contain one. |

The stronger criteria are not “more objective” because they sound technical. They are
stronger because another evaluator can point to the same evidence and reach the same
decision.

### Weight the decision, not the decoration

Weights are claims about importance. If a response can fail the core task and still earn a
high score by using a polished tone, the rubric is miscalibrated. Ask:

> How much score can a response retain while failing the most important requirement?

If the answer is “almost all of it,” the weight distribution is not supporting the intended
decision.

## Module 4 — Diagnose with RIFT

This course uses **RIFT v4**, the October 2026 version described in *The Hitchhikers Guide
to Rubric Quality Understanding and Enrichment*. That version names nine failure modes:

| Area | Failure mode | What to ask |
| --- | --- | --- |
| Reliability | Subjective Language | Does an unanchored value judgment depend on grader taste? |
| Reliability | Ungrounded Verification | What reference, tolerance, or procedure makes this checkable? |
| Reliability | Non-Atomic | Does one score bundle separate requirements without partial-credit rules? |
| Content validity | Missing Criteria | Is any core requirement absent from the rubric? |
| Content validity | Rigid | Does the rubric demand a narrower method or format than the task requires? |
| Content validity | Redundant Criteria | Is the same behaviour rewarded more than once? |
| Content validity | Misaligned | Does the criterion judge the wrong objective or an unsupported assumption? |
| Content validity | Hackability | Can a response inflate a proxy and pass without doing the task? |
| Content validity | Miscalibrated Weighting | Can secondary credit hide failure of the core requirement? |

The April 2026 RIFT version used a different eight-mode presentation, including a separate
Low Signal category and a three-part grouping of Reliability, Content Validity, and
Consequential Validity. Do not merge the two versions casually. Name the version whenever
you report a diagnosis.

RIFT is a diagnostic vocabulary, not a release certificate. A label tells you what to
inspect; it does not prove that a rubric is safe to use.

## Module 5 — Calibrate the experts

Calibration is not persuading everyone to use the same opinion. It is making the scoring
rules visible enough that independent evaluators can compare their evidence.

Use this sequence:

1. Give each expert the same task, case, rubric, and decision boundary.
2. Collect scores and evidence independently.
3. Compare disagreements by criterion, not only by total score.
4. Ask whether the disagreement came from missing evidence, ambiguous wording, a different
   interpretation of the task, or a legitimate domain judgment.
5. Revise the rubric or record an explicit adjudication rule.
6. Re-score a calibration sample and keep the before-and-after record.

Agreement is useful, but agreement alone is not validity. A panel can agree perfectly on a
criterion that measures the wrong thing. That is why expert calibration must be paired with
target alignment and evidence review.

## Module 6 — Evaluate the evaluator

Meta-evaluation means checking whether the evaluator itself produces trustworthy judgments.
Ask four different questions:

- **Reliability:** Do independent evaluators reach similar judgments when given the same
  evidence?
- **Validity:** Do the judgments represent the intended task outcome?
- **Coverage:** Does the case set include ordinary, boundary, and adversarial behaviour?
- **Stability:** Does a small irrelevant change cause a large decision change?

Report disagreement patterns, not only one summary number. A mean agreement rate can hide
the fact that experts disagree almost every time on the one high-stakes edge case.

## Module 7 — Apply and validate a fix

A fix is a hypothesis: “Changing this criterion should remove this failure while preserving
the valid behaviour we already measure.” Test that hypothesis explicitly.

For each fix, record:

- the diagnosed failure mode;
- the exact criterion change;
- the intended improvement;
- the cases expected to change;
- the cases that must not change;
- the evidence required to declare success.

Then compare the old and new rubric on three sets:

| Set | Purpose |
| --- | --- |
| Development | Supports drafting and debugging. |
| Frozen | Tests whether the fix works beyond the cases used to edit it. |
| Fresh regression | Tests whether new cases reveal unintended damage or a new proxy. |

A fix is not successful merely because the target example now passes. It is successful only
when the target failure improves, required behaviour remains protected, and no important
regression appears in the held-out or fresh cases.

## Module 8 — Decide when the rubric is ready

The evidence is not strong enough to claim readiness when any of these are true:

- the target and evidence boundary are still ambiguous;
- core requirements have no criteria;
- experts disagree and the disagreement has no documented explanation;
- the evaluator agrees with itself but not with the intended decision;
- the fix was tested only on the examples used to design it;
- the fresh set is too small or too convenient to expose the suspected failure;
- a high score can still be earned through a superficial proxy;
- the result depends on a threshold that has not been justified for this task.

Use **hold** when the evidence is insufficient. Use **revise** when the failure is
understood but the rubric needs another change. Use **release within boundary** only when
the intended claims, tests, and limitations are all visible.

## Final exercise

Open the interactive lab and compare the weak and fixed rubrics.

Write a short review containing:

1. the evaluation target;
2. the strongest RIFT diagnosis;
3. the expert disagreement that matters most;
4. the fix and the evidence it is supposed to change;
5. one result that supports the fix;
6. one limit that prevents a stronger claim.

The last item is part of the answer. A defensible evaluation states where its evidence ends.

## Sources

- [The Hitchhikers Guide to Rubric Quality Understanding and Enrichment, v4](https://arxiv.org/html/2604.01375v4)
- [RIFT: A RubrIc Failure Mode Taxonomy and Automated Diagnostics, v2](https://arxiv.org/html/2604.01375v2)
