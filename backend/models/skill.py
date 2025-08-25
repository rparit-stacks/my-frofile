from pydantic import BaseModel, Field
from typing import Optional, List
from datetime import datetime
from bson import ObjectId


class PyObjectId(ObjectId):
    @classmethod
    def __get_validators__(cls):
        yield cls.validate

    @classmethod
    def validate(cls, v):
        if not ObjectId.is_valid(v):
            raise ValueError("Invalid objectid")
        return ObjectId(v)

    @classmethod
    def __modify_schema__(cls, field_schema):
        field_schema.update(type="string")


class SkillBase(BaseModel):
    name: str = Field(..., min_length=1, max_length=50)
    slug: str = Field(..., min_length=1, max_length=60)
    category: str = Field(..., pattern="^(Language|Framework|Technology|Database|Frontend)$")
    iconKey: Optional[str] = Field(None, max_length=30)
    summary: Optional[str] = Field(None, max_length=200)
    highlight: bool = Field(default=False)
    yearsExperience: int = Field(..., ge=0, le=10)


class SkillCreate(SkillBase):
    pass


class SkillUpdate(BaseModel):
    name: Optional[str] = Field(None, min_length=1, max_length=50)
    slug: Optional[str] = Field(None, min_length=1, max_length=60)
    category: Optional[str] = Field(None, pattern="^(Language|Framework|Technology|Database|Frontend)$")
    iconKey: Optional[str] = Field(None, max_length=30)
    summary: Optional[str] = Field(None, max_length=200)
    highlight: Optional[bool] = None
    yearsExperience: Optional[int] = Field(None, ge=0, le=10)


class Skill(SkillBase):
    id: PyObjectId = Field(default_factory=PyObjectId, alias="_id")
    createdAt: datetime = Field(default_factory=datetime.utcnow)
    updatedAt: datetime = Field(default_factory=datetime.utcnow)

    class Config:
        allow_population_by_field_name = True
        arbitrary_types_allowed = True
        json_encoders = {ObjectId: str}
        schema_extra = {
            "example": {
                "name": "Java",
                "slug": "java",
                "category": "Language",
                "iconKey": "coffee",
                "summary": "Primary programming language with 2+ years of experience",
                "highlight": True,
                "yearsExperience": 2
            }
        }


class SkillResponse(BaseModel):
    success: bool = True
    data: Skill


class SkillsResponse(BaseModel):
    success: bool = True
    data: List[Skill]
    total: Optional[int] = None
    page: Optional[int] = None
    limit: Optional[int] = None