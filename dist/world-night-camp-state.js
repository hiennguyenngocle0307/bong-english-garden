import {forestNightQuestions, forestNightAreas} from './world-night-camp-data.js';
export const forestNightTotal = forestNightQuestions.length;
export function sanitizeForestCamp(raw = {}) {
  const n = Number.isSafeInteger(raw?.completedNights) ? raw.completedNights : 0;
  return {completedNights: Math.max(0, Math.min(forestNightTotal, n))};
}
export const currentForestNight = raw => forestNightQuestions[sanitizeForestCamp(raw).completedNights] || null;
export function answerForestNight(raw, optionIndex) {
  const camp = sanitizeForestCamp(raw), question = currentForestNight(camp);
  if (!question || !Number.isSafeInteger(optionIndex) || optionIndex < 0 || optionIndex >= question.options.length) return {camp, question, correct: false, invalid: true};
  if (!question.correct.includes(optionIndex)) return {camp, question, correct: false, hint: question.hint};
  const completedNights = camp.completedNights + 1, checkpoint = completedNights % 11 === 0;
  return {camp: {completedNights}, question, correct: true, completedNights, checkpoint, badge: checkpoint ? forestNightAreas[question.area].badge : null, finished: completedNights === forestNightTotal};
}
