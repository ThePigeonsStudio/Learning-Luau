# Contributing

Thanks for helping make Luau easier to learn. Keep examples correct, kind to beginners and focused on one idea at a time. Do not add copied workbook material or assets without permission.

## Add or update a lesson

1. Add a `Lesson` object to `src/content/lessons.ts` with the next numeric ID.
2. Add reference entries to `src/content/notes.ts`. Official notes are static, read-only content.
3. Keep lesson explanations concise, then include a runnable or clearly labelled Luau example.
4. Include practice activities and at least one knowledge-check item. Practice does not affect the knowledge-check score.
5. Update the course title list and short descriptions in `src/scripts/app.ts` when adding a lesson.
6. Review the content for syntax, answer alternatives, accessible labels and mobile fit.

## Content shapes

```ts
type Lesson = {
  id: number;
  title: string;
  subtitle: string;
  objectives: string[];
  explanation: string[];
  example: string;
  activities: Activity[];
  check: Activity[];
};

type Activity = {
  id: string; // Stable, unique key used to save the learner's response
  kind: "choice" | "text" | "code";
  prompt: string;
  code?: string;
  options?: string[]; // Required for choice activities
  answer: string;
  acceptable?: string[]; // Alternative accepted answers or text-assessment keywords
  hint: string;
  explanation: string;
  noteTopic: string; // Exact topic title from the read-only notes
};

type Note = {
  lesson: number;
  topic: string;
  body: string;
  code?: string;
  common?: string;
};
```

Text activities use simple keyword guidance, not a full understanding of natural language. State that limitation in learner-facing copy if you add more open-ended grading. Use unique activity IDs and avoid changing existing IDs so saved work can still be found.

## Development

Install dependencies with `npm install`, then start the local app using `npm run dev`. Run `npm run build` to check the production bundle. Keep lesson data out of interface rendering logic where practical and avoid adding dependencies for functionality already available in browsers.
