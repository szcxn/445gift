const assert = require('node:assert/strict');
const { createHash } = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const test = require('node:test');

const root = path.resolve(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const page = vm.createContext({ window: {} });
const json = value => JSON.stringify(value);
for (const [, script] of html.matchAll(/<script src="([^"?]+)/g)) {
  vm.runInContext(fs.readFileSync(path.join(root, script), 'utf8'), page, { filename: script });
}
for (const name of [
  'deduplicateQuestions', 'questionsFor', 'questionsForAssessment', 'questionsForBatch', 'lectureTitlesForQuestion',
  'isQuestionAvailableInLecture', 'sourceAnswers', 'isMissingSourceOption', 'gradingAnswersForQuestion', 'resumeNavigation'
]) {
  const start = html.indexOf(`    function ${name}(`);
  vm.runInContext(html.slice(start, html.indexOf('\n    }\n', start) + 6), page, { filename: name });
}
const start = html.indexOf('    const QUESTION_BANK =');
const declaration = html.slice(start, html.indexOf('\n\n', start)).replace('const QUESTION_BANK', 'window.bank');
vm.runInContext(declaration, page);
const bank = page.window.bank;
const byId = new Map(bank.map(question => [question.id, question]));
page.QUESTION_BANK = bank;
const get = id => byId.get(id);
const assigned = id => Array.from(page.lectureTitlesForQuestion(get(id), 'surgery'));
const catalog = page.window.GIFT445_SURGERY_COURSE_CATALOG;
const titleSet = assessment => new Set(catalog.filter(group => group.assessment === assessment).flatMap(group => group.lectures));

test('Surgery uses the checked lecture and tutorial rows as the Midterm boundary', () => {
  const mid = titleSet('Midterm');
  const final = titleSet('Final');
  assert.equal(mid.size, 27);
  assert.equal(final.size, 20);
  assert.equal([...mid].filter(title => title.startsWith('Tutorial:')).length, 5);
  assert.equal([...final].some(title => mid.has(title)), false);

  const midQuestions = page.questionsForAssessment('surgery', 'Midterm');
  const finalQuestions = page.questionsForAssessment('surgery', 'Final');
  assert.equal(midQuestions.length + finalQuestions.length, page.questionsFor('surgery').length);
  assert.ok(midQuestions.every(q => q.surgeryLectures.length && q.surgeryLectures.every(title => mid.has(title))));
  assert.ok(finalQuestions.every(q => q.surgeryLectures.every(title => final.has(title))));

  assert.deepEqual(assigned('surgery-midterm-q0003'), ['Shock & Metabolic Response to Injury']);
  assert.deepEqual(assigned('surgery-midterm-q0452'), ['Common Surgical Diseases of the Liver']);
  assert.deepEqual(assigned('surgery-midterm-q0441'), ['Common Pancreatic Disease']);
  assert.deepEqual(assigned('surgery-midterm-q0031'), ['Surgical Infections and Antibiotics']);
  assert.deepEqual(assigned('surgery-midterm-q0624'), ['Common Breast Diseases']);
  assert.deepEqual(assigned('surgery-midterm-q0369'), ['Pediatric Inguinoscrotal Conditions and Acute Scrotum']);
  assert.deepEqual(assigned('surgery-midterm-q0128'), ['Tutorial: Traumatic Brain Injury']);
  assert.deepEqual(assigned('surgery-midterm-q0342'), []);
  assert.deepEqual(assigned('surgery-midterm-q0472'), []);
  assert.ok(midQuestions.some(q => q.id === 'batch-surgery-final-431-q38-s427' && q.surgeryExtraPractice));
});

