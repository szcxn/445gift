const assert = require("node:assert/strict");
const { test } = require("node:test");
const vm = require("node:vm");
const { readFileSync } = require("node:fs");
const { join } = require("node:path");
const script = new vm.Script(readFileSync(join(__dirname, "../site-analytics.js"), "utf8"));

// Exercise the actual loader and SDK callbacks with a fake clock and no network.
function tab({ origin="https://szcxn.github.io", pathname="/445gift/", webdriver=false,
  state="visible", focus=true, storage=new Map(), blocked=false, start=100000 } = {}) {
  const subscribers = {};
  const timers = new Map(), events = [], scripts = [];
  let now=start, next=0;
  const addEventListener=(key, handler)=> (subscribers[key]??=[]).push(handler);
  const document={
    visibilityState:state, hasFocus:()=>focus,addEventListener,
    createElement:()=>({}), getElementsByTagName:()=>[{parentNode:{insertBefore:e=>scripts.push(e)}}]
  };
  const window={location:{origin,pathname},navigator:{webdriver,onLine:true},addEventListener,
    get localStorage(){
      if (blocked) throw new Error("Storage denied");
      return {getItem:k=>storage.get(k),setItem:(k,v)=>storage.set(k,v)};
    }};
  const context=vm.createContext({window,document,Date:{now:()=>now},
    clearTimeout:id=>timers.delete(id),
    setTimeout(fn,ms){timers.set(++next,{fn,at:now+ms});return next;}
  });
  const run=()=>script.runInContext(context);
  run();
  const options=window.posthog?._i[0][1];
  return {window,document,events,options,scripts,run,
    boot(){
      window.posthog={capture:(event,properties)=>events.push({event,properties,now})};
      options.loaded(window.posthog);
    },
    send(key,params={}) {
      if(key==="focus"||key==="blur")focus=key==="focus";
      for(const fn of subscribers[key]||[])fn({isTrusted:true,...params});
    },
    advance(ms) {
      const end=now+ms;
      for(let n=0;n<1000;n++){
        const first=[...timers].sort((a,b)=>a[1].at-b[1].at)[0];
        if(!first||first[1].at>end){now=end;return;}
        timers.delete(first[0]);now=first[1].at;first[1].fn();
      }
      throw Error("timer loop");
    }
  };
}

test("Only production initialises once, with one automatic pageview and no replay",()=>{
  for(const setup of [{origin:"https://test.invalid"},{origin:"null"},{origin:"http://szcxn.github.io"},
    {pathname:"/445gift-other/"},{pathname:"/"},{webdriver:true}]){
    const t=tab(setup);assert.equal(t.scripts.length,0);assert(!t.window.GIFT445_CAPTURE);
  }
  for(const pathname of ["/445gift/","/445gift","/445gift/index.html"]){
    const t=tab({pathname});t.run();assert.equal(t.scripts.length,1);
    assert.equal(t.scripts[0].src,"https://us-assets.i.posthog.com/static/array.js");
    assert.equal(t.options.capture_pageview,true);assert.equal(t.options.capture_pageleave,true);
    assert.equal(t.options.autocapture,false);assert.equal(t.options.disable_session_recording,true);
    const page=t.options.before_send({event:"$pageview",properties:{$host:"szcxn.github.io"}});
    assert.equal(page.properties.app,"gift445");assert.equal(page.properties.$host,"szcxn.github.io");
    t.boot();t.options.loaded(t.window.posthog);assert.equal(t.events.length,1);
  }
});

test("Activity is limited to one pulse per 30s, pauses after inactivity and contains no quiz data",()=>{
  const t=tab();t.boot();
  for(let i=0;i<110;i++){t.send("wheel");t.advance(1000);}
  assert.equal(t.events.length,4);
  t.advance(120000);
  assert.deepEqual(t.events.map(e=>e.now),[100000,130000,160000,190000,220000,250000]);
  for(const {event,properties} of t.events){
    assert.equal(event,"gift_active");
    assert.deepEqual(Object.keys(properties).sort(),["app","measurement_version"]);
  }
  t.send("keydown",{repeat:true});t.send("pointerdown",{isTrusted:false});assert.equal(t.events.length,6);
  t.send("pointerdown");assert.equal(t.events.length,7);
});

test("Background, unfocused, cached and offline pages emit no ongoing pulses",()=>{
  const t=tab({state:"hidden"});t.boot();t.advance(60000);assert.equal(t.events.length,0);
  t.document.visibilityState="visible";t.send("visibilitychange");assert.equal(t.events.length,1);
  t.send("blur");t.advance(65000);t.send("wheel");assert.equal(t.events.length,1);
  t.send("focus");assert.equal(t.events.length,2);
  t.send("pagehide");t.advance(65000);assert.equal(t.events.length,2);
  t.send("pageshow");assert.equal(t.events.length,3);
  t.window.navigator.onLine=false;t.send("offline");t.advance(65000);t.send("pointerdown");
  assert.equal(t.events.length,3);
  t.window.navigator.onLine=true;t.send("keydown");assert.equal(t.events.length,4);
  t.document.visibilityState="hidden";t.send("visibilitychange");t.advance(90000);
  assert.equal(t.events.length,4);
});

test("Tab switching and page reload share a timestamp, even if both tabs are visible",()=>{
  const storage=new Map();const a=tab({storage}),b=tab({storage}),c=tab({storage,start:105000});
  a.boot();b.boot();c.boot();a.send("blur");c.send("pagehide");b.advance(30000);
  assert.deepEqual([a,b,c].map(t=>t.events.length),[1,1,0]);
  const d=tab({storage,start:134000});d.boot();d.advance(25999);assert.equal(d.events.length,0);
  d.advance(1);assert.equal(d.events.length,1);
});

test("Blocked storage or SDK never breaks the quiz, and a blocked CDN has a bounded queue",()=>{
  const t=tab({blocked:true});for(let i=0;i<200;i++)t.window.GIFT445_CAPTURE("subject_opened");
  assert.equal(t.window.posthog.length,50);t.boot();t.advance(35000);assert.equal(t.events.length,2);
  t.window.posthog.capture=()=>{throw new Error("blocked")};
  assert.equal(t.window.GIFT445_CAPTURE("quiz_started"),false);
  t.send("touchstart");t.advance(40000);
});
