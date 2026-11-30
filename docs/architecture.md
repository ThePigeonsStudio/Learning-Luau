# Architecture

The app is a static Vite site. `index.html` is the entry document and `src/scripts/app.ts` renders the navigation, lesson activities, notes drawer, display controls and report. Course content stays in `src/content/lessons.ts` and `src/content/notes.ts`; shared shapes are in `src/types/index.ts`.

Small modules handle LocalStorage (`storage.ts`), answer checks (`scoring.ts`), reading preferences and speech (`accessibility.ts`), and report rendering (`report.ts`). The app uses event delegation so rerendering views does not require a separate listener per card. It has no server-side component.

Saved state is stored under `luau-learning-progress-v1`. The loader supplies defaults and recovers from malformed JSON. Answers and preferences are saved as the learner works. Browser privacy settings or storage limits may still prevent persistence.
