"use strict";
let state = loadState();
let activeLesson = lessons.find(l => l.id === state.currentLesson) ?? lessons[0];
let showNotes = false;
let noteSearch = "";
let noteLesson = "all";
let noteTopic = "";
let toastTimer = 0;
const app = document.querySelector("#app");
const titles = ["Meet Luau", "Variables & values", "Conditions", "Loops", "Functions", "Tables", "Roblox scripting", "Modules & organisation"];
const blurbs = ["Your first steps with code", "Give information a name", "Make decisions in your scripts", "Repeat instructions safely", "Package reusable instructions", "Keep related values together", "Create and control game objects", "Organise code into modules"];
const esc = (s) => s.replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
function persist() { saveState(state); applyPreferences(state); }
function progressPercent() { return Math.round(state.completed.length / titles.length * 100); }
function isUnlocked(id) { return id === 1 || state.completed.includes(id - 1) || state.completed.includes(id); }
function renderNav() { return `<nav class="lesson-nav" aria-label="Course lessons">${titles.map((title, i) => { const id = i + 1, done = state.completed.includes(id), locked = !isUnlocked(id); return `<button class="lesson-link ${activeLesson?.id === id && !reportView ? "active" : ""} ${done ? "done" : ""} ${locked ? "locked" : ""}" data-action="lesson" data-id="${id}" ${locked ? "disabled" : ""} aria-label="${locked ? "Locked: " : ""}Lesson ${id}: ${title}"><span class="lesson-number">${done ? "✓" : locked ? "•" : id}</span><span><span class="lesson-name">${title}</span><span class="lesson-sub">${locked ? "Complete the lesson before" : blurbs[i]}</span></span></button>`; }).join("")}</nav>`; }
let reportView = false;
function shell(content) { return `<div class="shell"><header class="topbar"><a class="brand" href="#" data-action="home"><span class="brand-mark">L</span><span>Luau Learning</span></a><div class="top-actions"><button class="button quiet secondary-action" data-action="settings">Aa&nbsp; Display</button><button class="button theme-toggle" data-action="theme-toggle" aria-pressed="${state.preferences.theme === "dark"}">${state.preferences.theme === "dark" ? "☀ Light mode" : "☾ Dark mode"}</button><button class="button" data-action="notes" aria-expanded="${showNotes}">▤&nbsp; Notes</button></div></header><div class="app-layout"><aside class="sidebar"><div class="course-label">Your course</div><div class="course-progress"><div class="progress-label"><span>Course progress</span><b>${progressPercent()}%</b></div><div class="progress-track" role="progressbar" aria-valuenow="${progressPercent()}" aria-valuemin="0" aria-valuemax="100"><div class="progress-fill" style="width:${progressPercent()}%"></div></div></div>${renderNav()}</aside><main id="main" class="main-content">${content}</main></div>${showNotes ? notesDrawer() : ""}</div>`; }
function home() { return `<section class="welcome"><div class="eyebrow">A friendly start with code</div><h1>Make your first ideas<br>come to life.</h1><p>Learn Luau one small step at a time. Try ideas, see what happens, and use your notes whenever you need them.</p><div class="hero-actions"><button class="button primary" data-action="continue">${state.completed.length ? "Continue learning" : "Start learning"} &nbsp;→</button><button class="button" data-action="report">View my report</button></div></section><div class="section-head"><div><h2>Your learning path</h2><p>Core ideas first, then Roblox scripting.</p></div><span class="eyebrow">${state.completed.length} of ${titles.length} complete</span></div><div class="objective-grid">${titles.map((t, i) => `<div class="objective">${i < 2 ? "Ready to learn" : "Coming in the next course update"}<br><b>Lesson ${i + 1}: ${t}</b></div>`).join("")}</div><p class="footer-note">Your progress is saved in this browser. Open Notes at any time to look up a concept.</p>`; }
function codeBox(code, label = "Luau example") { return `<div class="code-card"><div class="code-top"><span>${label}</span><button class="small-link" data-action="copy" data-code="${esc(code)}">Copy code</button></div><pre><code>${esc(code)}</code></pre></div>`; }
function field(a) { if (a.kind === "choice")
    return `<div class="options">${a.options.map((o, i) => `<label class="option"><input type="radio" name="${a.id}" value="${esc(o)}" ${state.answers[a.id] === o ? "checked" : ""}> ${esc(o)}</label>`).join("")}</div>`; const val = state.answers[a.id] ?? ""; return a.kind === "code" ? `<label class="eyebrow" for="answer-${a.id}">Your code</label><textarea class="answer-input" id="answer-${a.id}" rows="2" data-answer="${a.id}" spellcheck="false" placeholder="Type your Luau here">${esc(val)}</textarea>` : `<label class="eyebrow" for="answer-${a.id}">Your explanation</label><textarea class="answer-input" id="answer-${a.id}" rows="2" data-answer="${a.id}" placeholder="Write a short explanation">${esc(val)}</textarea>`; }
