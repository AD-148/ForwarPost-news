"""
News Service — GNews API integration with in-memory caching.
"""

import os
import time
import httpx
from dotenv import load_dotenv

load_dotenv()

GNEWS_API_KEY = os.getenv("GNEWS_API_KEY")
GNEWS_BASE_URL = "https://gnews.io/api/v4"

CACHE_TTL = 1800  # 30 minutes in seconds

_cache: dict[str, dict] = {}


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


CATEGORIES = [
    "general",
    "world",
    "nation",
    "business",
    "technology",
    "entertainment",
    "sports",
    "science",
    "health",
]


async def get_top_headlines(
    category: str = "general",
    lang: str = "en",
    country: str = "in",
    max_results: int = 10,
    page: int = 1,
) -> dict:
    """Fetch top headlines, optionally filtered by category."""
    params = {
        "category": category,
        "lang": lang,
        "country": country,
        "max": str(max_results),
        "page": str(page),
        "apikey": GNEWS_API_KEY,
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


async def search_news(
    query: str,
    lang: str = "en",
    country: str = "in",
    max_results: int = 10,
    page: int = 1,
) -> dict:
    """Search news articles by keyword."""
    params = {
        "q": query,
        "lang": lang,
        "country": country,
        "max": str(max_results),
        "page": str(page),
        "apikey": GNEWS_API_KEY,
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


def get_categories() -> list[str]:
    return CATEGORIES
