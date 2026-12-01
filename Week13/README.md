# Week 13: Redux todo list

I continued the downloaded project in `starter/todo-list-redux`. The list now uses a Redux Toolkit slice instead of Context, and each todo can be marked done.

The separate homework project is in [HW](HW/README.md). Run it directly from `Week13/HW`.

## Run

From the repository root:

```sh
cd Week13/starter/todo-list-redux
npm install
npm run server
```

Leave that terminal running. Open another terminal in the same project folder:

```sh
npm run dev
```

Open the local URL Vite prints. The API runs at `http://localhost:3001`; this project needs both commands because the todos are saved in `db.json`.

## What I changed

- Added `todosSlice.js`, the store, and the Redux Provider.
- Replaced the Context hook with selectors and dispatch, then removed the old Context files.
- Kept the new-todo text and edit mode in local state.
- Added `done: false` to new todos and a checkbox that sends a PATCH request before updating the store.
- Added a remaining-count selector and crossed out finished todos.
- Told Vite to ignore `db.json` so saving a todo does not reload the page.

The homework answers are in the comment at the top of [todosSlice.js](HW/src/features/todosSlice.js). There are five `await` calls across `App`, `TodoCreate`, and `TodoItem`, including the done request.

## What I checked

`npm run build` passed. Component tests with a real json-server and a temporary database checked loading, adding, editing, deleting, marking done, saving changes, and the remaining count. Typing changed no Redux state, and each successful operation dispatched exactly one action.

Render counters showed that ticking one checkbox re-renders all the rows in this version: `TodoList` receives a new items array, and the row components are not memoized. Only the changed todo gets a new object, but that does not stop a parent render from calling the other rows.

I also stopped the test server and clicked delete. The request rejected, the row stayed, no remove action dispatched, and no error appeared on the page. I think the app should keep the row and show a message with a way to retry; the repeated request handling is the problem for the next class.

Replaying the recorded actions rebuilt the same store and rendered list. The browser connection was unavailable, so I still need to check the actual Redux DevTools history slider in Chrome; the component replay test is separate from that manual check.

## Manual DevTools check

1. Start both servers and open Redux DevTools.
2. Add, edit, delete, or tick a todo and check for one action per successful operation.
3. Type one letter in the new-todo input and check that no action appears.
4. Move the history slider back to the beginning and forward again.

[Class instructions](https://github.com/Kadee80/Dynamic_Web_Fall26/blob/main/Week13/README.md) · [Homework](https://github.com/Kadee80/Dynamic_Web_Fall26/blob/main/Week13/HW.md)
