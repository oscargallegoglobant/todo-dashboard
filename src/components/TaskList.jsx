import TaskItem from './TaskItem'

function TaskList({ tasks, onToggleStatus, onEdit, onDelete }) {
  if (tasks.length === 0) {
    return <p className="text-sm">No tasks yet. Add one above to get started.</p>
  }

  return (
    <ul className="flex flex-col gap-2">
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          onToggleStatus={onToggleStatus}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </ul>
  )
}

export default TaskList
