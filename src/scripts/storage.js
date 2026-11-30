"use strict";
const KEY = "luau-learning-progress-v1";
function freshState() { return { currentLesson: 1, completed: [], answers: {}, results: {}, hints: [], startedAt: new Date().toISOString(), learnerName: "", preferences: { textSize: 100, spacing: 0, tint: "default", theme: "light" }, reflection: { learned: "", unsure: "", confidence: "" } }; }
function loadState() {
    try {
        const raw = localStorage.getItem(KEY);
        if (!raw)
            return freshState();
        const value = JSON.parse(raw);
        if (!value || typeof value !== "object" || !value.answers || !value.results || !Array.isArray(value.completed))
            return freshState();
        return { ...freshState(), ...value, preferences: { ...freshState().preferences, ...value.preferences }, reflection: { ...freshState().reflection, ...value.reflection } };
    }
    catch {
        return freshState();
    }
}
function saveState(state) { try {
    localStorage.setItem(KEY, JSON.stringify(state));
}
catch { /* The lesson still works when browser storage is unavailable. */ } }
