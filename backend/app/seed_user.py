# seed_user.py

import asyncio

from app.database import (
    users_collection
)

from app.services.auth_service import (
    hash_password
)


async def main():

    exists = await users_collection.find_one(
        {"username": "admin"}
    )

    if exists:
        print("admin exists")
        return

    await users_collection.insert_one({
        "username": "admin",
        "password":
            hash_password("1234")
    })

    print("admin created")


asyncio.run(main())