function activityCard(a, index, isCheck = false) { const done = state.results[a.id] !== undefined, correct = state.results[a.id]; return `<article class="activity-card" id="${a.id}"><div class="activity-top"><span class="activity-type">${isCheck ? "Knowledge check" : "Try it · " + a.kind}</span><span class="eyebrow">${index + 1}</span></div><h3>${esc(a.prompt)}</h3>${a.code ? codeBox(a.code, "Read the code") : ""}${field(a)}<div class="activity-actions"><button class="button primary" data-action="check" data-id="${a.id}">Check answer</button><button class="small-link" data-action="hint" data-id="${a.id}">Show a hint</button><button class="small-link" data-action="note-topic" data-topic="${esc(a.noteTopic)}">Notes: ${esc(a.noteTopic)} ↗</button></div>${state.hints.includes(a.id) ? `<div class="hint-text" role="note">💡 ${esc(a.hint)}</div>` : ""}${done ? `<div class="feedback ${correct ? "good" : "try"}" role="status"><b>${correct ? "That’s right!" : "Good try — have another go."}</b> ${esc(a.explanation)}${!correct ? ` <button class="small-link" data-action="review" data-topic="${esc(a.noteTopic)}">Review ${esc(a.noteTopic)} notes</button>` : ""}</div>` : ""}</article>`; }
function lessonPage(l) { const score = lessonScore(l.check.map(q => q.id), state), complete = state.completed.includes(l.id); return `<div class="lesson-heading"><span class="lesson-number">${complete ? "✓" : l.id}</span><div><div class="eyebrow">Lesson ${l.id} · about 10 minutes</div><h1>${esc(l.title)}</h1><p>${esc(l.subtitle)}</p></div></div><section class="lesson-section"><h2>By the end, you can…</h2><div class="objective-grid">${l.objectives.map(o => `<div class="objective">${esc(o)}</div>`).join("")}</div></section><section class="lesson-section"><h2>Let’s understand it</h2>${l.explanation.map(p => `<p>${esc(p)}</p>`).join("")}${codeBox(l.example)}<button class="small-link" data-action="read" data-text="${esc(l.explanation.join(" ") + " Example code: " + l.example)}">▶ Read this section aloud</button></section><section class="lesson-section"><div class="section-head"><div><div class="eyebrow">Practice · no score pressure</div><h2>Try a few ideas</h2></div></div>${l.activities.map((a, i) => activityCard(a, i)).join("")}</section><section class="lesson-section"><div class="eyebrow">Quick knowledge check</div><h2>Show what you remember</h2><p>These questions count toward your lesson check. Your practice above is just for learning.</p>${l.check.map((a, i) => activityCard(a, i, true)).join("")}<div class="callout">Current check: <b>${score.earned} of ${score.total}</b> correct. Answer every question correctly to mark this lesson complete. You can retry any question.</div>${complete ? `<div class="feedback good"><b>Lesson complete!</b> You can revisit it any time. ${l.id < 8 ? `Lesson ${l.id + 1} is now unlocked.` : "You’ve reached the end of this course."}</div>` : ""}<button class="button primary" data-action="finish" data-id="${l.id}">${complete ? "Review completion" : "Finish lesson check"} →</button></section><p class="footer-note">Made for beginners. Roblox-specific examples will be clearly labelled when they are introduced.</p>`; }
function notesDrawer() { const search = noteSearch.toLowerCase(); const filtered = notes.filter(n => (noteLesson === "all" || n.lesson === noteLesson) && (!noteTopic || n.topic === noteTopic) && (`${n.topic} ${n.body} ${n.code ?? ""}`.toLowerCase().includes(search))); return `<div class="notes-overlay" data-action="close-notes-bg"><aside class="notes-drawer" role="dialog" aria-modal="true" aria-labelledby="notes-title" data-panel="notes"><div class="drawer-head"><div><div class="eyebrow">Always here when you need it</div><h2 id="notes-title">Reference notes</h2></div><button class="icon-button" data-action="notes" aria-label="Close notes">✕</button></div><input class="notes-search" type="search" placeholder="Search notes…" aria-label="Search notes" value="${esc(noteSearch)}" data-search><div class="notes-topics">${["all", ...lessons.map(l => String(l.id))].map(id => `<button class="topic-chip ${String(noteLesson) === id ? "selected" : ""}" data-action="note-lesson" data-id="${id}">${id === "all" ? "All lessons" : `Lesson ${id}`}</button>`).join("")}</div>${noteTopic ? `<button class="small-link" data-action="clear-topic">Showing: ${esc(noteTopic)} ×</button>` : ""}<div aria-live="polite">${filtered.length ? filtered.map(n => `<article class="note-card"><div class="eyebrow">Lesson ${n.lesson}</div><h3>${esc(n.topic)}</h3><p>${esc(n.body)}</p>${n.code ? `<pre><code>${esc(n.code)}</code></pre><button class="small-link" data-action="copy" data-code="${esc(n.code)}">Copy example</button>` : ""}${n.common ? `<div class="callout"><b>Common mistake:</b> ${esc(n.common)}</div>` : ""}</article>`).join("") : `<p>No matching notes. Try another word or lesson.</p>`}</div><p class="footer-note">Official course notes are read-only. Your answers stay saved while this panel is open.</p></aside></div>`; }
function settingsPage() { return `<div class="eyebrow">Make learning comfortable</div><h1>Display & accessibility</h1><p>These choices are saved in this browser.</p><div class="settings-grid"><div class="setting-card"><label for="textSize">Text size <span>${state.preferences.textSize}%</span></label><input id="textSize" type="range" min="90" max="125" step="5" value="${state.preferences.textSize}" data-pref="textSize"></div><div class="setting-card"><label for="spacing">Letter spacing <span>${state.preferences.spacing}px</span></label><input id="spacing" type="range" min="0" max="2" step="0.5" value="${state.preferences.spacing}" data-pref="spacing"></div><div class="setting-card"><label for="tint">Background tint</label><select id="tint" data-pref="tint"><option value="default" ${state.preferences.tint === "default" ? "selected" : ""}>Soft grey</option><option value="warm" ${state.preferences.tint === "warm" ? "selected" : ""}>Warm cream</option><option value="cool" ${state.preferences.tint === "cool" ? "selected" : ""}>Cool mist</option></select></div><div class="setting-card"><label>Colour theme</label><p>Choose a light or dark appearance. Your choice is saved.</p><button class="button" data-action="theme-toggle">${state.preferences.theme === "dark" ? "☀ Switch to light mode" : "☾ Switch to dark mode"}</button></div><div class="setting-card"><label>Read aloud</label><p>Use your browser’s voice to hear a lesson section.</p><button class="button" data-action="read-current">▶ Read current lesson</button></div></div><section class="lesson-section"><h2>Progress & privacy</h2><p>Your work is stored in this browser using local storage. It is not sent to an account or server.</p><button class="button" data-action="reset">Reset saved progress</button></section>`; }
function reportPage() { return `<div class="section-head no-print"><div><div class="eyebrow">Your progress so far</div><h1>Learning report</h1><p>Print this page and choose “Save as PDF” to download a copy.</p></div><button class="button primary" data-action="print">Print / Save PDF</button></div><div class="report-page"><div class="no-print"><label class="eyebrow" for="learner-name">Learner name (optional)</label><input id="learner-name" class="answer-input" maxlength="80" data-learner-name value="${esc(state.learnerName)}" placeholder="Add a name to include it in the report"></div><div data-report-preview>${reportMarkup(state)}</div><div class="no-print lesson-section"><h2>Your reflection</h2><label class="eyebrow" for="learned">One thing I learned</label><textarea id="learned" class="answer-input" rows="2" data-reflection="learned">${esc(state.reflection.learned)}</textarea><label class="eyebrow" for="unsure">One thing I’m still unsure about</label><textarea id="unsure" class="answer-input" rows="2" data-reflection="unsure">${esc(state.reflection.unsure)}</textarea><label class="eyebrow" for="confidence">How confident do you feel about Luau?</label><select id="confidence" class="answer-input" data-reflection="confidence"><option value="">Choose…</option>${["Just starting", "A little more confident", "Ready to practise independently"].map(x => `<option ${state.reflection.confidence === x ? "selected" : ""}>${x}</option>`).join("")}</select></div></div>`; }
function refreshReportPreview() { const preview = document.querySelector("[data-report-preview]"); if (preview)
    preview.innerHTML = reportMarkup(state); }
