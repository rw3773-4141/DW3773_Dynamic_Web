# Badge homework

Badge sits next to Button and is used four times in App. It requires children and a variant, defaults size to md, and passes normal span props through to the actual span.

## Run

```sh
cd Week14/HW/button-ts
npm install
npm run dev
```

No API server is needed. `npm run typecheck` checks the types; `npm run build` runs that check before Vite builds.

## Answers and checks

The top comments in [Badge.tsx](src/components/Badge.tsx) answer both questions and save the exact errors for the four incorrect uses. I also checked that an icon without iconLabel fails while the labelled icon in App compiles.

The props combine two shapes: icon with iconLabel, or neither. The never properties prevent the props from the other shape being passed on their own. Two independent optional props could not enforce that relationship.

There are no any annotations in the implementation and no jsx files in src. The any inside one saved diagnostic comes from React's library type; it is kept because the assignment asks for the actual error text.

Component checks covered the four Badge examples, all sizes, the md default, native span props, nested children, class overrides, click/keyboard handlers, and accessible icon labels.
