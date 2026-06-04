
from fastapi import Depends, HTTPException
from fastapi.security import HTTPBearer

from app.services.jwt_service import (
    verify_access_token
)

security = HTTPBearer()


async def get_current_user(
    credentials=Depends(security)
):
    token = credentials.credentials

    payload = verify_access_token(token)

    if not payload:
        raise HTTPException(
            status_code=401,
            detail="Invalid token"
        )

    return payload["sub"]