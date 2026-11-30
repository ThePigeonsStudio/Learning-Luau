# Luau Learning

An open-source, browser-based introduction to Luau for people who are new to programming. This first version establishes the course shell and delivers two lessons with hands-on practice.

## Who it is for

Beginners who want to understand core Luau ideas before moving on to Roblox Studio scripting.

## What works today

- Two complete lessons: **Meet Luau** and **Variables & values**.
- Choice, code-writing and short explanation activities, with hints and useful feedback.
- A read-only reference library with search and lesson filters, available from the header.
- Course navigation, lesson completion and progress saved in browser LocalStorage.
- A progress report with answer review, reflection fields and browser print-to-PDF.
- Read-aloud for lesson text and adjustable text size, letter spacing and background tint.
- Responsive layouts and keyboard focus indicators.

Lessons 3–8 are shown in the course map as future curriculum and are not yet available. The report currently covers the knowledge checks that exist in lessons 1–2. This starter release does not claim course mastery or provide a final-course assessment.

## Curriculum plan

1. Meet Luau — programs, Roblox Studio, `print()` and comments.
2. Variables & values — `local`, strings, numbers, booleans, `nil` and reassignment.
3. Conditions — `if`, comparisons and logic.
4. Loops — repetition and safe loop conditions.
5. Functions — parameters, arguments, returns and scope.
6. Tables — arrays, dictionaries, indexing and common table operations.
7. Roblox scripting — services, instances, properties, methods and events.
8. Modules & organisation — ModuleScripts and `require()`.

## Screenshots

Screenshots will be added after the interface is captured from a running browser.

## Technology

HTML, CSS, TypeScript, Vite and browser LocalStorage. There is no account, backend or required runtime service. The optional typeface is loaded from Google Fonts; system fonts are used as fallback.

## Run locally

Install a current Node.js release, then from the project folder:

```sh
npm install
npm run dev
```

Open the local address printed by Vite. To create a static production build, run `npm run build`; the output is written to `dist/` and can be served by any static file host.

## Progress and reports

Answers, completed lesson IDs, check results, hints, accessibility preferences and report reflections are stored in this browser's LocalStorage. Clearing browser site data removes them. Use **Display → Reset saved progress** to clear course data from inside the app. The report's **Print / Save PDF** button opens the browser print dialog; choose **Save as PDF**. No PDF library or server is required.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for the lesson and activity format. Course content lives separately from app logic in `src/content/`.

## Licence

This project is available under the MIT License; see [LICENSE](LICENSE). Lesson text and examples in this repository are original. No school workbook assets or text are included.

## Credits

Built with browser standards and the open-source TypeScript and Vite projects. Luau and Roblox are referenced for educational context; this project is not affiliated with Roblox Corporation.
