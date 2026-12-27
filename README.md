# RecipeBox — Recipe Finder & Meal Planner

A responsive recipe finder built with React, Vite, and Bootstrap as part of the **SkillMe Remote React Internship** — featuring reusable components, live search, category filtering, favourites management, and a max cooking time slider.

---

## Features

### Week 1 — Components & Props
- **Component-Based Architecture:** Modular UI built with `Header`, `RecipeCard`, and `IngredientList`.
- **Props-Driven Rendering:** All recipe data flows via props from `src/Data/Recipes.js` with local images served from `public/`.
- **Uniform Card Layout:** `IngredientList` caps visible items at 4 and appends `+X more...` to keep card heights aligned.
- **Veg / Non-Veg Badges:** Color-coded dietary indicators on every card.
- **Responsive Grid:** Adapts cleanly across devices (3 columns on desktop, 2 on tablet, 1 on mobile) in a monochrome editorial theme.

### Week 2 — State & Interactivity
- **Live Case-Insensitive Search:** Filters recipes in real time as you type, with a quick-clear (`✕`) button.
- **Category Filters:** Filter by `All`, `Breakfast`, `Lunch`, `Dinner`, or `Dessert` alongside active search queries.
- **Favourites Toggle:** Heart button on each card to add/remove favourites, paired with a `Favourites Only` filter and live counter.
- **Max Cooking Time Slider (Stretch Goal):** Interactive range slider (15–60 mins) to hide recipes that take longer.
- **Derived State & Empty State:** Computes `visibleRecipes` directly during render and displays a friendly `"No recipes found"` card with a one-click **Reset Filters** button.

---

## Tech Stack

- **Framework:** React (`useState`, Controlled Inputs, Props, Derived State)
- **Build Tool:** Vite
- **Styling:** Bootstrap & Custom CSS

---

## Project Structure

```text
RecipeBox/
├── public/                     # Local recipe images
├── src/
│   ├── components/
│   │   ├── Header.jsx          # App logo, title, and tagline
│   │   ├── SearchFilters.jsx   # Search bar, category pills, favourites toggle, max-time slider
│   │   ├── RecipeCard.jsx      # Recipe image, heart button, badges, metadata, IngredientList
│   │   └── IngredientList.jsx  # Renders ingredients <ul> with "+X more..." overflow
│   ├── Data/
│   │   └── Recipes.js          # Local array of 6 recipe objects
│   ├── App.jsx                 # State management, filtering logic, and responsive grid
│   ├── index.css               # Base background and typography styles
│   └── main.jsx                # Entry point with Bootstrap CSS import
├── index.html
├── package.json
└── README.md