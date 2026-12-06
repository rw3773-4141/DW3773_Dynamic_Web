# Week 14 Class C

I converted the Class A todo list to TypeScript, including the done checkbox and its pending state. The Todo interface includes id, title, and done. RootState and AppDispatch are derived from the store, and the components use typed hooks.

## Run

```sh
cd Week14/ClassC
npm install
npm run server
```

Leave that terminal running, then open another terminal in the same folder:

```sh
npm run dev
```

Use `npm run typecheck` to check the types, or `npm run typecheck -- --watch` to keep checking while editing. `npm run build` runs TypeScript before Vite.

## What changed

Every source file is now ts or tsx, and allowJs is off. API functions describe their arguments and responses, component props describe what each row needs, and the form events have input/form types. TodoEdit only sends the new title because the parent already has the todo id.

The pending checkbox ids are a number array. Each row checks its own id, so other checkboxes stay enabled and requests for different rows can run together.

## Checks

I tried selector and payload typos, a wrong thunk argument, a missing row prop, and a missing done field. [TYPECHECK_NOTES.md](TYPECHECK_NOTES.md) contains the actual compiler errors. I also left a deliberate error in place for a build: TypeScript stopped it before Vite could create dist, then I removed the error.

Component/API tests checked loading, adding, editing, deleting, done persistence, per-row pending states, duplicate clicks, rejected requests, retrying, and replaying the recorded actions. They used a temporary database.

The response types describe what we expect the server to send. They do not validate incoming data at runtime.

[Class instructions](https://github.com/Kadee80/Dynamic_Web_Fall26/blob/main/Week14/ClassC.md)
