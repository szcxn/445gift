const assert = require('node:assert/strict');
const test = require('node:test');
const vm = require('node:vm');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');

const source = readFileSync(join(__dirname, '../site-update.js'), 'utf8');
const base = 'https://szcxn.github.io/445gift/?from=class#study';
const version = 1797000000;
const turn = () => new Promise(resolve => setImmediate(resolve));

async function tab({ href = base, loaded = version, protocol = 'https:' } = {}) {
  const s = { built: version, busy: false, safe: true, input: '', calls: 0, checks: 0,
    interval: null, events: {}, online: true, visible: true, next: [], timers: new Map() };
  const subscribe = (key, fn) => { s.events[key] = fn; };
  const document = {
    addEventListener: subscribe,
    get visibilityState() { return s.visible ? 'visible' : 'hidden'; },
    getElementById: () => ({value: s.input}),
    querySelector: selector => {
      if (selector === 'meta[name="gift-build"]') return { content: String(loaded) };
      if (selector === '#workspace.visible') return s.course ? {
        querySelector: part => part.includes('data-course') ? { dataset: { course: s.course } } : s.expanded
      } : null;
      return s.busy ? {} : null;
    }
  };
  const window = {
    addEventListener: subscribe,
    location: { href, protocol, replace: url => s.next.push(url) },
    GIFT445_RESTORE_SUBJECT: id => s.restored = id,
    GIFT445_CAN_UPDATE() { s.checks++; return s.safe; }
  };
  let serial = 0;
  vm.runInNewContext(source, {
    window, document, AbortController, URL,
    navigator: { get onLine() { return s.online; } },
    history: { replaceState: (_, __, url) => s.canonical = url.href },
    localStorage: { getItem: () => { throw Error("unavailable"); } },
    setInterval(fn, wait) { s.interval = fn; s.wait = wait; },
    setTimeout(fn, delay) { s.timers.set(++serial, {fn,delay}); return serial; },
    clearTimeout: id => s.timers.delete(id),
    async fetch(url, options) {
      if (url.startsWith('release.json?')) {
        s.calls++;
        s.cache = options.cache;
        if (s.error) throw Error('temporary failure');
        return { ok: true, json: async () => ({ built: s.built }) };
      }
      return { ok: true, text: async () => {
        if (s.openMidFetch) s.busy = true;
        return s.badPage ? 'offline' : '<meta name="gift-build" content="' + (s.served || s.built) + '"><div id="subjects"></div></html>';
      }};
    }
  });
  await turn();
  return s;
}

test('checks every five minutes and when visible again, skipping hidden/offline/file previews', async () => {
  const s = await tab();
  assert.equal(s.wait,300000);
  assert.equal(s.cache,'no-store');
  assert.equal(s.calls,1);
  s.visible=false; await s.interval();
  s.visible=true; s.online=false; await s.interval();
  assert.equal(s.calls,1);
  s.online=true; await s.events.visibilitychange();
  assert.equal(s.calls,2);
  assert.equal(s.next.length,0);
  assert.equal((await tab({protocol:'file:'})).calls,0);
});

test('waits for quiz exit and successful saving, preserves URL, and never repeats a release', async () => {
  const s=await tab();
  s.built++; s.busy=true; await s.interval();
  assert.equal(s.checks,0);
  s.busy=false; s.input='surgery'; await s.interval();
  assert.equal(s.checks,0);
  s.input=''; s.safe=false; await s.interval();
  assert.equal(s.checks,1);
  assert.equal(s.next.length,0);
  s.safe=true;
  s.events['gift-home']();
  for (const timer of s.timers.values()) if (timer.delay===500) timer.fn();
  await turn();
  await s.interval();
  assert.deepEqual(s.next,[base.replace('#','&gift_build='+s.built+'#')]);
  const next=await tab({href:s.next[0],loaded:s.built});
  assert.equal(next.calls,1);
  assert.equal(next.canonical,base);
  next.built=s.built; await next.events.online();
  assert.equal(next.next.length,0);
});

test('rejects a bad response and rechecks for a quiz opened during a slow download', async () => {
  const s=await tab();
  s.built='invalid'; await s.interval();
  s.built=version+1; s.error=true; await s.events.online();
  s.error=false; s.badPage=true; await s.interval();
  s.badPage=false; s.openMidFetch=true; await s.interval();
  assert.equal(s.next.length,0);
  assert.equal(s.checks,2); // No second approval after a malformed page or a race.
  s.openMidFetch=s.busy=false;
  s.events.pageshow({persisted:true});
  await turn();
  assert.equal(s.next.length,1);
});

test('a forged cache buster, another loaded tab and a stale CDN edge cannot mask a pending update', async () => {
  const old=await tab({href:base.replace('#','&gift_build=9999999999#')});
  const fresh=await tab({loaded:version+1});
  old.built=fresh.built=version+1;
  old.served=version;
  await old.interval();
  await fresh.interval();
  assert.equal(old.next.length,0);
  assert.equal(fresh.next.length,0);
  old.served=version+1;
  await old.interval();
  assert.deepEqual(old.next,[base.replace('#','&gift_build='+old.built+'#')]);
  assert.equal((await tab({loaded:0})).calls,0);
});

test('wait for a collapsed subject menu, then reopen the subject and clean the URL',async()=>{
  const s=await tab();
  s.built++;
  s.course='surgery';
  s.expanded=true;
  await s.interval();
  assert.equal(s.next.length,0);
  s.expanded=false;
  await s.interval();
  assert.equal(s.next.length,1);
  const latest=await tab({href:s.next[0],loaded:s.built});
  assert.equal(latest.restored,'surgery');
  assert.equal(latest.canonical,base);
});

test('do not write stale progress on pagehide or update; a failed save blocks navigation',()=>{
  const html=readFileSync(join(__dirname,'../index.html'),'utf8');
  assert.doesNotMatch(html,/addEventListener\(["']pagehide["'],\s*persistState/);
  let writes=0;
  const env=vm.createContext({
    window:{}, appState:{quiz:{questionIds:['q'],answers:{q:'A'},flagged:[]}},
    saveStatus:{},STORAGE_KEY:'test',quizSaveFailed:false, pendingMistakeWrites:0,
    mistakeResetPending:false,mistakeSavingAvailable:true, hasResumableProgress:()=>true,
    localStorage:{setItem(){writes++; if (writes===1) throw Error('quota');}}
  });
  vm.runInContext(html.slice(html.indexOf('    function persistState('),html.indexOf('    function applyTheme(')),env);
  vm.runInContext(html.slice(html.indexOf('    window.GIFT445_CAN_UPDATE ='),html.indexOf('    applyTheme(root.dataset')),env);
  assert.equal(env.window.GIFT445_CAN_UPDATE(),true);
  assert.equal(writes,0);
  assert.equal(env.persistState(),false);
  assert.equal(env.window.GIFT445_CAN_UPDATE(),false);
  assert.equal(env.persistState(),true);
  env.pendingMistakeWrites=1;
  assert.equal(env.window.GIFT445_CAN_UPDATE(),false);
  env.pendingMistakeWrites=0;
  assert.equal(env.window.GIFT445_CAN_UPDATE(),true);
  assert.equal(writes,2);
});
