import axios from 'axios'
import type {Todo} from './types'

// These signatures check our code, not the server. axios.get<Todo[]>
// assumes the response has this shape; runtime validation is a separate step.
const BASE = 'http://localhost:3001'

export const fetchTodos = async (): Promise<Todo[]> => {
  const response = await axios.get<Todo[]>(`${BASE}/todos`)
  return response.data
}

export const createTodo = async (title: string): Promise<Todo> => {
  // The server gives a new todo its id.
  const response = await axios.post<Todo>(`${BASE}/todos`, {title, done: false})
  return response.data
}

export const deleteTodo = async (id: number): Promise<void> => {
  await axios.delete(`${BASE}/todos/${id}`)
}

export const updateTodo = async (todo: Todo): Promise<Todo> => {
  // PUT REPLACES the record. Send the whole todo, not just the bit that
  // changed, or everything else on it is gone.
  const response = await axios.put<Todo>(`${BASE}/todos/${todo.id}`, todo)
  return response.data
}

export const toggleTodoDone = async (id: number, done: boolean): Promise<Todo> => {
  const response = await axios.patch<Todo>(`${BASE}/todos/${id}`, {done})
  return response.data
}
