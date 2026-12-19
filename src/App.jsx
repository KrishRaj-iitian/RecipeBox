import Header from "./components/Header";
import RecipeCard from "./components/RecipeCard";
import recipes from "./Data/Recipes";

function App() {
  return (
    <div className="min-vh-100">
      <Header />

      <main className="container py-4">
        <div className="row row-cols-1 md:row-cols-2 lg:row-cols-3 g-4">
          {recipes.map((recipe) => (
            <div className="col" key={recipe.id}>
              <RecipeCard recipe={recipe} />
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}

export default App;