test('the new course grouping preserves every original batch entry and its source key', () => {
  let sourceCount = 0;
  for (const [label, orderedIds] of Object.entries(page.window.GIFT445_ORIGINAL_BATCH_INDEX.surgery)) {
    const [assessment, batch] = label.split('|');
    const questions = page.questionsForBatch('surgery', assessment, batch);
    assert.equal(json(questions.map(q => q.id)), json(orderedIds), label);
    sourceCount += orderedIds.length;
  }
  assert.equal(sourceCount, 1326);

  const scope = page.window.GIFT445_APPLY_SURGERY_COURSE_SCOPE;
  const refs = page.window.GIFT445_UPDATE_SURGERY_REFERENCES;
  page.window.GIFT445_APPLY_SURGERY_COURSE_SCOPE = undefined;
  page.window.GIFT445_UPDATE_SURGERY_REFERENCES = undefined;
  try {
    vm.runInContext(declaration, page);
    for (const [index, q] of bank.entries()) {
      const previous = page.window.bank[index];
      if (q.subjectId !== 'surgery') {
        assert.equal(json(q), json(previous), q.id);
        continue;
      }
      for (const field of ['id', 'assessment', 'lecture', 'stem', 'options', 'sourceLocations', 'sourceAnswer', 'images', 'sourceTables']) {
        assert.equal(json(q[field]), json(previous[field]), `${q.id} ${field}`);
      }
      const review = q.midterm444Review || q.surgeryReview;
      const before = previous.midterm444Review || previous.surgeryReview;
      if (['surgery-midterm-q0477', 'batch-surgery-midterm-433-q36-s517'].includes(q.id)) {
        assert.match(review.explanation, /3 \+ 2 \+ 2 \+ 1 \+ 2 = 10/);
        assert.match(review.explanation, /Team 445 table gives 11/);
        assert.equal(review.evidence.relation, 'related');
        assert.ok(review.references.some(link => /clinicalinfo\.hiv\.gov/.test(link.url)));
      } else {
        assert.equal(review.explanation, before.explanation, q.id);
      }
      assert.equal(json(page.gradingAnswersForQuestion(q)), json(page.gradingAnswersForQuestion(previous)), q.id);
      if (q.surgeryPracticeAssessment === 'Final') assert.equal(json(review), json(before), q.id);
    }
  } finally {
    page.window.GIFT445_APPLY_SURGERY_COURSE_SCOPE = scope;
    page.window.GIFT445_UPDATE_SURGERY_REFERENCES = refs;
  }
});

test('Midterm references include the matching source page and an authentic local image', () => {
  const hernia = get('surgery-midterm-q0343').surgeryReview.evidence;
  assert.equal(hernia.cohortLabel, 'Team 445');
  assert.match(hernia.title, /Hernia/i);
  assert.match(hernia.quoteParts.join(' '), /inferior epigastric vessels/i);
  assert.match(hernia.url, /#page=4$/);
  const nutrition = get('batch-surgery-final-431-q38-s427').surgeryReview.evidence;
  assert.equal(nutrition.cohortLabel, 'Team 445');
  assert.match(nutrition.quote, /maintains gut integrity/i);
  const images = new Map();
  for (const question of bank.filter(q => q.subjectId === 'surgery' && q.surgeryPracticeAssessment === 'Midterm')) {
    const review = question.midterm444Review || question.surgeryReview;
    for (const passage of [review.evidence].flat().filter(Boolean)) {
      if (!passage.image) continue;
      if (!images.has(passage.image)) {
        images.set(passage.image, createHash('sha256').update(fs.readFileSync(path.join(root, passage.image))).digest('hex'));
      }
      if (passage.imageSha256) assert.equal(passage.imageSha256, images.get(passage.image), question.id);
    }
  }
});

test('resuming a saved legacy lecture or assessment takes the student to the current route', () => {
  page.questionById = byId;
  const calls = [];
  page.openLecture = (...args) => calls.push(args);
  page.openCollection = (...args) => calls.push(args);
  page.appState = {
    navigation: { subjectId: 'surgery', mode: 'lecture', lecture: 'Upper Abdominal Pain' },
    quiz: { questionIds: ['surgery-midterm-q0452'], currentIndex: 0 }
  };
  page.resumeNavigation();
  assert.deepEqual(calls.pop(), ['surgery', null, 'Common Surgical Diseases of the Liver', true]);

  page.appState.navigation = { subjectId: 'surgery', mode: 'assessment', assessment: 'Midterm' };
  page.appState.quiz.questionIds = ['surgery-midterm-q0128'];
  page.resumeNavigation();
  assert.deepEqual(calls.pop(), ['surgery', 'assessment', 'Final', null, true]);
});
