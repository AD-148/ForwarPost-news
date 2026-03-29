import { useState, useRef, useEffect } from "react";

/**
 * Classic two-tier newspaper header.
 * Tier 1: Dark utility bar with date.
 * Tier 2: Masthead with logo.
 * Tier 3: Sticky nav with category tabs + search.
 */
export default function Header({
  categories,
  activeCategory,
  onCategoryChange,
  onSearch,
}) {
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const inputRef = useRef(null);

  const today = new Date();
  const formattedDate = today.toLocaleDateString("en-IN", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  useEffect(() => {
    if (searchOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [searchOpen]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      onSearch(searchQuery.trim());
      setSearchOpen(false);
    }
  };

  const handleCategoryClick = (cat) => {
    setSearchQuery("");
    onCategoryChange(cat);
  };

  return (
    <header className="site-header">
      {/* Top dark bar */}
      <div className="header-top-bar">
        <div className="container">
          <div className="edition">
            <span>Edition: India</span>
            <span>|</span>
            <span>English</span>
          </div>
          <div className="header-date">{formattedDate}</div>
        </div>
      </div>

      {/* Masthead */}
      <div className="masthead">
        <h1 className="masthead-title">
          The Forward <span className="masthead-accent">Post</span>
        </h1>
        <p className="masthead-tagline">
          Your trusted source for daily news
        </p>
      </div>

      {/* Sticky navigation */}
      <nav className="main-nav" id="main-navigation">
        <div className="container">
          <div className="nav-categories" role="tablist">
            {categories.map((cat) => (
              <button
                key={cat}
                className={`nav-btn ${activeCategory === cat ? "active" : ""}`}
                onClick={() => handleCategoryClick(cat)}
                role="tab"
                aria-selected={activeCategory === cat}
                id={`nav-tab-${cat}`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search */}
          <form
            className={`search-wrapper ${searchOpen ? "open" : ""}`}
            onSubmit={handleSearchSubmit}
          >
            <input
              ref={inputRef}
              type="text"
              className="search-input"
              placeholder="Search news…"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              aria-label="Search news"
              id="search-input"
            />
            <button
              type="button"
              className="search-toggle"
              onClick={() => setSearchOpen((prev) => !prev)}
              aria-label="Toggle search"
              id="search-toggle-btn"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
            </button>
          </form>
        </div>
      </nav>
    </header>
  );
}
