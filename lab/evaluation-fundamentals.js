import {
  defaultFundamentalsScenario,
  evaluateFundamentals,
  fundamentalSteps,
} from "../data/evaluation-fundamentals.js";

const byId = (id) => document.getElementById(id);
const escapeHtml = (value) => String(value)
  .replaceAll("&", "&amp;")
  .replaceAll("<", "&lt;")
  .replaceAll(">", "&gt;")
  .replaceAll('"', "&quot;")
  .replaceAll("'", "&#039;");

let selection = { ...defaultFundamentalsScenario };

function renderControls() {
  byId("fundamentals-controls").innerHTML = fundamentalSteps.map((step) => `
    <article class="fundamentals-control-card ${selection[step.id] === Object.keys(step.options)[0] ? "ready-choice" : "changed-choice"}">
      <div class="fundamentals-control-heading">
        <span class="step-number">${step.number}</span>
        <div><p class="eyebrow">${escapeHtml(step.title)}</p><h3>${escapeHtml(step.prompt)}</h3></div>
      </div>
      <label for="fundamentals-${step.id}">Condition</label>
      <select id="fundamentals-${step.id}" data-step="${step.id}">
        ${Object.entries(step.options).map(([key, option]) => `<option value="${key}" ${selection[step.id] === key ? "selected" : ""}>${escapeHtml(option.label)}</option>`).join("")}
      </select>
    </article>`).join("");
  document.querySelectorAll("[data-step]").forEach((control) => {
    control.addEventListener("change", (event) => {
      selection[event.target.dataset.step] = event.target.value;
      renderControls();
      renderResult();
    });
  });
}

function renderResult() {
  const result = evaluateFundamentals(selection);
  const isReady = result.decision === "proceed-to-review";
  const holdList = result.holds.length
    ? `<ul>${result.holds.map((check) => `<li><strong>${escapeHtml(check.title)}:</strong> ${escapeHtml(check.evidence)}</li>`).join("")}</ul>`
    : "<p>No teaching-fixture evidence gap is active. The next step is still human review.</p>";
  byId("fundamentals-result").innerHTML = `
    <section class="decision-record-summary ${isReady ? "decision-ready" : "decision-hold"}">
      <p class="eyebrow">${isReady ? "Bounded outcome" : "Evidence gap"}</p>
      <div class="decision-record-heading">
        <h3>${isReady ? "Proceed to human release review" : "Hold the decision"}</h3>
        <p>${result.readyCount} of ${result.total} checks are ready. ${isReady ? "The synthetic path is complete enough to discuss with a reviewer; it is not an automatic approval." : "At least one required condition is not strong enough to support the replacement decision."}</p>
      </div>
    </section>
    <ol class="decision-record-checks">
      ${result.checks.map((check) => `<li class="decision-record-check ${check.status === "ready" ? "check-ready" : "check-hold"}"><span class="decision-record-number">${check.number}</span><div><strong>${escapeHtml(check.title)}</strong><p>${escapeHtml(check.evidence)}</p></div><small>${check.status === "ready" ? "Ready" : "Hold"}</small></li>`).join("")}
    </ol>
    <div class="fundamentals-interpretation"><h3>What changed?</h3>${holdList}<p><strong>Limit:</strong> The result is deterministic because the conditions are synthetic. A real evaluation still needs representative data, domain review, privacy and security controls, and a release decision record.</p></div>`;
}

byId("reset-fundamentals").addEventListener("click", () => {
  selection = { ...defaultFundamentalsScenario };
  renderControls();
  renderResult();
});

renderControls();
renderResult();
