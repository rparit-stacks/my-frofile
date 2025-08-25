from typing import List, Optional
from bson import ObjectId
from beanie import PydanticObjectId
from datetime import datetime
from models.skill import Skill, SkillCreate, SkillUpdate
from fastapi import HTTPException


class SkillService:
    
    @staticmethod
    async def create_skill(skill_data: SkillCreate) -> Skill:
        """Create a new skill"""
        # Check if slug already exists
        existing_skill = await Skill.find_one(Skill.slug == skill_data.slug)
        if existing_skill:
            raise HTTPException(status_code=400, detail="Skill with this slug already exists")
        
        skill = Skill(**skill_data.dict())
        await skill.create()
        return skill
    
    @staticmethod
    async def get_all_skills(
        category: Optional[str] = None,
        highlight: Optional[bool] = None,
        limit: Optional[int] = None,
        skip: Optional[int] = None
    ) -> List[Skill]:
        """Get all skills with optional filtering"""
        query = {}
        
        if category:
            query["category"] = category
        if highlight is not None:
            query["highlight"] = highlight
            
        skills_query = Skill.find(query)
        
        if skip:
            skills_query = skills_query.skip(skip)
        if limit:
            skills_query = skills_query.limit(limit)
            
        skills = await skills_query.to_list()
        return skills
    
    @staticmethod
    async def get_skill_by_id(skill_id: str) -> Optional[Skill]:
        """Get skill by ID"""
        if not ObjectId.is_valid(skill_id):
            raise HTTPException(status_code=400, detail="Invalid skill ID")
            
        skill = await Skill.get(PydanticObjectId(skill_id))
        if not skill:
            raise HTTPException(status_code=404, detail="Skill not found")
        return skill
    
    @staticmethod
    async def get_skill_by_slug(slug: str) -> Optional[Skill]:
        """Get skill by slug"""
        skill = await Skill.find_one(Skill.slug == slug)
        if not skill:
            raise HTTPException(status_code=404, detail="Skill not found")
        return skill
    
    @staticmethod
    async def update_skill(skill_id: str, skill_data: SkillUpdate) -> Skill:
        """Update a skill"""
        skill = await SkillService.get_skill_by_id(skill_id)
        
        # Check if slug conflicts with existing skill
        if skill_data.slug and skill_data.slug != skill.slug:
            existing_skill = await Skill.find_one(Skill.slug == skill_data.slug)
            if existing_skill:
                raise HTTPException(status_code=400, detail="Skill with this slug already exists")
        
        update_data = {k: v for k, v in skill_data.dict().items() if v is not None}
        update_data["updatedAt"] = datetime.utcnow()
        
        await skill.update({"$set": update_data})
        return await SkillService.get_skill_by_id(skill_id)
    
    @staticmethod
    async def delete_skill(skill_id: str) -> bool:
        """Delete a skill"""
        skill = await SkillService.get_skill_by_id(skill_id)
        await skill.delete()
        return True
    
    @staticmethod
    async def get_skills_count(
        category: Optional[str] = None,
        highlight: Optional[bool] = None
    ) -> int:
        """Get total count of skills"""
        query = {}
        
        if category:
            query["category"] = category
        if highlight is not None:
            query["highlight"] = highlight
            
        return await Skill.find(query).count()
    
    @staticmethod
    async def get_highlighted_skills() -> List[Skill]:
        """Get all highlighted skills"""
        return await Skill.find(Skill.highlight == True).to_list()
    
    @staticmethod
    async def toggle_highlight(skill_id: str) -> Skill:
        """Toggle highlight status of a skill"""
        skill = await SkillService.get_skill_by_id(skill_id)
        skill.highlight = not skill.highlight
        await skill.save()
        return skill