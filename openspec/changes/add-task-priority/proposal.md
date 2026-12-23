# Proposal

## Why

Every task in the dashboard currently looks equally important, so users can't tell at a glance which ones need attention first. A simple three-level priority, colour-coded on each task, makes urgent work stand out without adding sorting or filtering complexity.

## What Changes

- Every task gets a required `priority` with one of three values: `low`, `medium`, or `high`. New tasks default to `low`.
- The Add Task / Edit Task form gets a priority selector (Low, Medium, High). It is preselected to Low when adding, and pre-filled with the task's current priority when editing.
- Each task in the list shows a filled pill badge with the priority label next to its title: Low is yellow (with dark text), Medium is orange, and High is red.
- The badge fades together with the title and description while the task is marked done, and returns to full colour when it is unchecked.

## Capabilities

### New Capabilities
- `task-priority`: Assigning a priority level to a task, editing it, and displaying it as a colour-coded badge in the task list.

### Modified Capabilities

_None. There are no existing specs in this project._

## Impact

- `src/App.jsx`: the task object gains a `priority` field; the add and update handlers accept and store it.
- `src/components/TaskForm.jsx`: new priority select; empty-form and edit pre-fill state include priority.
- `src/components/TaskItem.jsx`: renders the priority badge and its done-state fade.
- No new dependencies. Tasks live only in in-memory React state, so there is no stored data to migrate.
- Out of scope: sorting or filtering tasks by priority.
