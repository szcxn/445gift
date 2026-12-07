const assert = require("node:assert/strict");
const { createHash } = require("node:crypto");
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
for (const name of ["deduplicateQuestions", "sourceAnswers", "gradingAnswersForQuestion",
  "isMissingSourceOption", "escapeHtml", "renderMedicine445Source", "renderReferenceDetails", "renderMedicineExplanation"]) {
  const start = html.indexOf(`    function ${name}(`);
  assert.notEqual(start, -1, name);
  vm.runInContext(html.slice(start, html.indexOf("\n    }\n", start) + 6), context);
}
const sha256 = bytes => createHash("sha256").update(bytes).digest("hex");
const plain = value => JSON.parse(JSON.stringify(value));
const apply = context.window.GIFT445_REVIEW_MEDICINE_FINAL_SOURCES;
const start = html.indexOf("    const QUESTION_BANK =");
const loadBank = () => vm.runInContext(html.slice(start, html.indexOf("\n\n", start))
  .replace("const QUESTION_BANK", "window.bank") + "\nwindow.bank", context);
context.window.GIFT445_REVIEW_MEDICINE_FINAL_SOURCES = undefined;
const before = new Map(loadBank().map(q => [q.id, q]));
context.window.GIFT445_REVIEW_MEDICINE_FINAL_SOURCES = apply;
const after = loadBank();
const covered = after.filter(q => q.medicineReview?.evidence?.image?.startsWith("lecture-media/medicine-final-444/"));

test("new Final sources preserve originals, explanations, clinical references, and grading", () => {
  assert.deepEqual(Array.from(after, q => q.id), Array.from(before.keys()));
  assert.ok(covered.length > 600);
  for (const q of covered) {
    const old = before.get(q.id);
    assert.equal(q.subjectId, "medicine", q.id);
    for (const key of ["assessment", "sourceLocations", "stem", "options", "sourceAnswer", "sourceAnswerNote", "giftReview"]) {
      assert.deepEqual(q[key], old[key], q.id + ": " + key);
    }
    for (const key of ["explanation", "objection", "confidence", "answers"]) {
      assert.deepEqual(q.medicineReview[key], old.medicineReview[key], q.id + ": " + key);
    }
    for (const ref of old.medicineReview.references || []) {
      assert.ok(q.medicineReview.references.some(r => r.title === ref.title && r.url === ref.url), q.id);
    }
    assert.equal(apply([q])[0], q, "Applying references twice should preserve " + q.id);
    const currentYear = { verifiedCohort: "MED445", title: "Current course", page: 1 };
    const preferred = { ...old, medicineReview: { ...old.medicineReview, evidence: currentYear } };
    assert.equal(apply([preferred])[0], preferred, "Existing course evidence takes precedence");
  }
});

test("all course page images and quoted passages retain their verified identities", () => {
  const sourceDirectory = process.env.GIFT_MEDICINE_SOURCE_DIR;
  const sourceTexts = new Map();
  const seenImages = new Set();
  const catalog = [];
  for (const q of covered) {
    const e = q.medicineReview.evidence;
    assert.equal(e.verifiedCohort, "MED444");
    assert.ok(e.page > 0 && e.page <= e.sourcePageCount);
    assert.ok(["slide", "page"].includes(e.unit));
    if (e.unit === "slide") {
      assert.ok(e.url.startsWith("https://docs.google.com/presentation/d/" + e.sourceId + "/"));
      assert.match(e.renderSourceSha256, /^[a-f0-9]{64}$/);
    } else {
      assert.equal(e.url, "https://drive.google.com/file/d/" + e.sourceId + "/view#page=" + e.page);
    }
    assert.deepEqual(plain(e.quoteParts), [e.quote]);
    assert.match(e.sourceSha256, /^[a-f0-9]{64}$/);
    assert.equal(e.image, "lecture-media/medicine-final-444/" + e.sourceId + "-" + String(e.page).padStart(3, "0") + ".webp");
    catalog.push([q.id, e.sourceId, e.page, e.quote, e.relation, e.sourceSummary || ""]);
    if (!seenImages.has(e.image)) {
      const file = fs.readFileSync(path.join(root, e.image));
      assert.equal(sha256(file), e.imageSha256, e.image);
      assert.equal(file.toString("ascii", 0, 4), "RIFF");
      assert.equal(file.readUInt32LE(4) + 8, file.length);
      assert.equal(file.toString("ascii", 8, 16), "WEBPVP8 ");
      assert.deepEqual([file.readUInt16LE(26) & 0x3fff, file.readUInt16LE(28) & 0x3fff], plain(e.imageDimensions));
      seenImages.add(e.image);
    }
    if (sourceDirectory) {
      if (!sourceTexts.has(e.sourceId)) {
        const pdfHash = sha256(fs.readFileSync(path.join(sourceDirectory, e.sourceId + ".pdf")));
        if (e.unit === "slide") {
          assert.equal(pdfHash, e.renderSourceSha256);
          assert.equal(sha256(fs.readFileSync(path.join(sourceDirectory, e.sourceId + ".pptx"))), e.sourceSha256);
        } else {
          assert.equal(pdfHash, e.sourceSha256);
        }
        const pages = JSON.parse(fs.readFileSync(path.join(sourceDirectory, e.sourceId + ".json"), "utf8"));
        assert.equal(pages.length, e.sourcePageCount);
        sourceTexts.set(e.sourceId, pages.map(text => text.replace(/\s+/gu, " ").trim()));
      }
      assert.ok(sourceTexts.get(e.sourceId)[e.page - 1].includes(e.quote), q.id + ": exact page passage");
    }
  }
  catalog.sort((a, b) => a[0] < b[0] ? -1 : 1);
  assert.equal(sha256(JSON.stringify(catalog)), "47488de135b7183437fcd5b5c8680b708b25d3b4239d041c9afbe59a024b8d21");
});

test("the student sees the numbered slide under the correct cohort or lecturer label", () => {
  const cases = [
    ["medicine-final-443-endocrinology-q037", "Team 444", 26, "Ionizing radiation in childhood or adolescence"],
    ["medicine-final-432-endocrinology-q025", "MED444 Drive · Lecturer slides", 60, "Stepped approach to obesity treatment"],
    ["medicine-final-434-rheumatology-q003", "Team 444", 19, "associated with dermatomyositis"]
  ];
  for (const [id, cohortLabel, page, excerpt] of cases) {
    const q = covered.find(item => item.id === id);
    const evidence = q.medicineReview.evidence;
    assert.equal(evidence.page, page);
    assert.equal(evidence.cohortLabel, cohortLabel);
    assert.ok(evidence.quote.includes(excerpt));
    const feedback = context.renderMedicineExplanation(q);
    assert.ok(feedback.includes(cohortLabel + " · PDF page " + page), id);
    assert.ok(feedback.includes('src="' + evidence.image + '"'), id);
    assert.ok(feedback.includes('href="' + evidence.url + '"'), id);
  }
  const related = covered.find(q => q.id === "medicine-midterm-435-pulmonary-q016");
  assert.equal(related.assessment, "Midterm");
  assert.equal(related.medicineReview.evidence.relation, "related");
  assert.ok(context.renderMedicineExplanation(related).includes("Related slide"));
});
