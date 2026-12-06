import {useState} from 'react'
import {useAppDispatch, useAppSelector} from '../hooks'
import {addTodo, selectIsSaving} from '../features/todosSlice'

const TodoCreate = () => {
  const dispatch = useAppDispatch()
  const isSaving = useAppSelector(selectIsSaving)
  // the input's text lives here -- this component owns it, because nobody
  // else needs to know what you are halfway through typing
  const [title, setTitle] = useState('')

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setTitle(event.target.value)
  }

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!title.trim() || isSaving) return
    dispatch(addTodo(title.trim()))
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
      <button disabled={isSaving} className="bg-blue-900 text-white px-5 py-2 rounded disabled:opacity-50">
        {isSaving ? 'Saving' : 'Add'}
      </button>
    </form>
  )
}

export default TodoCreate
