const CATEGORIES = ["All", "Breakfast", "Lunch", "Dinner", "Dessert"];

function SearchFilters({
  search,
  onSearchChange,
  category,
  onCategoryChange,
  showFavouritesOnly,
  onToggleFavouritesOnly,
  favouritesCount,
  maxTime,
  onMaxTimeChange,
}) {
  return (
    <section
      className="bg-white rounded-4 border p-3 p-md-4 mb-4 shadow-sm"
      style={{ borderColor: "#E5E7EB" }}
    >
      {/* Row 1: Search Input + Favourites Toggle */}
      <div className="d-flex flex-column flex-md-row align-items-stretch align-items-md-center gap-3 mb-3">
        <div className="flex-grow-1 position-relative">
          <input
            type="text"
            className="form-control rounded-3 py-2 ps-3 pe-5"
            placeholder="Search recipes by name..."
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            style={{
              backgroundColor: "#F9FAFB",
              borderColor: "#E5E7EB",
              color: "#111827",
            }}
          />
          {search && (
            <button
              type="button"
              onClick={() => onSearchChange("")}
              className="btn btn-sm position-absolute top-50 end-0 translate-middle-y me-2 border-0 text-secondary"
              aria-label="Clear search"
            >
              ✕
            </button>
          )}
        </div>

        <button
          type="button"
          onClick={onToggleFavouritesOnly}
          className={`btn rounded-3 px-3 py-2 fw-medium d-flex align-items-center justify-content-center gap-2 ${
            showFavouritesOnly ? "btn-dark text-white" : "btn-outline-dark"
          }`}
          style={{ whiteSpace: "nowrap" }}
        >
          <span>{showFavouritesOnly ? "♥" : "♡"}</span>
          <span>Favourites Only ({favouritesCount})</span>
        </button>
      </div>

      {/* Row 2: Category Buttons + Max Cooking Time Slider */}
      <div className="d-flex flex-column flex-lg-row align-items-start align-items-lg-center justify-content-between gap-3">
        <div className="d-flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => {
            const isActive = category === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => onCategoryChange(cat)}
                className={`btn btn-sm rounded-pill px-3 py-2 fw-medium ${
                  isActive ? "btn-dark text-white" : "border"
                }`}
                style={
                  isActive
                    ? { backgroundColor: "#111111", borderColor: "#111111",color: "#FFFFFF" }
                    : {
                        backgroundColor: "#F3F4F6",
                        color: "#374151",
                        borderColor: "#E5E7EB",
                      }
                }
              >
                {cat}
              </button>
            );
          })}
        </div>

        <div
          className="d-flex align-items-center gap-3 w-100"
          style={{ maxWidth: "280px" }}
        >
          <label
            htmlFor="maxTimeSlider"
            className="small fw-medium mb-0 text-nowrap"
            style={{ color: "#374151" }}
          >
            Max Time:{" "}
            <strong style={{ color: "#111827" }}>{maxTime} mins</strong>
          </label>
          <input
            id="maxTimeSlider"
            type="range"
            className="form-range mb-0"
            min={15}
            max={60}
            step={5}
            value={maxTime}
            onChange={(e) => onMaxTimeChange(Number(e.target.value))}
            style={{ accentColor: "#111111" }}
          />
        </div>
      </div>
    </section>
  );
}

export default SearchFilters;