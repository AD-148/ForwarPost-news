import { formatDistanceToNow } from "../utils";

/**
 * Main newspaper layout grid.
 * - Hero: large lead story on the left, sidebar stories on the right.
 * - Below the fold: 3-column story grid.
 */
export default function MainNewspaperGrid({ articles, searchQuery }) {
  if (!articles || articles.length === 0) {
    return (
      <div className="no-results fade-in">
        <h2>No stories found</h2>
        <p>
          {searchQuery
            ? `No results for "${searchQuery}". Try a different search term.`
            : "No articles available at the moment. Please try again later."}
        </p>
      </div>
    );
  }

  const heroArticle = articles[0];
  const sidebarArticles = articles.slice(1, 4);
  const remainingArticles = articles.slice(4);

  // Split remaining into 3 columns
  const columns = [[], [], []];
  remainingArticles.forEach((article, i) => {
    columns[i % 3].push(article);
  });

  return (
    <div className="newspaper-section fade-in">
      {searchQuery && (
        <h2 className="search-results-heading">
          Search results for <span>"{searchQuery}"</span>
        </h2>
      )}

      {/* Section Label */}
      {!searchQuery && <div className="section-label">Top Stories</div>}

      {/* Hero Grid */}
      <div className="hero-grid">
        {/* Lead story */}
        <div className="hero-main">
          {heroArticle.image && (
            <div className="article-image-wrapper">
              <a
                href={heroArticle.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                <img
                  src={heroArticle.image}
                  alt={heroArticle.title}
                  className="article-image"
                  loading="eager"
                />
              </a>
            </div>
          )}
          <div className="article-meta">
            <span className="article-source">
              {heroArticle.source?.name || "News"}
            </span>
            <span className="meta-separator" />
            <time>{formatDistanceToNow(heroArticle.publishedAt)}</time>
          </div>
          <a
            href={heroArticle.url}
            target="_blank"
            rel="noopener noreferrer"
            className="article-headline"
          >
            {heroArticle.title}
          </a>
          <p className="article-excerpt">{heroArticle.description}</p>
        </div>

        {/* Sidebar stories */}
        <div className="hero-sidebar">
          {sidebarArticles.map((article, idx) => (
            <div className="sidebar-article" key={idx}>
              {idx === 0 && article.image && (
                <a
                  href={article.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <img
                    src={article.image}
                    alt={article.title}
                    className="sidebar-image"
                    loading="lazy"
                  />
                </a>
              )}
              <div className="article-meta">
                <span className="article-source">
                  {article.source?.name || "News"}
                </span>
                <span className="meta-separator" />
                <time>{formatDistanceToNow(article.publishedAt)}</time>
              </div>
              <a
                href={article.url}
                target="_blank"
                rel="noopener noreferrer"
                className="sidebar-headline"
              >
                {article.title}
              </a>
              <p className="sidebar-excerpt">{article.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Below the fold – 3-column grid */}
      {remainingArticles.length > 0 && (
        <>
          <div className="section-label">More Stories</div>
          <div className="stories-grid">
            {columns.map((colArticles, colIdx) => (
              <div className="story-column" key={colIdx}>
                {colArticles.map((article, idx) => (
                  <div className="story-card" key={idx}>
                    {article.image && (
                      <div className="story-image-wrapper">
                        <a
                          href={article.url}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <img
                            src={article.image}
                            alt={article.title}
                            className="story-image"
                            loading="lazy"
                          />
                        </a>
                      </div>
                    )}
                    <div className="article-meta">
                      <span className="article-source">
                        {article.source?.name || "News"}
                      </span>
                      <span className="meta-separator" />
                      <time>{formatDistanceToNow(article.publishedAt)}</time>
                    </div>
                    <a
                      href={article.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="story-headline"
                    >
                      {article.title}
                    </a>
                    <p className="story-excerpt">{article.description}</p>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
