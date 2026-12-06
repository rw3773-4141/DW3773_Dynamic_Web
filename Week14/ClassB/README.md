# Week 14 Class B

I rebuilt Button with TypeScript and added the Badge exercise. Button uses one variant union instead of five colour booleans, and both components accept the native element props.

## Run

```sh
cd Week14/ClassB
npm install
npm run dev
```

This project does not need an API server. `npm run typecheck` checks the types, and `npm run build` checks them before creating the production build.

## What I tried

Button has required children, a default primary variant, rounded and outline options, and the normal button attributes. Badge has three variants, three sizes with md as the default, and normal span attributes. Its icon props use a union so an icon requires an accessible label.

I tried invalid variants, misspelled props, missing children, and string event handlers on both components. The actual compiler messages are saved in comments in [Button.tsx](src/components/Button.tsx) and [Badge.tsx](src/components/Badge.tsx), including the rejected icon without a label.

Two colour booleans were still accepted in the old shape. A temporary any annotation also let a wrong variant through; that escape was removed after the experiment.

Component checks covered the six button examples, four badge examples, click handlers, disabled buttons, size defaults, class overrides, native props, and icon labels.

[Class instructions](https://github.com/Kadee80/Dynamic_Web_Fall26/blob/main/Week14/ClassB.md)
