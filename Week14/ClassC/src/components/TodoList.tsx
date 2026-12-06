import TodoItem from './TodoItem'
import {useAppSelector} from '../hooks'
import {selectTodos} from '../features/todosSlice'

const TodoList = () => {
  const todos = useAppSelector(selectTodos)

  const renderedTodos = todos.map((todo) => {
    return <TodoItem key={todo.id} todo={todo} />
  })

  return <div>{renderedTodos}</div>
}

export default TodoList
