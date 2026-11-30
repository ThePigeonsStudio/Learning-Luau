import type { SavedState } from "../types";

const KEY = "luau-learning-progress-v1";
export function freshState(): SavedState { return { currentLesson: 1, completed: [], answers: {}, results: {}, hints: [], startedAt: new Date().toISOString(), learnerName: "", preferences: { textSize: 100, spacing: 0, tint: "default" }, reflection: { learned: "", unsure: "", confidence: "" } }; }
export function loadState(): SavedState {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return freshState();
    const value = JSON.parse(raw) as Partial<SavedState>;
    if (!value || typeof value !== "object" || !value.answers || !value.results || !Array.isArray(value.completed)) return freshState();
    return { ...freshState(), ...value, preferences: { ...freshState().preferences, ...value.preferences }, reflection: { ...freshState().reflection, ...value.reflection } };
  } catch { return freshState(); }
}
export function saveState(state: SavedState): void { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* The lesson still works when browser storage is unavailable. */ } }
