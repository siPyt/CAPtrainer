"use strict";

const element = id => document.getElementById(id);
const reviewKey = "captrainer.abok4.reviewed";
const perWeek = 3;
let stored = true;
let active;

function isChapter(n) {
  return Number.isInteger(n) && n >= 1 && n <= chapters.length;
}

function readReviews() {
  try {
    const value = localStorage.getItem(reviewKey);
    if (value) {
      const entries = JSON.parse(value);
      if (Array.isArray(entries)) return new Set(entries.filter(isChapter));
    }
  } catch (error) {
    if (!(error instanceof SyntaxError)) stored = false;
  }
  return new Set();
}

const reviewed = readReviews();

function updateProgress() {
  element("reviewed").checked = reviewed.has(active);
  element("count").textContent = reviewed.size + " / " + chapters.length;
  element("progress").max = chapters.length;
  element("progress").value = reviewed.size;
  element("storage").textContent = stored
    ? "Review marks stay in this browser, separate from your quiz score."
    : "Storage unavailable. Your marks last only while this page is open.";
  const pending = chapters.find(ch => ch.number > active && !reviewed.has(ch.number)) ||
    chapters.find(ch => !reviewed.has(ch.number));
  const link = element("continue");
  const showNext = pending && pending.number !== active;
  link.href = showNext ? "#chapter-" + pending.number : "index.html";
  link.textContent = showNext
    ? "Next unreviewed · Ch. " + pending.number + " →"
    : "Return to diagnostic →";
  for (const option of element("picker").options) {
    const item = chapters[option.index];
    const check = reviewed.has(item.number) ? "✓ " : "";
    option.textContent = check + item.number + ". " + item.title;
  }
  for (const link of element("trio").children) {
    const item = chapters[Number(link.dataset.chapter) - 1];
    const check = reviewed.has(item.number) ? "✓ " : "";
    link.textContent = check + item.number + ". " + item.title;
  }
}

function showChapter() {
  const number = Number(location.hash.match(/^#chapter-(\d+)$/)?.[1]);
  active = isChapter(number) ? number : (chapters.find(c => !reviewed.has(c.number))?.number || 1);
  const chapter = chapters[active - 1];
  const week = Math.floor((active - 1) / perWeek);
  const start = week * perWeek;
  element("picker").value = active;
  element("reference").textContent = chapterReference(active);
  element("session-number").textContent = "Session " + (active - start) + " of " + perWeek;
  element("lesson").textContent = chapter.title;
  element("idea").textContent = chapter.idea;
  element("exercise").textContent = chapter.prompt;
  element("solution").textContent = chapter.solution;
  element("reasoning").open = false;
  element("previous").hidden = active === 1;
  element("previous").href = "#chapter-" + (active - 1);
  const last = active === chapters.length;
  element("next-lesson").href = last ? "index.html" : "#chapter-" + (active + 1);
  element("next-lesson").textContent = last ? "Diagnostic →" : "Next chapter →";
  const weeks = Math.ceil(chapters.length / perWeek);
  element("group").textContent = "Week " + (week + 1) + " of " + weeks;
  element("trio").replaceChildren();
  for (const item of chapters.slice(start, start + perWeek)) {
    const link = document.createElement("a");
    link.href = "#chapter-" + item.number;
    link.dataset.chapter = item.number;
    if (item.number === active) link.setAttribute("aria-current", "step");
    element("trio").append(link);
  }
  updateProgress();
  window.scrollTo(0, 0);
  element("lesson").focus({ preventScroll: true });
}

for (const item of chapters) element("picker").add(new Option("", item.number));
element("picker").addEventListener("change", event => {
  location.hash = "chapter-" + event.target.value;
});
element("reviewed").addEventListener("change", event => {
  if (event.target.checked) reviewed.add(active);
  else reviewed.delete(active);
  if (stored) {
    try {
      localStorage.setItem(reviewKey, JSON.stringify([...reviewed]));
    } catch {
      stored = false;
    }
  }
  updateProgress();
});
window.addEventListener("storage", event => {
  if (event.key === reviewKey || event.key === null) {
    const updated = readReviews();
    reviewed.clear();
    for (const n of updated) reviewed.add(n);
    updateProgress();
  }
});
window.addEventListener("hashchange", showChapter);
showChapter();
