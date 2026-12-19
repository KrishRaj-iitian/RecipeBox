function Header() {
  return (
    <header className="bg-white border-bottom py-3">
      <div className="container">
        <div className="d-flex align-items-center gap-3">
          <svg
            className="text-dark flex-shrink-0"
            xmlns="http://www.w3.org/2000/svg"
            width="28"
            height="28"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M6 13.87A4 4 0 0 1 7.41 6a5.11 5.11 0 0 1 1.05-1.54 5 5 0 0 1 7.08 0A5.11 5.11 0 0 1 16.59 6 4 4 0 0 1 18 13.87V21H6Z" />
            <line x1="6" y1="17" x2="18" y2="17" />
          </svg>

          <div className="text-start">
            <h1 className="h4 fw-bold text-dark mb-0">RecipeBox</h1>
            <p className="text-secondary small mb-0">
              Your Recipe Finder &amp; Meal Planner
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;