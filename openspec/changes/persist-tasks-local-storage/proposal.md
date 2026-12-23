# Proposal

## Why

Tasks exist only in in-memory React state, so reloading or closing the tab deletes every task the user has created. Saving them in the browser's localStorage lets the dashboard be used across sessions without adding a backend.

## What Changes

- The task list is saved to the browser's localStorage every time a task is added, edited, toggled, or deleted.
- When the app loads, it restores the saved task list. If nothing is saved yet, it starts empty, as it does today.
- If the saved data is missing, unreadable, or malformed, the app starts with an empty list instead of crashing.
- If localStorage is unavailable (e.g. blocked by browser settings) or full, the app keeps working in memory without saving.
- Only the task list is saved. Transient UI state, such as which task is being edited and unsaved form input, is not.

## Capabilities

### New Capabilities
- `task-persistence`: Saving the task list in the browser and restoring it on reload, including how missing or corrupt saved data is handled.

### Modified Capabilities

_None. There are no existing specs in this project._

## Impact

- `src/App.jsx`: task state is initialised from storage and written back whenever it changes.
- New small storage module (e.g. `src/taskStorage.js`) for load and save.
- No new dependencies and no backend.
- Data stays per browser and per device. There is no sync across devices or browsers, and clearing site data removes the tasks.
- Interaction with `add-task-priority`: tasks saved before that change ships won't have a `priority`. Loading normalises a missing priority to `low` (see design).
- Out of scope: syncing between open tabs, export/import, and cloud sync.
