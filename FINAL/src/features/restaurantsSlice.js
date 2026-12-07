import {createAsyncThunk, createSlice} from '@reduxjs/toolkit'
import {createRestaurant, deleteRestaurant, fetchRestaurants, patchRestaurant} from '../api.js'

export const loadRestaurants = createAsyncThunk('restaurants/load', fetchRestaurants, {
  condition: (_, {getState}) => getState().restaurants.loadStatus === 'idle',
})

export const addRestaurant = createAsyncThunk(
  'restaurants/add',
  async ({name, area}, {rejectWithValue}) => {
    try {
      return await createRestaurant(name, area)
    } catch {
      return rejectWithValue('Could not add the restaurant. Check the server and try again.')
    }
  },
  {condition: (_, {getState}) => !getState().restaurants.isAdding},
)

// Save one request per restaurant, while other rows can still be used.
const canChangeRestaurant = ({id}, {getState}) => !getState().restaurants.pendingIds.includes(id)

export const saveRestaurant = createAsyncThunk(
  'restaurants/save',
  async ({id, changes}, {rejectWithValue}) => {
    try {
      return await patchRestaurant(id, changes)
    } catch {
      return rejectWithValue('Could not save this change. Please try again.')
    }
  },
  {condition: canChangeRestaurant},
)

export const removeRestaurant = createAsyncThunk(
  'restaurants/remove',
  async ({id}) => {
    await deleteRestaurant(id)
    return id
  },
  {condition: canChangeRestaurant},
)

const restaurantsSlice = createSlice({
  name: 'restaurants',
  initialState: {
    items: [],
    loadStatus: 'idle',
    isAdding: false,
    pendingIds: [],
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(loadRestaurants.pending, (state) => {
        state.loadStatus = 'loading'
      })
      .addCase(loadRestaurants.fulfilled, (state, action) => {
        state.items = action.payload
        state.loadStatus = 'finished'
      })
      .addCase(loadRestaurants.rejected, (state) => {
        state.loadStatus = 'finished'
        state.error = 'Could not load your restaurants. Start the server and refresh.'
      })
      .addCase(addRestaurant.pending, (state) => {
        state.isAdding = true
        state.error = null
      })
      .addCase(addRestaurant.fulfilled, (state, action) => {
        state.items.push(action.payload)
        state.isAdding = false
      })
      .addCase(addRestaurant.rejected, (state, action) => {
        state.isAdding = false
        state.error = action.payload || 'Could not add the restaurant.'
      })
      .addCase(saveRestaurant.pending, (state, action) => {
        state.pendingIds.push(action.meta.arg.id)
        state.error = null
      })
      .addCase(saveRestaurant.fulfilled, (state, action) => {
        const updated = action.payload
        state.items = state.items.map((restaurant) => restaurant.id === updated.id ? updated : restaurant)
        state.pendingIds = state.pendingIds.filter((id) => id !== action.meta.arg.id)
      })
      .addCase(saveRestaurant.rejected, (state, action) => {
        state.pendingIds = state.pendingIds.filter((id) => id !== action.meta.arg.id)
        state.error = action.payload || 'Could not save this change.'
      })
      .addCase(removeRestaurant.pending, (state, action) => {
        state.pendingIds.push(action.meta.arg.id)
        state.error = null
      })
      .addCase(removeRestaurant.fulfilled, (state, action) => {
        state.items = state.items.filter((restaurant) => restaurant.id !== action.payload)
        state.pendingIds = state.pendingIds.filter((id) => id !== action.payload)
      })
      .addCase(removeRestaurant.rejected, (state, action) => {
        state.pendingIds = state.pendingIds.filter((id) => id !== action.meta.arg.id)
        state.error = 'Could not delete the restaurant. Please try again.'
      })
  },
})

export const selectRestaurants = (state) => state.restaurants.items
export const selectIsLoading = (state) => state.restaurants.loadStatus !== 'finished'
export const selectIsAdding = (state) => state.restaurants.isAdding
export const selectIsSaving = (state, id) => state.restaurants.pendingIds.includes(id)
export const selectError = (state) => state.restaurants.error

export default restaurantsSlice.reducer
