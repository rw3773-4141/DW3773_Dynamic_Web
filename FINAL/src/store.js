import {configureStore} from '@reduxjs/toolkit'
import restaurantsReducer from './features/restaurantsSlice.js'

export const store = configureStore({
  reducer: {restaurants: restaurantsReducer},
})
