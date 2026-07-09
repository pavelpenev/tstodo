import {useState} from 'react'
import type {Task} from './task'

interface Props {
  task: Task
  onToggle: () => void
  onDelete: () => void
  onEdit: (updates: {title: string; description: string}) => void
}

export const Todo = ({task, onToggle, onDelete, onEdit}: Props) => {
  const [isEditing, setIsEditing] = useState(false)
  const [title, setTitle] = useState(task.title)
  const [description, setDescription] = useState(task.description)

  const handleSave = (event: React.FormEvent) => {
    event.preventDefault()
    onEdit({title, description})
    setIsEditing(false)
  }

  const handleCancel = () => {
    setTitle(task.title)
    setDescription(task.description)
    setIsEditing(false)
  }

  if (isEditing) {
    return (
      <li className="task task--editing">
        <form className="task-form" onSubmit={handleSave}>
          <input className="task-input" value={title} onChange={e => setTitle(e.target.value)} />
          <textarea className="task-textarea" value={description} onChange={e => setDescription(e.target.value)} />
          <div className="task-actions">
            <button type="submit" className="btn btn--primary">
              Save
            </button>
            <button type="button" className="btn" onClick={handleCancel}>
              Cancel
            </button>
          </div>
        </form>
      </li>
    )
  }

  return (
    <li className={task.state === 'done' ? 'task task--done' : 'task'}>
      <div className="task-main">
        <h3 className="task-title">{task.title}</h3>
        {task.description && <p className="task-description">{task.description}</p>}
        <p className="task-meta">Created {new Date(task.created).toLocaleString()}</p>
      </div>
      <div className="task-actions">
        <button className="btn" onClick={onToggle}>
          {task.state === 'done' ? 'Mark todo' : 'Mark done'}
        </button>
        <button className="btn" onClick={() => setIsEditing(true)}>
          Edit
        </button>
        <button className="btn btn--danger" onClick={onDelete}>
          Delete
        </button>
      </div>
    </li>
  )
}
