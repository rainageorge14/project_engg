import { useState } from 'react'
import './App.css'

function App() {
  const [tasks, setTasks] = useState([])
  const [input, setInput] = useState('')
  const [filter, setFilter] = useState('all')

  // Add a new task
  const addTask = () => {
    if (input.trim()) {
      const newTask = {
        id: Date.now(), // simple unique id
        text: input.trim(),
        completed: false
      }
      setTasks([...tasks, newTask])
      setInput('')
    }
  }

  // Handle Enter key press
  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      addTask()
    }
  }

  // Toggle task completion
  const toggleComplete = (id) => {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, completed: !task.completed } : task
    ))
  }

  // Filter tasks based on current filter
  const filteredTasks = tasks.filter(task => {
    if (filter === 'active') return !task.completed
    if (filter === 'completed') return task.completed
    return true // 'all'
  })

  // Count remaining tasks
  const remainingTasks = tasks.filter(task => !task.completed).length

  return (
    <div className="app">
      <h1>Task Manager</h1>

      {/* Add Task Section */}
      <div className="add-task">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Enter a task..."
        />
        <button onClick={addTask}>Add</button>
      </div>

      {/* Filter Buttons */}
      <div className="filters">
        <button onClick={() => setFilter('all')} className={filter === 'all' ? 'active' : ''}>All</button>
        <button onClick={() => setFilter('active')} className={filter === 'active' ? 'active' : ''}>Active</button>
        <button onClick={() => setFilter('completed')} className={filter === 'completed' ? 'active' : ''}>Completed</button>
      </div>

      {/* Task List */}
      <ul className="task-list">
        {filteredTasks.map(task => (
          <li
            key={task.id}
            onClick={() => toggleComplete(task.id)}
            className={task.completed ? 'completed' : ''}
          >
            {task.text}
          </li>
        ))}
      </ul>

      {/* Task Count */}
      <div className="task-count">
        {remainingTasks} tasks remaining
      </div>
    </div>
  )
}

export default App
