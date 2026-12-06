/* Three failures I tried with a temporary database in component/API tests:
   1. With the server stopped, adding dispatched pending then rejected.
      rejectWithValue supplied my message in action.payload, the error appeared
      on the page, and the Saving button became usable again. No todo was added.
   2. I removed a record by hand from the test db.json while its row was still
      in the store. Delete then returned 404, dispatched rejected, and showed
      an error; the stale row stayed until the list was fetched again.
   3. I temporarily removed return id from removeTodo. The server deleted the
      record and the thunk fulfilled, but its payload was undefined, so the
      filter removed nothing and the row stayed on screen with no error.
      This was the most useful failure: a successful request does not mean
      the reducer received the value it needs. I restored return id afterwards. */
import {createSlice, createAsyncThunk} from '@reduxjs/toolkit'
import * as api from '../api.js'

// The fulfilled payload is whatever the thunk returns.
export const fetchTodos = createAsyncThunk('todos/fetchTodos', async () => {
  return await api.fetchTodos()
})

// The second argument is thunkAPI. It supplies rejectWithValue and also
// dispatch, getState, requestId, and signal. Here I return my own message as
// the rejected action's payload, so the reducer can display it.
// Docs: https://redux-toolkit.js.org/api/createAsyncThunk#handling-thunk-errors
export const addTodo = createAsyncThunk('todos/addTodo', async (title, {rejectWithValue}) => {
  try {
    return await api.createTodo(title)
  } catch {
    return rejectWithValue('Could not save this todo. Check the server and try again.')
  }
})

export const removeTodo = createAsyncThunk('todos/removeTodo', async (id) => {
  await api.deleteTodo(id)
  // DELETE does not give us the row, so return the id the reducer needs.
  return id
})

export const editTodo = createAsyncThunk('todos/editTodo', async (todo) => {
  return await api.updateTodo(todo)
})

export const toggleTodo = createAsyncThunk(
  'todos/toggleTodo',
  async ({id, done}) => {
    return await api.toggleTodoDone(id, done)
  },
  {
    // A disabled checkbox stops normal double clicks. This also stops a second
    // dispatch for the same row before its first request finishes.
    condition: ({id}, {getState}) => !getState().todos.togglingIds.includes(id),
  },
)

const todosSlice = createSlice({
  name: 'todos',
  initialState: {
    items: [],
    isLoading: true,
    isSaving: false,
    error: null,
    // I chose an array of ids for pending checkbox requests. A map from ids
    // to booleans would also work, but includes is easy to read for this
    // small list, and lets each row check its own request independently.
    togglingIds: [],
  },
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
      .addCase(addTodo.rejected, (state, action) => {
        state.isSaving = false
        state.error = action.payload ?? 'That did not save. Try again.'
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

export const selectTodos = (state) => state.todos.items
export const selectIsLoading = (state) => state.todos.isLoading
export const selectIsSaving = (state) => state.todos.isSaving
export const selectError = (state) => state.todos.error
export const selectTodoCount = (state) => state.todos.items.length
export const selectIsToggling = (state, id) => state.todos.togglingIds.includes(id)
export const selectRemainingCount = (state) =>
  state.todos.items.filter((todo) => !todo.done).length
export default todosSlice.reducer
