/* For this small todo list, I would start with useState in App because there is
   one list and only a few components that need it. If many nested components
   needed the same data, I would use Context with useReducer to share the list
   and keep the update logic together. I would choose Redux when more features
   shared that state and action history helped me understand their updates.
   This version has five await calls: one in App, one in TodoCreate, and three
   in TodoItem for deleting, editing, and changing done.

   In the component test, stopping the server and clicking delete left the row
   in place with no error message on the page. The request rejected with
   ECONNRESET before todoRemoved could dispatch. I would keep the row but show
   an error and let the user retry; repeating request handling in each
   component makes it easy to forget that feedback. */
import {createSlice} from '@reduxjs/toolkit'

const todosSlice = createSlice({
  name: 'todos',
  // Loading and error describe the request; items holds the actual todos.
  initialState: {items: [], isLoading: true, error: null},
  reducers: {
    todosLoaded(state, action) {
      state.items = action.payload
      state.isLoading = false
      state.error = null
    },
    loadingFailed(state, action) {
      state.error = action.payload
      state.isLoading = false
    },
    todoAdded(state, action) {
      // The server supplies the complete record, including its id.
      state.items.push(action.payload)
    },
    todoRemoved(state, action) {
      state.items = state.items.filter((todo) => todo.id !== action.payload)
    },
    todoUpdated(state, action) {
      const updated = action.payload
      const todo = state.items.find((item) => item.id === updated.id)
      if (todo) {
        todo.title = updated.title
        todo.done = updated.done
      }
    },
  },
})

export const {todosLoaded, loadingFailed, todoAdded, todoRemoved, todoUpdated} = todosSlice.actions
export const selectTodos = (state) => state.todos.items
export const selectIsLoading = (state) => state.todos.isLoading
export const selectError = (state) => state.todos.error
export const selectTodoCount = (state) => state.todos.items.length
export const selectRemainingCount = (state) =>
  state.todos.items.filter((todo) => !todo.done).length
export default todosSlice.reducer
