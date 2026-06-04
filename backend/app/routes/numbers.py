
from datetime import datetime, timezone
from bson import ObjectId

from fastapi import (
    APIRouter,
    Depends,
    HTTPException
)

from app.database import (
    numbers_collection
)

from app.schemas.number import (
    NumberCreate,
    NumberUpdate
)

from app.middleware.auth import (
    get_current_user
)

router = APIRouter(
    prefix="/numbers",
    tags=["Numbers"]
)


@router.post("")
async def create_number(
    data: NumberCreate,
    username=Depends(
        get_current_user
    )
):
    doc = {
        "username": username,
        "value": data.value,
        "created_at":
            datetime.now(timezone.utc)
    }

    result = await numbers_collection.insert_one(doc)

    return {
        "id": str(result.inserted_id)
    }


@router.get("")
async def get_numbers(
    page: int = 1,
    limit: int = 10,
    username=Depends(
        get_current_user
    )
):

    skip = (page - 1) * limit

    cursor = (
        numbers_collection
        .find(
            {"username": username}
        )
        .skip(skip)
        .limit(limit)
    )

    numbers = []

    async for item in cursor:
        numbers.append({
            "id":
                str(item["_id"]),
            "value":
                item["value"],
            "created_at":
                item["created_at"]
        })

    total = await numbers_collection.count_documents(
        {"username": username}
    )

    return {
        "username": username,
        "total": total,
        "page": page,
        "limit": limit,
        "numbers": numbers
    }


@router.get("/{id}")
async def get_number(
    id: str,
    username=Depends(
        get_current_user
    )
):
    number = await numbers_collection.find_one({
        "_id": ObjectId(id),
        "username": username
    })

    if not number:
        raise HTTPException(
            404,
            "Not found"
        )

    return {
        "id": str(number["_id"]),
        "value": number["value"]
    }


@router.put("/{id}")
async def update_number(
    id: str,
    data: NumberUpdate,
    username=Depends(
        get_current_user
    )
):
    result = await numbers_collection.update_one(
        {
            "_id": ObjectId(id),
            "username": username
        },
        {
            "$set": {
                "value": data.value
            }
        }
    )

    if result.modified_count == 0:
        raise HTTPException(
            404,
            "Not found"
        )

    return {
        "message":
            "updated"
    }


@router.delete("/{id}")
async def delete_number(
    id: str,
    username=Depends(
        get_current_user
    )
):
    result = await numbers_collection.delete_one(
        {
            "_id": ObjectId(id),
            "username": username
        }
    )

    if result.deleted_count == 0:
        raise HTTPException(
            404,
            "Not found"
        )

    return {
        "message":
            "deleted"
    }