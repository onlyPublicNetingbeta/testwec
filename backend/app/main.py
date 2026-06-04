
from fastapi import FastAPI
import uvicorn
from fastapi.middleware.cors import CORSMiddleware


from app.routes.auth import router as auth_router
from app.routes.numbers import router as numbers_router
from app.routes.stats import router as stats_router

from app.middleware.error_handler import (
    global_exception_handler
)

app = FastAPI(
    title="Numbers API"
)

app.include_router(auth_router)
app.include_router(numbers_router)
app.include_router(stats_router)

app.add_exception_handler(
    Exception,
    global_exception_handler
)

origins = [
    "*",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

if __name__ == "__main__":
    uvicorn.run(
        "app.main:app",
        host="0.0.0.0",
        port=8080,
        reload=True
    )
