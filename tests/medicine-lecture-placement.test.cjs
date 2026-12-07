const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");
const vm = require("node:vm");

const root = path.resolve(__dirname, "..");
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
const context = vm.createContext({window: {}, appState: {quiz: {questionIds: [], currentIndex: 0}}});
for (const [, script] of html.matchAll(/<script src="([^"?]+)/g)) {
  vm.runInContext(fs.readFileSync(path.join(root, script), "utf8"), context, {filename: script});
}
for (const name of [
  "deduplicateQuestions", "questionsFor", "questionsForBatch", "isQuestionAvailableInLecture",
  "lectureTitlesForQuestion", "lectureDisplayName", "openLecture", "openQuestionSet",
  "newestQuestionBatch", "orderQuestionsNewestFirst"
]) {
  const start = html.indexOf("    function " + name + "(");
  assert.notEqual(start, -1, name);
  vm.runInContext(html.slice(start, html.indexOf("\n    }\n", start) + 6), context);
}
for (const fn of ["captureAnalytics", "quizAnalyticsProperties", "persistState", "renderResumePanel", "renderQuestionSetView"]) {
  context[fn] = () => {};
}
const start = html.indexOf("    const QUESTION_BANK =");
const bank = vm.runInContext(html.slice(start, html.indexOf("\n\n", start)) + "\nQUESTION_BANK", context);
const byId = new Map(bank.map(q => [q.id, q]));
const catalog = context.window.GIFT445_MEDICINE_CATALOG;
const cards = context.questionsFor("medicine");
const indexed = context.window.GIFT445_ORIGINAL_BATCH_INDEX.medicine;

test("all Medicine lecture routes match the MED445 course sequence and open the intended questions newest first", () => {
  const totals = {};
  const offered = new Set();
  for (const group of catalog) {
    totals[group.assessment] = (totals[group.assessment] || 0) + group.lectures.length;
    for (const [index, lecture] of group.lectures.entries()) {
      const matched = cards.filter(q => q.cycle === group.block && q.lecture === lecture && q.medicineLectureEligible);
      assert.ok(matched.length, lecture);
      context.openLecture("medicine", group.block, lecture);
      const ids = Array.from(context.appState.quiz.questionIds);
      assert.deepEqual(ids.slice().sort(), Array.from(matched, q => q.id).sort(), lecture);
      let previousBatch = Infinity;
      for (const id of ids) {
        assert.ok(!offered.has(id), id);
        offered.add(id);
        const q = byId.get(id);
        assert.equal(q.lectureOrder, index + 1, id);
        assert.equal(q.medicineLectureTerm, group.assessment, id);
        const batch = context.newestQuestionBatch(q);
        assert.ok(batch <= previousBatch, id);
        previousBatch = batch;
      }
    }
  }
  assert.deepEqual(totals, {Midterm: 27, Final: 34});
  assert.equal(offered.size, cards.filter(q => q.medicineLectureEligible).length);
  assert.equal(offered.size, 1488);
  assert.deepEqual(Array.from(catalog.find(g => g.block === "Nephrology").lectures).slice(3, 5), ["Potassium and Calcium Disorders", "Acute Kidney Injury"]);
  assert.equal(catalog.find(g => g.block === "Gastroenterology").lectures[0], "Liver Cirrhosis and Complications");
  assert.ok(catalog.find(g => g.block === "Rheumatology").lectures.includes("Osteoarthritis / Gout"));
});

test("lecture placements preserve separate Gift forms and every original exam in its original order", () => {
  for (const [key, ids] of Object.entries(indexed)) {
    const [exam, batch] = key.split("|");
    assert.deepEqual(Array.from(context.questionsForBatch("medicine", exam, batch), q => q.id), Array.from(ids), key);
  }
  assert.equal(Object.keys(indexed).length, 28);
  assert.equal(Object.values(indexed).flat().length, 1553);
  assert.ok(indexed["Midterm|444-resit"].every(id => cards.some(q => q.id === id && q.medicineLectureEligible)));
  assert.equal(byId.get("medicine-final-441-mixed-medicine-q015").lecture, "Diabetes Mellitus Type 2");
  assert.equal(byId.get("medicine-midterm-431-nephrology-q039").cycle, "Nephrology");
  assert.equal(byId.get("medicine-midterm-431-nephrology-q039").medicineLectureEligible, false);
  assert.equal(byId.get("medicine-final-441-mixed-medicine-q069").cycle, "Rheumatology");
  assert.equal(byId.get("medicine-midterm-437-git-hepatobiliary-q030").lecture, "Chronic Diarrhea Including Celiac Disease");
  assert.equal(byId.get("medicine-final-443-infectious-diseases-q024").lecture, "Malaria and Travel Medicine");
  const distinct = cards.filter(q => q.lecture === "Abdominal Pain Including IBS");
  assert.ok(distinct.some(q => q.id === "medicine-midterm-444-gift-q26"));
});

test("every original Medicine occurrence linked to a lecture is represented exactly once in practice", () => {
  const locationKey = loc => [loc.assessment, loc.batchRoute || loc.batch, loc.questionNumber].join("|");
  const represented = new Map();
  for (const card of cards.filter(q => q.medicineLectureEligible)) {
    for (const location of card.sourceLocations) {
      const key = locationKey(location);
      assert.ok(!represented.has(key), key + " appears on two study cards");
      represented.set(key, card.lecture);
    }
  }
  const expected = new Map();
  for (const id of Object.values(indexed).flat()) {
    const original = byId.get(id);
    const key = locationKey(original.sourceLocations[0]);
    if (original.medicineLectureEligible) expected.set(key, original.lecture);
    else assert.ok(!represented.has(key), id);
  }
  assert.deepEqual(represented, expected);
  assert.equal(represented.size, 1512);
});
