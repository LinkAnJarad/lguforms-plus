from sqlalchemy import String, Integer, Boolean, DateTime, Enum
from sqlalchemy.orm import Mapped, mapped_column
from datetime import datetime, timezone
import enum

from ..core.db import Base


class UserRole(str, enum.Enum):
    """User role enumeration."""
    RESIDENT = "resident"
    ADMIN = "admin"


class UserStatus(str, enum.Enum):
    """User status enumeration."""
    PENDING = "pending"
    VERIFIED = "verified"
    SUSPENDED = "suspended"


class User(Base):
    __tablename__ = "users"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
    email: Mapped[str] = mapped_column(String(255), unique=True, index=True)
    name: Mapped[str] = mapped_column(String(255))
    phone: Mapped[str] = mapped_column(String(20), nullable=True)
    password_hash: Mapped[str] = mapped_column(String(255))
    verified: Mapped[bool] = mapped_column(Boolean, default=False)
    role: Mapped[str] = mapped_column(
        String(50), default=UserRole.RESIDENT.value
    )
    status: Mapped[str] = mapped_column(
        String(50), default=UserStatus.PENDING.value
    )

    # KYC Fields
    id_type: Mapped[str] = mapped_column(String(100), nullable=True)
    id_number: Mapped[str] = mapped_column(String(100), nullable=True)
    id_front_image_url: Mapped[str] = mapped_column(String(512), nullable=True)
    id_back_image_url: Mapped[str] = mapped_column(String(512), nullable=True)
    bill_image_url: Mapped[str] = mapped_column(String(512), nullable=True)
    face_image_url: Mapped[str] = mapped_column(String(512), nullable=True)

    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), default=lambda: datetime.now(timezone.utc)
    )
    updated_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True),
        default=lambda: datetime.now(timezone.utc),
        onupdate=lambda: datetime.now(timezone.utc),
    )
