import {useState} from 'react'
import type {Task} from './task'
import {Todo} from './Todo'

export const App = () => {
  const [tasks, setTasks] = useState<Task[]>([
    {created: Date.now(), title: 'Learn TypeScript', description: 'Read the handbook', state: 'todo'}
  ])

  const toggleTask = (created: number) => {
    setTasks(
      tasks.map(task => (task.created === created ? {...task, state: task.state === 'done' ? 'todo' : 'done'} : task))
    )
  }

  const deleteTask = (created: number) => {
    setTasks(tasks.filter(task => !(task.created === created)))
  }

  const editTask = (created: number, updates: {title: string; description: string}) => {
    setTasks(tasks.map(task => (task.created === created ? {...task, ...updates} : task)))
  }

  const [title, setTitle] = useState('')
  const addTask = (event: React.FormEvent) => {
    event.preventDefault()
    setTasks([...tasks, {created: Date.now(), title, description: '', state: 'todo'}])
    setTitle('')
  }
  const renderTasks = (list: Task[]) =>
    list.map(task => (
      <Todo
        key={task.created}
        task={task}
        onToggle={() => toggleTask(task.created)}
        onDelete={() => deleteTask(task.created)}
        onEdit={updates => editTask(task.created, updates)}
      />
    ))

  return (
    <div className="app">
      <h1>TS Todo</h1>
      <form className="add-form" onSubmit={addTask}>
        <input
          className="add-input"
          value={title}
          onChange={e => setTitle(e.target.value)}
          placeholder="What needs doing?"
        />
        <button type="submit" className="btn btn--primary">
          Add
        </button>
      </form>
      <ul className="task-list">{renderTasks(tasks.filter(task => task.state !== 'done'))}</ul>
      <h3> Archive: </h3>
      <ul className="task-list">{renderTasks(tasks.filter(task => task.state === 'done'))}</ul>
    </div>
  )
}
