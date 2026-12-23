# Tasks

## 1. Storage module

- [x] 1.1 Create `src/taskStorage.js` with the key `todo-dashboard.tasks`, and a `saveTasks(tasks)` that writes JSON inside `try/catch` and ignores failures. Verify by checking that `npm run lint` passes.
- [x] 1.2 Add `loadTasks()`, which reads and parses inside `try/catch`, returns `[]` for missing, invalid, or non-array data, drops entries without a string `id` and `title`, and defaults `description` and `status` to `''`. Verify by checking that `npm run lint` passes.
- [x] 1.3 If `add-task-priority` is applied, normalise a missing or unknown `priority` to `DEFAULT_PRIORITY` in `loadTasks`. Verify that a saved task without `priority` loads with a Low badge and that editing it shows Low selected.

## 2. Wire into the app

- [x] 2.1 In `src/App.jsx`, replace `useState([])` with `useState(loadTasks)` and add `useEffect(() => saveTasks(tasks), [tasks])`. Verify in `npm run dev` that adding, editing, toggling, and deleting tasks all survive a page reload with order preserved.

## 3. Verification

- [ ] 3.1 Run `npm run lint` and `npm run build` and verify both succeed.
- [ ] 3.2 In `npm run dev`, walk through every scenario in `specs/task-persistence/spec.md`:
  - a first visit with the key removed shows the empty list;
  - setting the key to `not json` and then to `{}` in DevTools makes the app load empty without errors;
  - reloading mid-edit returns the form to Add Task mode;
  - with storage blocked (e.g. by stubbing `localStorage.setItem` to throw in DevTools), task actions still work.
