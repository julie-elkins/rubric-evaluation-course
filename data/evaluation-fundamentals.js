export const fundamentalSteps = Object.freeze([
  {
    id: "outcome",
    number: "01",
    title: "Define the outcome",
    prompt: "What decision should this evaluation support?",
    options: {
      defined: {
        label: "Decision and pass bar are defined",
        evidence: "The team can state what would count as success and what failure blocks replacement.",
        status: "ready",
      },
      vague: {
        label: "The team only wants a higher score",
        evidence: "A score increase without a decision target cannot tell reviewers what to approve.",
        status: "hold",
      },
    },
  },
  {
    id: "dataset",
    number: "02",
    title: "Check the dataset",
    prompt: "Does the set represent real use and important failures?",
    options: {
      representative: {
        label: "Representative, edge, and adversarial cases included",
        evidence: "The set covers ordinary use, boundaries, and plausible ways the system can fail.",
        status: "ready",
      },
      narrow: {
        label: "Narrow happy-path sample only",
        evidence: "A happy-path sample can make a weak system look reliable because it does not expose the failure boundary.",
        status: "hold",
      },
    },
  },
  {
    id: "comparison",
    number: "03",
    title: "Set up comparisons",
    prompt: "Can another reviewer reproduce the comparison?",
    options: {
      locked: {
        label: "Versions, prompts, limits, and cases are locked",
        evidence: "The baseline and candidate are compared under declared, repeatable conditions.",
        status: "ready",
      },
      mixed: {
        label: "Versions or settings changed during the run",
        evidence: "A result cannot support a model comparison when multiple conditions changed at once.",
        status: "hold",
      },
    },
  },
  {
    id: "results",
    number: "04",
    title: "Check the results",
    prompt: "Are the measurements tied to observable evidence?",
    options: {
      deterministic: {
        label: "Code checks and calibrated review support the result",
        evidence: "Deterministic checks are used where possible and judge behavior is compared with expert labels.",
        status: "ready",
      },
      proxy: {
        label: "A fluent score is the main evidence",
        evidence: "A polished score can pass while the required behavior or failure check was never measured.",
        status: "hold",
      },
    },
  },
  {
    id: "interpretation",
    number: "05",
    title: "Interpret the results",
    prompt: "Does the recommendation include the costs of being wrong?",
    options: {
      complete: {
        label: "Retries, human correction, cost, latency, and rare blockers are counted",
        evidence: "The recommendation reflects the operational decision, not only the first-attempt task score.",
        status: "ready",
      },
      taskOnly: {
        label: "Only task completion is reported",
        evidence: "A task pass can hide retries, correction work, latency, or a rare failure that blocks release.",
        status: "hold",
      },
    },
  },
  {
    id: "process",
    number: "06",
    title: "Inspect the process",
    prompt: "Can the team reconstruct what actually ran?",
    options: {
      receipts: {
        label: "Outputs, configurations, versions, and trace IDs are recorded",
        evidence: "The evidence is connected to the run and artifact under review without requiring sensitive content in the teaching fixture.",
        status: "ready",
      },
      missing: {
        label: "Only a final score was saved",
        evidence: "A score without its inputs and run record cannot show whether the required checks ran.",
        status: "hold",
      },
    },
  },
  {
    id: "maintenance",
    number: "07",
    title: "Keep the evaluation current",
    prompt: "What happens when the model, provider, or product changes?",
    options: {
      current: {
        label: "Versions are pinned and changes trigger a documented rerun",
        evidence: "Older results can be interpreted because changes, deprecations, and regression checks are visible.",
        status: "ready",
      },
      changed: {
        label: "A model or provider changed without a rerun",
        evidence: "Operational currency is missing; an old pass cannot silently stand in for evidence about the changed system.",
        status: "hold",
      },
    },
  },
]);

export const defaultFundamentalsScenario = Object.freeze({
  outcome: "defined",
  dataset: "representative",
  comparison: "locked",
  results: "deterministic",
  interpretation: "complete",
  process: "receipts",
  maintenance: "current",
});

export function evaluateFundamentals(selection = defaultFundamentalsScenario) {
  const checks = fundamentalSteps.map((step) => {
    const optionKey = selection[step.id] ?? Object.keys(step.options)[0];
    const option = step.options[optionKey] ?? step.options[Object.keys(step.options)[0]];
    return { ...step, optionKey, ...option };
  });
  const holds = checks.filter((check) => check.status === "hold");
  return {
    checks,
    decision: holds.length ? "hold" : "proceed-to-review",
    holds,
    readyCount: checks.length - holds.length,
    total: checks.length,
  };
}
