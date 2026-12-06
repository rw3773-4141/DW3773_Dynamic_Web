# Type checks I tried

Each example below was put in a temporary source file and checked with the installed compiler. I removed the mistakes afterwards.

## Selector typo

```tsx
import type {RootState} from './store'
export const example = (state: RootState) => state.todos.itms
```

```text
src/__typecheck_probe.tsx(2,58): error TS2551: Property 'itms' does not exist on type 'TodosState'. Did you mean 'items'?
```

## Wrong thunk argument

```tsx
import {store} from './store'
import {removeTodo} from './features/todosSlice'
export const example = store.dispatch(removeTodo('not a number'))
```

```text
src/__typecheck_probe.tsx(3,50): error TS2345: Argument of type 'string' is not assignable to parameter of type 'number'.
```

## Payload typo

```tsx
import type {Todo} from './types'
export const example = (updated: Todo) => updated.titel
```

```text
src/__typecheck_probe.tsx(2,51): error TS2551: Property 'titel' does not exist on type 'Todo'. Did you mean 'title'?
```

## Missing row prop

```tsx
import TodoItem from './components/TodoItem'
export const example = <TodoItem />
```

```text
src/__typecheck_probe.tsx(2,25): error TS2741: Property 'todo' is missing in type '{}' but required in type 'TodoItemProps'.
```

## Missing done field

```tsx
import type {Todo} from './types'
export const example: Todo = {id: 1, title: 'Missing done'}
```

```text
src/__typecheck_probe.tsx(2,14): error TS2741: Property 'done' is missing in type '{ id: number; title: string; }' but required in type 'Todo'.
```

## Build gate

I left a selector typo in place and ran the build. TypeScript failed before Vite ran, and no dist folder was created. The bad example was then removed.

```text
> todo-list-ts@0.0.0 build
> tsc --noEmit && vite build

src/__typecheck_probe.tsx(2,58): error TS2551: Property 'itms' does not exist on type 'TodosState'. Did you mean 'items'?
```
