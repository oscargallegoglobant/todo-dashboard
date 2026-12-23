# task-priority Specification

## Purpose

Lets users mark how important each task is (low, medium, or high) and see that importance at a glance as a colour-coded badge in the task list.

## Requirements

### Requirement: Task has a priority
Every task SHALL have exactly one priority, which MUST be one of `low`, `medium`, or `high`. A task MUST NOT exist without a priority.

#### Scenario: Priority is always one of the allowed values
- **WHEN** any task is shown in the task list
- **THEN** its priority is exactly one of `low`, `medium`, or `high`

### Requirement: New tasks default to low priority
When the user adds a task, the priority selector SHALL be preselected to Low. If the user does not change it, the task MUST be created with priority `low`.

#### Scenario: Add a task without touching the priority
- **WHEN** the user opens the Add Task form, enters a task name, and submits without changing the priority
- **THEN** the new task is created with priority `low` and shows a Low badge

#### Scenario: Add a task with a chosen priority
- **WHEN** the user enters a task name, selects High, and submits
- **THEN** the new task is created with priority `high` and shows a High badge

#### Scenario: Form resets to Low after adding
- **WHEN** the user adds a task with priority High
- **THEN** the Add Task form is cleared and its priority selector shows Low again

### Requirement: Priority can be edited
When the user edits a task, the priority selector SHALL be pre-filled with that task's current priority, and saving MUST store the selected priority on the task.

#### Scenario: Edit form shows current priority
- **WHEN** the user clicks Edit on a task with priority `medium`
- **THEN** the Edit Task form shows Medium selected

#### Scenario: Change priority while editing
- **WHEN** the user edits a task with priority `low`, selects High, and clicks Save Changes
- **THEN** the task's priority becomes `high` and its badge shows High

#### Scenario: Cancel edit keeps priority
- **WHEN** the user edits a task with priority `low`, selects High, and clicks Cancel
- **THEN** the task's priority remains `low`

### Requirement: Priority is shown as a colour-coded badge
Each task in the list SHALL display a filled pill badge next to its title showing the priority label: "Low" on a yellow background with dark text, "Medium" on an orange background, and "High" on a red background. The badge MUST include the text label so that priority is not conveyed by colour alone.

#### Scenario: Badge for each priority
- **WHEN** the task list contains tasks with priorities `low`, `medium`, and `high`
- **THEN** they show a yellow "Low" badge, an orange "Medium" badge, and a red "High" badge respectively

### Requirement: Badge fades when a task is done
While a task is marked done, its priority badge SHALL be shown faded, matching the fade applied to the task's title and description. When the task is unmarked, the badge MUST return to full colour.

#### Scenario: Checking a task fades the badge
- **WHEN** the user checks the checkbox of a task with priority `high`
- **THEN** the High badge is shown faded along with the struck-through title

#### Scenario: Unchecking a task restores the badge
- **WHEN** the user unchecks a done task
- **THEN** its priority badge returns to full colour
