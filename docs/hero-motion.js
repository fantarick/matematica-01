(() => {
  "use strict";
  const digit = document.querySelector("#hero-digit");
  const sequence = document.querySelector("#hero-sequence");
  const control = document.querySelector("#hero-motion");
  if (!digit || !sequence || !control || typeof digit.animate !== "function" || !window.matchMedia) return;

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  const narrow = window.matchMedia("(max-width: 760px)");
  const symbols = ["π", "ℯ", "∂", "∞", "Σ", "∫", "√", "∀"];
  const sequences = [
    "1 · 1 · 2 · 3 · 5 · 8 · 13 · 21",
    "2 · 3 · 5 · 7 · 11 · 13 · 17",
    "3.14159265358979323846",
    "2.71828182845904523536",
    "1 · 4 · 9 · 16 · 25 · 36 · 49",
    "1 · 2 · 4 · 8 · 16 · 32 · 64"
  ];
  let paused = false, phase = 0, sequenceIndex = 0, bag = [];
  const timers = new Set(), animations = new Set();
  const active = () => !paused && !reduced.matches && !narrow.matches && !document.hidden;
  const delay = (min, max) => min + Math.floor(Math.random() * (max - min + 1));
  function later(fn, ms) {
    const id = setTimeout(() => { timers.delete(id); if (active()) fn(); }, ms);
    timers.add(id);
  }
  function animate(el, frames, duration, easing, done) {
    const a = el.animate(frames, { duration, easing, fill: "forwards" });
    animations.add(a);
    later(() => { a.cancel(); animations.delete(a); if (done) done(); }, duration);
  }
  function nextSymbol() {
    if (!bag.length) bag = symbols.slice();
    return bag.splice(Math.floor(Math.random() * bag.length), 1)[0];
  }
  // 01 → 00 → 0[simbolo] → 01: l'identità ritorna a ogni ciclo.
  function flip() {
    if (!narrow.matches) {
      const next = phase === 0 ? "0" : phase === 1 ? nextSymbol() : "1";
      phase = (phase + 1) % 3;
      animate(digit, [{ transform: "rotateX(0deg)" }, { transform: "rotateX(90deg)" }], 175, "ease-in", () => {
        digit.textContent = next;
        animate(digit, [{ transform: "rotateX(-90deg)" }, { transform: "rotateX(0deg)" }], 175, "ease-out");
      });
    }
    later(flip, delay(2000, 3000));
  }
  function changeSequence() {
    animate(sequence, [{ opacity: 0.1 }, { opacity: 0 }], 500, "ease-in", () => {
      sequenceIndex = (sequenceIndex + 1) % sequences.length;
      sequence.textContent = sequences[sequenceIndex];
      animate(sequence, [{ opacity: 0 }, { opacity: 0.1 }], 700, "ease-out");
    });
    later(changeSequence, delay(6000, 8000));
  }
  function sync() {
    timers.forEach(clearTimeout); timers.clear();
    animations.forEach(a => a.cancel()); animations.clear();
    digit.textContent = "1"; phase = 0;
    sequence.textContent = sequences[0]; sequenceIndex = 0;
    const disabled = reduced.matches || narrow.matches;
    control.setAttribute("aria-disabled", String(disabled));
    control.tabIndex = disabled ? -1 : 0;
    control.setAttribute("aria-pressed", String(paused));
    if (active()) {
      later(flip, delay(2000, 3000));
      later(changeSequence, delay(6000, 8000));
    }
  }
  function toggle() {
    if (reduced.matches || narrow.matches) return;
    paused = !paused; sync();
  }
  control.addEventListener("click", toggle);
  control.addEventListener("keydown", event => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      if (!event.repeat) toggle();
    }
  });
  document.addEventListener("visibilitychange", sync);
  // Safari legacy support.
  for (const media of [reduced, narrow]) {
    if (media.addEventListener) media.addEventListener("change", sync);
    else if (media.addListener) media.addListener(sync);
  }
  sync();
})();
