import {configureStore} from '@reduxjs/toolkit'
import todosReducer from './features/todosSlice.js'

export const store = configureStore({
  reducer: {todos: todosReducer},
})
