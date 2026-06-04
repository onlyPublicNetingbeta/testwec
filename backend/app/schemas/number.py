
from pydantic import BaseModel, Field


class NumberCreate(BaseModel):
    value: int = Field(..., gt=0)


class NumberUpdate(BaseModel):
    value: int = Field(..., gt=0)