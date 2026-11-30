# Architecture

The app is a static browser site. Open `index.html` to start it. The page loads regular JavaScript files in order, so it also works when opened directly from disk. `src/scripts/app.js` renders navigation, lesson activities, the notes drawer, display controls and the report. Course content stays in `src/content/lessons.js` and `src/content/notes.js`.

Small scripts handle LocalStorage (`storage.js`), answer checks (`scoring.js`), reading preferences and speech (`accessibility.js`), and report rendering (`report.js`). They use ordinary browser globals instead of module imports because browsers restrict some imports from local files. The app uses event delegation so rerendering views does not require a separate listener per card. It has no server-side component.

Saved state is stored under `luau-learning-progress-v1`. The loader supplies defaults and recovers from malformed JSON. Answers and preferences are saved as the learner works. Browser privacy settings or storage limits may still prevent persistence.
