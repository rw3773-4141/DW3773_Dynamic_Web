import {useState} from 'react'
import {useDispatch, useSelector} from 'react-redux'
import TodoEdit from './TodoEdit'
import {removeTodo, editTodo, toggleTodo, selectIsToggling} from '../features/todosSlice.js'

const TodoItem = (props) => {
  const {todo} = props
  const dispatch = useDispatch()
  const isToggling = useSelector((state) => selectIsToggling(state, todo.id))
  // Whether this row is being edited belongs to this row.
  const [showEdit, setShowEdit] = useState(false)

  const handleDelete = () => {
    dispatch(removeTodo(todo.id))
  }

  const handleEditClick = () => {
    setShowEdit(!showEdit)
  }

  const handleSubmit = (id, newTitle) => {
    dispatch(editTodo({...todo, id, title: newTitle}))
    setShowEdit(false)
  }

  const handleToggle = () => {
    dispatch(toggleTodo({id: todo.id, done: !todo.done}))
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
          disabled={isToggling}
          aria-busy={isToggling}
          onChange={handleToggle}
          aria-label={`Mark ${todo.title} ${todo.done ? 'unfinished' : 'finished'}`}
          className="h-4 w-4 shrink-0 disabled:opacity-50"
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
