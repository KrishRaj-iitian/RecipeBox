# RecipeBox — Recipe Finder & Meal Planner

**Week 1 Milestone** of the **SkillMe Remote React Internship** — a clean, responsive recipe showcase built with React, Vite, and Bootstrap, featuring reusable components, props, and dynamic list rendering from local data.

---

## Features

- **Component-Based Architecture:** Modular UI built with `Header`, `RecipeCard`, and `IngredientList` components.
- **Props-Driven Rendering:** `RecipeCard` and `IngredientList` render all content dynamically via props with zero hardcoded data.
- **Local Recipe Dataset:** 6 curated recipes (`Spicy Paneer Tikka`, `Chicken Biryani`, `Veg Biryani`, `Litti Chokha`, `Aloo Paratha`, and `Gulab Jamun`) stored in `src/Data/Recipes.js` with local images served from `public/`.
- **Uniform Card Layout:** `IngredientList` displays up to 4 ingredients per card and automatically appends a `+X more...` indicator to keep card heights aligned.
- **Veg / Non-Veg Badges:** Color-coded dietary indicators on every card based on the `veg` boolean field.
- **Responsive Grid:** Adapts cleanly across devices (3 columns on desktop, 2 on tablet, 1 on mobile) with a minimalist monochrome editorial theme.

---

## Tech Stack

- **Framework:** React (JSX, Components, Props, `.map()`)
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
│   │   ├── RecipeCard.jsx      # Recipe image, badges, metadata, and IngredientList
│   │   └── IngredientList.jsx  # Renders ingredients <ul> with "+X more..." overflow
│   ├── Data/
│   │   └── Recipes.js          # Local array of 6 recipe objects
│   ├── App.jsx                 # Root layout and responsive recipe grid
│   ├── index.css              
│   └── main.jsx                # Entry point with Bootstrap CSS import
├── index.html
├── package.json
└── README.md