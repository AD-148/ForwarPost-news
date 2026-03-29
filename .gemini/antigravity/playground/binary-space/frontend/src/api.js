/**
 * API service — talks to the FastAPI backend.
 * In dev: http://localhost:8000/api
 * In prod (Vercel): same origin /api
 */

const API_BASE =
  import.meta.env.DEV
    ? "http://localhost:8000/api"
    : "/api";

export async function fetchHeadlines(category = "general", max = 10) {
  const res = await fetch(
    `${API_BASE}/headlines?category=${encodeURIComponent(category)}&max=${max}`
  );
  if (!res.ok) throw new Error(`API error: ${res.status}`);
  return res.json();
}

export async function searchNews(query, max = 10) {
  const res = await fetch(
    `${API_BASE}/search?q=${encodeURIComponent(query)}&max=${max}`
  );
  if (!res.ok) throw new Error(`API error: ${res.status}`);
  return res.json();
}

export async function fetchCategories() {
  const res = await fetch(`${API_BASE}/categories`);
  if (!res.ok) throw new Error(`API error: ${res.status}`);
  return res.json();
}
