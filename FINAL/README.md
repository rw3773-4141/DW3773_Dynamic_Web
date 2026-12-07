# Places to Eat

This final project builds on my midterm restaurant list. Use the tabs at the top to switch between **My List** and **Today’s List**. Both lists show each restaurant's address and saved dishes. Click a restaurant's name to read its details, then choose **Edit** to make changes. **Back to My List** takes you to the full list.

## Presentation

[Final presentation (Google Slides)](https://docs.google.com/presentation/d/13UgamwmRnHUPK6aTSxRcU_m5XbxIX86XevXKb05_96s/edit?slide=id.h5d7eb4c7974ab8a2_4_31#slide=id.h5d7eb4c7974ab8a2_4_31)

## Run locally

From `FINAL`, run `npm install`. Run `npm run server` and `npm run dev` in two terminals from the same folder. Open the URL printed by Vite. The app uses port 3001 for its own copy of `db.json`.

## Course concepts

- `BrowserRouter`, `Routes`, `Route`, and `Link` give the two lists and restaurant details their own URLs.
- The Redux store lets different pages read the same restaurants. Form inputs and filters stay in local React state.
- Async thunks load and save restaurants. A request disables the controls for that restaurant until it finishes. If a save fails, the app shows an error so the user can retry.
