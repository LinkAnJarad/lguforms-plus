from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from typing import Optional

from ..models.user import User, UserRole
from ..core.security import get_password_hash, verify_password


async def get_user_by_email(db: AsyncSession, email: str) -> Optional[User]:
    """Retrieve a user by email."""
    result = await db.execute(select(User).where(User.email == email))
    return result.scalar_one_or_none()


async def get_user_by_id(db: AsyncSession, user_id: int) -> Optional[User]:
    """Retrieve a user by ID."""
    result = await db.execute(select(User).where(User.id == user_id))
    return result.scalar_one_or_none()


async def register_user(
    db: AsyncSession, email: str, password: str, first_name: str, last_name: str, middle_name: Optional[str] = None
) -> User:
    """
    Register a new user.
    Returns the created user.
    Raises ValueError if email already exists.
    """
    # Check if user already exists
    existing_user = await get_user_by_email(db, email)
    if existing_user:
        raise ValueError("Email already registered")

    # Create full name
    full_name = f"{first_name} {middle_name} {last_name}".strip() if middle_name else f"{first_name} {last_name}"

    # Create new user
    hashed_password = get_password_hash(password)
    new_user = User(
        email=email,
        name=full_name,
        password_hash=hashed_password,
        verified=False,
        role=UserRole.RESIDENT.value,
    )
    db.add(new_user)
    await db.commit()
    await db.refresh(new_user)
    return new_user


async def update_user_kyc(
    db: AsyncSession,
    user_id: int,
    id_type: str,
    id_number: str,
    id_front_image_url: str,
    id_back_image_url: str,
    bill_image_url: str,
    face_image_url: str,
) -> User:
    """
    Update a user's KYC data.
    """
    user = await get_user_by_id(db, user_id)
    if not user:
        raise ValueError("User not found")

    user.id_type = id_type
    user.id_number = id_number
    user.id_front_image_url = id_front_image_url
    user.id_back_image_url = id_back_image_url
    user.bill_image_url = bill_image_url
    user.face_image_url = face_image_url
    user.status = "pending" # Or some other status

    await db.commit()
    await db.refresh(user)
    return user


async def authenticate_user(
    db: AsyncSession, email: str, password: str
) -> Optional[User]:
    """
    Authenticate a user by email and password.
    Returns the user if credentials are valid, None otherwise.
    """
    user = await get_user_by_email(db, email)
    if not user:
        return None
    if not verify_password(password, user.password_hash):
        return None
    return user


async def verify_user(db: AsyncSession, user_id: int) -> User:
    """
    Mark a user as verified (admin action after in-person verification).
    Returns the updated user.
    Raises ValueError if user not found.
    """
    user = await get_user_by_id(db, user_id)
    if not user:
        raise ValueError("User not found")
    
    user.verified = True
    await db.commit()
    await db.refresh(user)
    return user


async def set_user_role(db: AsyncSession, user_id: int, role: UserRole) -> User:
    """
    Set a user's role (admin action).
    Returns the updated user.
    Raises ValueError if user not found.
    """
    user = await get_user_by_id(db, user_id)
    if not user:
        raise ValueError("User not found")
    
    user.role = role.value
    await db.commit()
    await db.refresh(user)
    return user
