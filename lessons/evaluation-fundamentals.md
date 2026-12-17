# Evaluation Fundamentals: From Use Case to Evidence

An evaluation is not just a score. It is a structured way to gather evidence for a
decision, such as whether a candidate model should replace the current one, whether an
agent is ready for a limited pilot, or whether a release needs more review.

This lesson uses a seven-step teaching sequence. The first six steps correspond to the
visible checklist areas from the webinar materials Julie reviewed. The seventh step,
keeping the evaluation current, is an explicit adaptation from the discussion about
model changes, benchmark contamination, drift, version pinning, and regression testing.
It is included here as a design extension, not presented as a quotation or reproduction
of the webinar.

## The seven-step path

### 1. Define the outcome

State the decision before choosing a metric. Write the pass bar, the failures that block
the decision, and the evidence a reviewer must be able to inspect. “The score went up” is
not enough because it does not say what the team is now allowed to do.

### 2. Check the dataset

Use cases that represent ordinary use, important boundaries, and plausible failures.
Keep development examples separate from frozen and fresh cases. A fresh case is a held-out
case that was not used to shape the evaluation; it helps reveal whether a change learned
the example instead of improving the intended behavior.

### 3. Set up comparisons

Record model or system identifiers, versions, prompts, tool-call limits, time limits, and
other conditions that could affect the result. A comparison is not fair when the baseline
and candidate were run under different unreported conditions.

### 4. Check the results

Prefer deterministic checks—checks that return the same result for the same input—where
the requirement allows them. If a model-based judge is used, calibrate it against expert
labels and inspect disagreements. A fluent score is not evidence that the required
behavior was measured.

### 5. Interpret the results

Include retries, human corrections, latency, cost, and rare failures that block release.
The relevant question is not only “did the first attempt complete?” but “what would this
choice cost when it is wrong or needs intervention?”

### 6. Inspect the process

Capture enough of the run to reconstruct what happened: configuration, versions, case-set
identity, outputs, trace or receipt identifiers, and the decision record. A receipt is a
small record that connects evidence to the run and artifact under review. It need not copy
sensitive prompts or private traces into a public teaching repository.

### 7. Keep the evaluation current

Pin versions, record changes, announce deprecations, rerun after relevant model or provider
changes, and explain how older results should be interpreted. Operational currency means
the evaluation still describes the system being considered; it does not mean the old result
is deleted. A change without a rerun is a reason to hold the decision, not silently reuse
the previous pass.

## Practice the decision

Open the [Evaluation Fundamentals lab](../lab/evaluation-fundamentals.html). Start with all
seven conditions ready, then change one condition at a time. Observe which decision changes,
read the evidence gap, and state what the result still does not prove.

Use the [reusable checklist](../templates/evaluation-fundamentals-checklist.md) to review an
existing evaluation or to design the minimum evidence path for a new one.

## What this lesson proves—and what it does not

The lesson and lab teach an evaluation design process using synthetic, deterministic
fixtures. They do not measure a live model, validate a real customer dataset, establish a
production safety claim, or replace domain review, privacy review, security review, or a
release approval process.
