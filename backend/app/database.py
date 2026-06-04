from motor.motor_asyncio import AsyncIOMotorClient
from app.config import settings

client = AsyncIOMotorClient(settings.DB_URL)

db = client["numbers_api"]

users_collection = db["users"]
numbers_collection = db["numbers"]