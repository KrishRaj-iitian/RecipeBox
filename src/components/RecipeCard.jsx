import IngredientList from "./IngredientList";

function RecipeCard({ recipe }) {
  const { name, category, time, image, ingredients, veg } = recipe;

  return (
    <div
      className="card h-100 bg-white rounded-4 overflow-hidden shadow-sm border"
      style={{ borderColor: "#E5E7EB" }}
    >
      <img
        src={image}
        alt={name}
        className="card-img-top"
        style={{ height: "200px", objectFit: "cover" }}
      />

      <div className="card-body d-flex flex-column p-3 text-start">
        <div className="d-flex align-items-center gap-2 mb-2">
          <span
            className="badge rounded-pill fw-medium px-3 py-2"
            style={{ backgroundColor: "#F3F4F6", color: "#374151" }}
          >
            {category}
          </span>

          {typeof veg === "boolean" && (
            <span
              className="badge rounded-pill fw-medium px-2 py-2"
              style={{
                backgroundColor: veg ? "#166534" : "#991B1B",
                color: "#FFFFFF",
              }}
            >
              {veg ? "Veg" : "Non-Veg"}
            </span>
          )}
        </div>

        <h2
          className="h5 fw-bold mb-1"
          style={{ color: "#111827", letterSpacing: "-0.01em" }}
        >
          {name}
        </h2>

        <p
          className="small mb-0 d-flex align-items-center gap-1"
          style={{ color: "#6B7280" }}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <circle cx="12" cy="12" r="10" />
            <polyline points="12 6 12 12 16 14" />
          </svg>
          <span>{time} mins</span>
        </p>

        <div className="mt-auto">
          <IngredientList ingredients={ingredients} />
        </div>
      </div>
    </div>
  );
}

export default RecipeCard;
