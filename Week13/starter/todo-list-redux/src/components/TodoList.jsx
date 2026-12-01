import TodoItem from './TodoItem'
import {useSelector} from 'react-redux'
import {selectTodos} from '../features/todosSlice.js'

const TodoList = () => {
  const todos = useSelector(selectTodos)

  const renderedTodos = todos.map((todo) => {
    return <TodoItem key={todo.id} todo={todo} />
  })

  return <div>{renderedTodos}</div>
}

export default TodoList
