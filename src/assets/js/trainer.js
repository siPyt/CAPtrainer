"use strict";

const get = id => document.getElementById(id);
const all = questions.map((_, index) => index);
let baseline = newSession();
let temporary = null;
let order = all;
let roundResult = "";
let canSave = true;

function save() {
  if (canSave) {
    try {
      localStorage.setItem(storageKey, JSON.stringify(baseline));
    } catch {
      canSave = false;
    }
  }
  get("storage").textContent = canSave
    ? "First attempts saved in this browser on this device."
    : "Browser storage unavailable. Keep this tab open or print your study plan.";
}

function switchView(plan) {
  get("quiz").hidden = plan;
  get("plan").hidden = !plan;
  get("quiz-tab").setAttribute("aria-pressed", String(!plan));
  get("plan-tab").setAttribute("aria-pressed", String(plan));
  window.scrollTo(0, 0);
}

function drawNavigator(session) {
  const result = tally(session);
  get("completed").textContent = result.attempted + " / " + order.length;
  get("bar").max = order.length;
  get("bar").value = result.attempted;
  get("numbers").replaceChildren();
  for (const index of order) {
    const button = document.createElement("button");
    const answer = session.answers[index];
    const status = answer === null ? "unanswered"
      : answer === questions[index].answer ? "correct" : "review";
    button.textContent = index + 1;
    button.className = status;
    button.setAttribute("aria-label", "Question " + (index + 1) + ", " + status);
    if (index === session.position) button.setAttribute("aria-current", "step");
    button.addEventListener("click", () => showQuestion(index));
    get("numbers").append(button);
  }
  get("pace-label").textContent = temporary ? "Practice round" : "This week · 3 × 40 min";
  get("pace-tip").textContent = temporary
    ? "Practice scores are temporary. Your first attempts stay on the study plan."
    : result.attempted === all.length
      ? "All 30 questions complete. Open your study plan to see what to work on next."
      : result.attempted < 6
        ? "Start with questions 1–6 for a sample of every domain. Read each explanation."
        : "Work through 7–18 in session two and 19–30 in session three. Pause at any time.";
}

function drawOptions(item, selected) {
  get("options").replaceChildren();
  item.options.forEach((text, i) => {
    const label = get("choice-template").content.firstElementChild.cloneNode(true);
    const input = label.querySelector("input");
    const letter = letters[i];
    label.querySelector(".letter").textContent = letter;
    label.querySelector(".answer").textContent = text;
    input.value = letter;
    input.disabled = selected !== null;
    input.checked = selected === letter;
    if (selected !== null && (letter === item.answer || input.checked)) {
      const correct = letter === item.answer;
      label.classList.add(correct ? "right" : "wrong");
      label.querySelector(".mark").textContent = correct ? "✓" : "×";
    }
    get("options").append(label);
  });
}

function setReading(link, number) {
  link.href = "chapters.html#chapter-" + number;
  link.textContent = "Fourth edition · " + chapterReference(number) + " ↗";
}

function showQuestion(index, justAnswered = false) {
  const session = temporary || baseline;
  session.position = index;
  const item = questions[index];
  const selected = session.answers[index];
  const checked = selected !== null;
  const remaining = nextUnanswered(session, order);
  const number = order.indexOf(index) + 1;
  switchView(false);
  get("quiz-title").textContent = temporary ? "Retry missed questions" : "Practice diagnostic";
  const prefix = temporary ? "Retry " : "Question ";
  get("position").textContent = prefix + number + " of " + order.length;
  get("domain").textContent = domains[item.domain - 1].name;
  get("prompt").textContent = item.prompt;
  drawOptions(item, selected);
  get("check").hidden = get("unsure").hidden = checked;
  get("check").disabled = true;
  get("feedback").hidden = get("next").hidden = !checked;
  get("to-plan").hidden = !checked || remaining === undefined;
  if (checked) {
    const right = selected === item.answer;
    get("feedback").className = right ? "right" : "wrong";
    const verdict = right ? "Correct" : selected === unsure ? "Let's work it out" : "Review";
    get("grade").textContent = verdict + " · " + item.answer + " · " + item.topic;
    get("why").textContent = item.why;
    setReading(get("reading"), item.chapter);
    get("next").textContent = remaining === undefined
      ? temporary ? "Finish practice" : "View results"
      : "Next question →";
  }
  drawNavigator(session);
  save();
  if (justAnswered) {
    get("next").focus({ preventScroll: true });
    get("feedback").scrollIntoView({ block: "nearest" });
    get("next").scrollIntoView({ block: "nearest" });
  } else {
    get("prompt").focus({ preventScroll: true });
  }
}

