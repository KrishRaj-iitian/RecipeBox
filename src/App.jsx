import { useState } from "react";
import Header from "./components/Header";
import SearchFilters from "./components/SearchFilters";
import RecipeCard from "./components/RecipeCard";
import recipes from "./Data/Recipes";

function App() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [favourites, setFavourites] = useState([]);
  const [showFavouritesOnly, setShowFavouritesOnly] = useState(false);
  const [maxTime, setMaxTime] = useState(60);

  const toggleFavourite = (id) => {
    setFavourites((prev) =>
      prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id]
    );
  };

  const resetFilters = () => {
    setSearch("");
    setCategory("All");
    setShowFavouritesOnly(false);
    setMaxTime(60);
  };

  const visibleRecipes = recipes.filter((recipe) => {
    const matchesSearch = recipe.name
      .toLowerCase()
      .includes(search.trim().toLowerCase());
    const matchesCategory =
      category === "All" || recipe.category === category;
    const matchesFavourite =
      !showFavouritesOnly || favourites.includes(recipe.id);
    const matchesTime = recipe.time <= maxTime;

    return (
      matchesSearch && matchesCategory && matchesFavourite && matchesTime
    );
  });

  return (
    <div className="min-vh-100">
      <Header />

      <main className="container py-4">
        <SearchFilters
          search={search}
          onSearchChange={setSearch}
          category={category}
          onCategoryChange={setCategory}
          showFavouritesOnly={showFavouritesOnly}
          onToggleFavouritesOnly={() =>
            setShowFavouritesOnly((prev) => !prev)
          }
          favouritesCount={favourites.length}
          maxTime={maxTime}
          onMaxTimeChange={setMaxTime}
        />

        {visibleRecipes.length === 0 ? (
          <div
            className="bg-white rounded-4 border p-5 text-center shadow-sm"
            style={{ borderColor: "#E5E7EB" }}
          >
            <h2 className="h5 fw-bold mb-2" style={{ color: "#111827" }}>
              No recipes found
            </h2>
            <p className="small mb-3" style={{ color: "#6B7280" }}>
              Try adjusting your search, category, favourites filter, or max
              cooking time.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="btn btn-dark btn-sm rounded-pill px-4 py-2"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="row row-cols-1 md:row-cols-2 lg:row-cols-3 g-4">
            {visibleRecipes.map((recipe) => (
              <div className="col" key={recipe.id}>
                <RecipeCard
                  recipe={recipe}
                  isFavourite={favourites.includes(recipe.id)}
                  onToggleFavourite={toggleFavourite}
                />
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

export default App;