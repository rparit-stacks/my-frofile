from pydantic import BaseModel, Field, EmailStr
from typing import Optional, List
from datetime import datetime
from bson import ObjectId
from .skill import PyObjectId


class ContactMessageBase(BaseModel):
    name: str = Field(..., min_length=1, max_length=100)
    email: EmailStr
    subject: str = Field(..., min_length=1, max_length=200)
    message: str = Field(..., min_length=10, max_length=2000)


class ContactMessageCreate(ContactMessageBase):
    pass


class ContactMessageUpdate(BaseModel):
    status: Optional[str] = Field(None, pattern="^(new|read|replied)$")


class ContactMessage(ContactMessageBase):
    id: PyObjectId = Field(default_factory=PyObjectId, alias="_id")
    status: str = Field(default="new", pattern="^(new|read|replied)$")
    createdAt: datetime = Field(default_factory=datetime.utcnow)

    class Config:
        allow_population_by_field_name = True
        arbitrary_types_allowed = True
        json_encoders = {ObjectId: str}
        schema_extra = {
            "example": {
                "name": "John Doe",
                "email": "john.doe@example.com",
                "subject": "Project Collaboration",
                "message": "Hi Rohit, I'd like to discuss a potential project collaboration...",
                "status": "new"
            }
        }


class ContactResponse(BaseModel):
    success: bool = True
    message: str = "Message sent successfully!"


class ContactMessageResponse(BaseModel):
    success: bool = True
    data: ContactMessage


class ContactMessagesResponse(BaseModel):
    success: bool = True
    data: List[ContactMessage]
    total: Optional[int] = None
    page: Optional[int] = None
    limit: Optional[int] = None