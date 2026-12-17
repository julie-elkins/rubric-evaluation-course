# From Rubric to Reliable Evaluation

An offline-first public course about designing, inspecting, and improving evaluation
rubrics.

The course treats a rubric as a measurement instrument: a structured way to turn an
observed response into evidence for a decision. A rubric that is easy to apply can still
measure the wrong thing, omit a required condition, or reward a superficial proxy. The
course therefore covers the whole lifecycle, not only rubric wording.

## Start here

1. Read [From Rubric to Reliable Evaluation](lessons/from-rubric-to-reliable-evaluation.md).
2. Work through the [readiness checklist](templates/evaluation-readiness-checklist.md).
3. Open the [interactive lab](lab/index.html) in a browser or from a local static server.
4. Use the [synthetic evaluation cases](data/evaluation-cases.js) to inspect the evidence
   behind each decision.
5. Compare the [weak rubric](data/weak-rubric.json) with the [fixed rubric](data/fixed-rubric.json)
   as rubric data, not just as prose.

6. Read [Generative AI in assessment decisions](lessons/ai-in-assessment-decisions.md)
   to connect rubric design to learner-facing AI-use expectations.
7. Read [Evaluation Fundamentals](lessons/evaluation-fundamentals.md) for a reusable
   seven-step path from decision target to current evidence.
8. Open the [Evaluation Fundamentals lab](lab/evaluation-fundamentals.html) and change
   one condition at a time to see why a result may need to be held.

## What you will leave with

- a defined evaluation target and evidence boundary;
- a small, deliberately sampled evaluation set;
- a rubric with anchored, atomic, task-aligned criteria;
- an expert calibration record;
- a meta-evaluation plan for the evaluator;
- a fix-validation plan using development, frozen, and fresh cases;
- a bounded statement of what the evidence does not establish.
- a learner-facing boundary for whether an AI use bypasses, supports, or extends
  the intended learning.
- a reusable evaluation review checklist covering outcomes, data, comparisons, results,
  interpretation, process evidence, and operational currency.

## Public boundary

All examples in this repository are synthetic teaching fixtures. Do not add unpublished
exam content, learner responses, customer records, credentials, private traces, or
internal paths.

The browser lab is deliberately local and deterministic. It makes no network requests,
uses no browser storage, and does not claim to validate a live model, judge, rubric, or
release threshold.

## RIFT source boundary

This course uses the October 2026 version of RIFT as its teaching baseline:

- [The Hitchhikers Guide to Rubric Quality Understanding and Enrichment, v4](https://arxiv.org/html/2604.01375v4)

The earlier April 2026 version is included as historical context because it described a
different eight-mode taxonomy and grouped the modes under Reliability, Content Validity,
and Consequential Validity:

- [RIFT: A RubrIc Failure Mode Taxonomy and Automated Diagnostics, v2](https://arxiv.org/html/2604.01375v2)

The version distinction matters: a learner must not silently combine labels, categories,
or claims from different versions and then report them as one stable taxonomy.

## Run the tests

This repository has no runtime dependencies.

```bash
npm test
```

To preview the lab locally:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000/lab/`.

The additional assessment-decision lesson is synthetic and provider-neutral. It
does not determine institutional policy or replace subject-matter review.

The fundamentals lesson and lab are also synthetic and provider-neutral. The seven-step
sequence adapts the visible six-part webinar checklist with a seventh maintenance step so
that version changes, deprecations, reruns, and benchmark contamination remain part of the
learning boundary.
