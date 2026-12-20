const assert = require('node:assert/strict');
const test = require('node:test');
const {readFileSync} = require('node:fs');
const {join} = require('node:path');
const {createHash} = require('node:crypto');
const vm = require('node:vm');

// SHA-256 of the ordered questions in each supplied JSON file, with stable key ordering.
const fingerprints = [
  'a5ec26f2dad29c7290e0a0c4b3e3ae1ccc4281a3924bd4c650b971a7db51dfda',
  'acbb68f7beee4da7081f7b27df4b9a568132fb37a4a7cf1b9a36b0a5d1c2a7ee',
  '342d4c8f1fbdc04ecdc1d885737192ac0b5aa56ac04cff2e0180580b4df148d4',
  '1ec1b014445cf531c234e8037f6afa0353785825aebcd958367538d58869a462',
  '07b14935a0f6180b532f4a0e1c22b4fb9c52ca895b158a31f631575ad38b7d01'
];
const stable = (_,v) => v && typeof v==='object' && !Array.isArray(v)
  ? Object.fromEntries(Object.keys(v).sort().map(k=>[k,v[k]])) : v;
const tally = (questions,field) => questions.reduce((counts,q)=>{
  counts[q[field]]=(counts[q[field]]||0)+1;
  return counts;
},{});

const read = path => readFileSync(join(__dirname,'..',path),'utf8');
const html = read('index.html');
const app = vm.createContext({
  window:{}, SUBJECTS:[{id:'surgery', name:'Surgery'}],
  appState:{navigation:{mode:'batch',assessment:'Midterm'},quiz:{answers:{}}}
});
for (const [,file] of html.matchAll(/<script src="([^"?]+)/g)) {
  vm.runInContext(read(file),app,{filename:file});
}
for (const name of ['questionsForBatch','batchDisplayName','batchCountLabel','questionCountLabel',
    'isQuestionAvailableInLecture','escapeHtml','deduplicateQuestions']) {
  const start = html.indexOf('    function '+name+'(');
  vm.runInContext(html.slice(start,html.indexOf('\n    }\n',start)+6),app);
}
vm.runInContext(html.slice(html.indexOf('    const QUESTION_BANK ='), html.indexOf('    const STORAGE_KEY')),app);
vm.runInContext(html.slice(html.indexOf('    function renderQuestion(question,'), html.indexOf('    function questionCountLabel(')),app);
const batches = app.window.GIFT445_SURGERY_MOCKS;
const slides = app.window.GIFT445_SURGERY_MOCK_SLIDES;

test('The five Surgery practice batches preserve all supplied question fields and order',()=>{
  const ids=new Set(),stems=new Set(),objectives=new Set();
  assert.deepEqual(Object.keys(batches),['mock-4','mock-5','mock-1','mock-2','mock-3']);
  for(const [position,n] of [4,5,1,2,3].entries()){
    const batch='mock-'+n;
    const questions=app.questionsForBatch('surgery','Midterm',batch);
    assert.equal(app.batchDisplayName('surgery',batch,'Midterm'),'Mock '+(position+1));
    assert.equal(app.batchCountLabel('surgery','Midterm',batch),'70 questions');
    assert.equal(questions.length,70);
    assert.equal(createHash('sha256').update(JSON.stringify(questions,stable)).digest('hex'),fingerprints[n-1]);
    for(const [i,q] of questions.entries()){
      assert.equal(q.questionNumber,i+1);
      assert.equal(q.examNumber,n);
      assert(!('sourceAnswer' in q || 'sourceBatch' in q));
      assert.equal(q.options.length,4);
      assert.equal(q.options.find(a=>a.id===q.correctAnswer).text,q.answerText);
      ids.add(q.id);
      stems.add(q.stem.trim().toLowerCase());
      objectives.add(q.lecture+'|'+q.objectiveNumber);
    }
    assert.deepEqual(tally(questions,'difficulty'),{Easy:7,Moderate:56,Hard:7});
    assert.deepEqual(tally(questions,'cognitiveLevel'),{Recall:21,Application:49});
    assert.deepEqual(tally(questions,'correctAnswer'),n===5?{A:17,B:17,C:18,D:18}:{A:18,B:18,C:17,D:17});
    const sessions=Object.values(tally(questions,'lecture'));
    assert.equal(sessions.length,26);
    const distribution=n<=3 ? [0,8,18,0] : n===4 ? [1,6,19,0] : [1,7,17,1];
    assert.deepEqual([1,2,3,4].map(size=>sessions.filter(x=>x===size).length),distribution);
  }
  assert.equal(ids.size,350);
  assert.equal(stems.size,350);
  assert.equal(objectives.size,125);
});

test('Mocks stay out of Gift, lecture mixes, other subjects and the Final filter',()=>{
  const bankIds=new Set(vm.runInContext('QUESTION_BANK.map(q=>q.id)',app));
  const historical=new Set(Object.values(app.window.GIFT445_ORIGINAL_BATCH_INDEX.surgery).flat());
  for(const [batch,questions] of Object.entries(batches)){
    assert.equal(app.questionsForBatch('surgery','Final',batch).length,0);
    assert.equal(app.questionsForBatch('medicine','Midterm',batch).length,0);
    for(const q of questions){
      assert(!bankIds.has(q.id) && !historical.has(q.id));
      assert.equal(app.isQuestionAvailableInLecture(q,'surgery'),false);
    }
  }
});

