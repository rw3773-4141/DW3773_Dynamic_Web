# Thunk homework

I used the Class A todo list. Pending checkbox ids live in an array, so one row's request disables only that row. The comment beside that state explains why I chose it over an id-to-boolean map.

## Run

```sh
cd Week14/HW/todo-list-redux
npm install
npm run server
```

In another terminal in the same folder, run `npm run dev`. Build it with `npm run build`.

## Answers and experiments

[todosSlice.js](src/features/todosSlice.js) contains the comments for the three failures. I tested them with a real json-server and a temporary database:

1. Adding with the server stopped rejects with my chosen message and releases the Saving button.
2. Removing a record by hand from the database, then deleting its stale row, produces a 404 and an error message.
3. Removing return id lets the server delete the record, but fulfilled has an undefined payload and the row stays in the store. The correct return was restored afterwards.

addTodo uses rejectWithValue, and its rejected case reads action.payload. The second-argument comment explains thunkAPI and names other values it provides.

Component checks also covered done persistence, remaining count, one row pending, concurrent rows, duplicate requests, editing, deleting, and recovery after restarting the server. The original db.json was preserved.

[createAsyncThunk documentation](https://redux-toolkit.js.org/api/createAsyncThunk#handling-thunk-errors)
