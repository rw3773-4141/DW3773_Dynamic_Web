# Week 13 homework

I used the Redux todo list from class. Each todo now has a checkbox, finished todos are crossed out, and the count shows how many are left. The checkbox sends a PATCH request so changing `done` keeps the title and id.

## Run

From the repository root:

```sh
cd Week13/HW
npm install
npm run server
```

Leave that terminal open. In a second terminal, go to the same `Week13/HW` folder and run:

```sh
npm run dev
```

Open the local URL Vite prints. Both commands are needed: Vite runs the page, and json-server saves the todos in `db.json` on port 3001.

## Homework answers

The comment at the top of [todosSlice.js](src/features/todosSlice.js) explains which state approach I would choose, counts the five `await` calls in the components, and describes the failed delete test. The remaining count is a selector, so it is not stored separately.

## Checks

`npm run build` passed. Component tests with a real local API and a temporary database checked:

- Adding, editing, deleting, and saving the done flag.
- One action per successful operation, with no store change while typing.
- Finished styling and the remaining count.
- Resetting the store and replaying the recorded actions to rebuild the list.

Render counters showed that ticking one checkbox re-renders every row. `TodoList` gets a new items array, and the rows are not memoized.

After stopping the test server, clicking delete left the todo in place. The request rejected before the remove action, and there was no error message on the page. I think it should keep the todo and show a message so the user can retry.

The actual Redux DevTools check is still pending because the browser connection was unavailable. To finish it, open DevTools, add a todo and check for one action, type a letter and check for no action, then move the history slider back to the start and forward again. The component replay test above does not replace this browser check.

[Assignment instructions](https://github.com/Kadee80/Dynamic_Web_Fall26/blob/main/Week13/HW.md)
