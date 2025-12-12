from fastapi import APIRouter, Depends, Query, HTTPException, status
from sqlalchemy.orm import Session
from sqlalchemy import or_

from database import get_db
from models.model import Snippet
from schemas.schema import SnippetCreate, SnippetRead, SnippetUpdate
from security import require_api_token


router = APIRouter(
    prefix="/snippets",
    tags=["Snippets"],
    dependencies=[Depends(require_api_token)]
)



@router.post(
    "/",
    response_model=SnippetRead,
    status_code=status.HTTP_201_CREATED
)
def create_snippet(
    data: SnippetCreate,
    db: Session = Depends(get_db)
):
    snippet = Snippet(**data.dict())
    db.add(snippet)
    db.commit()
    db.refresh(snippet)
    return snippet

@router.get("/", response_model=list[SnippetRead])
def list_snippets(
    q: str | None = Query(None, description="Recherche texte"),
    tag: str | None = Query(None, description="Filtre par tag"),
    snippet_type: str | None = None,
    language: str | None = None,
    framework: str | None = None,
    is_favorite: bool | None = None,
    db: Session = Depends(get_db),
):
    query = db.query(Snippet)

    if q:
        query = query.filter(
            or_(
                Snippet.title.ilike(f"%{q}%"),
                Snippet.description.ilike(f"%{q}%"),
                Snippet.content.ilike(f"%{q}%"),
            )
        )

    if tag:
        query = query.filter(Snippet.tags.any(tag))

    if snippet_type:
        query = query.filter(Snippet.snippet_type == snippet_type)

    if language:
        query = query.filter(Snippet.language == language)

    if framework:
        query = query.filter(Snippet.framework == framework)

    if is_favorite is not None:
        query = query.filter(Snippet.is_favorite == is_favorite)

    return query.order_by(Snippet.updated_at.desc()).all()

@router.get("/{snippet_id}", response_model=SnippetRead)
def get_snippet(
    snippet_id: int,
    db: Session = Depends(get_db)
):
    snippet = db.query(Snippet).filter(Snippet.id == snippet_id).first()

    if not snippet:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Snippet not found"
        )

    return snippet

@router.put("/{snippet_id}", response_model=SnippetRead)
def update_snippet(
    snippet_id: int,
    data: SnippetUpdate,
    db: Session = Depends(get_db)
):
    snippet = db.query(Snippet).filter(Snippet.id == snippet_id).first()

    if not snippet:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Snippet not found"
        )

    for key, value in data.dict(exclude_unset=True).items():
        setattr(snippet, key, value)

    db.commit()
    db.refresh(snippet)
    return snippet

@router.delete(
    "/{snippet_id}",
    status_code=status.HTTP_204_NO_CONTENT
)
def delete_snippet(
    snippet_id: int,
    db: Session = Depends(get_db)
):
    snippet = db.query(Snippet).filter(Snippet.id == snippet_id).first()

    if not snippet:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Snippet not found"
        )

    db.delete(snippet)
    db.commit()

@router.patch("/{snippet_id}", response_model=SnippetRead)
def patch_snippet(
    snippet_id: int,
    data: SnippetUpdate,
    db: Session = Depends(get_db)
):
    snippet = db.query(Snippet).filter(Snippet.id == snippet_id).first()

    if not snippet:
        raise HTTPException(status_code=404, detail="Snippet not found")

    for key, value in data.dict(exclude_unset=True).items():
        setattr(snippet, key, value)

    db.commit()
    db.refresh(snippet)
    return snippet
