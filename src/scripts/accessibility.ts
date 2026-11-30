import type { SavedState } from "../types";
export function applyPreferences(state: SavedState): void {
  document.documentElement.style.setProperty("--reading-scale", `${state.preferences.textSize / 100}`);
  document.documentElement.style.setProperty("--letter-space", `${state.preferences.spacing}px`);
  document.documentElement.dataset.tint = state.preferences.tint;
}
export function speak(text: string): void { if (!("speechSynthesis" in window)) return; window.speechSynthesis.cancel(); const utterance = new SpeechSynthesisUtterance(text); utterance.rate = 0.92; window.speechSynthesis.speak(utterance); }
