// Dependency-free regression test of the actual homepage animation script.
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const path = require("node:path");
const source = fs.readFileSync(path.join(__dirname, "../docs/hero-motion.js"), "utf8");
let now = 0, counter = 0;
const queue = new Map(), animations = new Set();
function tick(ms) {
  const end = now + ms;
  for (;;) {
    const due = [...queue.entries()].filter(([,v]) => v.at <= end).sort((a,b) => a[1].at-b[1].at || a[0]-b[0])[0];
    if (!due) break;
    queue.delete(due[0]); now = due[1].at; due[1].fn();
  }
  now = end;
}
function eventTarget(obj) {
  const handlers = {};
  return Object.assign(obj, {
    addEventListener(name, fn) { handlers[name] = fn; },
    fire(name) { handlers[name]?.(); }
  });
}
function element(textContent) {
  return eventTarget({ textContent, disabled: true, attrs: {},
    setAttribute(k,v) { this.attrs[k]=v; },
    animate() { const a = {cancel(){animations.delete(a)}}; animations.add(a); return a; }
  });
}
const digit=element("1"), sequence=element("initial"), control=element("");
const reduced=eventTarget({matches:false}), narrow=eventTarget({matches:false});
const document=eventTarget({hidden:false,querySelector(id){return {"#hero-digit":digit,"#hero-sequence":sequence,"#hero-motion":control}[id]}});
vm.runInNewContext(source,{document,window:{matchMedia:q=>q.includes("reduced")?reduced:narrow},Math:Object.assign(Object.create(Math),{random:()=>0}),setTimeout:(fn,ms)=>{queue.set(++counter,{fn,at:now+ms});return counter},clearTimeout:id=>queue.delete(id)});
assert.equal(control.disabled,false);
tick(1999); assert.equal(digit.textContent,"1");
tick(176); assert.equal(digit.textContent,"0");
tick(2000); assert.equal(digit.textContent,"π");
tick(2000); assert.equal(digit.textContent,"1");
tick(325); assert.match(sequence.textContent,/2 · 3 · 5/);
control.fire("click"); assert.equal(control.attrs["aria-pressed"],"true");
assert.equal(queue.size,0); assert.equal(animations.size,0); assert.equal(digit.textContent,"1");
tick(10000); assert.equal(digit.textContent,"1");
control.fire("click"); tick(2100); assert.equal(animations.size,1);
reduced.matches=true; reduced.fire("change"); assert.equal(control.disabled,true); assert.equal(queue.size,0); assert.equal(animations.size,0);
reduced.matches=false; reduced.fire("change"); tick(2175); assert.equal(digit.textContent,"0");
document.hidden=true; document.fire("visibilitychange"); assert.equal(queue.size,0); assert.equal(digit.textContent,"1");
document.hidden=false; narrow.matches=true; document.fire("visibilitychange"); tick(6500); assert.equal(digit.textContent,"1"); assert.match(sequence.textContent,/1 · 1 · 2/); assert.equal(queue.size,0); assert.equal(control.disabled,true);
console.log("OK hero motion: timing, 01/00/symbol, sequence, pause, reduced motion, visibility and narrow viewport.");
