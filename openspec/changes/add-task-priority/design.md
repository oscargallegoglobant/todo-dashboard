# Design

## Context

Tasks live in a `useState` array in `App.jsx` with the shape `{ id, title, description, status }`. `TaskForm` is remounted via a `key` whenever the editing target changes, so its initial state is the only place the edit pre-fill happens. `TaskItem` already applies `line-through opacity-60` to the title and description when `status === 'done'`. Styling is Tailwind v4 utilities plus CSS variables from `src/index.css`. There is no test framework; `npm run lint` and `npm run build` are the available checks.

## Goals / Non-Goals

**Goals:**
- Thread `priority` through the existing add, update, and render paths with minimal new structure.
- Keep the badge readable in both the light and dark themes.

**Non-Goals:**
- Sorting, filtering, or grouping by priority.
- Persisting tasks (they remain in memory only).
- Adding a test framework.

## Decisions

**Single source of truth for priority options.** Define the allowed values, labels, and badge classes in one small module (e.g. `src/priority.js`) exporting a `PRIORITIES` map and `DEFAULT_PRIORITY = 'low'`. Both `TaskForm` (to render `<option>`s) and `TaskItem` (to pick badge classes) read from it. Alternative: hard-code options in the form and a switch in the item. Rejected, because the two would drift.

**Form state includes priority.** `emptyForm` becomes `{ title: '', description: '', priority: DEFAULT_PRIORITY }`, and the edit pre-fill copies `editingTask.priority`. The existing generic `handleChange` already works for a `<select name="priority">`, so no new handler is needed. `onSubmit` passes `{ title, description, priority }`.

**Handlers store priority.** `handleAddTask` sets `priority` on the new task, and `handleUpdateTask` merges it alongside `title` and `description`. Toggle and delete are unchanged.

**Badge styling uses fixed Tailwind palette classes.** These are fixed, not theme variables:
- low: `bg-yellow-300 text-yellow-950`
- medium: `bg-orange-500 text-white`
- high: `bg-red-600 text-white`

The shape is a small rounded pill (`rounded-full px-2 py-0.5 text-xs font-medium`). Full class strings are written literally in the map so Tailwind's scanner picks them up. Alternative: new CSS variables per theme. Rejected as unnecessary, because filled backgrounds with explicit text colour already read well on both themes.

**Done fade reuses the existing rule.** The badge gets `opacity-60` under the same `isDone` condition as the title. No strike-through is applied to the badge.

**Layout.** The title and badge sit in a flex row (`flex items-center gap-2`) so long titles wrap without pushing the badge under the action buttons. The badge is `shrink-0`.

## Risks / Trade-offs

- [High badge red vs. Delete button red] → The badge uses a filled red background with white text, while Delete uses red text on a bordered button, so the two remain visually distinct.
- [A task without `priority` (e.g. from a future data source)] → `TaskItem` falls back to `DEFAULT_PRIORITY` when looking up the badge, so it never renders an empty or broken badge.
