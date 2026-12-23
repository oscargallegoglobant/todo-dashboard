# Design

## Context

`App.jsx` owns `tasks` via `useState([])` and updates it through four handlers (add, update, toggle, delete), all using functional `setTasks` updates. `main.jsx` renders inside `StrictMode`, so in development, initialisers and effects run twice. Tasks have the shape `{ id, title, description, status }`, and `add-task-priority` adds `priority`. There is no test framework; `npm run lint` and `npm run build` are the available checks.

## Goals / Non-Goals

**Goals:**
- Persist with one load path and one save path, without touching each handler.
- Never let storage problems crash or block the UI.

**Non-Goals:**
- Syncing between open tabs (`storage` event), schema versioning beyond simple normalisation, and IndexedDB or any server.

## Decisions

**Storage module.** `src/taskStorage.js` exports `loadTasks()` and `saveTasks(tasks)` and uses a single key, `todo-dashboard.tasks`. Both wrap `localStorage` access in `try/catch`. `loadTasks` returns `[]` on any failure, and `saveTasks` silently does nothing on failure. This keeps `App.jsx` free of storage details. Alternative: inline the calls in `App.jsx`. Rejected, because the error handling would clutter the component.

**Load with a lazy initialiser.** Use `useState(loadTasks)` so storage is read once, synchronously, before the first render. This avoids an empty-list flash and avoids a load effect that would race with the save effect. Under StrictMode the initialiser may run twice, which is harmless because it only reads.

**Save with an effect on `tasks`.** Use `useEffect(() => saveTasks(tasks), [tasks])`. A single effect covers all four handlers and any future ones. On mount it writes back what was just loaded, which is redundant but harmless. Alternative: call save inside each handler. Rejected, because it is easy to forget in new handlers. The task list is small, so serialising on every change is cheap.

**Validate and normalise on load.** After `JSON.parse`, require an array, and keep only entries that are objects with a string `id` and a string `title`. Fill in defaults for `description: ''` and `status: ''`. If `add-task-priority` has shipped, also normalise a missing or unknown `priority` to `'low'`. This keeps tasks saved before that change ships valid, and keeps the edit form's `<select>` controlled. Invalid entries are dropped rather than failing the whole list.

**What is not stored.** `editingTaskId` and form state stay in memory only, as the spec requires.

## Risks / Trade-offs

- [Data is per browser and is lost if site data is cleared] → Accepted for this scope. The proposal states it.
- [Two open tabs overwrite each other, last write wins] → Accepted; cross-tab sync is a non-goal.
- [Saving fails silently when storage is full or blocked] → The user isn't warned that tasks won't persist. Acceptable for now; an indicator could be added later without changing the spec.
- [Ordering with `add-task-priority`] → Whichever change is applied second must make sure `priority` normalisation exists in `loadTasks`. This is listed as a task here, conditional on that change being present.

## Migration Plan

There is no existing stored data, so the first load starts empty. Rollback means removing the module and restoring `useState([])`. Any leftover key in localStorage is ignored.
