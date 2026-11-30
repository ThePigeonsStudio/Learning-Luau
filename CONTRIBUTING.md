# Contributing

Thanks for helping make Luau easier to learn. Keep explanations friendly to first-time programmers, examples accurate, and each activity focused on one idea. Do not add copied workbook material or assets without permission.

## Run the project

Open the top-level `index.html` in a browser. No software installation or build step is needed. Course files are loaded as ordinary local scripts, so keep the script order in `index.html` intact.

## Add a lesson

1. Add a lesson object to `src/content/lessons.js` and a matching short course title in `src/scripts/app.js`.
2. Add read-only reference entries to `src/content/notes.js`.
3. Give every activity a unique, stable `id` so existing saved answers remain connected to it.
4. Add varied practice, a hint, clear feedback and at least one knowledge-check question.
5. Keep examples valid Luau. Clearly label code that only runs in Roblox Studio.
6. Open `index.html` and check that the lesson, notes and answer feedback appear and work.

## Lesson and activity format

Lesson data is plain JavaScript in `src/content/lessons.js`:

```js
{
  id: 1,
  title: "Meet Luau",
  subtitle: "Your first steps with code",
  objectives: ["Use print()", "Recognise comments"],
  explanation: ["A program is a set of instructions a computer follows."],
  example: 'print("Hello, world!")',
  activities: [],
  check: []
}
```

Each activity is a regular object:

```js
{
  id: "l1-a1",
  kind: "choice", // "choice", "code", or "text"
  prompt: "What does print() do?",
  options: ["Shows output", "Creates a variable"],
  answer: "Shows output",
  hint: "Think about the function's name.",
  explanation: "print() writes a value to the Output window.",
  noteTopic: "print()"
}
```

For code questions, use `kind: "code"` and add an `answer`. For short explanations, use `kind: "text"`; optional `acceptable` keywords give simple guidance and do not fully judge a learner's understanding. `code` can show an example before a question. Notes use `lesson`, `topic`, `body`, and optional `code` and `common` properties.

## Keep it easy to use

- Keep official notes read-only.
- Keep the app usable offline from `index.html`; don't add package managers, remote fonts or required services.
- Use semantic labels and keyboard-accessible controls.
- Preserve current lesson IDs and activity IDs whenever possible so browser-saved progress is not lost.
