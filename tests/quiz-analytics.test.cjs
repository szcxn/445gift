const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const test = require('node:test');
const vm = require('node:vm');

const read = name => readFileSync(join(__dirname, '..', name), 'utf8');
const html = read('index.html');
const mix = { subjectId: 'surgery', mode: 'lecture-mix' };
const mock = { subjectId: 'surgery', mode: 'batch', assessment: 'Midterm', batch: 'mock-1' };
const item = (id, key = 'A') => ({
  id, subjectId: 'surgery', sourceAnswer: key, stem: 'private stem',
  options: [{ id: 'A', text: 'first choice' }, { id: 'B', text: 'second choice' }]
});

function load(questions, navigation = mix, saved) {
  const events = [];
  const empty = () => ({ navigation, quiz: {
    questionIds: questions.map(q => q.id), currentIndex: 0, answers: {}, firstAnswers: {}
  } });
  const feedback = { childElementCount: 1, classList: { add() {} } };
  const card = {
    querySelectorAll: () => [],
    querySelector: selector => selector === '.answer-panel' ? feedback : null
  };
  const slot = { querySelector: () => null, scrollIntoView() {} };
  const ctx = vm.createContext({
    window: { confirm: () => true }, document: { documentElement: { lang: 'en' } },
    localStorage: { removeItem() {} }, STORAGE_KEY: 'test', saveStatus: {},
    freshState: empty, appState: saved ? structuredClone(saved) : empty(),
    questionById: new Map(questions.map(q => [q.id, q])),
    workspaceElement: {
      querySelector(selector) {
        if (selector === '.quiz-result-slot') return slot;
        return selector.startsWith('[data-question-card') ? card : null;
      }
    },
    captureAnalytics(name, data) { events.push({ name, ...data }); },
    orderQuestionsNewestFirst: list => list,
    persistState() {}, updateMistake() {}, renderQuestionSetView() {},
    renderResumePanel() {}, closeWorkspace() {}
  });
  vm.runInContext(read('study-tracking.js'), ctx);
  ctx.studyTracking = ctx.window.GIFT445_STUDY_TRACKING;
  for (const name of [
    'quizAnalyticsProperties', 'openQuestionSet', 'resumeNavigation', 'resetSavedProgress',
    'recordQuizAnswer', 'answerQuestion', 'renderQuizResult', 'quizScoreGrading',
    'gradingAnswersForQuestion', 'sourceAnswers', 'isMissingSourceOption'
  ]) {
    const start = html.indexOf('    function ' + name + '(');
    assert.notEqual(start, -1, name);
    vm.runInContext(html.slice(start, html.indexOf('\n    }\n', start) + 6), ctx);
  }
  const answer = (index, choice = 'A') => ctx.recordQuizAnswer(questions[index], choice, questions);
  return { ctx, events, answer, slot };
}

test('Completion follows the displayed score, excluding ungraded and review-only items', () => {
  const questions = [item('q1'), item('q2'), item('ungraded', null),
    { id: 'review', subjectId: 'surgery', batchOnly: true, options: [] }];
  const { ctx, events, answer, slot } = load(questions);
  answer(3, '__reviewed__');
  answer(3, '__reviewed__');
  answer(1, 'B');
  answer(1, 'A');
  assert.deepEqual(events.map(e => e.name), ['question_reviewed', 'question_answered']);
  assert.equal(events[1].answered_count, 1);
  assert.equal(events[1].is_scored, true);
  answer(0);
  assert.match(slot.innerHTML, /1 of 2 scored questions correct/);
  const completed = events.at(-1);
  assert.equal(completed.name, 'quiz_completed');
  assert.equal(completed.is_mock, false);
  assert.equal(completed.question_count, 4);
  assert.equal(completed.answered_count, 2);
  assert.equal(completed.scored_count, 2);
  assert.equal(completed.ungraded_count, 2);
  answer(2);
  assert.equal(events.at(-1).is_scored, false);
  assert.equal(events.filter(e => e.name === 'quiz_completed').length, 1);
  const again = load(questions, mix, ctx.appState);
  again.ctx.renderQuizResult(questions, again.ctx.appState.quiz.firstAnswers);
  again.answer(0, 'B');
  assert.deepEqual(again.events, []);
});

test('A set with no key never produces a graded completion', () => {
  const { answer, events } = load([item('ungraded', null)]);
  answer(0, 'invalid');
  answer(0);
  assert.deepEqual(events.map(e => e.name), ['question_answered']);
  assert.equal(events[0].is_scored, false);
});

test('Distinct equal-size mixes can complete independently, including saved answers', () => {
  const [a, b, c] = ['one', 'two', 'three'].map(id => item(id));
  const { ctx, events } = load([a, b, c]);
  for (const set of [[a, b], [a, c]]) {
    ctx.openQuestionSet('Mix', set, mix);
    for (const question of set) ctx.recordQuizAnswer(question, 'A', set);
  }
  assert.equal(events.filter(e => e.name === 'quiz_completed').length, 2);
  assert.equal(events.filter(e => e.name === 'question_answered').length, 3);
});

test('Continuing a saved mix or a changed route logs one resume and no start', () => {
  const questions = [item('current')];
  const { ctx, events } = load(questions);
  ctx.appState.quiz.questionIds.push('retired');
  ctx.resumeNavigation();
  assert.equal(events[0].question_count, 1);
  ctx.appState.quiz.currentIndex = 1;
  ctx.openQuestionSet('Mix', questions, mix, true);
  assert.deepEqual(events.map(e => e.name), ['quiz_resumed', 'quiz_resumed']);
});

test('Practice events label the batch and omit question content, keys and responses', () => {
  const questions = [{ ...item('private-id'), mockExamId: 'mock-1', correctAnswer: 'B' }];
  const { ctx, events, answer } = load(questions, mock);
  ctx.openQuestionSet('Mock 1', questions, mock);
  answer(0);
  assert.deepEqual(events.map(e => e.name), ['quiz_started', 'question_answered', 'quiz_completed']);
  assert(events.every(e => e.is_mock && e.batch === 'mock-1'));
  assert.doesNotMatch(JSON.stringify(events), /private|choice|"A"|"B"/);
  assert.equal(ctx.quizAnalyticsProperties({ ...mock, batch: '444' }).is_mock, false);
});

test('Confirmed progress reset covers all subjects and excludes review markers', () => {
  const { ctx, events } = load([item('q1')]);
  ctx.appState.quiz.answers = { q1: 'B', anotherSubject: 'A', reference: '__reviewed__' };
  ctx.window.confirm = () => false;
  ctx.resetSavedProgress();
  assert.deepEqual(events, []);
  ctx.window.confirm = () => true;
  ctx.resetSavedProgress();
  assert.deepEqual(events, [{ name: 'progress_reset', scope: 'all_subjects', answered_count: 2 }]);
});
