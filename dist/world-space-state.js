import {spaceQuestions,spaceStops} from './world-space-data.js';

export const spaceLessonTotal=spaceQuestions.length;
export function sanitizeSpaceTrip(raw={}){
  const n=Number.isSafeInteger(raw?.completedLessons)?raw.completedLessons:0;
  return {completedLessons:Math.max(0,Math.min(spaceLessonTotal,n))};
}
export const currentSpaceQuestion=raw=>spaceQuestions[sanitizeSpaceTrip(raw).completedLessons]||null;

export function answerSpaceQuestion(raw,optionIndex){
  const trip=sanitizeSpaceTrip(raw),question=currentSpaceQuestion(trip);
  if(!question||!Number.isSafeInteger(optionIndex)||optionIndex<0||optionIndex>=question.options.length)return {trip,question,correct:false,invalid:true};
  if(!question.correct.includes(optionIndex))return {trip,question,correct:false,hint:question.hint};
  const completedLessons=trip.completedLessons+1,checkpoint=completedLessons%4===0;
  return {trip:{completedLessons},question,correct:true,completedLessons,checkpoint,badge:checkpoint?spaceStops[question.stop].badge:null,finished:completedLessons===spaceLessonTotal};
}
