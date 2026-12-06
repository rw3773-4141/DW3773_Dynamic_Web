# Week 14 Class A

I continued my Week 13 todo list and moved the requests into `createAsyncThunk`. The components now dispatch what they want to do, and the slice handles the result. There are no API imports or `await` calls in the components, and `reducers` is empty.

## Run

From the repository root:

```sh
cd Week14/ClassA
npm install
npm run server
```

Leave that terminal running. Open another terminal in `Week14/ClassA`:

```sh
npm run dev
```

Open the local URL Vite prints. json-server runs on port 3001 and saves the todos in `db.json`. Vite ignores that file, so saving a todo does not reload the page.

## What changed

The slice has five thunks: `fetchTodos`, `addTodo`, `removeTodo`, `editTodo`, and `toggleTodo`. Each request dispatches `pending`, followed by `fulfilled` or `rejected`. The value returned by the thunk becomes the fulfilled payload; deleting returns the id so the reducer knows which todo to remove.

The Add button shows Saving and disables while the add request is pending. Failed requests show an error message, and a new request clears the previous message.

For the checkbox exercise, I used `togglingIds`, an array of ids whose requests are still pending. A row checks whether its own id is in that array, so saving one checkbox leaves the others enabled. The thunk's condition also stops a second request for the same row until the first one finishes.

Finished todos are crossed out. The remaining count comes from a selector rather than a separate value in state.

## Checks

`npm run build` passed. Component tests using a real local API and a temporary database checked:

- Loading, adding, editing, deleting, and saving done with the expected lifecycle actions.
- Local input text and the Saving button during a delayed request.
- Only the pending row's checkbox disables, including two different rows saving at once.
- Rapid double clicks and duplicate dispatches do not send a second toggle request.
- All five request types show errors and release their loading flags when the server is stopped.
- Restarting the server and retrying clears the error and works again.
- Replaying the recorded lifecycle actions rebuilds the same final state.

StrictMode runs the initial loading effect twice in development, so two fetch pairs are expected there. Successful button actions produce one pending/fulfilled pair each.

The browser connection was unavailable, so the actual Redux DevTools panel and history slider still need a manual check. The action recording and replay checks above were component tests, not a browser DevTools check.

[Class A instructions](https://github.com/Kadee80/Dynamic_Web_Fall26/blob/main/Week14/ClassA.md) · [Week 14 overview](https://github.com/Kadee80/Dynamic_Web_Fall26/blob/main/Week14/README.md)
