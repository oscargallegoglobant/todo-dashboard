# Tasks

## 1. Priority definitions

- [x] 1.1 Create `src/priority.js` exporting `DEFAULT_PRIORITY = 'low'` and a `PRIORITIES` map of `low`, `medium`, and `high`, each with its label and literal badge class string. Verify by checking that `npm run lint` passes.

## 2. Data model

- [x] 2.1 In `src/App.jsx`, make `handleAddTask` accept `priority` and store it on the new task, and make `handleUpdateTask` accept and merge `priority`. Verify by checking that `npm run lint` passes.

## 3. Form

- [x] 3.1 In `src/components/TaskForm.jsx`, add `priority: DEFAULT_PRIORITY` to `emptyForm`, copy `editingTask.priority` into the edit pre-fill, and include `priority` in the `onSubmit` payload. Verify that adding a task without touching the selector creates a Low task.
- [ ] 3.2 Add a labelled `<select name="priority">` with options rendered from `PRIORITIES`, styled like the existing inputs. Verify in `npm run dev` that it shows Low for a new task, resets to Low after adding, and shows the task's current priority when editing.

## 4. Badge

- [x] 4.1 In `src/components/TaskItem.jsx`, render a pill badge next to the title using the classes from `PRIORITIES[task.priority ?? DEFAULT_PRIORITY]`, with the title and badge in a flex row and the badge set to `shrink-0`. Verify in `npm run dev` that the badges show yellow "Low", orange "Medium", and red "High".
- [x] 4.2 Apply `opacity-60` to the badge when the task is done. Verify in `npm run dev` that checking a task fades the badge and unchecking restores it.

## 5. Verification

- [x] 5.1 Run `npm run lint` and `npm run build` and verify both succeed.
- [x] 5.2 In `npm run dev`, walk through every scenario in `specs/task-priority/spec.md` in both the light and dark themes. Include a cancelled edit that leaves the priority unchanged, and a long title that wraps without pushing the badge under the action buttons.
