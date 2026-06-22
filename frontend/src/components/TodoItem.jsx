import { useState } from 'react'

function TodoItem({ todo, onToggle, onUpdate, onDelete }) {
  const [isEditing, setIsEditing] = useState(false)
  const [editTitle, setEditTitle] = useState(todo.title)

  const handleSave = () => {
    if (editTitle.trim()) {
      onUpdate(todo.id, editTitle)
      setIsEditing(false)
    }
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleSave()
    if (e.key === 'Escape') {
      setEditTitle(todo.title)
      setIsEditing(false)
    }
  }

  return (
    <div className={`todo-item ${todo.completed ? 'completed' : ''}`}>
      <input
        type="checkbox"
        className="todo-checkbox"
        checked={!!todo.completed}
        onChange={() => onToggle(todo.id)}
      />
      {isEditing ? (
        <input
          className="todo-edit-input"
          type="text"
          value={editTitle}
          onChange={(e) => setEditTitle(e.target.value)}
          onKeyDown={handleKeyDown}
          autoFocus
        />
      ) : (
        <span className="todo-title">{todo.title}</span>
      )}
      <div className="todo-actions">
        {isEditing ? (
          <>
            <button className="btn-save" onClick={handleSave}>Save</button>
            <button className="btn-cancel" onClick={() => { setEditTitle(todo.title); setIsEditing(false) }}>Cancel</button>
          </>
        ) : (
          <>
            <button className="btn-edit" onClick={() => setIsEditing(true)}>Edit</button>
            <button className="btn-delete" onClick={() => onDelete(todo.id)}>Delete</button>
          </>
        )}
      </div>
    </div>
  )
}

export default TodoItem
