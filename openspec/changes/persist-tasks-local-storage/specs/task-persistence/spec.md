# Spec Delta

## Purpose

Keeps the user's tasks in the browser so they survive page reloads and browser restarts, without needing an account or a server.

## ADDED Requirements

### Requirement: Tasks survive a reload
The system SHALL save the full task list in the browser whenever it changes, and SHALL restore that list when the app is opened again in the same browser. Restored tasks MUST keep their title, description, done status, and order.

#### Scenario: Added task is still there after reload
- **WHEN** the user adds a task and reloads the page
- **THEN** the task is shown in the list with the same title and description

#### Scenario: Done status is kept
- **WHEN** the user checks a task as done and reloads the page
- **THEN** the task is still shown as done

#### Scenario: Edits are kept
- **WHEN** the user edits a task's title, saves, and reloads the page
- **THEN** the task shows the edited title

#### Scenario: Deleted task stays deleted
- **WHEN** the user deletes a task and reloads the page
- **THEN** the task does not reappear

#### Scenario: Order is kept
- **WHEN** the user has several tasks and reloads the page
- **THEN** the tasks are shown in the same order as before the reload

### Requirement: First visit starts empty
When no tasks have been saved in the browser, the app SHALL start with an empty task list.

#### Scenario: No saved data
- **WHEN** the user opens the app for the first time in a browser
- **THEN** the empty-list message is shown

### Requirement: Corrupt saved data does not break the app
If the saved task data cannot be read or is not a valid task list, the app MUST still load and SHALL start with an empty task list.

#### Scenario: Malformed saved data
- **WHEN** the saved task data is not valid JSON or is not a list of tasks, and the user opens the app
- **THEN** the app loads normally with an empty task list

### Requirement: App works when storage is unavailable
If the browser blocks or rejects storage (for example, storage is disabled or full), the app MUST keep working with in-memory tasks for the current session and MUST NOT show an error that prevents use.

#### Scenario: Storage disabled
- **WHEN** browser storage is unavailable and the user adds, edits, toggles, or deletes tasks
- **THEN** those actions work as normal for the current session

### Requirement: Only tasks are saved
The system SHALL save only the task list. Which task is being edited and any unsubmitted form input MUST NOT be restored after a reload.

#### Scenario: Reload while editing
- **WHEN** the user clicks Edit on a task, changes the title without saving, and reloads the page
- **THEN** the form is in Add Task mode and the task keeps its last saved title
