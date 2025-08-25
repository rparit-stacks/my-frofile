from typing import List, Optional
from bson import ObjectId
from beanie import PydanticObjectId
from models.contact import ContactMessage, ContactMessageCreate, ContactMessageUpdate
from fastapi import HTTPException


class ContactService:
    
    @staticmethod
    async def create_message(message_data: ContactMessageCreate) -> ContactMessage:
        """Create a new contact message"""
        message = ContactMessage(**message_data.dict())
        await message.create()
        return message
    
    @staticmethod
    async def get_all_messages(
        status: Optional[str] = None,
        limit: Optional[int] = None,
        skip: Optional[int] = None
    ) -> List[ContactMessage]:
        """Get all contact messages with optional filtering"""
        query = {}
        
        if status:
            query["status"] = status
            
        messages_query = ContactMessage.find(query).sort([("createdAt", -1)])
        
        if skip:
            messages_query = messages_query.skip(skip)
        if limit:
            messages_query = messages_query.limit(limit)
            
        messages = await messages_query.to_list()
        return messages
    
    @staticmethod
    async def get_message_by_id(message_id: str) -> Optional[ContactMessage]:
        """Get contact message by ID"""
        if not ObjectId.is_valid(message_id):
            raise HTTPException(status_code=400, detail="Invalid message ID")
            
        message = await ContactMessage.get(PydanticObjectId(message_id))
        if not message:
            raise HTTPException(status_code=404, detail="Message not found")
        return message
    
    @staticmethod
    async def update_message(message_id: str, message_data: ContactMessageUpdate) -> ContactMessage:
        """Update a contact message (typically status)"""
        message = await ContactService.get_message_by_id(message_id)
        
        update_data = {k: v for k, v in message_data.dict().items() if v is not None}
        
        await message.update({"$set": update_data})
        return await ContactService.get_message_by_id(message_id)
    
    @staticmethod
    async def delete_message(message_id: str) -> bool:
        """Delete a contact message"""
        message = await ContactService.get_message_by_id(message_id)
        await message.delete()
        return True
    
    @staticmethod
    async def get_messages_count(status: Optional[str] = None) -> int:
        """Get total count of messages"""
        query = {}
        
        if status:
            query["status"] = status
            
        return await ContactMessage.find(query).count()
    
    @staticmethod
    async def mark_as_read(message_id: str) -> ContactMessage:
        """Mark message as read"""
        return await ContactService.update_message(
            message_id, 
            ContactMessageUpdate(status="read")
        )
    
    @staticmethod
    async def mark_as_replied(message_id: str) -> ContactMessage:
        """Mark message as replied"""
        return await ContactService.update_message(
            message_id,
            ContactMessageUpdate(status="replied")
        )
    
    @staticmethod
    async def get_new_messages() -> List[ContactMessage]:
        """Get all new/unread messages"""
        return await ContactService.get_all_messages(status="new")