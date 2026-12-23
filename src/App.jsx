import { useEffect, useState } from 'react'
import TaskForm from './components/TaskForm'
import TaskList from './components/TaskList'
import { loadTasks, saveTasks } from './taskStorage'

function App() {
  const [tasks, setTasks] = useState(loadTasks)
  const [editingTaskId, setEditingTaskId] = useState(null)

  useEffect(() => {
    saveTasks(tasks)
  }, [tasks])

  const editingTask = tasks.find((task) => task.id === editingTaskId) ?? null

  const handleAddTask = ({ title, description, priority }) => {
    const newTask = {
      id: crypto.randomUUID(),
      title,
      description,
      priority,
      status: '',
    }
    setTasks((prev) => [...prev, newTask])
  }

  const handleUpdateTask = ({ title, description, priority }) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === editingTaskId
          ? { ...task, title, description, priority }
          : task
      )
    )
    setEditingTaskId(null)
  }

  const handleToggleStatus = (id) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id
          ? { ...task, status: task.status === 'done' ? '' : 'done' }
          : task
      )
    )
  }

  const handleDeleteTask = (id) => {
    setTasks((prev) => prev.filter((task) => task.id !== id))
    if (editingTaskId === id) setEditingTaskId(null)
  }

  const handleEditTask = (task) => {
    setEditingTaskId(task.id)
  }

  const handleCancelEdit = () => {
    setEditingTaskId(null)
  }

  return (
    <div className="mx-auto flex max-w-xl flex-col gap-6 px-4 py-8">
      <h1 className="!text-3xl">Todo Dashboard</h1>

      <TaskForm
        key={editingTaskId ?? 'new'}
        editingTask={editingTask}
        onSubmit={editingTask ? handleUpdateTask : handleAddTask}
        onCancelEdit={handleCancelEdit}
      />

      <TaskList
        tasks={tasks}
        onToggleStatus={handleToggleStatus}
        onEdit={handleEditTask}
        onDelete={handleDeleteTask}
      />
    </div>
  )
}

export default App
