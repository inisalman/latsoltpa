import {
  PACKAGES,
  PACKAGE_MAP,
  SUBTESTS,
  SUBTEST_MAP,
  ALL_TOPICS,
  TOPIC_MAP,
  FULL_EXAM_CONFIG,
} from './meta.js';
import { VERBAL_PASSAGES, VERBAL_QUESTIONS } from './verbal.js';
import { NUMERIK_QUESTIONS } from './numerik.js';
import { PENALARAN_PASSAGES, PENALARAN_QUESTIONS } from './penalaran.js';
import { PAKET2_VERBAL_PASSAGES, PAKET2_VERBAL_QUESTIONS } from './paket2-verbal.js';
import { PAKET2_NUMERIK_QUESTIONS } from './paket2-numerik.js';
import { PAKET2_PENALARAN_PASSAGES, PAKET2_PENALARAN_QUESTIONS } from './paket2-penalaran.js';
import { PAKET3_VERBAL_PASSAGES, PAKET3_VERBAL_QUESTIONS } from './paket3-verbal.js';
import { PAKET3_NUMERIK_QUESTIONS } from './paket3-numerik.js';
import { PAKET3_PENALARAN_PASSAGES, PAKET3_PENALARAN_QUESTIONS } from './paket3-penalaran.js';

export { PACKAGES, PACKAGE_MAP, SUBTESTS, SUBTEST_MAP, ALL_TOPICS, TOPIC_MAP, FULL_EXAM_CONFIG };

export const ALL_PASSAGES = {
  ...VERBAL_PASSAGES,
  ...PENALARAN_PASSAGES,
  ...PAKET2_VERBAL_PASSAGES,
  ...PAKET2_PENALARAN_PASSAGES,
  ...PAKET3_VERBAL_PASSAGES,
  ...PAKET3_PENALARAN_PASSAGES,
};

const PAKET1_QUESTIONS = [
  ...VERBAL_QUESTIONS,
  ...NUMERIK_QUESTIONS,
  ...PENALARAN_QUESTIONS,
].map((q) => ({ ...q, pack: 'paket-1' }));

const PAKET2_QUESTIONS = [
  ...PAKET2_VERBAL_QUESTIONS,
  ...PAKET2_NUMERIK_QUESTIONS,
  ...PAKET2_PENALARAN_QUESTIONS,
];

const PAKET3_QUESTIONS = [
  ...PAKET3_VERBAL_QUESTIONS,
  ...PAKET3_NUMERIK_QUESTIONS,
  ...PAKET3_PENALARAN_QUESTIONS,
];

export const ALL_QUESTIONS = [...PAKET1_QUESTIONS, ...PAKET2_QUESTIONS, ...PAKET3_QUESTIONS];

export const QUESTION_MAP = Object.fromEntries(ALL_QUESTIONS.map((q) => [q.id, q]));

export function getQuestionsByPack(packId = 'all') {
  if (!packId || packId === 'all') return ALL_QUESTIONS;
  return ALL_QUESTIONS.filter((q) => q.pack === packId);
}

export function getQuestionsBySubtest(subtestId, packId = 'all') {
  return getQuestionsByPack(packId).filter((q) => q.subtest === subtestId);
}

export function getQuestionsByTopics(topicIds, { packId = 'all', shuffle = false, limit = null } = {}) {
  const set = new Set(topicIds);
  let list = getQuestionsByPack(packId).filter((q) => set.has(q.topic));
  if (shuffle) {
    list = [...list];
    for (let i = list.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [list[i], list[j]] = [list[j], list[i]];
    }
  }
  if (limit && limit > 0 && limit < list.length) {
    list = list.slice(0, limit);
  }
  return list;
}

export function getTopicCountsForPack(packId = 'all') {
  const counts = {};
  for (const q of getQuestionsByPack(packId)) {
    counts[q.topic] = (counts[q.topic] || 0) + 1;
  }
  return counts;
}