function answer(choice) {
  const session = temporary || baseline;
  if (record(session, choice)) showQuestion(session.position, true);
}

function drawDrills(result) {
  get("drills").replaceChildren();
  const others = result.rows.filter(row => !row.missed.length)
    .sort((a, b) => b.weight - a.weight);
  for (const row of [...result.priority, ...others]) {
    const element = get("drill-template").content.firstElementChild.cloneNode(true);
    element.querySelector("h3").textContent = row.name;
    element.querySelector(".method").textContent = row.method;
    element.querySelector(".drill").textContent = row.drill;
    setReading(element.querySelector(".chapter-link"), row.chapter);
    element.querySelector("details p").textContent = row.solution;
    for (const index of row.missed) {
      const link = document.createElement("button");
      link.className = "text-button";
      link.textContent = "Review Q" + (index + 1) + " · " + questions[index].topic;
      link.addEventListener("click", () => {
        temporary = null;
        order = all;
        showQuestion(index);
      });
      element.querySelector(".links").append(link);
    }
    get("drills").append(element);
  }
}

function showPlan() {
  if (temporary && nextUnanswered(temporary, order) === undefined) {
    roundResult = "Last retry · " + tally(temporary).correct + " of " + order.length +
      " correct. Your first attempts are unchanged.";
    temporary = null;
    order = all;
  }
  const result = tally(baseline);
  const done = result.attempted === questions.length;
  switchView(true);
  get("retry-status").hidden = !roundResult;
  get("retry-status").textContent = roundResult;
  get("total").textContent = result.attempted
    ? result.correct + " correct out of " + result.attempted + " tried"
    : "Start with the first six";
  const focus = result.priority[0];
  get("advice").textContent = focus
    ? "Review " + focus.name + " first. Revisit " +
      focus.missed.map(i => questions[i].topic).join(", ") + "."
    : done ? "All correct. Try the six extra exercises without notes."
      : result.attempted < 6
        ? "Try one question per domain, then finish the full set for a clearer picture."
        : "No missed questions so far. Finish the set before choosing your next topic.";
  get("scores").replaceChildren();
  for (const row of result.rows) {
    const tr = get("scores").insertRow();
    tr.insertCell().textContent = row.name;
    tr.insertCell().textContent = row.weight + "%";
    tr.insertCell().textContent = row.attempted ? row.correct + " / " + row.attempted : "—";
  }
  get("resume").textContent = done ? "Review answers" : "Continue diagnostic";
  get("retry").hidden = !result.review.length;
  get("retry").textContent = temporary ? "Continue retry" : "Retry missed";
  get("week").textContent = done ? "Your next week" : "Your first week";
  get("sessions").replaceChildren();
  weeklyPlan(result).forEach((text, i) => {
    const step = document.createElement("li");
    const label = document.createElement("strong");
    label.textContent = "Session " + (i + 1) + " · 40 min";
    step.append(label, text);
    get("sessions").append(step);
  });
  drawDrills(result);
  get("plan-title").focus({ preventScroll: true });
}

get("options").addEventListener("change", () => { get("check").disabled = false; });
get("question-form").addEventListener("submit", event => {
  event.preventDefault();
  answer(new FormData(event.currentTarget).get("choice"));
});
get("unsure").onclick = () => answer(unsure);
get("next").onclick = () => {
  const index = nextUnanswered(temporary || baseline, order);
  if (index === undefined) showPlan();
  else showQuestion(index);
};
get("quiz-tab").onclick = () => {
  if (get("quiz").hidden) showQuestion((temporary || baseline).position);
};
for (const id of ["plan-tab", "guide", "to-plan"]) get(id).onclick = showPlan;
get("resume").onclick = () => {
  temporary = null;
  order = all;
  const index = baseline.answers.indexOf(null);
  showQuestion(index < 0 ? 0 : index);
};
get("retry").onclick = () => {
  if (!temporary) {
    temporary = newSession();
    order = tally(baseline).review;
    temporary.position = order[0];
    roundResult = "";
  }
  showQuestion(temporary.position);
};
get("reset").onclick = () => {
  if (!confirm("Erase your first attempts and start again? This cannot be undone.")) return;
  baseline = newSession();
  temporary = null;
  order = all;
  roundResult = "";
  showQuestion(0);
};
get("print").onclick = () => window.print();

try {
  baseline = readSession(localStorage.getItem(storageKey));
} catch {
  canSave = false;
}
if (baseline.answers.every(choice => choice !== null)) {
  save();
  showPlan();
} else {
  showQuestion(baseline.position);
}
