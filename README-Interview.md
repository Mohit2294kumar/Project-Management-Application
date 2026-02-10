Project Management Tool — Interview Notes
=====================================

One-line summary
-----------------
- A simple Next.js client-side Project Management Tool that lets users add projects and move them between statuses (Pending → Active → Done).

Quick tech stack
----------------
- Framework: Next.js (App Router) with client components.
- UI: React + CSS modules + global CSS.
- State: Local React state (`useState`) in the top-level `Home` component.
- Persistence: None (in-memory only).

Core architecture & flow
-----------------------
- `Home` (`src/app/page.js`) owns the `projects` array and exposes two handlers:
  - `addProject(project)` — appends a new project with an `id`.
  - `updateStatus(id, newStatus)` — updates a project's `status`.
- `ProjectForm` (`src/app/components/ProjectForm.js`) — controlled form to create projects (`name`, `description`, `status`, `dueDate`) and calls `addProject`.
- `ProjectList` (`src/app/components/ProjectList.js`) — renders projects filtered by a `status` prop and provides buttons to change status via `updateStatus`.

Data model (observed)
---------------------
- Project object shape (standardized suggestion):
  - `id` (string|number)
  - `name` (string)
  - `description` (string)
  - `status` ("Pending" | "Active" | "Done")
  - `dueDate` (string, ISO date from input)

Strengths to emphasize in an interview
--------------------------------------
- Single source of truth: `projects` state lifted to top-level for consistent updates across lists.
- Clean separation of concerns: form, list, and top-level state management.
- Controlled components for predictable form behavior.

Limitations & opportunities (good to mention)
--------------------------------------------
- No persistence: data is lost on refresh. Solution: integrate REST/GraphQL API or `localStorage`.
- ID generation uses `projects.length + 1` (can collide). Use `crypto.randomUUID()` or server-generated IDs.
- Component prop mismatches: e.g., `project.js` expects `title`/`dueDateTime` while other components use `name`/`dueDate` — standardize model or add PropTypes/TypeScript.
- Minimal validation, accessibility, and error handling.

Demo script (30–60s)
---------------------
1. Run dev server: `npm run dev` (Next.js default).
2. Open app in browser; show header and `Add New Project` form.
3. Add a project (fill `Project Name`, `Description`, `Due Date`) and click `Add Project`.
4. Show it appearing in the `Pending` column; click `Active` to move it, then `Done`.
5. Explain where state lives and how to persist it.

Suggested answers to common interview questions
-----------------------------------------------
- Q: "Where is state and why?" — A: State is in `Home` to keep a single source of truth shared by multiple `ProjectList` columns; this simplifies synchronization.
- Q: "How to persist?" — A: Add an API (POST/PUT) and call it from `addProject`/`updateStatus`; use optimistic updates and reconcile with server responses. For offline/fast demo, `localStorage` or IndexedDB.
- Q: "How to fix id collisions?" — A: Use `crypto.randomUUID()`, a UUID library, or server-assigned ids.
- Q: "How to scale the state?" — A: Introduce Context/Redux/Zustand or move data fetching/state to server with pagination; memoize list items and virtualize long lists.

Quick talking points to rehearse
------------------------------
- Explain lift-state-up pattern and prop drilling tradeoffs.
- Point out the small inconsistencies and how you'd refactor to TypeScript for safety.
- Mention testing strategy: unit tests for handlers, React Testing Library for components, and e2e tests with Playwright/Cypress.

Next steps you can offer during the interview
--------------------------------------------
- Add persistence and show an optimistic update flow.
- Standardize the data model and convert to TypeScript.
- Add drag-and-drop between columns (react-beautiful-dnd) and tests.

Files to reference during discussion
-----------------------------------
- `src/app/page.js` — top-level `Home` and state handlers.
- `src/app/components/ProjectForm.js` — form for creating projects.
- `src/app/components/ProjectList.js` — lists and status buttons.
- `src/app/components/project.js` — presentational component (note: has prop name differences).

End of one-page interview notes.
