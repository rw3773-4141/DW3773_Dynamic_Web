import {useEffect} from 'react'
import {useAppDispatch, useAppSelector} from './hooks'
import TodoCreate from './components/TodoCreate'
import TodoList from './components/TodoList'
import {
  fetchTodos,
  selectTodos,
  selectIsLoading,
  selectError,
  selectRemainingCount,
} from './features/todosSlice'

const App = () => {
  const dispatch = useAppDispatch()
  const todos = useAppSelector(selectTodos)
  const isLoading = useAppSelector(selectIsLoading)
  const error = useAppSelector(selectError)
  const remaining = useAppSelector(selectRemainingCount)

  useEffect(() => {
    dispatch(fetchTodos())
  }, [dispatch])

  return (
    <div className="max-w-xl mx-auto p-8">
      <h1 className="text-3xl font-bold mb-6">Todo List</h1>
      <TodoCreate />

      {isLoading && <p className="text-gray-500">Loading your todos...</p>}

      {error && <p role="alert" className="rounded bg-red-50 p-3 text-red-700">{error}</p>}

      {!isLoading && !error && todos.length === 0 ? (
        <p className="text-gray-500">Nothing yet. Add something above.</p>
      ) : (
        <TodoList />
      )}

      <p className="mt-6 text-sm text-gray-500">
        {remaining} {remaining === 1 ? 'thing' : 'things'} left to do
      </p>
    </div>
  )
}

export default App
