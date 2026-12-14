const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const test = require('node:test');

const root = path.resolve(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const subjectNames = ['Medicine', 'Surgery', 'Community Medicine', 'Informatics', 'Research', 'Radiology'];
const context = vm.createContext({
  window: {},
  appState: { navigation: {}, quiz: { answers: {} } },
  SUBJECTS: subjectNames.map(name => ({ id: name.split(' ')[0].toLowerCase(), name }))
});

for (const [, script] of html.matchAll(/<script src="([^"?]+)/g)) {
  vm.runInContext(fs.readFileSync(path.join(root, script), 'utf8'), context, { filename: script });
}
const window = context.window;
const dictionary = window.GIFT445_ARABIC_UI;
const translations = window.GIFT445_ARABIC_EXPLANATIONS;

test('Arabic explanations are tied to the exact English resit review', () => {
  const questions = window.GIFT445_MEDICINE_RESIT_444_QUESTIONS;
  assert.equal(questions.length, 60);
  for (const question of questions) {
    const entry = translations[question.id];
    assert.equal(entry.english, question.medicineReview.explanation, question.id);
    assert.match(entry.arabic, /\p{Script=Arabic}/u, question.id);
    assert.equal(entry.arabic.replace(/\[\[[^\[\]]+\]\]/g, '').match(/[\[\]]/g)?.length ?? 0, 0, question.id);
    if (question.giftReview.ungradedReason) assert.ok(dictionary.has(question.giftReview.ungradedReason), question.id);
  }
  assert.match(translations['medicine-midterm-resit-444-q38'].arabic, /\[\[138 − \(95 \+ 7\) = 36 mmol\/L\]\]/);
  assert.match(translations['medicine-midterm-resit-444-q51'].arabic, /\[\[9 mg\/dL\]\].*\[\[g\/dL\]\]/);
});

