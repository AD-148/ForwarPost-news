"""
Vercel serverless function — single-file FastAPI handler.
This duplicates the backend logic to work within Vercel's serverless model
where the Python function needs to be self-contained.
"""

import os
import time
import httpx
from fastapi import FastAPI, APIRouter, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware

# ── Configuration ──────────────────────────────────
GNEWS_API_KEY = os.environ.get("GNEWS_API_KEY", "")
GNEWS_BASE_URL = "https://gnews.io/api/v4"
CACHE_TTL = 1800  # 30 minutes

_cache: dict[str, dict] = {}

CATEGORIES = [
    "general", "world", "nation", "business", "technology",
    "entertainment", "sports", "science", "health",
]

# ── Cache helpers ──────────────────────────────────
def _cache_key(endpoint: str, params: dict) -> str:
    sorted_params = sorted(params.items())
    return f"{endpoint}|{'&'.join(f'{k}={v}' for k, v in sorted_params)}"

def _get_from_cache(key: str):
    if key in _cache:
        entry = _cache[key]
        if time.time() - entry["timestamp"] < CACHE_TTL:
            return entry["data"]
        else:
            del _cache[key]
    return None

def _set_cache(key: str, data):
    _cache[key] = {"data": data, "timestamp": time.time()}

# ── News service functions ─────────────────────────
async def get_top_headlines(category="general", lang="en", country="in", max_results=10):
    params = {
        "category": category, "lang": lang, "country": country,
        "max": str(max_results), "apikey": GNEWS_API_KEY,
    }
    cache_key = _cache_key("top-headlines", params)
    cached = _get_from_cache(cache_key)
    if cached:
        return cached
    async with httpx.AsyncClient(timeout=15.0) as client:
        response = await client.get(f"{GNEWS_BASE_URL}/top-headlines", params=params)
        response.raise_for_status()
        data = response.json()
    _set_cache(cache_key, data)
    return data

async def search_news(query, lang="en", country="in", max_results=10):
    params = {
        "q": query, "lang": lang, "country": country,
        "max": str(max_results), "apikey": GNEWS_API_KEY,
    }
    cache_key = _cache_key("search", params)
    cached = _get_from_cache(cache_key)
    if cached:
        return cached
    async with httpx.AsyncClient(timeout=15.0) as client:
        response = await client.get(f"{GNEWS_BASE_URL}/search", params=params)
        response.raise_for_status()
        data = response.json()
    _set_cache(cache_key, data)
    return data

# ── FastAPI app ────────────────────────────────────
app = FastAPI(title="The Forward Post API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

router = APIRouter(prefix="/api")

@router.get("/headlines")
async def headlines(
    category: str = Query("general"),
    max: int = Query(10, ge=1, le=10),
):
    try:
        return await get_top_headlines(category=category, max_results=max)
    except Exception as e:
        raise HTTPException(status_code=502, detail=f"Failed to fetch headlines: {e}")

@router.get("/search")
async def search(
    q: str = Query(..., min_length=1),
    max: int = Query(10, ge=1, le=10),
):
    try:
        return await search_news(query=q, max_results=max)
    except Exception as e:
        raise HTTPException(status_code=502, detail=f"Search failed: {e}")

@router.get("/categories")
async def categories():
    return {"categories": CATEGORIES}

app.include_router(router)

@app.get("/")
async def root():
    return {"status": "ok", "message": "The Forward Post API is running"}
