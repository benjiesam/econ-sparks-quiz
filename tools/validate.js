// Checks every question file before you commit:  node tools/validate.js
const fs = require("fs"), path = require("path"), vm = require("vm");
const root = path.join(__dirname, "..");
const ctx = { window: {} };
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(root, "assets/topics.js"), "utf8"), ctx);
const files = fs.readdirSync(path.join(root, "data")).filter(f => /^topic-\d\.js$/.test(f)).sort();
files.forEach(f => vm.runInContext(fs.readFileSync(path.join(root, "data", f), "utf8"), ctx, { filename: f }));
const qs = ctx.window.ECON_QUESTIONS, topicIds = ctx.window.ECON_TOPICS.map(t => t.id);
const errors = [], ids = new Set(), texts = new Map();
qs.forEach((q, i) => {
  const where = q.id || `question #${i}`;
  if (!q.id) errors.push(`${where}: missing id`);
  else if (ids.has(q.id)) errors.push(`${where}: duplicate id`); else ids.add(q.id);
  if (!topicIds.includes(q.topic)) errors.push(`${where}: topic must be 1-6`);
  if (q.subtopic && parseInt(q.subtopic, 10) !== q.topic) errors.push(`${where}: subtopic ${q.subtopic} does not match topic ${q.topic}`);
  if (!q.text || !q.text.trim()) errors.push(`${where}: empty text`);
  if (!Array.isArray(q.options) || q.options.length !== 4) errors.push(`${where}: needs exactly 4 options`);
  else if (new Set(q.options).size !== 4) errors.push(`${where}: options repeat`);
  if (![0, 1, 2, 3].includes(q.answer)) errors.push(`${where}: answer must be 0-3`);
  if (!q.explanation) errors.push(`${where}: missing explanation`);
  if (!q.source) errors.push(`${where}: missing source`);
  if (q.svg && !/^<div class="diagram-wrap">[\s\S]*<\/svg><\/div>$/.test(q.svg.trim())) errors.push(`${where}: svg should be wrapped in <div class="diagram-wrap">`);
  const key = (q.text || "").toLowerCase().replace(/\W+/g, " ").trim();
  if (texts.has(key)) errors.push(`${where}: same text as ${texts.get(key)}`); else texts.set(key, where);
});
const summary = topicIds.map(t => {
  const list = qs.filter(q => q.topic === t);
  const dist = [0, 1, 2, 3].map(a => list.filter(q => q.answer === a).length).join("/");
  return `Topic ${t}: ${list.length} questions (${list.filter(q => q.source === "original").length} original), answers A/B/C/D = ${dist}`;
});
console.log(summary.join("\n"));
console.log(`Total: ${qs.length}`);
if (errors.length) { console.error("\n" + errors.length + " problem(s):\n" + errors.join("\n")); process.exit(1); }
console.log("All checks passed.");
