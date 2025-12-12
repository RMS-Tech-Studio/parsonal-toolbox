"""create snippets table

Revision ID: 1ae83feefaef
Revises: 9ff94dec8c88
Create Date: 2025-12-12 18:44:04.069724

"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa


# revision identifiers, used by Alembic.
revision: str = '1ae83feefaef'
down_revision: Union[str, Sequence[str], None] = '9ff94dec8c88'
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    """Upgrade schema."""
    pass


def downgrade() -> None:
    """Downgrade schema."""
    pass
