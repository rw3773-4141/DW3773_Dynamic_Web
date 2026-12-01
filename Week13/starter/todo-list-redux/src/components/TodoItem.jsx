import {useState} from 'react'
import {useDispatch} from 'react-redux'
import TodoEdit from './TodoEdit'
import {deleteTodo, updateTodo, toggleTodoDone} from '../api.js'
import {todoRemoved, todoUpdated} from '../features/todosSlice.js'

const TodoItem = (props) => {
  const {todo} = props
  const dispatch = useDispatch()
  // Whether this row is being edited belongs to this row.
  const [showEdit, setShowEdit] = useState(false)

  const handleDelete = async () => {
    await deleteTodo(todo.id)
    dispatch(todoRemoved(todo.id))
  }

  const handleEditClick = () => {
    setShowEdit(!showEdit)
  }

  const handleSubmit = async (id, newTitle) => {
    const updated = await updateTodo({...todo, id, title: newTitle})
    dispatch(todoUpdated(updated))
    setShowEdit(false)
  }

  const handleToggle = async () => {
    // PATCH changes done without replacing the title or id.
    const updated = await toggleTodoDone(todo.id, !todo.done)
    dispatch(todoUpdated(updated))
  }

  if (showEdit) {
    return <TodoEdit todo={todo} onSubmit={handleSubmit} />
  }

  return (
    <div className="flex items-center justify-between border-b border-gray-200 py-3">
      <label className="flex min-w-0 items-center gap-3">
        <input
          type="checkbox"
          checked={Boolean(todo.done)}
          onChange={handleToggle}
          aria-label={`Mark ${todo.title} ${todo.done ? 'unfinished' : 'finished'}`}
          className="h-4 w-4 shrink-0"
        />
        <span className={todo.done ? 'text-gray-400 line-through' : ''}>{todo.title}</span>
      </label>
      <div className="flex gap-3 text-sm">
        <button onClick={handleEditClick} className="text-blue-700">
          edit
        </button>
        <button onClick={handleDelete} className="text-red-600">
          delete
        </button>
      </div>
    </div>
  )
}

export default TodoItem
