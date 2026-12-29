// Self-check for all loaded TOEIC Grammar topic banks.
// Usage: node verify_data.js
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const root = __dirname;
const ctx = { window: {} };
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(root, "js/topics.js"), "utf8"), ctx);

const dataDir = path.join(root, "js/data");
const files = fs.readdirSync(dataDir).filter((f) => f.endsWith(".js")).sort();
if (!files.length) {
  throw new Error("No topic data files found in js/data/");
}

let hasError = false;
const globalSeenQs = new Map();
for (const file of files) {
  vm.runInContext(fs.readFileSync(path.join(dataDir, file), "utf8"), ctx);
}

for (const [topicId, questions] of Object.entries(ctx.window.TOEIC_GRAMMAR_BANKS)) {
  const seenIds = new Set();
  const seenQs = new Set();
  const dist = { A: 0, B: 0, C: 0, D: 0 };
  const sets = {};
  const srcs = { ets: 0, course: 0, authored: 0 };
  const errs = [];

  if (questions.length !== 200) {
    errs.push(`Expected 200 questions, got ${questions.length}`);
  }

  for (const q of questions) {
    if (seenIds.has(q.id)) errs.push(`Duplicate id: ${q.id}`);
    seenIds.add(q.id);

    const normQ = String(q.question || "").toLowerCase().replace(/[^a-z0-9]/g, "").slice(0, 50);
    if (!normQ || !String(q.question || "").includes("______")) {
      errs.push(`Q#${q.id}: missing ______ blank`);
    }
    if (seenQs.has(normQ)) errs.push(`Q#${q.id}: duplicate stem "${q.question.slice(0, 50)}"`);
    seenQs.add(normQ);
    if (globalSeenQs.has(normQ)) {
      errs.push(`Q#${q.id}: cross-topic duplicate of ${globalSeenQs.get(normQ)}`);
    } else {
      globalSeenQs.set(normQ, `T${topicId}#${q.id}`);
    }

    for (const k of ["A", "B", "C", "D"]) {
      if (!q.options || !q.options[k] || !String(q.options[k]).trim()) {
        errs.push(`Q#${q.id}: missing option ${k}`);
      }
    }
    const vals = ["A", "B", "C", "D"].map((k) => String(q.options?.[k] || "").trim().toLowerCase());
    if (new Set(vals).size !== 4) errs.push(`Q#${q.id}: duplicate option values ${vals.join("/")}`);

    if (!["A", "B", "C", "D"].includes(q.answer)) {
      errs.push(`Q#${q.id}: invalid answer "${q.answer}"`);
    } else {
      dist[q.answer]++;
    }

    if (!q.explanation || q.explanation.length < 30) errs.push(`Q#${q.id}: short/empty explanation`);
    if (!q.source || !q.source.trim()) errs.push(`Q#${q.id}: missing source tag`);
    if (/ETS\s*202[67]/i.test(q.source || "")) errs.push(`Q#${q.id}: forbidden source "${q.source}"`);

    sets[q.set] = (sets[q.set] || 0) + 1;
    if (/^ETS\s*20(19|20|21|22|23|24|26|27)/i.test(q.source)) srcs.ets++;
    else if (/Biên soạn/i.test(q.source)) srcs.authored++;
    else srcs.course++;
  }

  for (let s = 1; s <= 10; s++) {
    if (sets[s] !== 20) errs.push(`Set ${s}: expected 20 questions, got ${sets[s] || 0}`);
  }

  console.log(`Topic ${topicId}: ${questions.length} Qs | dist=${JSON.stringify(dist)} | sets=${JSON.stringify(sets)} | sources=${JSON.stringify(srcs)}`);
  if (errs.length) {
    hasError = true;
    errs.forEach((e) => console.error("  ERROR:", e));
  }
}

if (hasError) process.exit(1);
console.log(`ALL CHECKS PASSED (${globalSeenQs.size} unique stems, 0 ETS 2026/2027)`);
