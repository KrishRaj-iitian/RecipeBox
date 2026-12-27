import IngredientList from "./IngredientList";

function RecipeCard({ recipe, isFavourite, onToggleFavourite }) {
  const { id, name, category, time, image, ingredients, veg } = recipe;

  return (
    <div
      className="card h-100 bg-white rounded-4 overflow-hidden shadow-sm border"
      style={{ borderColor: "#E5E7EB" }}
    >
      <div className="position-relative">
        <img
          src={image}
          alt={name}
          className="card-img-top"
          style={{ height: "200px", objectFit: "cover" }}
        />

        <button
          type="button"
          onClick={() => onToggleFavourite(id)}
          aria-label={
            isFavourite
              ? `Remove ${name} from favourites`
              : `Add ${name} to favourites`
          }
          className="btn position-absolute top-0 end-0 m-2 rounded-circle d-flex align-items-center justify-content-center shadow-sm border"
          style={{
            width: "38px",
            height: "38px",
            backgroundColor: "#FFFFFF",
            borderColor: "#E5E7EB",
            color: isFavourite ? "#DC2626" : "#374151",
          }}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill={isFavourite ? "currentColor" : "none"}
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
          </svg>
        </button>
      </div>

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