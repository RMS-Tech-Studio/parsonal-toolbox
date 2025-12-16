from fastapi import APIRouter, Depends, HTTPException, status
from typing import List
from datetime import datetime

from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select

from data.db import get_db
from data.models.snippets_model import Snippet

from api.shemas.snippet_shema import (
    SnippetOut,
    SnippetCreate,
    SnippetUpdate,
    SnippetFilter,
)

from core.deps import get_current_active_user
from api.shemas.auth_shema import TokenData


router = APIRouter(
    prefix="/snippets",
    tags=["Snippets"],
    responses={
        401: {"description": "Non authentifié"},
        403: {"description": "Utilisateur inactif"},
        404: {"description": "Ressource non trouvée"},
        409: {"description": "Conflit (slug déjà utilisé)"},
    },
)

# =========================================================
# GET /snippets/ → Liste des snippets (auth requis)
# =========================================================
@router.get("/", response_model=List[SnippetOut])
async def get_snippets(
    filters: SnippetFilter = Depends(),
    db: AsyncSession = Depends(get_db),
    current_user: TokenData = Depends(get_current_active_user),
):
    stmt = select(Snippet)
    
    if filters.is_active is not None:
        stmt = stmt.where(Snippet.is_active == filters.is_active)

    if filters.tag:
        stmt = stmt.where(Snippet.tags.any(filters.tag.value))

    if filters.is_active is not None:
        stmt = stmt.where(Snippet.is_active == filters.is_active)

    if filters.search:
        search = f"%{filters.search}%"
        stmt = stmt.where(
            Snippet.title.ilike(search) |
            Snippet.description.ilike(search)
        )

    stmt = (
        stmt
        .order_by(Snippet.created_at.desc())
        .offset(filters.offset)
        .limit(filters.limit)
    )

    result = await db.execute(stmt)
    return result.scalars().all()


# =========================================================
# GET /snippets/{id}
# =========================================================
@router.get("/{snippet_id}", response_model=SnippetOut)
async def get_snippet(
    snippet_id: int,
    db: AsyncSession = Depends(get_db),
    current_user: TokenData = Depends(get_current_active_user),
):
    stmt = select(Snippet).where(
        Snippet.id == snippet_id,
        Snippet.deleted_at.is_(None),
    )

    result = await db.execute(stmt)
    snippet = result.scalar_one_or_none()

    if not snippet:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Snippet {snippet_id} non trouvé",
        )

    return snippet


# =========================================================
# POST /snippets/
# =========================================================
@router.post("/", response_model=SnippetOut, status_code=status.HTTP_201_CREATED)
async def create_snippet(
    snippet_in: SnippetCreate,
    db: AsyncSession = Depends(get_db),
    current_user: TokenData = Depends(get_current_active_user),
):
    snippet = Snippet(**snippet_in.model_dump())
    snippet.generate_slug()

    stmt = select(Snippet).where(Snippet.slug == snippet.slug)
    result = await db.execute(stmt)

    if result.scalar_one_or_none():
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail=f"Slug '{snippet.slug}' déjà utilisé",
        )

    db.add(snippet)
    await db.commit()
    await db.refresh(snippet)

    return snippet


# =========================================================
# PATCH /snippets/{id}
# =========================================================
@router.patch("/{snippet_id}", response_model=SnippetOut)
async def update_snippet(
    snippet_id: int,
    snippet_update: SnippetUpdate,
    db: AsyncSession = Depends(get_db),
    current_user: TokenData = Depends(get_current_active_user),
):
    stmt = select(Snippet).where(Snippet.id == snippet_id)
    result = await db.execute(stmt)
    snippet = result.scalar_one_or_none()

    if not snippet or snippet.deleted_at:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Snippet {snippet_id} non trouvé",
        )

    update_data = snippet_update.model_dump(exclude_unset=True)

    if "title" in update_data:
        snippet.title = update_data["title"]
        new_slug = snippet.generate_slug()

        stmt = select(Snippet).where(
            Snippet.slug == new_slug,
            Snippet.id != snippet_id,
        )
        conflict = await db.execute(stmt)

        if conflict.scalar_one_or_none():
            raise HTTPException(
                status_code=status.HTTP_409_CONFLICT,
                detail=f"Slug '{new_slug}' déjà utilisé",
            )

    for field, value in update_data.items():
        if field != "title":
            setattr(snippet, field, value)

    snippet.updated_at = datetime.utcnow()

    await db.commit()
    await db.refresh(snippet)

    return snippet


# =========================================================
# DELETE /snippets/{id} → soft delete
# =========================================================
@router.delete("/{snippet_id}", response_model=SnippetOut)
async def delete_snippet(
    snippet_id: int,
    db: AsyncSession = Depends(get_db),
    current_user: TokenData = Depends(get_current_active_user),
):
    stmt = select(Snippet).where(Snippet.id == snippet_id)
    result = await db.execute(stmt)
    snippet = result.scalar_one_or_none()

    if not snippet:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Snippet {snippet_id} non trouvé",
        )

    if snippet.deleted_at:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Snippet déjà supprimé",
        )

    snippet.deleted_at = datetime.utcnow()
    snippet.is_active = False   

    await db.commit()
    await db.refresh(snippet)

    return snippet



# =========================================================
# DELETE /snippets/{id}/force → hard delete
# =========================================================
@router.delete("/{snippet_id}/force", status_code=status.HTTP_204_NO_CONTENT)
async def force_delete_snippet(
    snippet_id: int,
    db: AsyncSession = Depends(get_db),
    current_user: TokenData = Depends(get_current_active_user),
):
    stmt = select(Snippet).where(Snippet.id == snippet_id)
    result = await db.execute(stmt)
    snippet = result.scalar_one_or_none()

    if not snippet:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Snippet {snippet_id} non trouvé",
        )

    await db.delete(snippet)
    await db.commit()

    return None
