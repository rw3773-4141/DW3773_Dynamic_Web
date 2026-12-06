import {createSlice, createAsyncThunk} from '@reduxjs/toolkit'
import * as api from '../api'
import type {Todo} from '../types'
import type {RootState} from '../store'

// The fulfilled payload is whatever the thunk returns.
export const fetchTodos = createAsyncThunk('todos/fetchTodos', async () => {
  return await api.fetchTodos()
})

export const addTodo = createAsyncThunk('todos/addTodo', async (title: string) => {
  return await api.createTodo(title)
})

export const removeTodo = createAsyncThunk('todos/removeTodo', async (id: number) => {
  await api.deleteTodo(id)
  // DELETE does not give us the row, so return the id the reducer needs.
  return id
})

export const editTodo = createAsyncThunk('todos/editTodo', async (todo: Todo) => {
  return await api.updateTodo(todo)
})

export const toggleTodo = createAsyncThunk(
  'todos/toggleTodo',
  async ({id, done}: Pick<Todo, 'id' | 'done'>) => {
    return await api.toggleTodoDone(id, done)
  },
  {
    // A disabled checkbox stops normal double clicks. This also stops a second
    // dispatch for the same row before its first request finishes.
    condition: ({id}, {getState}) => !(getState() as RootState).todos.togglingIds.includes(id),
  },
)

interface TodosState {
  items: Todo[]
  isLoading: boolean
  isSaving: boolean
  error: string | null
  togglingIds: number[]
}

const initialState: TodosState = {
  items: [],
  isLoading: true,
  isSaving: false,
  error: null,
  // An id array lets each row check its own pending request independently.
  togglingIds: [],
}

const todosSlice = createSlice({
  name: 'todos',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchTodos.pending, (state) => {
        state.isLoading = true
        state.error = null
      })
      .addCase(fetchTodos.fulfilled, (state, action) => {
        state.items = action.payload
        state.isLoading = false
      })
      .addCase(fetchTodos.rejected, (state) => {
        state.isLoading = false
        state.error = 'Could not reach the server. Is `npm run server` running?'
      })
      .addCase(addTodo.pending, (state) => {
        state.isSaving = true
        state.error = null
      })
      .addCase(addTodo.fulfilled, (state, action) => {
        state.items.push(action.payload)
        state.isSaving = false
      })
      .addCase(addTodo.rejected, (state) => {
        state.isSaving = false
        state.error = 'That did not save. Try again.'
      })
      .addCase(removeTodo.pending, (state) => {
        state.error = null
      })
      .addCase(removeTodo.fulfilled, (state, action) => {
        state.items = state.items.filter((todo) => todo.id !== action.payload)
      })
      .addCase(removeTodo.rejected, (state) => {
        state.error = 'That todo could not be deleted. Try again.'
      })
      .addCase(editTodo.pending, (state) => {
        state.error = null
      })
      .addCase(editTodo.fulfilled, (state, action) => {
        const updated = action.payload
        const todo = state.items.find((item) => item.id === updated.id)
        if (todo) {
          todo.title = updated.title
          todo.done = updated.done
        }
      })
      .addCase(editTodo.rejected, (state) => {
        state.error = 'That edit did not save. Try again.'
      })
      .addCase(toggleTodo.pending, (state, action) => {
        state.togglingIds.push(action.meta.arg.id)
        state.error = null
      })
      .addCase(toggleTodo.fulfilled, (state, action) => {
        const todo = state.items.find((item) => item.id === action.payload.id)
        if (todo) todo.done = action.payload.done
        state.togglingIds = state.togglingIds.filter((id) => id !== action.meta.arg.id)
      })
      .addCase(toggleTodo.rejected, (state, action) => {
        state.togglingIds = state.togglingIds.filter((id) => id !== action.meta.arg.id)
        state.error = 'That change did not save. Try again.'
      })
  },
})

export const selectTodos = (state: RootState) => state.todos.items
export const selectIsLoading = (state: RootState) => state.todos.isLoading
export const selectIsSaving = (state: RootState) => state.todos.isSaving
export const selectError = (state: RootState) => state.todos.error
export const selectTodoCount = (state: RootState) => state.todos.items.length
export const selectIsToggling = (state: RootState, id: number) => state.todos.togglingIds.includes(id)
export const selectRemainingCount = (state: RootState) =>
  state.todos.items.filter((todo) => !todo.done).length
export default todosSlice.reducer
