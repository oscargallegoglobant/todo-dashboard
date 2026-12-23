import { useState } from 'react'
import { DEFAULT_PRIORITY, PRIORITIES } from '../priority'

const emptyForm = { title: '', description: '', priority: DEFAULT_PRIORITY }

// The parent remounts this component (via a `key` keyed on the editing task id)
// whenever the editing target changes, so the initial state below always reflects it.
function TaskForm({ editingTask, onSubmit, onCancelEdit }) {
  const [form, setForm] = useState(
    editingTask
      ? {
          title: editingTask.title,
          description: editingTask.description,
          priority: editingTask.priority ?? DEFAULT_PRIORITY,
        }
      : emptyForm
  )

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!form.title.trim()) return

    onSubmit({
      title: form.title.trim(),
      description: form.description.trim(),
      priority: form.priority,
    })
    setForm(emptyForm)
  }

  const isEditing = Boolean(editingTask)

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-3 rounded-lg border border-[var(--border)] p-4 text-left"
    >
      <h2 className="!m-0 !text-lg">{isEditing ? 'Edit Task' : 'Add Task'}</h2>

      <label className="flex flex-col gap-1 text-sm">
        Task Name
        <input
          type="text"
          name="title"
          value={form.title}
          onChange={handleChange}
          placeholder="Task name"
          className="rounded-md border border-[var(--border)] bg-transparent px-3 py-2 text-base text-[var(--text-h)] outline-none focus:border-[var(--accent)]"
          required
        />
      </label>

      <label className="flex flex-col gap-1 text-sm">
        Description
        <textarea
          name="description"
          value={form.description}
          onChange={handleChange}
          placeholder="Task description"
          rows={3}
          className="resize-none rounded-md border border-[var(--border)] bg-transparent px-3 py-2 text-base text-[var(--text-h)] outline-none focus:border-[var(--accent)]"
        />
      </label>

      <label className="flex flex-col gap-1 text-sm">
        Priority
        <select
          name="priority"
          value={form.priority}
          onChange={handleChange}
          className="rounded-md border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-base text-[var(--text-h)] outline-none focus:border-[var(--accent)]"
        >
          {Object.entries(PRIORITIES).map(([value, { label }]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
      </label>

      <div className="flex gap-2">
        <button
          type="submit"
          className="rounded-md bg-[var(--accent)] px-4 py-2 text-sm font-medium text-white hover:opacity-90"
        >
          {isEditing ? 'Save Changes' : 'Add Task'}
        </button>
        {isEditing && (
          <button
            type="button"
            onClick={onCancelEdit}
            className="rounded-md border border-[var(--border)] px-4 py-2 text-sm font-medium hover:bg-[var(--code-bg)]"
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  )
}

export default TaskForm
