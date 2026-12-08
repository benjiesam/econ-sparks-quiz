// Econ Sparks quiz engine. One engine for every topic; questions live in data/.
(function () {
  "use strict";

  const LETTERS = ["A", "B", "C", "D"];
  const params = new URLSearchParams(location.search);
  const topicParam = params.get("topic") || "all";
  const sourceParam = params.get("source") || "all"; // all | original | past
  const topics = window.ECON_TOPICS;
  const topic = topics.find(t => String(t.id) === topicParam) || null;

  // ---- Pick the question pool ----
  let pool = window.ECON_QUESTIONS.slice();
  if (topic) pool = pool.filter(q => q.topic === topic.id);
  if (sourceParam === "original") pool = pool.filter(q => q.source === "original");
  if (sourceParam === "past") pool = pool.filter(q => q.source !== "original");

  function shuffle(arr) { // Fisher-Yates
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  const defaultN = topic ? pool.length : 30; // Paper 1 has 30 questions
  const n = Math.min(pool.length, parseInt(params.get("n"), 10) || defaultN);
  const title = topic ? topic.name : "Mixed Paper 1 practice";
  const storeKey = "econsparks-best-" + (topic ? topic.id : "mixed") + "-" + sourceParam;

  // ---- Page chrome ----
  const $ = id => document.getElementById(id);
  document.title = "Econ Sparks · " + title;
  $("topbar-topic").textContent = topic ? "Topic " + topic.id + " · " + topic.name : title;
  $("tag").textContent = topic ? "Topic " + topic.id : "All topics";
  $("title").textContent = title;
  $("subtitle").textContent = topic
    ? "IGCSE Economics 0455 · Paper 1 style multiple choice"
    : n + " random questions across all six topics, like a real Paper 1";

  if (!pool.length) {
    $("quiz-container").innerHTML = '<p class="empty">No questions here yet. <a href="index.html">Back to topics</a></p>';
    return;
  }

  let questions, current, score, answered, selected;

  function start() {
    questions = shuffle(pool).slice(0, n);
    current = 0; score = 0;
    answered = new Array(questions.length).fill(null);
    selected = new Array(questions.length).fill(null);
    $("quiz-container").style.display = "flex";
    $("score-screen").classList.remove("show");
    render();
  }

  function sourceLabel(q) {
    return q.source === "original" ? "Original" : q.source;
  }

  function render() {
    const q = questions[current], total = questions.length;
    $("q-counter").textContent = "Question " + (current + 1) + " of " + total;
    $("score-badge").textContent = "Score: " + score;
    $("progress-fill").style.width = (current / total * 100) + "%";
    $("q-label").textContent = "Q" + (current + 1);
    $("q-year").textContent = q.subtopic || "";
    $("q-source").textContent = sourceLabel(q);
    $("q-text").textContent = q.text;
    $("q-diagram").innerHTML = q.svg || "";

    const optEl = $("options");
    optEl.innerHTML = "";
    q.options.forEach((opt, i) => {
      const btn = document.createElement("button");
      btn.className = "option";
      const letter = document.createElement("span");
      letter.className = "option-letter";
      letter.textContent = LETTERS[i];
      const label = document.createElement("span");
      label.textContent = opt;
      btn.append(letter, label);
      btn.onclick = () => choose(i);
      if (answered[current] !== null) {
        btn.disabled = true;
        if (i === q.answer) btn.classList.add("correct");
        else if (i === selected[current]) btn.classList.add("wrong");
      }
      optEl.appendChild(btn);
    });

    const fb = $("feedback"), ex = $("explanation");
    if (answered[current] !== null) {
      fb.className = "feedback show " + (answered[current] ? "correct-fb" : "wrong-fb");
      fb.textContent = answered[current]
        ? "✓ Correct!"
        : "✗ The answer is " + LETTERS[q.answer] + ": " + q.options[q.answer];
      if (q.explanation) {
        ex.innerHTML = "";
        const s = document.createElement("strong");
        s.textContent = "Why: ";
        ex.append(s, document.createTextNode(q.explanation));
        ex.className = "explanation show";
      } else ex.className = "explanation";
    } else {
      fb.className = "feedback"; fb.textContent = "";
      ex.className = "explanation"; ex.textContent = "";
    }

    $("btn-prev").style.visibility = current > 0 ? "visible" : "hidden";
    const nb = $("btn-next");
    nb.textContent = current === total - 1 ? "See results →" : "Next →";
    nb.disabled = answered[current] === null;
  }

  function choose(i) {
    if (answered[current] !== null) return;
    selected[current] = i;
    answered[current] = i === questions[current].answer;
    if (answered[current]) score++;
    render();
  }
  function nextQ() {
    if (answered[current] === null) return;
    if (current < questions.length - 1) { current++; render(); window.scrollTo({ top: 0, behavior: "smooth" }); }
    else showResults();
  }
  function prevQ() { if (current > 0) { current--; render(); } }

  function readBest() { try { return JSON.parse(localStorage.getItem(storeKey)); } catch (e) { return null; } }
  function writeBest(v) { try { localStorage.setItem(storeKey, JSON.stringify(v)); } catch (e) { /* storage unavailable */ } }

  function showResults() {
    $("quiz-container").style.display = "none";
    $("score-screen").classList.add("show");
    const total = questions.length, pct = Math.round(score / total * 100);
    $("final-score").textContent = score;
    $("final-total").textContent = "/ " + total;
    $("score-pct").textContent = pct + "%";
    $("score-title").textContent = pct === 100 ? "Perfect score!" : pct >= 70 ? "Great work!" : pct >= 40 ? "Keep practising" : "Keep going!";

    const best = readBest();
    let msg = "You scored " + score + " out of " + total + " (" + pct + "%) on " + title + ".";
    if (!best || pct > best.pct) { writeBest({ pct: pct, date: new Date().toISOString().slice(0, 10) }); if (best) msg += " New personal best!"; }
    else msg += " Your best is " + best.pct + "%.";
    $("score-msg").textContent = msg;

    const rl = $("review-list");
    rl.innerHTML = "";
    questions.forEach((q, idx) => {
      const div = document.createElement("div");
      div.className = "review-item";
      const dot = document.createElement("div");
      dot.className = "dot " + (answered[idx] ? "g" : "r");
      const txt = document.createElement("div");
      txt.className = "review-q";
      txt.textContent = q.text.length > 90 ? q.text.slice(0, 90) + "…" : q.text;
      if (!answered[idx]) {
        const sm = document.createElement("small");
        sm.textContent = "You chose " + LETTERS[selected[idx]] + ". " + (q.explanation || "");
        txt.appendChild(sm);
      }
      const ans = document.createElement("div");
      ans.className = "review-ans";
      ans.textContent = LETTERS[q.answer];
      div.append(dot, txt, ans);
      rl.appendChild(div);
    });
  }

  // Keyboard: A-D or 1-4 to answer, Enter / → for next, ← for previous
  document.addEventListener("keydown", e => {
    if ($("score-screen").classList.contains("show")) return;
    const k = e.key.toLowerCase();
    const idx = "abcd".indexOf(k) >= 0 ? "abcd".indexOf(k) : "1234".indexOf(k);
    if (idx >= 0 && k.length === 1) choose(idx);
    else if (k === "enter" || k === "arrowright") nextQ();
    else if (k === "arrowleft") prevQ();
  });

  $("btn-next").onclick = nextQ;
  $("btn-prev").onclick = prevQ;
  $("btn-restart").onclick = start;
  start();
})();
