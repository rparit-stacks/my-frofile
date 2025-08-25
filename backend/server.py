from fastapi import FastAPI, APIRouter, HTTPException, Query, Depends
from fastapi.middleware.cors import CORSMiddleware
from contextlib import asynccontextmanager
from dotenv import load_dotenv
from pathlib import Path
import os
import logging
from typing import Optional, List

# Import database and models
from database import connect_to_mongo, close_mongo_connection
from models import *
from services.skill_service import SkillService
from services.project_service import ProjectService
from services.personal_info_service import PersonalInfoService
from services.contact_service import ContactService

# Load environment variables
ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# Set up logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

# Database lifecycle management
@asynccontextmanager
async def lifespan(app: FastAPI):
    # Startup
    await connect_to_mongo()
    yield
    # Shutdown
    await close_mongo_connection()

# Create FastAPI app
app = FastAPI(
    title="Rohit's Portfolio API",
    description="Backend API for Rohit Parit's Backend Developer Portfolio",
    version="1.0.0",
    lifespan=lifespan
)

# Create API router with /api prefix
api_router = APIRouter(prefix="/api")

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# =============================================================================
# PUBLIC API ROUTES
# =============================================================================

@api_router.get("/")
async def root():
    """Health check endpoint"""
    return {"message": "Rohit's Portfolio API is running!"}

# Personal Information Routes
@api_router.get("/personal-info", response_model=PersonalInfoResponse)
async def get_personal_info():
    """Get personal information"""
    try:
        personal_info = await PersonalInfoService.get_personal_info()
        return PersonalInfoResponse(data=personal_info)
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error getting personal info: {str(e)}")
        raise HTTPException(status_code=500, detail="Internal server error")

# Skills Routes
@api_router.get("/skills", response_model=SkillsResponse)
async def get_skills(
    category: Optional[str] = Query(None, description="Filter by category"),
    highlight: Optional[bool] = Query(None, description="Filter by highlight status"),
    limit: Optional[int] = Query(None, ge=1, le=100, description="Limit results"),
    page: Optional[int] = Query(1, ge=1, description="Page number")
):
    """Get all skills with optional filtering and pagination"""
    try:
        skip = (page - 1) * limit if limit else None
        skills = await SkillService.get_all_skills(
            category=category,
            highlight=highlight,
            limit=limit,
            skip=skip
        )
        
        total = await SkillService.get_skills_count(category=category, highlight=highlight)
        
        return SkillsResponse(
            data=skills,
            total=total,
            page=page if limit else None,
            limit=limit
        )
    except Exception as e:
        logger.error(f"Error getting skills: {str(e)}")
        raise HTTPException(status_code=500, detail="Internal server error")

@api_router.get("/skills/{slug}", response_model=SkillResponse)
async def get_skill_by_slug(slug: str):
    """Get skill by slug"""
    try:
        skill = await SkillService.get_skill_by_slug(slug)
        return SkillResponse(data=skill)
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error getting skill by slug: {str(e)}")
        raise HTTPException(status_code=500, detail="Internal server error")

# Projects Routes
@api_router.get("/projects", response_model=ProjectsResponse)
async def get_projects(
    featured: Optional[bool] = Query(None, description="Filter by featured status"),
    skill: Optional[str] = Query(None, description="Filter by skill slug"),
    year: Optional[int] = Query(None, description="Filter by year"),
    sort: str = Query("featured", pattern="^(featured|year|name)$", description="Sort order"),
    limit: Optional[int] = Query(None, ge=1, le=50, description="Limit results"),
    page: Optional[int] = Query(1, ge=1, description="Page number")
):
    """Get all projects with optional filtering and pagination"""
    try:
        skip = (page - 1) * limit if limit else None
        projects = await ProjectService.get_all_projects(
            featured=featured,
            skill_slug=skill,
            year=year,
            limit=limit,
            skip=skip,
            sort=sort
        )
        
        total = await ProjectService.get_projects_count(featured=featured, skill_slug=skill)
        
        return ProjectsResponse(
            data=projects,
            total=total,
            page=page if limit else None,
            limit=limit
        )
    except Exception as e:
        logger.error(f"Error getting projects: {str(e)}")
        raise HTTPException(status_code=500, detail="Internal server error")

@api_router.get("/projects/{slug}", response_model=ProjectResponse)
async def get_project_by_slug(slug: str):
    """Get project by slug with related projects"""
    try:
        project = await ProjectService.get_project_by_slug(slug)
        
        # Get related projects
        related_projects = await ProjectService.get_related_projects(str(project.id), limit=3)
        
        # Add related projects to response (we'll modify the response model for this)
        response_data = project.dict()
        response_data['relatedProjects'] = related_projects
        
        return {"success": True, "data": response_data}
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error getting project by slug: {str(e)}")
        raise HTTPException(status_code=500, detail="Internal server error")

# Contact Routes
@api_router.post("/contact", response_model=ContactResponse)
async def send_contact_message(message_data: ContactMessageCreate):
    """Send a contact message"""
    try:
        await ContactService.create_message(message_data)
        return ContactResponse(message="Message sent successfully!")
    except Exception as e:
        logger.error(f"Error sending contact message: {str(e)}")
        raise HTTPException(status_code=500, detail="Failed to send message")

