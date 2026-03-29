"""
API Routes for the news backend.
"""

from fastapi import APIRouter, HTTPException, Query
from news_service import get_top_headlines, search_news, get_categories

router = APIRouter(prefix="/api")


@router.get("/headlines")
async def headlines(
    category: str = Query("general", description="News category"),
    max: int = Query(10, description="Max results (1-10)", ge=1, le=10),
    page: int = Query(1, description="Page number", ge=1),
):
    """Return top headlines, optionally filtered by category."""
    try:
        data = await get_top_headlines(category=category, max_results=max, page=page)
        return data
    except Exception as e:
        raise HTTPException(status_code=502, detail=f"Failed to fetch headlines: {e}")


@router.get("/search")
async def search(
    q: str = Query(..., min_length=1, description="Search query"),
    max: int = Query(10, description="Max results (1-10)", ge=1, le=10),
    page: int = Query(1, description="Page number", ge=1),
):
    """Search news articles."""
    try:
        data = await search_news(query=q, max_results=max, page=page)
        return data
    except Exception as e:
        raise HTTPException(status_code=502, detail=f"Failed to search news: {e}")


@router.get("/categories")
async def categories():
    """Return available news categories."""
    return {"categories": get_categories()}