test('Every practice question has local reference images with source and PDF page',()=>{
  const questions=Object.values(batches).flat();
  assert.equal(Object.keys(slides.questions).length,questions.length);
  for(const q of questions){
    const pages=slides.questions[q.id];
    assert(pages?.length,q.id);
    const images=new Set();
    for(const {source,page,image} of pages){
      assert(slides.sources[source]);
      assert(Number.isInteger(page) && page>0);
      assert.match(image,/^(surgery-mocks\/slides|lecture-media\/surgery-445)\/[\w-]+\.jpg$/);
      assert(image.endsWith('/'+source+'-p'+String(page).padStart(2,'0')+'.jpg'));
      assert(!images.has(image));
      images.add(image);
      const data=readFileSync(join(__dirname,'..',image));
      assert.equal(data.readUInt16BE(),0xffd8,image);
      assert.equal(data.readUInt16BE(data.length-2),0xffd9,image);
    }
  }
});

test('Mock cards hide difficulty until the answer, then show the supplied key, explanation and open slides',()=>{
  for(const q of Object.values(batches).flat()){
    const grading=app.quizScoreGrading(q);
    assert.equal(grading.options.size,4);
    assert.deepEqual([...grading.correct],[q.correctAnswer]);
    const before=app.renderQuestion(q,q.questionNumber-1,70,null);
    assert(!before.includes('answer-panel visible') && !before.includes(app.escapeHtml(q.explanation)));
    assert.doesNotMatch(before,/mock-sources|mock-answer|medicine-slide|drive\.google\.com/);
    assert.doesNotMatch(before,/data-difficulty|mock-explanation-heading/);
    assert(!before.includes({Easy:'سهل',Moderate:'متوسط',Hard:'صعب'}[q.difficulty]));
    assert(before.includes(app.batchDisplayName("surgery","mock-"+q.examNumber)));
    for(const choice of q.options){
      const after=app.renderQuestion(q,q.questionNumber-1,70,choice.id);
      assert.match(after,/answer-panel visible/);
      assert.match(after,choice.id===q.correctAnswer ? /selected correct/ : /selected incorrect/);
      assert.doesNotMatch(after,/mock-miss|Your choice|Your answer|إجابتك/);
      assert.match(after,/Correct answer/);
      assert.match(after,/الإجابة الصحيحة/);
      assert(after.includes('data-difficulty="'+q.difficulty+'"'));
      assert(after.indexOf('data-difficulty=')>after.indexOf('class="mock-explanation-heading"'));
      assert(after.includes({Easy:'سهل',Moderate:'متوسط',Hard:'صعب'}[q.difficulty]));
      assert(after.includes(q.cognitiveLevel));
      assert(after.includes(app.escapeHtml(q.lecture)));
      assert(after.includes(app.escapeHtml(q.objectiveTopic)));
      assert(after.includes(app.escapeHtml(q.correctAnswer+' — '+q.answerText)));
      assert.doesNotMatch(after,/Gift (answer|key)|AI opinion|href="undefined"|Mock Midterm/);
      assert(after.includes('>'+app.escapeHtml(q.explanation)+'</p>'));
      const pages=slides.questions[q.id];
      assert.equal((after.match(/<details class="medicine-slide" open/g)||[]).length,pages.length);
      for(const {source,page,image,related} of pages){
        assert(after.includes('href="https://drive.google.com/file/d/'+source+'/view"'));
        assert(after.includes('href="'+image+'"') && after.includes('<img src="'+image+'"'));
        assert(after.includes((related?'Related page':'Reference slide')+' · p. '+page+'<'));
      }
      for(const ref of q.references){
        assert(after.includes(app.escapeHtml(ref.title)));
        if(!ref.url)continue;
        const original=ref.url.split('/')[5];
        const id=slides.correctedIds[original]||original;
        assert(after.includes('/d/'+id+'/view'));
        if(original!==id)assert(!after.includes(original));
      }
    }
  }
});

test('Published Surgery routes retire only Midterm Q Bank 444 and preserve Gift, Final and mocks',()=>{
  const start=html.indexOf('    function retireSurgeryMidtermQBank(');
  const index=app.window.GIFT445_ORIGINAL_BATCH_INDEX.surgery;
  const retired=new Set(index['Midterm|444']);
  assert.equal(retired.size,104);
  const expected=vm.runInContext('QUESTION_BANK.map(q=>q.id)',app).filter(id=>!retired.has(id));
  vm.runInContext(html.slice(start,html.indexOf('    const questionById =',start)),app);
  assert.deepEqual(vm.runInContext('QUESTION_BANK.map(q=>q.id)',app),expected);
  assert(!('Midterm|444' in index));
  assert(!app.window.GIFT445_BATCH_SOURCE_COUNTS.surgery.some(row=>row.assessment==='Midterm'&&row.batch==='444'));
  assert.equal(app.questionsForBatch('surgery','Midterm','444').length,0);
  assert.equal(app.questionsForBatch('surgery','Midterm','444-gift').length,48);
  assert.equal(app.questionsForBatch('surgery','Final','444').length,38);
  assert.equal(Object.values(index).flat().length,1222);
  assert.equal(Object.values(app.window.GIFT445_SURGERY_MOCKS).flat().length,350);
});
