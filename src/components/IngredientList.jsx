function IngredientList({ ingredients = [] }) {
  const maxVisible = 4;
  const visibleIngredients = ingredients.slice(0, maxVisible);
  const remainingCount = ingredients.length - visibleIngredients.length;

  return (
    <div
      className="rounded-3 p-3 mt-3 border"
      style={{ backgroundColor: "#F3F4F6", borderColor: "#E5E7EB" }}
    >
      <ul className="mb-0 ps-3 small" style={{ color: "#4B5563" }}>
        {visibleIngredients.map((item, index) => (
          <li key={`${item}-${index}`} className="mb-1">
            {item}
          </li>
        ))}
      </ul>

      {remainingCount > 0 && (
        <p
          className="mb-0 mt-1 ps-3 small fw-semibold"
          style={{ color: "#111827" }}
        >
          +{remainingCount} more...
        </p>
      )}
    </div>
  );
}

export default IngredientList;