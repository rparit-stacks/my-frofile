from typing import List, Optional
from bson import ObjectId
from beanie import PydanticObjectId
from datetime import datetime
from models.project import Project, ProjectCreate, ProjectUpdate, ProjectWithSkills
from models.skill import Skill
from services.skill_service import SkillService
from fastapi import HTTPException


class ProjectService:
    
    @staticmethod
    async def create_project(project_data: ProjectCreate) -> Project:
        """Create a new project"""
        # Check if slug already exists
        existing_project = await Project.find_one(Project.slug == project_data.slug)
        if existing_project:
            raise HTTPException(status_code=400, detail="Project with this slug already exists")
        
        # Validate skill IDs
        if project_data.skillIds:
            for skill_id in project_data.skillIds:
                await SkillService.get_skill_by_id(skill_id)  # This will raise 404 if skill doesn't exist
        
        project = Project(**project_data.dict())
        await project.create()
        return project
    
    @staticmethod
    async def get_all_projects(
        featured: Optional[bool] = None,
        skill_slug: Optional[str] = None,
        year: Optional[int] = None,
        limit: Optional[int] = None,
        skip: Optional[int] = None,
        sort: str = "featured"
    ) -> List[ProjectWithSkills]:
        """Get all projects with optional filtering"""
        query = {}
        
        if featured is not None:
            query["featured"] = featured
        if year:
            query["year"] = year
        
        # Handle skill filtering
        if skill_slug:
            skill = await Skill.find_one(Skill.slug == skill_slug)
            if skill:
                query["skillIds"] = {"$in": [str(skill.id)]}
        
        projects_query = Project.find(query)
        
        # Apply sorting
        if sort == "featured":
            projects_query = projects_query.sort([("featured", -1), ("year", -1)])
        elif sort == "year":
            projects_query = projects_query.sort([("year", -1)])
        elif sort == "name":
            projects_query = projects_query.sort([("name", 1)])
        
        if skip:
            projects_query = projects_query.skip(skip)
        if limit:
            projects_query = projects_query.limit(limit)
            
        projects = await projects_query.to_list()
        
        # Populate skills for each project
        projects_with_skills = []
        for project in projects:
            skills = []
            for skill_id in project.skillIds:
                try:
                    skill = await SkillService.get_skill_by_id(skill_id)
                    skills.append(skill)
                except HTTPException:
                    continue  # Skip invalid skill IDs
            
            project_with_skills = ProjectWithSkills(**project.dict(), skills=skills)
            projects_with_skills.append(project_with_skills)
        
        return projects_with_skills
    
    @staticmethod
    async def get_project_by_id(project_id: str) -> Optional[ProjectWithSkills]:
        """Get project by ID with populated skills"""
        if not ObjectId.is_valid(project_id):
            raise HTTPException(status_code=400, detail="Invalid project ID")
            
        project = await Project.get(PydanticObjectId(project_id))
        if not project:
            raise HTTPException(status_code=404, detail="Project not found")
        
        # Populate skills
        skills = []
        for skill_id in project.skillIds:
            try:
                skill = await SkillService.get_skill_by_id(skill_id)
                skills.append(skill)
            except HTTPException:
                continue
        
        return ProjectWithSkills(**project.dict(), skills=skills)
    
    @staticmethod
    async def get_project_by_slug(slug: str) -> Optional[ProjectWithSkills]:
        """Get project by slug with populated skills"""
        project = await Project.find_one(Project.slug == slug)
        if not project:
            raise HTTPException(status_code=404, detail="Project not found")
        
        # Populate skills
        skills = []
        for skill_id in project.skillIds:
            try:
                skill = await SkillService.get_skill_by_id(skill_id)
                skills.append(skill)
            except HTTPException:
                continue
        
        return ProjectWithSkills(**project.dict(), skills=skills)
    
    @staticmethod
    async def update_project(project_id: str, project_data: ProjectUpdate) -> ProjectWithSkills:
        """Update a project"""
        project = await Project.get(PydanticObjectId(project_id))
        if not project:
            raise HTTPException(status_code=404, detail="Project not found")
        
        # Check if slug conflicts with existing project
        if project_data.slug and project_data.slug != project.slug:
            existing_project = await Project.find_one(Project.slug == project_data.slug)
            if existing_project:
                raise HTTPException(status_code=400, detail="Project with this slug already exists")
        
        # Validate skill IDs
        if project_data.skillIds:
            for skill_id in project_data.skillIds:
                await SkillService.get_skill_by_id(skill_id)
        
        update_data = {k: v for k, v in project_data.dict().items() if v is not None}
        update_data["updatedAt"] = datetime.utcnow()
        
        await project.update({"$set": update_data})
        return await ProjectService.get_project_by_id(project_id)
    
    @staticmethod
    async def delete_project(project_id: str) -> bool:
        """Delete a project"""
        project = await Project.get(PydanticObjectId(project_id))
        if not project:
            raise HTTPException(status_code=404, detail="Project not found")
        
        await project.delete()
        return True
    
    @staticmethod
    async def get_projects_count(
        featured: Optional[bool] = None,
        skill_slug: Optional[str] = None
    ) -> int:
        """Get total count of projects"""
        query = {}
        
        if featured is not None:
            query["featured"] = featured
        
        if skill_slug:
            skill = await Skill.find_one(Skill.slug == skill_slug)
            if skill:
                query["skillIds"] = {"$in": [str(skill.id)]}
        
        return await Project.find(query).count()
    
    @staticmethod
    async def get_featured_projects() -> List[ProjectWithSkills]:
        """Get all featured projects"""
        return await ProjectService.get_all_projects(featured=True)
    
    @staticmethod
    async def get_related_projects(project_id: str, limit: int = 3) -> List[ProjectWithSkills]:
        """Get projects related to current project based on shared skills"""
        current_project = await Project.get(PydanticObjectId(project_id))
        if not current_project:
            raise HTTPException(status_code=404, detail="Project not found")
        
        # Find projects that share skills with current project
        related_projects = await Project.find({
            "_id": {"$ne": current_project.id},
            "skillIds": {"$in": current_project.skillIds}
        }).limit(limit).to_list()
        
        # Populate skills for related projects
        projects_with_skills = []
        for project in related_projects:
            skills = []
            for skill_id in project.skillIds:
                try:
                    skill = await SkillService.get_skill_by_id(skill_id)
                    skills.append(skill)
                except HTTPException:
                    continue
            
            project_with_skills = ProjectWithSkills(**project.dict(), skills=skills)
            projects_with_skills.append(project_with_skills)
        
        return projects_with_skills