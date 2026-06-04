
from fastapi import APIRouter, Depends

from app.database import numbers_collection
from app.middleware.auth import get_current_user

router = APIRouter(prefix="/stats")


@router.get("")
async def stats(
    username=Depends(
        get_current_user
    )
):
    pipeline = [
        {
            "$match": {
                "username": username
            }
        },
        {
            "$group": {
                "_id": None,
                "total": {"$sum": 1},
                "average": {"$avg": "$value"},
                "max": {"$max": "$value"},
                "min": {"$min": "$value"}
            }
        }
    ]

    result = await numbers_collection.aggregate(
        pipeline
    ).to_list(1)

    if not result:
        return {
            "total": 0,
            "average": 0,
            "max": 0,
            "min": 0
        }

    return result[0]