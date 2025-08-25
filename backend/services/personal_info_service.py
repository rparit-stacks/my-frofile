from typing import Optional
from datetime import datetime
from models.personal_info import PersonalInfo, PersonalInfoCreate, PersonalInfoUpdate
from fastapi import HTTPException


class PersonalInfoService:
    
    @staticmethod
    async def get_personal_info() -> Optional[PersonalInfo]:
        """Get personal info (should be only one document)"""
        personal_info = await PersonalInfo.find_one()
        if not personal_info:
            raise HTTPException(status_code=404, detail="Personal information not found")
        return personal_info
    
    @staticmethod
    async def create_personal_info(info_data: PersonalInfoCreate) -> PersonalInfo:
        """Create personal info (only one should exist)"""
        # Check if personal info already exists
        existing_info = await PersonalInfo.find_one()
        if existing_info:
            raise HTTPException(status_code=400, detail="Personal information already exists. Use update instead.")
        
        personal_info = PersonalInfo(**info_data.dict())
        await personal_info.create()
        return personal_info
    
    @staticmethod
    async def update_personal_info(info_data: PersonalInfoUpdate) -> PersonalInfo:
        """Update personal info"""
        personal_info = await PersonalInfo.find_one()
        if not personal_info:
            raise HTTPException(status_code=404, detail="Personal information not found")
        
        update_data = {k: v for k, v in info_data.dict().items() if v is not None}
        update_data["updatedAt"] = datetime.utcnow()
        
        await personal_info.update({"$set": update_data})
        return await PersonalInfoService.get_personal_info()
    
    @staticmethod
    async def delete_personal_info() -> bool:
        """Delete personal info"""
        personal_info = await PersonalInfo.find_one()
        if not personal_info:
            raise HTTPException(status_code=404, detail="Personal information not found")
        
        await personal_info.delete()
        return True