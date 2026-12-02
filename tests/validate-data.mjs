import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import {
  ALL_QUESTIONS,
  ALL_PASSAGES,
  PACKAGES,
  ALL_TOPICS,
  getQuestionsByPack,
} from '../src/data/index.js';
import { hasDiagram, renderDiagram } from '../src/components/diagrams.js';
import { computeSessionAnalysis, toTpaScale } from '../src/engine/scoring.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

// 1. Validate total question count & package/subtest/topic breakdown
assert.equal(ALL_QUESTIONS.length, 600, `Expected 600 total questions, got ${ALL_QUESTIONS.length}`);
assert.equal(getQuestionsByPack('paket-1').length, 250, 'Paket 1 must contain 250 questions');
assert.equal(getQuestionsByPack('paket-2').length, 180, 'Paket 2 must contain 180 questions');
assert.equal(getQuestionsByPack('paket-3').length, 170, 'Paket 3 must contain 170 questions');

const bySubtest = { verbal: 0, numerik: 0, penalaran: 0 };
const byPackSubtest = {
  'paket-1': { verbal: 0, numerik: 0, penalaran: 0 },
  'paket-2': { verbal: 0, numerik: 0, penalaran: 0 },
  'paket-3': { verbal: 0, numerik: 0, penalaran: 0 },
};
const byTopic = {};
const seenIds = new Set();
const validKeys = new Set(['A', 'B', 'C', 'D', 'E']);

for (const q of ALL_QUESTIONS) {
  assert.ok(!seenIds.has(q.id), `Duplicate question ID: ${q.id}`);
  seenIds.add(q.id);

  assert.ok(q.pack in byPackSubtest, `Invalid pack on ${q.id}: ${q.pack}`);
  assert.ok(q.subtest in bySubtest, `Invalid subtest on ${q.id}: ${q.subtest}`);
  bySubtest[q.subtest]++;
  byPackSubtest[q.pack][q.subtest]++;
  byTopic[q.topic] = (byTopic[q.topic] || 0) + 1;

  assert.equal(q.options.length, 5, `${q.id} must have 5 options`);
  const keys = q.options.map((o) => o.key).join('');
  assert.equal(keys, 'ABCDE', `${q.id} option keys must be A-E, got ${keys}`);

  assert.ok(validKeys.has(q.answer), `${q.id} has invalid answer: ${q.answer}`);
  assert.ok(validKeys.has(q.pdfAnswer), `${q.id} has invalid pdfAnswer: ${q.pdfAnswer}`);
  assert.ok(q.explanation && q.explanation.trim().length > 8, `${q.id} missing explanation`);

  if (q.passageId) {
    assert.ok(ALL_PASSAGES[q.passageId], `${q.id} references missing passage ${q.passageId}`);
  }
  if (q.diagramId) {
    assert.ok(hasDiagram(q.diagramId), `${q.id} references missing diagram ${q.diagramId}`);
    assert.ok(renderDiagram(q.diagramId).includes('<svg'), `${q.id} diagram did not render SVG`);
  }
  if (q.explanationDiagramId) {
    assert.ok(hasDiagram(q.explanationDiagramId), `${q.id} missing explanation diagram ${q.explanationDiagramId}`);
    assert.ok(renderDiagram(q.explanationDiagramId).includes('<svg'), `${q.id} explanation diagram invalid`);
  }
  for (const opt of q.options) {
    assert.ok(opt.text && opt.text.trim().length > 0, `${q.id} option ${opt.key} missing text`);
    if (opt.diagramId) {
      assert.ok(hasDiagram(opt.diagramId), `${q.id} option ${opt.key} missing diagram ${opt.diagramId}`);
      assert.ok(renderDiagram(opt.diagramId).includes('<svg'), `${q.id} option ${opt.key} diagram invalid`);
    }
  }
}

assert.deepEqual(byPackSubtest['paket-1'], { verbal: 90, numerik: 100, penalaran: 60 }, 'Paket 1 breakdown mismatch');
assert.deepEqual(byPackSubtest['paket-2'], { verbal: 95, numerik: 50, penalaran: 35 }, 'Paket 2 breakdown mismatch');
assert.deepEqual(byPackSubtest['paket-3'], { verbal: 65, numerik: 60, penalaran: 45 }, 'Paket 3 breakdown mismatch');
assert.deepEqual(bySubtest, { verbal: 250, numerik: 210, penalaran: 140 }, 'Total subtest counts mismatch');

