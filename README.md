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
- A saved light/dark theme switch, plus read-aloud, adjustable text size, letter spacing and background tints.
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

HTML, CSS, plain JavaScript and browser LocalStorage. There are no packages, build tools, external fonts, account, backend or required internet connection.

## Run locally

Download or unzip the project, then open `index.html` in a current browser. You do not need to install anything or use a terminal. The page and its local lesson files work offline.

## Progress and reports

Answers, completed lesson IDs, check results, hints, accessibility preferences and report reflections are stored in this browser's LocalStorage. Clearing browser site data removes them. Use **Display → Reset saved progress** to clear course data from inside the app. The report's **Print / Save PDF** button opens the browser print dialog; choose **Save as PDF**. No PDF library or server is required.

Use the **Dark mode** button in the top bar to switch themes. The setting is saved in the same browser and restored when the page is reopened.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for the lesson and activity format. Course content lives separately from app logic in `src/content/`.

## Licence

This project is available under the MIT License; see [LICENSE](LICENSE). Lesson text and examples in this repository are original. No school workbook assets or text are included.

## Credits

Built with browser standards. Luau and Roblox are referenced for educational context; this project is not affiliated with Roblox Corporation.
