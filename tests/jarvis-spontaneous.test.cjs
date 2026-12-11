const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const ts = require('typescript');
const exportsForTest = {};
vm.runInNewContext(ts.transpileModule(fs.readFileSync('components/jarvis/spontaneous-dialogue.ts', 'utf8'), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
}).outputText, { exports: exportsForTest, Date, Math, setTimeout, clearTimeout, Set });
const { spontaneousDialogue, readingTime, createSpontaneousSchedule } = exportsForTest;
function setup(random = () => 0) {
  let now = 0, id = 0;
  const timers = new Map(), said = [], seen = new Set();
  const clock = { now: () => now, set: (fn, delay) => { timers.set(++id, { fn, at: now + delay }); return id; }, clear: id => timers.delete(id) };
  const advance = ms => { const end = now + ms; while (true) { const next = [...timers].sort((a,b) => a[1].at-b[1].at)[0]; if (!next || next[1].at > end) break; now = next[1].at; timers.delete(next[0]); next[1].fn(); } now = end; };
  const scheduler = createSpontaneousSchedule(line => said.push(line), seen, random, clock);
  return { scheduler, said, seen, advance, timers };
}
const free = { blocked: false, visible: true };
test('approved pool is exact and reading time stays within 5–7 seconds', () => {
  assert.deepEqual(Array.from(spontaneousDialogue, x => x.text), [
    "How am I floating, you ask? No, it's not physics. It's CSS.",
    "Bananas are slightly radioactive. Anyway, enjoy your breakfast.",
    "Don't mind me. I'm pretending to be busy.",
    "I'd touch grass if someone implemented it.",
    "No, I cannot predict the future. I can barely predict your next click.",
    "Do I get paid? Funny you should ask. Arjun also finds that question funny.",
    "Sharks existed before trees. I find that deeply unsettling.",
  ]);
  for (const line of spontaneousDialogue) assert.ok(readingTime(line.text) >= 5000 && readingTime(line.text) <= 7000);
});
test('waits for intro completion; randomized delay has 10–15 second bounds', () => {
  for (const random of [() => 0, () => 0.9999]) {
    const x = setup(random); x.advance(60000); assert.equal(x.said.length, 0);
    x.scheduler.update(free); x.advance(9999); assert.equal(x.said.length,0); x.advance(5001); assert.equal(x.said.length,1);
  }
});
test('shows all seven once, reserves speech channel, then stops', () => {
  const x=setup(() => 0.6);
  for (let i=0;i<7;i++) { x.scheduler.update(free);x.advance(15000);assert.equal(x.said.length,i+1);x.advance(7000);assert.equal(x.said.length,i+1); }
  assert.equal(new Set(x.said.map(x=>x.id)).size,7);x.scheduler.update(free);x.advance(999999);assert.equal(x.said.length,7);assert.equal(x.timers.size,0);
});
test('route greetings preserve remaining countdown and do not interrupt speech', () => {
  const x=setup();x.scheduler.update(free);x.advance(4000);x.scheduler.update({blocked:true,visible:true});x.advance(30000);assert.equal(x.said.length,0);x.scheduler.update(free);x.advance(5999);assert.equal(x.said.length,0);x.advance(1);assert.equal(x.said.length,1);
});
test('manual interaction resets countdown; inactive tab discards missed time', () => {
  const x=setup();x.scheduler.update(free);x.advance(9000);x.scheduler.update({blocked:true,visible:true});x.scheduler.reset();x.advance(15000);x.scheduler.update(free);x.advance(9999);assert.equal(x.said.length,0);x.advance(1);assert.equal(x.said.length,1);
  x.scheduler.update({blocked:true,visible:false});x.advance(600000);x.scheduler.update(free);x.advance(9999);assert.equal(x.said.length,1);x.advance(1);assert.equal(x.said.length,2);
});
test('repeated updates create only one timer; cleanup retains session history', () => {
  const x=setup();for(let i=0;i<10;i++)x.scheduler.update(free);assert.equal(x.timers.size,1);x.advance(10000);assert.equal(x.seen.size,1);x.scheduler.update(free);x.scheduler.dispose();assert.equal(x.timers.size,0);x.advance(50000);assert.equal(x.said.length,1);
});
