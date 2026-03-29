import { useState, useEffect, useCallback } from "react";
import Header from "./components/Header";
import MainNewspaperGrid from "./components/MainNewspaperGrid";
import Footer from "./components/Footer";
import { fetchHeadlines, searchNews } from "./api";
import "./App.css";

const CATEGORIES = [
  "general",
  "world",
  "nation",
  "business",
  "technology",
  "entertainment",
  "sports",
  "science",
  "health",
];

export default function App() {
  const [articles, setArticles] = useState([]);
  const [activeCategory, setActiveCategory] = useState("general");
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadHeadlines = useCallback(async (category) => {
    setLoading(true);
    setError(null);
    setSearchQuery("");
    try {
      const data = await fetchHeadlines(category, 10);
      setArticles(data.articles || []);
    } catch (err) {
      console.error("Failed to load headlines:", err);
      setError("Unable to fetch news. Please check if the backend is running.");
    } finally {
      setLoading(false);
    }
  }, []);

  const handleSearch = useCallback(async (query) => {
    setLoading(true);
    setError(null);
    setSearchQuery(query);
    setActiveCategory("");
    try {
      const data = await searchNews(query, 10);
      setArticles(data.articles || []);
    } catch (err) {
      console.error("Search failed:", err);
      setError("Search failed. Please try again.");
    } finally {
      setLoading(false);
    }
  }, []);

  const handleCategoryChange = useCallback(
    (category) => {
      setActiveCategory(category);
      loadHeadlines(category);
    },
    [loadHeadlines]
  );

  useEffect(() => {
    loadHeadlines("general");
  }, [loadHeadlines]);

  return (
    <div className="app">
      <Header
        categories={CATEGORIES}
        activeCategory={activeCategory}
        onCategoryChange={handleCategoryChange}
        onSearch={handleSearch}
      />

      <main className="main-content container" id="main-content">
        {loading ? (
          <div className="loading-container">
            <div className="loading-spinner" />
            <span className="loading-text">Fetching latest news…</span>
          </div>
        ) : error ? (
          <div className="error-container">
            <h2>Something went wrong</h2>
            <p>{error}</p>
            <button
              className="retry-btn"
              onClick={() =>
                searchQuery
                  ? handleSearch(searchQuery)
                  : loadHeadlines(activeCategory || "general")
              }
              id="retry-btn"
            >
              Try Again
            </button>
          </div>
        ) : (
          <MainNewspaperGrid
            articles={articles}
            searchQuery={searchQuery}
          />
        )}
      </main>

      <Footer />
    </div>
  );
}
