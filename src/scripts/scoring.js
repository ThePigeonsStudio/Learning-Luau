"use strict";
function isCorrect(activity, answer) {
    const normal = (value) => value.trim().replace(/\s+/g, " ").toLowerCase();
    if (activity.kind === "text")
        return (activity.acceptable ?? [activity.answer]).some(term => normal(answer).includes(normal(term)));
    return (activity.acceptable ?? [activity.answer]).some(term => normal(answer) === normal(term));
}
function lessonScore(ids, state) { return { earned: ids.filter(id => state.results[id]).length, total: ids.length }; }