test('English remains the default and original question content opts out of RTL', () => {
  assert.match(html, /<html lang="en" dir="ltr">/);
  assert.match(html, /class="options" lang="en" dir="ltr"/);
  assert.match(html, /class="question-stem[^\n]+lang="en" dir="ltr"/);
  assert.match(html, /data-medical-explanation lang="en" dir="ltr"/);
  for (const subject of subjectNames) {
    assert.equal(dictionary.has(subject), false, subject);
  }
  assert.equal(window.GIFT445_LANGUAGE.text('Previous'), 'Previous');
});

test('Arabic navigation preserves lecture titles and still translates the surrounding labels', () => {
  const title = 'Acid–Base Disorders';
  const heading = { textContent: title, closest: () => null };
  const switcher = { setAttribute() {}, querySelectorAll: () => [], addEventListener() {} };
  const page = { querySelectorAll: selector => selector.includes('.workspace-head h2') ? [heading] : [] };
  const browser = vm.createContext({
    window: {
      GIFT445_ARABIC_UI: dictionary,
      GIFT445_RESEARCH_LECTURE_LABELS: window.GIFT445_RESEARCH_LECTURE_LABELS,
      GIFT445_INFORMATICS_CATALOG: window.GIFT445_INFORMATICS_CATALOG,
      addEventListener() {}
    },
    QUESTION_BANK: [{ lecture: title }],
    document: { documentElement: {}, title: '', getElementById: () => switcher, querySelector: () => page },
    localStorage: { getItem: () => 'ar' },
    MutationObserver: class { observe() {} disconnect() {} }
  });
  vm.runInContext(fs.readFileSync(path.join(root, 'site-language.js'), 'utf8'), browser);
  const { text } = browser.window.GIFT445_LANGUAGE;
  assert.equal(heading.lang, 'en');
  assert.equal(heading.dir, 'ltr');
  for (const lecture of [title, 'Electronic Health Records', 'Measures of Association']) {
    assert.ok(dictionary.has(lecture), lecture);
    assert.equal(text(lecture), lecture);
    assert.equal(text(`${lecture} (2 to practice)`), `\u2066${lecture}\u2069 (2 تحتاج تدريب)`);
  }
  assert.match(text(`Midterm · Batch 443 · ${title}`), /الميد · دفعة 443 · \u2066Acid–Base Disorders\u2069/);
  assert.equal(text('By Lecture'), 'حسب المحاضرة');
});

test('The updates menu announces the interface refresh and retains the four previous entries', () => {
  const updates = html.match(/<aside class="site-updates"[\s\S]*?<\/aside>/)[0];
  const entries = [...updates.matchAll(/<p><strong>([^<]+)<\/strong> ([^<]+)<\/p>/g)];
  assert.deepEqual(entries.map(([, label]) => label), ['أحدث تحديث:', 'تحديث سابق:', 'تحديث سابق:', 'تحديث سابق:', 'تحديث سابق:']);
  assert.match(updates, /id="updates" hidden/);
  assert.match(html, /aria-controls="updates"/);
  assert.equal(entries[0][2], 'تطوير الواجهة.');
  assert.equal(entries[1][2], 'تعديل وترتيب قيفت السيرجري.');
  assert.match(entries[2][2], /إضافة خيار اللغة العربية/);
  assert.match(entries[3][2], /إضافة أسئلة اختبار إعادة الميد/);
  assert.match(entries[4][2], /إضافة دفعة ٤٤٤/);
});

test('Arabic reviews match the displayed explanations across both Medicine and Radiology exams and the translated sets', () => {
  const functions = [
    'deduplicateQuestions', 'renderQuestion', 'escapeHtml', 'sourceAnswers', 'gradingAnswersForQuestion',
    'newestQuestionBatch', 'batchDisplayName', 'renderSourceTables', 'isMissingSourceOption',
    'renderInformaticsFinalExplanation', 'renderMedicineExplanation', 'renderMedicine445Source',
    'renderReferenceDetails', 'renderLectureEvidence', 'questionsFor', 'lectureTitlesForQuestion',
    'isQuestionAvailableInLecture'
  ];
  for (const name of functions) {
    const start = html.indexOf(`    function ${name}(`);
    vm.runInContext(html.slice(start, html.indexOf('\n    }\n', start) + 6), context);
  }
  const bankStart = html.indexOf('    const QUESTION_BANK =');
  const bank = vm.runInContext(html.slice(bankStart, html.indexOf('\n\n', bankStart)) + '\nQUESTION_BANK', context);
  const byId = new Map(bank.map(question => [question.id, question]));
  const decode = value => value.replace(/&(amp|lt|gt|quot|#39);/g, (_, entity) =>
    ({ amp: '&', lt: '<', gt: '>', quot: '"', '#39': "'" })[entity]);
  const displayedReview = question => {
    const card = context.renderQuestion(question, 0, 1, question.options[0]?.id);
    const explanation = card.match(/<p[^>]*data-medical-explanation lang="en" dir="ltr">(?:<strong>[^<]*<\/strong>)?([^<]*)<\/p>/);
    const objection = card.match(/<p data-medical-explanation="objection" lang="en" dir="ltr">([^<]*)<\/p>/);
    return {
      english: explanation && decode(explanation[1].trim()),
      objection: objection && decode(objection[1].trim())
    };
  };
  const byEnglish = new Map();
  for (const [id, entry] of Object.entries(translations)) {
    const question = byId.get(id);
    assert.ok(question, id);
    assert.equal(entry.english, displayedReview(question).english, id);
    assert.match(entry.arabic, /\p{Script=Arabic}/u, id);
    assert.doesNotMatch(entry.arabic.replace(/\[\[[^\[\]]+\]\]/g, ''), /[\[\]]/, id);
    if (byEnglish.has(entry.english)) {
      assert.equal(byEnglish.get(entry.english), entry.arabic, id);
    }
    byEnglish.set(entry.english, entry.arabic);
  }
  const routes = {
    medicine: ['444', '444-resit'],
    surgery: ['444', '444-gift'],
    community: ['444'],
    informatics: ['444', '445'],
    research: ['444'],
    radiology: ['444']
  };
  const ids = Object.entries(routes).flatMap(([subject, batches]) => batches.flatMap(batch =>
    window.GIFT445_ORIGINAL_BATCH_INDEX[subject][`Midterm|${batch}`]));
  assert.equal(ids.length, 411);
  for (const id of ids) {
    assert.ok(translations[id], id);
    const { objection } = displayedReview(byId.get(id));
    if (objection) {
      assert.match(window.GIFT445_ARABIC_OBJECTIONS[objection], /\p{Script=Arabic}/u, id);
    }
  }

  for (const cycle of ['Cardiology', 'Gastroenterology', 'Nephrology']) {
    const lectureQuestions = bank.filter(question => question.subjectId === 'medicine' &&
      question.cycle === cycle && !question.batchOnly &&
      (question.assessment === 'Midterm' || question.medicineMidLecture));
    checkLectureReviews(lectureQuestions, cycle);
  }

  const translatedLectures = {
    community: [
      'Principles of Epidemiology', 'Surveillance and Screening',
      'Natural history of disease and concepts of prevention and control', 'Global demography concepts & population pyramid',
      'Prevention and control of infectious disease pandemics',
      'Adolescent & Child Health', 'Sexual & Reproductive Health', 'Maternal Health',
      'Tutorial: Peripartum health & breastfeeding counseling', 'Disparities in health', 'Determinants of Health',
      'Tutorial: Principles of Epidemiology', 'Tutorial: Screening', 'Seminar: Surveillance',
      'Tutorial: Demography (Rates & Population Pyramid) National Focus'
    ],
    surgery: [
      'Shock & Metabolic Response to Injury', 'Trauma', 'Wound Healing & Management',
      'Surgical Infections and Antibiotics', 'Transfusion of Blood Products', 'I.V. Fluids',
      'Common Surgical Diseases of the Stomach and Duodenum', 'Abdominal & Groin Hernias',
      'Atherosclerotic & Common Arterial Diseases', 'Venous Disorders, Lymphatic Disorders and Compartment Syndrome',
      'Burn', 'Common Neck Swellings', 'Presentation and Approach to Common Thoracic and Lung Diseases',
      'Presentation and Approach to Common Esophageal Disorders', 'Common Breast Diseases'
    ],
    informatics: window.GIFT445_INFORMATICS_CATALOG.flatMap(group => group.lectures)
  };
  const informaticsBank = window.GIFT445_INFORMATICS_BANK;
  const informaticsEntries = informaticsBank.entries(bank);
  for (const [subject, lectures] of Object.entries(translatedLectures)) {
    const questions = context.questionsFor(subject).filter(question => context.isQuestionAvailableInLecture(question, subject));
    for (const lecture of lectures) {
      const matches = subject === 'informatics'
        ? informaticsBank.lectureEntries(informaticsEntries, [lecture], informaticsBank.lectureAssessment(lecture))
        : questions.filter(question => context.lectureTitlesForQuestion(question, subject).includes(lecture));
      checkLectureReviews(matches, lecture);
    }
  }
  for (const subject of ['medicine', 'research', 'radiology', 'surgery', 'community']) {
    checkLectureReviews(bank.filter(question => question.subjectId === subject), `${subject} bank`);
  }
  checkLectureReviews(bank.filter(question => question.subjectId === 'informatics' && displayedReview(question).english),
    'Informatics authored batch explanations');

  const reviewedCvdQuestion = byId.get('community-midterm-442-q011');
  const { objection: correctedCvdNote } = displayedReview(reviewedCvdQuestion);
  assert.match(correctedCvdNote, /mother died at 56, below the lecture’s 65-year threshold/);
  assert.match(window.GIFT445_ARABIC_OBJECTIONS[correctedCvdNote], /56.*65/u);
  assert.match(reviewedCvdQuestion.communityReview.evidence.quote, /women less than 65/);
  const displayedCvdQuestion = window.GIFT445_DISPLAY_REVIEWED_QUESTION(reviewedCvdQuestion);
  assert.equal(displayedCvdQuestion.sourceAnswerNote, 'Answer:D or A');
  assert.equal(displayedCvdQuestion.communityReview.evidence, reviewedCvdQuestion.communityReview.evidence);

  function checkLectureReviews(questions, lecture) {
    assert.ok(questions.length > 0, lecture);
    for (const question of questions) {
      const { english, objection } = displayedReview(question);
      assert.ok(english, question.id);
      assert.ok(byEnglish.has(english), question.id);
      if (objection && (['medicine', 'radiology'].includes(question.subjectId) || ![
        'No supporting passage from MED445 has been verified for this question.',
        'No verified lecture passage is attached to this explanation.'
      ].includes(objection))) {
        assert.match(window.GIFT445_ARABIC_OBJECTIONS[objection], /\p{Script=Arabic}/u, question.id);
      }
    }
  }
});

test('Reference cards and lecture excerpts are marked as original-language content', () => {
  for (const className of ['medicine-source', 'lecture-evidence', 'reference-list']) {
    assert.match(html, new RegExp(`class="${className}" lang="en" dir="ltr" data-reference-content`));
  }
  assert.match(html, /<details class="medicine-slide" lang="en" dir="ltr" data-reference-content><summary>Original question text/);
});

test('An unavailable review does not prevent the site from loading its other references', () => {
  const question = { id: 'research-midterm-444-gift-q07', subjectId: 'research' };
  assert.equal(window.GIFT445_APPLY_CHECKED_REFERENCES([question])[0], question);
});