# =============================================================================
# ADMIN API ROUTES (Protected - Basic Implementation)
# =============================================================================

# Simple admin authentication (In production, use proper JWT authentication)
async def verify_admin_token(token: str = Query(...)):
    """Basic admin verification - replace with proper JWT in production"""
    if token != "admin_secret_token_123":  # Replace with proper JWT verification
        raise HTTPException(status_code=401, detail="Unauthorized")
    return True

# Admin Skills Management
@api_router.post("/admin/skills", response_model=SkillResponse, dependencies=[Depends(verify_admin_token)])
async def create_skill(skill_data: SkillCreate):
    """Create a new skill (Admin only)"""
    try:
        skill = await SkillService.create_skill(skill_data)
        return SkillResponse(data=skill)
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error creating skill: {str(e)}")
        raise HTTPException(status_code=500, detail="Internal server error")

@api_router.put("/admin/skills/{skill_id}", response_model=SkillResponse, dependencies=[Depends(verify_admin_token)])
async def update_skill(skill_id: str, skill_data: SkillUpdate):
    """Update a skill (Admin only)"""
    try:
        skill = await SkillService.update_skill(skill_id, skill_data)
        return SkillResponse(data=skill)
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error updating skill: {str(e)}")
        raise HTTPException(status_code=500, detail="Internal server error")

@api_router.delete("/admin/skills/{skill_id}", dependencies=[Depends(verify_admin_token)])
async def delete_skill(skill_id: str):
    """Delete a skill (Admin only)"""
    try:
        await SkillService.delete_skill(skill_id)
        return {"success": True, "message": "Skill deleted successfully"}
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error deleting skill: {str(e)}")
        raise HTTPException(status_code=500, detail="Internal server error")

# Admin Projects Management
@api_router.post("/admin/projects", response_model=ProjectResponse, dependencies=[Depends(verify_admin_token)])
async def create_project(project_data: ProjectCreate):
    """Create a new project (Admin only)"""
    try:
        project = await ProjectService.create_project(project_data)
        # Return with skills populated
        project_with_skills = await ProjectService.get_project_by_id(str(project.id))
        return ProjectResponse(data=project_with_skills)
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error creating project: {str(e)}")
        raise HTTPException(status_code=500, detail="Internal server error")

@api_router.put("/admin/projects/{project_id}", response_model=ProjectResponse, dependencies=[Depends(verify_admin_token)])
async def update_project(project_id: str, project_data: ProjectUpdate):
    """Update a project (Admin only)"""
    try:
        project = await ProjectService.update_project(project_id, project_data)
        return ProjectResponse(data=project)
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error updating project: {str(e)}")
        raise HTTPException(status_code=500, detail="Internal server error")

@api_router.delete("/admin/projects/{project_id}", dependencies=[Depends(verify_admin_token)])
async def delete_project(project_id: str):
    """Delete a project (Admin only)"""
    try:
        await ProjectService.delete_project(project_id)
        return {"success": True, "message": "Project deleted successfully"}
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error deleting project: {str(e)}")
        raise HTTPException(status_code=500, detail="Internal server error")

# Admin Contact Messages
@api_router.get("/admin/messages", response_model=ContactMessagesResponse, dependencies=[Depends(verify_admin_token)])
async def get_contact_messages(
    status: Optional[str] = Query(None, pattern="^(new|read|replied)$"),
    limit: Optional[int] = Query(20, ge=1, le=100),
    page: Optional[int] = Query(1, ge=1)
):
    """Get contact messages (Admin only)"""
    try:
        skip = (page - 1) * limit
        messages = await ContactService.get_all_messages(
            status=status,
            limit=limit,
            skip=skip
        )
        
        total = await ContactService.get_messages_count(status=status)
        
        return ContactMessagesResponse(
            data=messages,
            total=total,
            page=page,
            limit=limit
        )
    except Exception as e:
        logger.error(f"Error getting contact messages: {str(e)}")
        raise HTTPException(status_code=500, detail="Internal server error")

@api_router.put("/admin/messages/{message_id}", response_model=ContactMessageResponse, dependencies=[Depends(verify_admin_token)])
async def update_contact_message(message_id: str, message_data: ContactMessageUpdate):
    """Update contact message status (Admin only)"""
    try:
        message = await ContactService.update_message(message_id, message_data)
        return ContactMessageResponse(data=message)
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error updating contact message: {str(e)}")
        raise HTTPException(status_code=500, detail="Internal server error")

# Admin Personal Info Management
@api_router.put("/admin/personal-info", response_model=PersonalInfoResponse, dependencies=[Depends(verify_admin_token)])
async def update_personal_info(info_data: PersonalInfoUpdate):
    """Update personal information (Admin only)"""
    try:
        personal_info = await PersonalInfoService.update_personal_info(info_data)
        return PersonalInfoResponse(data=personal_info)
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error updating personal info: {str(e)}")
        raise HTTPException(status_code=500, detail="Internal server error")

# Include the API router in the main app
app.include_router(api_router)

# Global exception handler
@app.exception_handler(HTTPException)
async def http_exception_handler(request, exc):
    return {
        "success": False,
        "error": exc.detail,
        "status_code": exc.status_code
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8001)