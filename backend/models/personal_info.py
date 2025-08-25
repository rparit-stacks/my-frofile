from pydantic import BaseModel, Field, EmailStr
from typing import Optional
from datetime import datetime
from bson import ObjectId
from .skill import PyObjectId


class Links(BaseModel):
    github: Optional[str] = Field(None, max_length=200)
    linkedin: Optional[str] = Field(None, max_length=200)
    leetcode: Optional[str] = Field(None, max_length=200)
    resume: Optional[str] = Field(None, max_length=300)


class PersonalInfoBase(BaseModel):
    name: str = Field(..., min_length=1, max_length=100)
    title: str = Field(..., min_length=1, max_length=100)
    email: EmailStr
    phone: Optional[str] = Field(None, max_length=20)
    location: Optional[str] = Field(None, max_length=100)
    summary: str = Field(..., min_length=50, max_length=1000)
    links: Links = Field(default=Links())


class PersonalInfoCreate(PersonalInfoBase):
    pass


class PersonalInfoUpdate(BaseModel):
    name: Optional[str] = Field(None, min_length=1, max_length=100)
    title: Optional[str] = Field(None, min_length=1, max_length=100)
    email: Optional[EmailStr] = None
    phone: Optional[str] = Field(None, max_length=20)
    location: Optional[str] = Field(None, max_length=100)
    summary: Optional[str] = Field(None, min_length=50, max_length=1000)
    links: Optional[Links] = None


class PersonalInfo(PersonalInfoBase):
    id: PyObjectId = Field(default_factory=PyObjectId, alias="_id")
    updatedAt: datetime = Field(default_factory=datetime.utcnow)

    class Config:
        allow_population_by_field_name = True
        arbitrary_types_allowed = True
        json_encoders = {ObjectId: str}
        schema_extra = {
            "example": {
                "name": "Rohit Parit",
                "title": "Backend Developer",
                "email": "rohit.parit@example.com",
                "phone": "+91 9876543210",
                "location": "Delhi, India",
                "summary": "As a software developer, I have a strong interest in using Java, C++, and Spring Boot...",
                "links": {
                    "github": "https://github.com/rohitparit",
                    "linkedin": "https://linkedin.com/in/rohitparit",
                    "leetcode": "https://leetcode.com/rohitparit",
                    "resume": "https://example.com/resume.pdf"
                }
            }
        }


class PersonalInfoResponse(BaseModel):
    success: bool = True
    data: PersonalInfo