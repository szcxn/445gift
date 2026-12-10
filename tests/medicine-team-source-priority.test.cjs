const assert = require("node:assert/strict");
const crypto = require("node:crypto");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");
const vm = require("node:vm");

const root = path.resolve(__dirname, "..");
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
const context = vm.createContext({
  window: {}, SUBJECTS: [{id: "medicine", name: "Medicine"}],
  appState: {navigation: {}, quiz: {answers: {}}}
});
for (const [, script] of html.matchAll(/<script src="([^"?]+)/g)) {
  vm.runInContext(fs.readFileSync(path.join(root, script), "utf8"), context, {filename: script});
}
for (const name of [
  "deduplicateQuestions", "newestQuestionBatch", "sourceAnswers", "batchDisplayName",
  "gradingAnswersForQuestion", "renderQuestion", "isMissingSourceOption", "renderMedicineExplanation",
  "renderMedicine445Source", "renderSourceTables", "renderReferenceDetails", "renderLectureEvidence",
  "renderInformaticsFinalExplanation", "escapeHtml"
]) {
  const start = html.indexOf("    function " + name + "(");
  assert.notEqual(start, -1, name);
  vm.runInContext(html.slice(start, html.indexOf("\n    }\n", start) + 6), context);
}
const start = html.indexOf("    const QUESTION_BANK =");
const bank = vm.runInContext(html.slice(start, html.indexOf("\n\n", start)) + "\nQUESTION_BANK", context);
const rows = bank.filter(q => q.subjectId === "medicine");
const select = context.window.GIFT445_PREFERRED_MEDICINE_SOURCE;
const render = q => context.renderQuestion(q, 0, 1, q.options[0]?.id || "__reviewed__");

test("Team 445 is preferred for an applicable passage and competing references are ranked by their support", () => {
  const source = (cohortLabel, relation) => ({cohortLabel, relation, url: "https://example.com/course", page: 1});
  const older = source("Team 444", "direct");
  const teamContext = source("Team 445", "related");
  const team = source("Team 445", "direct");
  const lecturer = source("MED445 lecturer slides", "direct");
  const pick = (...existing) => select("test", existing);
  assert.equal(pick(older, lecturer, team), team);
  assert.equal(pick(older, lecturer, teamContext), lecturer);
  assert.equal(pick(older, teamContext), teamContext);
  assert.equal(pick(older, {...team, verified: false}), older);
  assert.equal(pick(older), older);
  assert.equal(pick(), null);
});

test("new references open the exact pages in both question views and preserve answers and explanations", () => {
  const cached = new Map();
  const originalRender = q => {
    context.window.GIFT445_PREFERRED_MEDICINE_SOURCE = undefined;
    try {return render(q);} finally {context.window.GIFT445_PREFERRED_MEDICINE_SOURCE = select;}
  };
  let covered = 0;
  let intake = 0;
  for (const row of rows) {
    const replacement = select(row.id, []);
    if (!replacement) continue;
    covered++;
    if (row.midterm444Review) intake++;
    const prior = originalRender(row);
    const next = render(row);
    for (const pattern of [
      /<p class="answer-summary">.+?<\/p>/gs,
      /<p class="medicine-explanation".+?<\/p>/gs,
      /<p class="source-note">Not scored:.+?<\/p>/gs
    ]) assert.deepEqual(next.match(pattern), prior.match(pattern), row.id);
    assert.ok(next.includes(replacement.image), row.id);
    assert.ok(next.includes(replacement.url), row.id);
    assert.ok(next.includes("PDF page " + replacement.page), row.id);
    assert.ok(next.includes(context.escapeHtml(replacement.cohortLabel)), row.id);
    for (const quote of replacement.quoteParts) assert.ok(next.includes(context.escapeHtml(quote)), row.id);
    if (!cached.has(replacement.image)) {
      const bytes = fs.readFileSync(path.join(root, replacement.image));
      assert.equal(bytes.subarray(8, 12).toString(), "WEBP");
      cached.set(replacement.image, crypto.createHash("sha256").update(bytes).digest("hex"));
    }
    assert.equal(replacement.imageSha256, cached.get(replacement.image), row.id);
  }
  assert.ok(covered >= 300);
  assert.ok(intake > 0);
  assert.ok(cached.size >= 40);
  const fallback = rows.find(q => q.id === "medicine-final-443-infectious-diseases-q023");
  assert.match(render(fallback), /Team 444 · PDF page 26/);
});