// Verify all 15 topics exist and match exact counts
assert.equal(ALL_TOPICS.length, 15, 'Expected 15 topics across 3 packages');
const expectedTopics = {
  sinonim: 80,
  antonim: 80,
  analogi: 45,
  pengelompokan: 25,
  wacana: 20,
  deret: 40,
  berpola: 20,
  aritmetika: 35,
  cerita: 55,
  'kuantitatif-pq': 25,
  'kecukupan-data': 25,
  'interpretasi-data': 10,
  logis: 50,
  analitis: 52,
  gambar: 38,
};
assert.deepEqual(byTopic, expectedTopics, 'Topic count distribution mismatch');

// Verify zero duplicate headwords within Sinonim & within Antonim
for (const topicId of ['sinonim', 'antonim']) {
  const seenWords = new Set();
  for (const q of ALL_QUESTIONS.filter((x) => x.topic === topicId)) {
    const word = q.prompt.split(/[^A-Za-z]/)[0].toUpperCase();
    assert.ok(!seenWords.has(word), `Duplicate ${topicId} headword detected: ${word} (${q.id})`);
    seenWords.add(word);
  }
}

// 2. Validate TPA 200-800 scoring formulas across all 3 packages
assert.equal(toTpaScale(0, 100), 200);
assert.equal(toTpaScale(50, 100), 500);
assert.equal(toTpaScale(100, 100), 800);

const mockSession = {
  id: 'test-3packs',
  mode: 'simulasi',
  questionIds: ['V-01', 'P2-V-01', 'P3-V-01', 'N-01', 'P2-N-11', 'P3-N-11', 'P-01', 'P2-P-01', 'P3-P-01'],
  answers: {
    'V-01': 'B',
    'P2-V-01': 'A',
    'P3-V-01': 'B',
    'N-01': 'B',
    'P2-N-11': 'B',
    'P3-N-11': 'C',
    'P-01': 'B',
    'P2-P-01': 'C',
    // P3-P-01 unanswered
  },
  flags: { 'P2-V-01': true },
  timeSpent: { 'V-01': 15, 'P2-V-01': 70, 'P3-V-01': 12, 'N-01': 22, 'P2-N-11': 30, 'P3-N-11': 18, 'P-01': 18, 'P2-P-01': 20, 'P3-P-01': 5 },
  elapsedSeconds: 210,
};

const analysis = computeSessionAnalysis(mockSession);
assert.equal(analysis.total, 9);
assert.equal(analysis.correct, 7);
assert.equal(analysis.wrong, 1);
assert.equal(analysis.unanswered, 1);
assert.equal(analysis.subtestStats.length, 3);
// Verbal: 2/3 -> 600, Numerik: 3/3 -> 800, Penalaran: 2/3 -> 600 => avg = 667
assert.equal(analysis.overallScaleScore, 667);

// 3. Enforce R-02 (0 em dashes) & zero BAPPENAS branding in src/ & index.html
async function collectFiles(dir) {
  const entries = await fs.readdir(dir, { withFileTypes: true });
  const files = [];
  for (const e of entries) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) {
      files.push(...(await collectFiles(full)));
    } else if (/\.(js|html|css)$/.test(e.name)) {
      files.push(full);
    }
  }
  return files;
}

const srcFiles = [...(await collectFiles(path.join(rootDir, 'src'))), path.join(rootDir, 'index.html')];
for (const file of srcFiles) {
  const text = await fs.readFile(file, 'utf8');
  assert.ok(!text.includes('\u2014'), `Em dash found in ${path.relative(rootDir, file)} (violates R-02)`);
  assert.ok(!/bappenas/i.test(text), `Forbidden BAPPENAS text found in ${path.relative(rootDir, file)}`);
}

const errataCount = ALL_QUESTIONS.filter((q) => q.errataNote).length;
console.log(
  `PASS: 600 soal terverifikasi (${PACKAGES[0].totalQuestions} Paket 1 + ${PACKAGES[1].totalQuestions} Paket 2 + ${PACKAGES[2].totalQuestions} Paket 3; ${bySubtest.verbal} Verbal, ${bySubtest.numerik} Numerik, ${bySubtest.penalaran} Penalaran; 80 Sinonim & 80 Antonim unik; 15 subtopik), seluruh diagram SVG & wacana valid, ${errataCount} catatan verifikasi tercatat, 0 em dash, skor TPA lolos.`
);
