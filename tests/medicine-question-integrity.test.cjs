const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");
const vm = require("node:vm");

const root = path.resolve(__dirname, "..");
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
const context = vm.createContext({ window: {} });
for (const [, script] of html.matchAll(/<script src="([^"?]+)/g)) {
  vm.runInContext(fs.readFileSync(path.join(root, script), "utf8"), context, { filename: script });
}
for (const name of ["deduplicateQuestions", "gradingAnswersForQuestion", "sourceAnswers"]) {
  const start = html.indexOf(`    function ${name}(`);
  assert.notEqual(start, -1, name);
  vm.runInContext(html.slice(start, html.indexOf("\n    }\n", start) + 6), context);
}
const start = html.indexOf("    const QUESTION_BANK =");
const bank = vm.runInContext(html.slice(start, html.indexOf("\n\n", start)) + "\nQUESTION_BANK", context);
const byId = new Map(bank.filter(q => q.subjectId === "medicine").map(q =>
  [q.id, context.window.GIFT445_DISPLAY_REVIEWED_QUESTION(q)]));
const grade = q => Array.from(context.gradingAnswersForQuestion(q));

test("a returning traveler with greater than five percent parasitemia is reviewed as severe malaria in both routes", () => {
  const { GIFT445_ARABIC_EXPLANATIONS, GIFT445_ARABIC_OBJECTIONS } = context.window;
  for (const id of ["medicine-final-431-infectious-diseases-q006", "batch-medicine-final-431-p5611-q6"]) {
    const question = byId.get(id);
    const review = question.medicineReview;
    assert.match(question.stem, />\s*5% parasitemia with ring forms/i);
    assert.equal(question.sourceAnswer, "C");
    assert.match(question.options.find(option => option.id === "C").text, /quinine and doxycycline/i);
    assert.deepEqual(grade(question), []);
    assert.deepEqual(Array.from(review.answers), []);
    assert.match(review.explanation, /more than 5% parasitemia.*severe malaria.*IV artesunate.*full oral/s);
    assert.match(review.objection, /Gift marks C, quinine with doxycycline/);
    assert.match(review.references[0].url, /cdc\.gov\/malaria\//);
    assert.match(question.giftReview.ungradedReason, /treatment is missing/);
    assert.equal(GIFT445_ARABIC_EXPLANATIONS[id].english, review.explanation);
    assert.match(GIFT445_ARABIC_EXPLANATIONS[id].arabic, /٥٪.*الملاريا الشديدة.*الأرتيسونات الوريدي/s);
    assert.match(GIFT445_ARABIC_OBJECTIONS[review.objection], /الكينين مع الدوكسيسيكلين/);
  }
});

test("Medicine lecture and batch views read the lab values from the corresponding case", () => {
  for (const id of ["medicine-midterm-441-git-hepatobiliary-q057", "batch-medicine-midterm-441-p1380-q57"]) {
    const q = byId.get(id);
    assert.match(q.medicineReview.explanation, /ALT 61 U\/L and AST 84 U\/L/);
    assert.match(q.options.find(o => o.id === "A").text, /US Abdomen/i);
    assert.deepEqual(grade(q), ["A"]);
  }
  for (const id of ["medicine-midterm-439-nephrology-q057", "batch-medicine-midterm-439-p2032-q57"]) {
    const q = byId.get(id);
    assert.match(q.medicineReview.explanation, /AST 298 IU\/L and ALT 150 IU\/L/);
    assert.equal(q.options.find(o => o.id === "B").text, "MRCP");
    assert.deepEqual(grade(q), ["B"]);
    const translation = context.window.GIFT445_ARABIC_EXPLANATIONS[id];
    assert.equal(translation.english, q.medicineReview.explanation);
    assert.match(translation.arabic, /298/);
  }
});

test("source letter positions and duplicated answer options are specific to each Gift occurrence", () => {
  for (const id of ["medicine-midterm-443-git-hepatobiliary-q049", "batch-medicine-midterm-443-p448-q49"]) {
    const q = byId.get(id);
    assert.equal(q.sourceAnswer, "D");
    assert.match(q.options.find(o => o.id === "D").text, /irritable bowel syndrome/i);
    assert.deepEqual(grade(q), ["D"]);
  }
  const repeated = byId.get("batch-medicine-midterm-436-p3410-q72");
  const distinct = byId.get("batch-medicine-midterm-435-p3876-q52");
  assert.equal(repeated.sourceAnswer, "B");
  assert.equal(distinct.sourceAnswer, "B");
  assert.deepEqual(grade(repeated), ["B", "D"]);
  assert.deepEqual(grade(distinct), ["B"]);
});

test("preserve the Gift notes and exclude insufficient or conditional cases from scores", () => {
  for (const id of ["medicine-midterm-431-git-hepatobiliary-q054", "batch-medicine-midterm-431-p5384-q54"]) {
    const q = byId.get(id);
    assert.match(q.sourceAnswerNote, /B\?/);
    assert.equal(q.medicineReview.confidence, "unresolved");
    assert.deepEqual(grade(q), []);
  }
  for (const id of ["medicine-midterm-431-cardiology-q006", "batch-medicine-midterm-431-p4998-q6"]) {
    const q = byId.get(id);
    assert.deepEqual(Array.from(q.sourceAnswer), ["A", "D"]);
    assert.deepEqual(grade(q), []);
    assert.match(q.medicineReview.explanation, /immediate bedside test/);
  }
});
