"use strict";

const letters = "ABCD";
const unsure = "?";
const storageKey = "captrainer.diagnostic.v1";

function newSession() {
  return { position: 0, answers: Array(questions.length).fill(null) };
}

// Only first attempts count. A practice round uses a separate, temporary session.
function readSession(raw) {
  try {
    const { position, answers } = JSON.parse(raw);
    if (Number.isInteger(position) && position >= 0 && position < questions.length &&
        Array.isArray(answers) && answers.length === questions.length &&
        answers.every(value => [null, ...letters, unsure].includes(value))) {
      return { position, answers };
    }
  } catch {
    // No saved record or an incomplete write. A fresh attempt is still usable.
  }
  return newSession();
}

function record(session, letter) {
  if (session.answers[session.position] !== null || ![...letters, unsure].includes(letter)) {
    return false;
  }
  session.answers[session.position] = letter;
  return true;
}

function nextUnanswered(session, order) {
  const start = order.indexOf(session.position) + 1;
  return [...order.slice(start), ...order.slice(0, start)]
    .find(index => session.answers[index] === null);
}

function tally(session) {
  const rows = domains.map(domain => ({
    ...domain, correct: 0, attempted: 0, total: 0, missed: [],
  }));
  const review = [];
  let correct = 0;
  let attempted = 0;
  questions.forEach((question, index) => {
    const row = rows[question.domain - 1];
    const choice = session.answers[index];
    row.total++;
    if (choice === null) return;
    attempted++;
    row.attempted++;
    if (choice === question.answer) {
      row.correct++;
      correct++;
    } else {
      review.push(index);
      row.missed.push(index);
    }
  });

  // Divide by total items in the domain so a single early miss doesn't count as a 100% gap.
  const gap = row => row.weight * row.missed.length / row.total;
  const priority = rows.filter(row => row.missed.length)
    .sort((a, b) => gap(b) - gap(a) || b.weight - a.weight);
  return { rows, review, attempted, correct, priority };
}

function weeklyPlan(result) {
  if (result.attempted < questions.length) {
    return [
      "Start with questions 1–6. Spend 15 minutes answering, 15 reviewing the reasoning " +
        "and 10 explaining one solution aloud.",
      "Work through 7–18 for 25 minutes. Use 15 minutes to revisit your toughest topic " +
        "and try its extra exercise below.",
      "Work through 19–30 for 25 minutes. Use 15 minutes to review your results and " +
        "choose the first two topics for next week.",
    ];
  }
  const focus = result.priority.slice(0, 2);
  const byWeight = [...result.rows].sort((a, b) => b.weight - a.weight);
  for (const row of byWeight) {
    if (focus.length === 2) break;
    if (!focus.includes(row)) focus.push(row);
  }
  const study = focus.map(row => {
    const item = questions[row.missed[0]];
    const topic = item?.topic || row.name;
    const chapter = item?.chapter || row.chapter;
    return topic + " · " + chapterReference(chapter) + ". Spend 15 minutes reviewing the " +
      "idea, 15 on the chapter exercise and 10 explaining a new example without notes.";
  });
  const last = result.review.length
    ? "Retry missed items from memory for 20 minutes. Spend 20 minutes explaining why " +
      "the other answers fail, and write a fresh example for any remaining gap."
    : "Spend 20 minutes changing numbers or assumptions in three examples. Use the next " +
      "20 to solve them from scratch and check your units and assumptions.";
  return [...study, last];
}
