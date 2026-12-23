import { DEFAULT_PRIORITY, PRIORITIES } from './priority'

const STORAGE_KEY = 'todo-dashboard.tasks'

export function saveTasks(tasks) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
  } catch {
    // Storage is blocked or full: keep working with in-memory tasks.
  }
}

function normaliseTask(entry) {
  if (
    entry === null ||
    typeof entry !== 'object' ||
    typeof entry.id !== 'string' ||
    typeof entry.title !== 'string'
  ) {
    return null
  }

  return {
    ...entry,
    description: typeof entry.description === 'string' ? entry.description : '',
    status: typeof entry.status === 'string' ? entry.status : '',
    priority: Object.hasOwn(PRIORITIES, entry.priority)
      ? entry.priority
      : DEFAULT_PRIORITY,
  }
}

export function loadTasks() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw === null) return []

    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []

    return parsed.map(normaliseTask).filter((task) => task !== null)
  } catch {
    return []
  }
}