function render() { persist(); const content = reportView ? reportPage() : activeLesson ? lessonPage(activeLesson) : home(); app.innerHTML = shell(content); }
function showToast(message) { document.querySelector(".toast")?.remove(); const el = document.createElement("div"); el.className = "toast"; el.textContent = message; el.setAttribute("role", "status"); document.body.append(el); window.clearTimeout(toastTimer); toastTimer = window.setTimeout(() => el.remove(), 2200); }
function getActivity(id) { return lessons.flatMap(l => [...l.activities, ...l.check]).find(a => a.id === id); }
function currentAnswer(id) { const radio = document.querySelector(`input[name="${CSS.escape(id)}"]:checked`); if (radio)
    return radio.value; return document.querySelector(`[data-answer="${CSS.escape(id)}"]`)?.value ?? state.answers[id] ?? ""; }
app.addEventListener("input", e => { const target = e.target; if (target.matches("[data-search]")) {
    noteSearch = target.value;
    const pos = target.selectionStart;
    render();
    const input = document.querySelector("[data-search]");
    input?.focus();
    input?.setSelectionRange(pos, pos);
    return;
} if (target.dataset.learnerName !== undefined) {
    state.learnerName = target.value;
    persist();
    refreshReportPreview();
} if (target.dataset.answer) {
    state.answers[target.dataset.answer] = target.value;
    persist();
} if (target.dataset.pref) {
    const key = target.dataset.pref;
    state.preferences[key] = (key === "tint" ? target.value : Number(target.value));
    persist();
    const label = target.closest(".setting-card")?.querySelector("label span");
    if (label)
        label.textContent = `${target.value}${key === "textSize" ? "%" : key === "spacing" ? "px" : ""}`;
} if (target.dataset.reflection) {
    state.reflection[target.dataset.reflection] = target.value;
    persist();
    refreshReportPreview();
} });
app.addEventListener("change", e => { const target = e.target; if (target.type === "radio") {
    state.answers[target.name] = target.value;
    persist();
} if (target.dataset.pref) {
    const key = target.dataset.pref;
    state.preferences[key] = (key === "tint" ? target.value : Number(target.value));
    persist();
    render();
} if (target.dataset.reflection) {
    state.reflection[target.dataset.reflection] = target.value;
    persist();
} });
app.addEventListener("click", async (e) => {
    const t = e.target;
    const button = t.closest("[data-action]");
    if (!button)
        return;
    const action = button.dataset.action, id = button.dataset.id ?? "";
    if (action === "close-notes-bg") {
        if (t.closest("[data-panel]"))
            return;
        showNotes = false;
        render();
        return;
    }
    if (action === "home") {
        e.preventDefault();
        reportView = false;
        activeLesson = undefined;
        render();
        return;
    }
    if (action === "continue") {
        reportView = false;
        activeLesson = lessons.find(l => isUnlocked(l.id) && !state.completed.includes(l.id)) ?? lessons[0];
        state.currentLesson = activeLesson.id;
        render();
        return;
    }
    if (action === "lesson") {
        const lesson = lessons.find(l => l.id === Number(id));
        if (lesson && isUnlocked(lesson.id)) {
            activeLesson = lesson;
            state.currentLesson = lesson.id;
            reportView = false;
            render();
        }
        return;
    }
    if (action === "notes") {
        showNotes = !showNotes;
        render();
        if (showNotes)
            document.querySelector("[data-search]")?.focus();
        return;
    }
    if (action === "note-lesson") {
        noteLesson = id === "all" ? "all" : Number(id);
        render();
        return;
    }
    if (action === "note-topic") {
        noteTopic = button.dataset.topic ?? "";
        showNotes = true;
        render();
        return;
    }
    if (action === "review") {
        noteTopic = button.dataset.topic ?? "";
        showNotes = true;
        render();
        return;
    }
    if (action === "clear-topic") {
        noteTopic = "";
        render();
        return;
    }
    if (action === "hint") {
        if (!state.hints.includes(id))
            state.hints.push(id);
        render();
        return;
    }
    if (action === "check") {
        const a = getActivity(id);
        if (!a)
            return;
        const answer = currentAnswer(id);
        state.answers[id] = answer;
        if (!answer.trim()) {
            showToast("Add an answer first, then check it.");
            return;
        }
        state.results[id] = isCorrect(a, answer);
        persist();
        render();
        return;
    }
    if (action === "finish") {
        const l = lessons.find(x => x.id === Number(id));
        const ready = l.check.every(q => state.results[q.id] === true);
        if (!ready) {
            showToast("Answer each knowledge-check question correctly to complete this lesson.");
            return;
        }
        if (!state.completed.includes(l.id))
            state.completed.push(l.id);
        state.completedAt = new Date().toISOString();
        if (l.id < 8)
            state.currentLesson = l.id + 1;
        persist();
        render();
        return;
    }
    if (action === "copy") {
        try {
            await navigator.clipboard.writeText(button.dataset.code ?? "");
            showToast("Code copied.");
        }
        catch {
            showToast("Copy is unavailable in this browser.");
        }
        return;
    }
    if (action === "theme-toggle") {
        state.preferences.theme = state.preferences.theme === "dark" ? "light" : "dark";
        render();
        return;
    }
    if (action === "settings") {
        reportView = false;
        activeLesson = undefined;
        render();
        return;
    }
    if (action === "read-current") {
        const l = activeLesson ?? lessons.find(x => x.id === state.currentLesson);
        speak(`${l.title}. ${l.explanation.join(" ")}`);
        return;
    }
    if (action === "read") {
        speak(button.dataset.text ?? "");
        return;
    }
    if (action === "report") {
        reportView = true;
        render();
        return;
    }
    if (action === "print") {
        window.print();
        return;
    }
    if (action === "reset") {
        if (window.confirm("Reset all saved answers and lesson progress in this browser? This cannot be undone.")) {
            state = freshState();
            activeLesson = lessons[0];
            reportView = false;
            render();
            showToast("Progress reset.");
        }
        return;
    }
});
app.addEventListener("keydown", e => { if (e.key === "Escape" && showNotes) {
    showNotes = false;
    render();
    document.querySelector('[data-action="notes"]')?.focus();
} });
applyPreferences(state);
render();
