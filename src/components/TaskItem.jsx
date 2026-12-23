import { DEFAULT_PRIORITY, PRIORITIES } from '../priority'

function TaskItem({ task, onToggleStatus, onEdit, onDelete }) {
  const isDone = task.status === 'done'
  const priority = PRIORITIES[task.priority] ?? PRIORITIES[DEFAULT_PRIORITY]

  return (
    <li className="flex items-start gap-3 rounded-lg border border-[var(--border)] p-3 text-left">
      <input
        type="checkbox"
        checked={isDone}
        onChange={() => onToggleStatus(task.id)}
        className="mt-1.5 h-4 w-4 shrink-0 accent-[var(--accent)]"
        aria-label={`Mark "${task.title}" as ${isDone ? 'pending' : 'done'}`}
      />

      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2">
          <p
            className={`!m-0 min-w-0 font-medium break-words text-[var(--text-h)] ${
              isDone ? 'line-through opacity-60' : ''
            }`}
          >
            {task.title}
          </p>
          <span
            className={`shrink-0 rounded-full px-2 py-0.5 text-xs font-medium ${
              priority.badgeClass
            } ${isDone ? 'opacity-60' : ''}`}
          >
            {priority.label}
          </span>
        </div>
        {task.description && (
          <p
            className={`!m-0 mt-1 text-sm ${isDone ? 'line-through opacity-60' : ''}`}
          >
            {task.description}
          </p>
        )}
      </div>

      <div className="flex shrink-0 gap-2">
        <button
          type="button"
          onClick={() => onEdit(task)}
          className="rounded-md border border-[var(--border)] px-3 py-1 text-sm hover:bg-[var(--code-bg)]"
        >
          Edit
        </button>
        <button
          type="button"
          onClick={() => onDelete(task.id)}
          className="rounded-md border border-[var(--border)] px-3 py-1 text-sm text-red-500 hover:bg-[var(--code-bg)]"
        >
          Delete
        </button>
      </div>
    </li>
  )
}

export default TaskItem
