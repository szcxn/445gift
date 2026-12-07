const assert = require('node:assert/strict');
const crypto = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const test = require('node:test');

const root = path.resolve(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const context = vm.createContext({ window: {} });
const sourcePdf = 'question-media/medicine/midterm-resit-444/source.pdf';
const plain = value => JSON.parse(JSON.stringify(value));
const sha256 = bytes => crypto.createHash('sha256').update(bytes).digest('hex');

for (const [, script] of html.matchAll(/<script src="([^"?]+)/g)) {
  vm.runInContext(fs.readFileSync(path.join(root, script), 'utf8'), context, { filename: script });
}
for (const name of [
  'deduplicateQuestions', 'questionsForBatch', 'batchDisplayName', 'batchCountLabel',
  'questionCountLabel', 'questionsFor', 'gradingAnswersForQuestion', 'renderSourceTables', 'escapeHtml'
]) {
  const start = html.indexOf(`    function ${name}(`);
  vm.runInContext(html.slice(start, html.indexOf('\n    }\n', start) + 6), context, { filename: name });
}
const start = html.indexOf('    const QUESTION_BANK =');
vm.runInContext(html.slice(start, html.indexOf('\n\n', start)), context);
const resit = context.questionsForBatch('medicine', 'Midterm', '444-resit');

test('Medicine exposes the complete resit paper as its own ordered batch', () => {
  assert.equal(context.batchDisplayName('medicine', '444-resit', 'Midterm'), 'Batch 444 Midterm Resit');
  assert.equal(context.batchCountLabel('medicine', 'Midterm', '444-resit'), '60 questions · Original batch');
  assert.equal(context.questionsForBatch('medicine', 'Midterm', '444').length, 33);
  assert.equal(context.questionsForBatch('medicine', 'Final', '444-resit').length, 0);
  assert.deepEqual(Array.from(context.questionsFor('medicine').filter(q => q.id.startsWith('medicine-midterm-resit-444-')), q => q.id), Array.from(resit, q => q.id));
  assert.ok(resit.every(q => q.medicineLectureEligible && q.medicineLectureTerm === 'Midterm'));
  assert.deepEqual(Array.from(resit, q => q.sourceLocations[0].questionNumber), Array.from({ length: 60 }, (_, index) => index + 1));
  assert.deepEqual(Object.fromEntries([...new Set(resit.map(q => q.cycle))]
    .map(cycle => [cycle, resit.filter(q => q.cycle === cycle).length])),
  { Cardiology: 14, Pulmonology: 15, Nephrology: 16, Gastroenterology: 15 });
  assert.match(html, /إضافة أسئلة اختبار إعادة الميد لمادة الباطنة لدفعة ٤٤٤/);
});

test('Resit scoring retains the printed key and references without penalizing ambiguous items', () => {
  assert.equal(resit.map(q => q.sourceAnswer).join(''), 'DDCBDDABBDBBACCCCDBBCBDBCBDDADACBCACBABCBDBCCDACDDCCDCDABBAB');
  assert.equal(sha256(fs.readFileSync(path.join(root, sourcePdf))), '37eec058710d7cd5b0b7c82091f406cdade852b61ff1c89a4b903171e56674d0');
  assert.deepEqual(Array.from(resit.filter(q => !context.gradingAnswersForQuestion(q).length),
    q => q.sourceLocations[0].questionNumber), [15, 41, 45, 51]);
  for (const q of resit) {
    assert.equal(q.options.map(option => option.id).join(''), 'ABCD', q.id);
    assert.ok(q.options.every(option => option.text.trim()), q.id);
    assert.ok(q.medicineReview.explanation.length > 100, q.id);
    assert.equal(q.giftPdf.url, `${sourcePdf}#page=${q.giftPdf.page}`, q.id);
    const grading = context.gradingAnswersForQuestion(q);
    if (grading.length) assert.deepEqual(plain(grading), [q.sourceAnswer], q.id);
    else assert.ok(q.giftReview.ungradedReason, q.id);
    const reference = q.medicineReview.evidence;
    if (reference) {
      assert.equal(reference.verifiedCohort, 'MED445', q.id);
      assert.equal(sha256(fs.readFileSync(path.join(root, reference.image))), reference.imageSha256, q.id);
    } else {
      assert.equal(q.sourceLocations[0].questionNumber, 10);
      assert.ok(q.medicineReview.references.length);
    }
  }
});

test('Original lab values remain in readable tables, including source inconsistencies', () => {
  assert.deepEqual(Array.from(resit.filter(q => q.sourceTables), q => q.sourceLocations[0].questionNumber),
    [20, 30, 33, 34, 36, 37, 38, 39, 40, 41, 45, 52, 53]);
  assert.match(context.renderSourceTables(resit[19]), /10 mg\\dl/);
  assert.match(context.renderSourceTables(resit[29]), /350 mg\/g \(was 100 mg\/g a year ago\)/);
  assert.equal((context.renderSourceTables(resit[44]).match(/31 mmHg/g) || []).length, 2);
  assert.match(context.renderSourceTables(resit[52]), /60 mg\/dL/);
  assert.match(resit[51].sourceTablePrompt, /US abdomen showed no dilated bile ducts/);
});
