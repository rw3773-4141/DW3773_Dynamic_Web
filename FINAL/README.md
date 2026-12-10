# Places to Eat

Places to Eat is for people who save NYC restaurant recommendations and want to decide where to eat when they’re already in a neighborhood. My midterm let me save places by borough and mark them visited. In this version I can also make a list for today, save several dishes for each restaurant, and open its address and review.

## Presentation

- [Google Slides](https://docs.google.com/presentation/d/13UgamwmRnHUPK6aTSxRcU_m5XbxIX86XevXKb05_96s/edit)
- [PowerPoint file](./Places%20to%20Eat%20-%20Dynamic%20Web%20Final.pptx)

## Run locally

From the repository root, install the dependencies and start json-server in the first terminal.

```sh
cd FINAL
npm install
npm run server
```

In a second terminal, start Vite.

```sh
cd FINAL
npm run dev
```

Open the URL Vite prints. The API runs on port 3001 and saves changes in `FINAL/db.json`.

## Three techniques from class

- **Redux Toolkit** keeps saved restaurants in one store. My List and Today’s List use `useSelector` to read those records, and the controls dispatch actions when I update a restaurant.
- **`createAsyncThunk`** handles loading and saving data with json-server. While a change is pending, only the affected restaurant is busy. When the server responds, the slice replaces that restaurant with the saved record. A failed request clears the pending state.
- **`rejectWithValue`** passes a message such as “Could not save this change. Please try again.” to the page when a request fails.

## Why I used one restaurant slice

My List and Today’s List are two views of the same restaurants. Today’s List filters those records using the flag I set on each card. After I add a dish or change an address, both views read the updated restaurant. I use local state for inputs I’m still typing and for the current filters, since those values belong to the current screen. I calculate “to try” from the total and visited counts so it updates with the records.

## What broke

Opening a restaurant originally took me straight into the edit form. It was hard to use that screen just to read a review. I split the read view and edit form. The page now shows the address, dishes, and review first, with a separate **Edit** button and a **Back to My List** link.

## With another week

I’d add a borough filter to Today’s List so I can narrow it down again if I save options in more than one part of the city.
