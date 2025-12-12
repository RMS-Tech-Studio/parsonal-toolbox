"""create snippets table

Revision ID: 6d38a905aa9d
Revises: 1ae83feefaef
Create Date: 2025-12-12 18:47:24.795954

"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa


# revision identifiers, used by Alembic.
revision: str = '6d38a905aa9d'
down_revision: Union[str, Sequence[str], None] = '1ae83feefaef'
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    """Upgrade schema."""
    pass


def downgrade() -> None:
    """Downgrade schema."""
    pass
