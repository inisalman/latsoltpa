import { SUBTESTS, SUBTEST_MAP, ALL_TOPICS, TOPIC_MAP, FULL_EXAM_CONFIG } from './meta.js';
import { VERBAL_PASSAGES, VERBAL_QUESTIONS } from './verbal.js';
import { NUMERIK_QUESTIONS } from './numerik.js';
import { PENALARAN_PASSAGES, PENALARAN_QUESTIONS } from './penalaran.js';

export { SUBTESTS, SUBTEST_MAP, ALL_TOPICS, TOPIC_MAP, FULL_EXAM_CONFIG };

export const ALL_PASSAGES = {
  ...VERBAL_PASSAGES,
  ...PENALARAN_PASSAGES,
};

export const ALL_QUESTIONS = [
  ...VERBAL_QUESTIONS,
  ...NUMERIK_QUESTIONS,
  ...PENALARAN_QUESTIONS,
];

export const QUESTION_MAP = Object.fromEntries(ALL_QUESTIONS.map((q) => [q.id, q]));

export function getQuestionsBySubtest(subtestId) {
  return ALL_QUESTIONS.filter((q) => q.subtest === subtestId);
}

export function getQuestionsByTopics(topicIds, { shuffle = false, limit = null } = {}) {
  const set = new Set(topicIds);
  let list = ALL_QUESTIONS.filter((q) => set.has(q.topic));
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
