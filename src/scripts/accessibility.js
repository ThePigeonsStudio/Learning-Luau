"use strict";
function applyPreferences(state) {
    document.documentElement.style.setProperty("--reading-scale", `${state.preferences.textSize / 100}`);
    document.documentElement.style.setProperty("--letter-space", `${state.preferences.spacing}px`);
    document.documentElement.dataset.tint = state.preferences.tint;
    document.documentElement.dataset.theme = state.preferences.theme || "light";
    document.documentElement.style.colorScheme = state.preferences.theme === "dark" ? "dark" : "light";
}
function speak(text) { if (!("speechSynthesis" in window))
    return; window.speechSynthesis.cancel(); const utterance = new SpeechSynthesisUtterance(text); utterance.rate = 0.92; window.speechSynthesis.speak(utterance); }
