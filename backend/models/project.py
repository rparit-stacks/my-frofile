from pydantic import BaseModel, Field
from typing import Optional, List
from datetime import datetime
from bson import ObjectId
from .skill import PyObjectId, Skill


class ProjectBase(BaseModel):
    name: str = Field(..., min_length=1, max_length=100)
    slug: str = Field(..., min_length=1, max_length=120)
    summary: str = Field(..., min_length=10, max_length=300)
    description: str = Field(..., min_length=50)
    year: int = Field(..., ge=2020, le=2030)
    month: str = Field(..., pattern="^(January|February|March|April|May|June|July|August|September|October|November|December)$")
    repoUrl: Optional[str] = Field(None, max_length=200)
    demoUrl: Optional[str] = Field(None, max_length=200)
    featured: bool = Field(default=False)
    coverImage: Optional[str] = Field(None, max_length=300)
    gallery: List[str] = Field(default=[])
    stackTags: List[str] = Field(default=[])
    skillIds: List[str] = Field(default=[])


class ProjectCreate(ProjectBase):
    pass


class ProjectUpdate(BaseModel):
    name: Optional[str] = Field(None, min_length=1, max_length=100)
    slug: Optional[str] = Field(None, min_length=1, max_length=120)
    summary: Optional[str] = Field(None, min_length=10, max_length=300)
    description: Optional[str] = Field(None, min_length=50)
    year: Optional[int] = Field(None, ge=2020, le=2030)
    month: Optional[str] = Field(None, pattern="^(January|February|March|April|May|June|July|August|September|October|November|December)$")
    repoUrl: Optional[str] = Field(None, max_length=200)
    demoUrl: Optional[str] = Field(None, max_length=200)
    featured: Optional[bool] = None
    coverImage: Optional[str] = Field(None, max_length=300)
    gallery: Optional[List[str]] = None
    stackTags: Optional[List[str]] = None
    skillIds: Optional[List[str]] = None


class Project(ProjectBase):
    id: PyObjectId = Field(default_factory=PyObjectId, alias="_id")
    createdAt: datetime = Field(default_factory=datetime.utcnow)
    updatedAt: datetime = Field(default_factory=datetime.utcnow)

    class Config:
        allow_population_by_field_name = True
        arbitrary_types_allowed = True
        json_encoders = {ObjectId: str}
        schema_extra = {
            "example": {
                "name": "Weather Application",
                "slug": "weather-application",
                "summary": "Spring Boot REST API for weather data and forecasts",
                "description": "Comprehensive weather application built with Spring Boot...",
                "year": 2025,
                "month": "August",
                "repoUrl": "https://github.com/rohitparit/weather-app",
                "featured": True,
                "stackTags": ["Java 21", "Spring Boot 3.5.4", "Maven"],
                "skillIds": ["64a1234567890abcdef12345"]
            }
        }


class ProjectWithSkills(Project):
    skills: List[Skill] = Field(default=[])


class ProjectResponse(BaseModel):
    success: bool = True
    data: ProjectWithSkills


class ProjectsResponse(BaseModel):
    success: bool = True
    data: List[ProjectWithSkills]
    total: Optional[int] = None
    page: Optional[int] = None
    limit: Optional[int] = None