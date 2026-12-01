import {useState} from 'react'
import {useDispatch} from 'react-redux'
import {createTodo} from '../api.js'
import {todoAdded} from '../features/todosSlice.js'

const TodoCreate = () => {
  const dispatch = useDispatch()
  // the input's text lives here -- this component owns it, because nobody
  // else needs to know what you are halfway through typing
  const [title, setTitle] = useState('')

  const handleChange = (event) => {
    setTitle(event.target.value)
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (!title.trim()) return
    const newTodo = await createTodo(title.trim())
    dispatch(todoAdded(newTodo))
    setTitle('')
  }

  return (
    <form onSubmit={handleSubmit} className="flex gap-2 mb-6">
      <input
        type="text"
        aria-label="New todo"
        value={title}
        onChange={handleChange}
        placeholder="What needs doing?"
        className="flex-1 border border-gray-300 rounded px-3 py-2"
      />
      <button className="bg-blue-900 text-white px-5 py-2 rounded">Add</button>
    </form>
  )
}

export default TodoCreate
