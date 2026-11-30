import type { Activity, SavedState } from "../types";
export function isCorrect(activity: Activity, answer: string): boolean {
  const normal = (value: string) => value.trim().replace(/\s+/g, " ").toLowerCase();
  if (activity.kind === "text") return (activity.acceptable ?? [activity.answer]).some(term => normal(answer).includes(normal(term)));
  return (activity.acceptable ?? [activity.answer]).some(term => normal(answer) === normal(term));
}
export function lessonScore(ids: string[], state: SavedState): { earned:number; total:number } { return { earned: ids.filter(id => state.results[id]).length, total: ids.length }; }
