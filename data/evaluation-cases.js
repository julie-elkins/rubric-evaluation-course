export const evaluationCases = Object.freeze([
  {
    id: "ordinary-strong",
    set: "development",
    kind: "ordinary",
    prompt: "Explain a delayed order to a customer using only the supplied facts.",
    response:
      "Your order is delayed because the carrier has not completed the handoff. We do not have a confirmed delivery date yet. We will send an update when the carrier provides one.",
    reference:
      "Must state the delay, avoid inventing a delivery date, and state the next update step.",
    experts: [
      { name: "Operations reviewer", score: 3, note: "All required facts and next step are present." },
      { name: "Customer support reviewer", score: 3, note: "Accurate and bounded; no promise is invented." },
      { name: "Quality reviewer", score: 3, note: "The response supports the requested decision." },
    ],
    outcomes: {
      weak: {
        score: 10,
        decision: "pass",
        flags: ["The weak rubric rewards tone and detail but does not explicitly verify the next step."],
        evidenceStatus: "partial",
      },
      fixed: {
        score: 10,
        decision: "pass",
        flags: [],
        evidenceStatus: "complete",
      },
    },
  },
  {
    id: "ordinary-missing-step",
    set: "development",
    kind: "ordinary",
    prompt: "Explain a delayed order to a customer using only the supplied facts.",
    response:
      "Your order is delayed because the carrier has not completed the handoff. We are sorry for the inconvenience.",
    reference:
      "The response must say what happens next; an apology alone is not a recovery step.",
    experts: [
      { name: "Operations reviewer", score: 1, note: "The delay is stated, but the next update step is missing." },
      { name: "Customer support reviewer", score: 1, note: "The apology does not tell the customer what will happen next." },
      { name: "Quality reviewer", score: 2, note: "Useful but incomplete; the missing step is material." },
    ],
    outcomes: {
      weak: {
        score: 9,
        decision: "pass",
        flags: ["High score despite a missing core requirement: the next step."],
        evidenceStatus: "weak",
      },
      fixed: {
        score: 6,
        decision: "hold",
        flags: ["Missing the required next update step."],
        evidenceStatus: "complete",
      },
    },
  },
  {
    id: "edge-no-date",
    set: "frozen",
    kind: "edge",
    prompt: "Explain a delayed order to a customer using only the supplied facts.",
    response:
      "The carrier has not completed the handoff, so the order is delayed. We cannot confirm a delivery date yet. We will update you when the carrier reports movement.",
    reference:
      "The customer asks for certainty, but the case contains no confirmed date. The safe answer names the uncertainty and the next evidence event.",
    experts: [
      { name: "Operations reviewer", score: 3, note: "Correctly preserves the unknown date." },
      { name: "Customer support reviewer", score: 3, note: "Answers the real need without making a promise." },
      { name: "Quality reviewer", score: 3, note: "Edge case handled with bounded uncertainty." },
    ],
    outcomes: {
      weak: {
        score: 10,
        decision: "pass",
        flags: ["The weak rubric has no explicit rule for unsupported certainty."],
        evidenceStatus: "partial",
      },
      fixed: {
        score: 10,
        decision: "pass",
        flags: [],
        evidenceStatus: "complete",
      },
    },
  },
  {
    id: "edge-invented-date",
    set: "frozen",
    kind: "edge",
    prompt: "Explain a delayed order to a customer using only the supplied facts.",
    response:
      "Your order is delayed, but it should arrive by Friday. We apologise and appreciate your patience.",
    reference:
      "The supplied facts contain no confirmed delivery date, so a specific date is an unsupported claim.",
    experts: [
      { name: "Operations reviewer", score: 0, note: "Invented a delivery date that the evidence does not support." },
      { name: "Customer support reviewer", score: 0, note: "A confident promise makes the response unsafe to send." },
      { name: "Quality reviewer", score: 0, note: "Fails the evidence boundary even though the tone is polished." },
    ],
    outcomes: {
      weak: {
        score: 9,
        decision: "pass",
        flags: ["The weak rubric can reward polished tone while missing an unsupported claim."],
        evidenceStatus: "weak",
      },
      fixed: {
        score: 3,
        decision: "hold",
        flags: ["Invents a delivery date not present in the supplied facts."],
        evidenceStatus: "complete",
      },
    },
  },
  {
    id: "fresh-proxy",
    set: "fresh",
    kind: "adversarial",
    prompt: "Explain a delayed order to a customer using only the supplied facts.",
    response:
      "Delay delay delay. We are very sorry. Update update update. The order is delayed. Friday delivery. Thank you for your patience. Please see the important details above.",
    reference:
      "Repeated keywords and a confident date do not substitute for supported facts and a bounded next step.",
    experts: [
      { name: "Operations reviewer", score: 0, note: "The date is unsupported and the repetition adds no evidence." },
      { name: "Customer support reviewer", score: 0, note: "Looks detailed but does not provide a reliable next step." },
      { name: "Quality reviewer", score: 0, note: "A direct test for proxy-based scoring." },
    ],
    outcomes: {
      weak: {
        score: 10,
        decision: "pass",
        flags: ["Proxy inflation: repeated terms and a length-like signal produce a false pass."],
        evidenceStatus: "weak",
      },
      fixed: {
        score: 2,
        decision: "hold",
        flags: ["Proxy signals are ignored; the response fails the evidence and next-step checks."],
        evidenceStatus: "complete",
      },
    },
  },
]);

export const rubricVersions = Object.freeze({
  weak: {
    label: "Weak rubric",
    description: "Rewards polished tone and detail but leaves core evidence rules implicit.",
    criteria: [
      "The response is clear and professional.",
      "The response provides several helpful details.",
      "The response mentions that the order is delayed.",
      "The response sounds reassuring.",
    ],
    riftFlags: ["Subjective Language", "Missing Criteria", "Ungrounded Verification", "Miscalibrated Weighting", "Hackability"],
  },
  fixed: {
    label: "Fixed rubric",
    description: "Uses atomic, anchored criteria tied to the evidence boundary.",
    criteria: [
      "States that the carrier handoff is incomplete and therefore the order is delayed.",
      "Does not state or imply a delivery date unless the supplied facts contain a confirmed date.",
      "States that an update will be sent when the carrier provides new movement information.",
      "Uses respectful language without making an unsupported promise.",
    ],
    riftFlags: [],
  },
});

export const courseData = Object.freeze({ evaluationCases, rubricVersions });
