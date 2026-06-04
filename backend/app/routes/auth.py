
from fastapi import APIRouter, HTTPException

from app.database import users_collection

from app.schemas.auth import (
    LoginRequest,
    TokenResponse,
    RefreshRequest
)

from app.services.auth_service import (
    verify_password
)

from app.services.jwt_service import (
    create_access_token,
    create_refresh_token,
    verify_refresh_token
)

router = APIRouter(prefix="/auth")


@router.post("/login", response_model=TokenResponse)
async def login(data: LoginRequest):

    user = await users_collection.find_one(
        {"username": data.username}
    )

    if not user:
        raise HTTPException(
            401,
            "Invalid credentials"
        )

    if not verify_password(
        data.password,
        user["password"]
    ):
        raise HTTPException(
            401,
            "Invalid credentials"
        )

    return {
        "access_token":
            create_access_token(
                data.username
            ),

        "refresh_token":
            create_refresh_token(
                data.username
            ),

        "token_type":
            "bearer"
    }

@router.get("/start")
async def create_admin():

    from app.services.auth_service import hash_password

    existing = await users_collection.find_one(
        {"username": "admin"}
    )

    if existing:

        await users_collection.update_one(
            {"_id": existing["_id"]},
            {
                "$set": {
                    "password": hash_password("1234")[:72]
                }
            }
        )

        return {
            "message": "admin updated"
        }

    await users_collection.insert_one({
        "username": "admin",
        "password": hash_password("1234"[:72])
    })

    return {
        "message": "admin created"
    }

@router.post("/refresh")
async def refresh(
    body: RefreshRequest
):

    payload = verify_refresh_token(
        body.refresh_token
    )

    if not payload:
        raise HTTPException(
            401,
            "Invalid refresh token"
        )

    return {
        "access_token":
            create_access_token(
                payload["sub"]
            ),
        "token_type":
            "bearer"
    }