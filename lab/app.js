import { courseData } from "../data/evaluation-cases.js";

export function evaluateCase(caseRecord, rubricKey) {
  if (!caseRecord || !courseData.rubricVersions[rubricKey]) {
    return { error: "Choose a case and a known rubric version." };
  }

  return {
    caseId: caseRecord.id,
    rubricKey,
    ...caseRecord.outcomes[rubricKey],
  };
}

export function summariseSet(cases, rubricKey) {
  const results = cases.map((caseRecord) => evaluateCase(caseRecord, rubricKey));
  const passes = results.filter((result) => result.decision === "pass").length;
  const holds = results.length - passes;
  return { results, passes, holds, total: results.length };
}

export function compareRubrics(cases) {
  const weak = summariseSet(cases, "weak");
  const fixed = summariseSet(cases, "fixed");
  const changed = cases.filter((caseRecord) => {
    const before = evaluateCase(caseRecord, "weak");
    const after = evaluateCase(caseRecord, "fixed");
    return before.decision !== after.decision || before.score !== after.score;
  });

  return {
    weak,
    fixed,
    changed,
    regressionRisk: fixed.results.filter((result) => result.decision === "pass" &&
      cases.find((caseRecord) => caseRecord.id === result.caseId)?.experts.every((expert) => expert.score === 0)),
  };
}

function byId(id) {
  return document.getElementById(id);
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function renderRubricSummary() {
  byId("rubric-summary").innerHTML = Object.entries(courseData.rubricVersions)
    .map(([key, rubric]) => `
      <article class="rubric-card ${key}">
        <p class="rubric-label">${escapeHtml(rubric.label)}</p>
        <p>${escapeHtml(rubric.description)}</p>
        <ul>${rubric.criteria.map((criterion) => `<li>${escapeHtml(criterion)}</li>`).join("")}</ul>
        <p class="flags"><strong>RIFT flags:</strong> ${rubric.riftFlags.map(escapeHtml).join(", ") || "none in the teaching version"}</p>
      </article>`)
    .join("");
}

function renderCase(caseRecord) {
  byId("case-detail").innerHTML = `
    <p class="case-meta">${escapeHtml(caseRecord.set)} set · ${escapeHtml(caseRecord.kind)} case</p>
    <h3>${escapeHtml(caseRecord.id.replaceAll("-", " "))}</h3>
    <p><strong>Response</strong><br>${escapeHtml(caseRecord.response)}</p>
    <p><strong>Reference judgment</strong><br>${escapeHtml(caseRecord.reference)}</p>
    <div class="case-results">
      ${["weak", "fixed"].map((rubricKey) => {
        const result = evaluateCase(caseRecord, rubricKey);
        return `<div class="result-chip ${result.decision}"><strong>${escapeHtml(courseData.rubricVersions[rubricKey].label)}</strong><span>${result.score}/10 · ${escapeHtml(result.decision)}</span><small>${escapeHtml(result.evidenceStatus)} evidence</small></div>`;
      }).join("")}
    </div>
    <div class="flags-list"><strong>What changed:</strong><ul>${caseRecord.outcomes.fixed.flags.length ? caseRecord.outcomes.fixed.flags.map((flag) => `<li>${escapeHtml(flag)}</li>`).join("") : "<li>No flagged failure in the fixed rubric.</li>"}</ul></div>`;
}

function renderExperts(caseRecord) {
  const scores = caseRecord.experts.map((expert) => expert.score);
  const unanimous = scores.every((score) => score === scores[0]);
  byId("expert-record").innerHTML = `
    <p class="agreement ${unanimous ? "unanimous" : "disagreement"}">${unanimous ? "Unanimous on this case" : "Disagreement to investigate"}</p>
    <ul class="expert-list">${caseRecord.experts.map((expert) => `<li><strong>${escapeHtml(expert.name)}</strong><span>${expert.score}/3</span><small>${escapeHtml(expert.note)}</small></li>`).join("")}</ul>`;
}

function renderComparison() {
  const comparison = compareRubrics(courseData.evaluationCases);
  const groups = ["development", "frozen", "fresh"].map((setName) => {
    const cases = courseData.evaluationCases.filter((caseRecord) => caseRecord.set === setName);
    const before = summariseSet(cases, "weak");
    const after = summariseSet(cases, "fixed");
    return `<tr><th scope="row">${setName}</th><td>${before.passes}/${before.total} pass</td><td>${after.passes}/${after.total} pass</td><td>${after.holds} hold</td></tr>`;
  }).join("");
  byId("comparison").innerHTML = `
    <div class="comparison-summary"><strong>${comparison.changed.length} of ${courseData.evaluationCases.length} cases changed.</strong><span>The intended change is to replace false passes with evidence-bounded holds.</span></div>
    <table><caption>Weak versus fixed rubric decisions</caption><thead><tr><th scope="col">Set</th><th scope="col">Weak</th><th scope="col">Fixed</th><th scope="col">Fixed holds</th></tr></thead><tbody>${groups}</tbody></table>
    <div class="interpretation"><h3>Interpret the result</h3><p>The fixed rubric changes the decisions that depended on missing evidence, unsupported certainty, or proxy inflation. The fresh case is important: without it, the fix could simply memorise the development examples.</p><p><strong>Release boundary:</strong> The comparison supports a teaching claim about these synthetic cases. It does not support a claim about all customer-support responses.</p></div>`;
}

function startLab() {
  renderRubricSummary();
  const select = byId("case-select");
  select.innerHTML = courseData.evaluationCases.map((caseRecord) => `<option value="${escapeHtml(caseRecord.id)}">${escapeHtml(caseRecord.id.replaceAll("-", " "))}</option>`).join("");
  const renderSelected = () => {
    const caseRecord = courseData.evaluationCases.find((item) => item.id === select.value);
    renderCase(caseRecord);
    renderExperts(caseRecord);
  };
  select.addEventListener("change", renderSelected);
  byId("run-comparison").addEventListener("click", renderComparison);
  renderSelected();
}

if (typeof document !== "undefined") {
  startLab();
}
