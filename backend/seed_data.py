"""
Seed script to populate the database with initial data from frontend mock
"""
import asyncio
import os
from pathlib import Path
from dotenv import load_dotenv

# Load environment variables
ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

from database import connect_to_mongo, close_mongo_connection
from models.skill import Skill
from models.project import Project
from models.personal_info import PersonalInfo
from services.skill_service import SkillService
from services.project_service import ProjectService
from services.personal_info_service import PersonalInfoService


# Mock data from frontend (extracted from mock.js)
PERSONAL_INFO_DATA = {
    "name": "Rohit Parit",
    "title": "Backend Developer",
    "email": "rohit.parit@example.com",
    "phone": "+91 9876543210",
    "location": "Delhi, India",
    "summary": "As a software developer, I have a strong interest in using Java, C++, and Spring Boot to create practical applications. I like using clear, effective code to solve problems, and I am proficient in database integration, REST APIs, and backend development.",
    "links": {
        "github": "https://github.com/rohitparit",
        "linkedin": "https://linkedin.com/in/rohitparit",
        "leetcode": "https://leetcode.com/rohitparit",
        "resume": "https://customer-assets.emergentagent.com/job_2e179cf2-947a-4e01-a57f-cf91a1a76cb6/artifacts/6hz074yp_ROHIT-RESUME-BACKEND.pdf"
    }
}

SKILLS_DATA = [
    {
        "name": "Java",
        "slug": "java",
        "category": "Language",
        "iconKey": "coffee",
        "summary": "Primary programming language with 2+ years of experience",
        "highlight": True,
        "yearsExperience": 2
    },
    {
        "name": "Spring Boot",
        "slug": "spring-boot",
        "category": "Framework",
        "iconKey": "leaf",
        "summary": "Building enterprise-grade REST APIs and microservices",
        "highlight": True,
        "yearsExperience": 2
    },
    {
        "name": "C++",
        "slug": "cpp",
        "category": "Language",
        "iconKey": "code",
        "summary": "System programming and algorithmic problem solving",
        "highlight": False,
        "yearsExperience": 2
    },
    {
        "name": "REST API",
        "slug": "rest-api",
        "category": "Technology",
        "iconKey": "api",
        "summary": "Designing and implementing RESTful web services",
        "highlight": True,
        "yearsExperience": 2
    },
    {
        "name": "SQL",
        "slug": "sql",
        "category": "Database",
        "iconKey": "database",
        "summary": "Database design, queries, and optimization",
        "highlight": True,
        "yearsExperience": 2
    },
    {
        "name": "Spring MVC",
        "slug": "spring-mvc",
        "category": "Framework",
        "iconKey": "globe",
        "summary": "Web application development with MVC pattern",
        "highlight": False,
        "yearsExperience": 1
    },
    {
        "name": "JPA",
        "slug": "jpa",
        "category": "Technology",
        "iconKey": "layers",
        "summary": "Object-relational mapping and data persistence",
        "highlight": False,
        "yearsExperience": 1
    },
    {
        "name": "JDBC",
        "slug": "jdbc",
        "category": "Technology",
        "iconKey": "link",
        "summary": "Direct database connectivity and operations",
        "highlight": False,
        "yearsExperience": 2
    },
    {
        "name": "HTML",
        "slug": "html",
        "category": "Frontend",
        "iconKey": "code2",
        "summary": "Markup language for web structure",
        "highlight": False,
        "yearsExperience": 2
    },
    {
        "name": "CSS",
        "slug": "css",
        "category": "Frontend",
        "iconKey": "palette",
        "summary": "Styling and responsive web design",
        "highlight": False,
        "yearsExperience": 2
    }
]

PROJECTS_DATA = [
    {
        "name": "Weather Application",
        "slug": "weather-application",
        "summary": "Spring Boot REST API that offers multi-day forecasts and real-time weather data for any location",
        "description": """## Overview
Developed a comprehensive Spring Boot REST API that provides real-time weather data and multi-day forecasts for any location worldwide.

## Key Features
- Real-time weather data retrieval
- Multi-day weather forecasts
- Location-based weather services
- Scalable backend architecture
- Clean modular design
- Comprehensive testing suite

## Technical Implementation
The application was built using modern Java technologies with a focus on scalability and maintainability. The modular design ensures easy expansion and modification of features.

## Architecture
- **Controller Layer**: Handles HTTP requests and responses
- **Service Layer**: Business logic implementation
- **Repository Layer**: Data access and external API integration
- **Testing**: Comprehensive unit and integration tests""",
        "year": 2025,
        "month": "August",
        "repoUrl": "https://github.com/rohitparit/weather-app",
        "demoUrl": None,
        "featured": True,
        "coverImage": "/api/placeholder/600/400",
        "gallery": ["/api/placeholder/800/600", "/api/placeholder/800/600"],
        "stackTags": ["Java 21", "Spring Boot 3.5.4", "Maven", "Lombok", "JUnit", "REST API"],
        "skillIds": []  # Will be populated after skills are created
    },
    {
        "name": "News Application",
        "slug": "news-application",
        "summary": "RESTful news aggregation API that retrieves articles from external APIs and delivers them via endpoints",
        "description": """## Overview
Built a comprehensive RESTful news aggregation API using Spring Boot that fetches articles from external news APIs and serves them through well-structured endpoints.

## Key Features
- News article aggregation from multiple sources
- Date-based article filtering
- Topic-based categorization
- RESTful API endpoints
- External API integration
- Clean layered architecture

## Technical Architecture
The system follows a clean layered architecture pattern:
- **Controller Layer**: REST endpoint definitions
- **Service Layer**: Business logic and external API integration
- **DTO Layer**: Data transfer objects for API communication
- **Model Layer**: Domain entities and data structures

## Integration
Utilizes RestTemplate for external API communication and Lombok for reducing boilerplate code, ensuring maintainable and readable codebase.""",
        "year": 2025,
        "month": "August",
        "repoUrl": "https://github.com/rohitparit/news-app",
        "demoUrl": None,
        "featured": True,
        "coverImage": "/api/placeholder/600/400",
        "gallery": ["/api/placeholder/800/600"],
        "stackTags": ["Spring Boot", "RestTemplate", "Lombok", "REST API", "Java"],
        "skillIds": []  # Will be populated after skills are created
    },
    {
        "name": "Garage Management System",
        "slug": "garage-management-system",
        "summary": "Java console application using MySQL and JDBC to handle clients, cars, maintenance, and bills",
        "description": """## Overview
Developed a comprehensive Java console application for garage management using MySQL database and JDBC for data persistence.

## Core Functionality
- **Client Management**: Complete customer information management
- **Vehicle Registration**: Car details and ownership tracking
- **Service Catalog**: Maintenance service definitions and pricing
- **Invoice Generation**: Automated billing system
- **Service History**: Complete maintenance records

## Technical Features
- Menu-driven interface for easy navigation
- JDBC for direct database operations
- MySQL database for data persistence
- Comprehensive data validation
- Transaction management

## Impact
The system streamlines garage operations by providing:
- Centralized data management
- Automated invoice generation
- Service history tracking
- Improved operational efficiency""",
        "year": 2025,
        "month": "July",
        "repoUrl": "https://github.com/rohitparit/garage-management",
        "demoUrl": None,
        "featured": True,
        "coverImage": "/api/placeholder/600/400",
        "gallery": ["/api/placeholder/800/600"],
        "stackTags": ["Java", "MySQL", "JDBC", "Console Application"],
        "skillIds": []  # Will be populated after skills are created
    }
]


async def seed_personal_info():
    """Seed personal information"""
    print("Seeding personal information...")
    try:
        # Check if personal info already exists
        existing_info = await PersonalInfo.find_one()
        if existing_info:
            print("Personal information already exists. Skipping...")
            return existing_info
        
        personal_info = PersonalInfo(**PERSONAL_INFO_DATA)
        await personal_info.create()
        print(f"✅ Personal information created successfully")
        return personal_info
    except Exception as e:
        print(f"❌ Error seeding personal info: {str(e)}")
        return None


async def seed_skills():
    """Seed skills data"""
    print("Seeding skills...")
    created_skills = []
    
    for skill_data in SKILLS_DATA:
        try:
            # Check if skill already exists
            existing_skill = await Skill.find_one(Skill.slug == skill_data["slug"])
            if existing_skill:
                print(f"Skill '{skill_data['name']}' already exists. Skipping...")
                created_skills.append(existing_skill)
                continue
            
            skill = Skill(**skill_data)
            await skill.create()
            created_skills.append(skill)
            print(f"✅ Created skill: {skill.name}")
        except Exception as e:
            print(f"❌ Error creating skill '{skill_data['name']}': {str(e)}")
    
    print(f"✅ Skills seeding completed. Created/Found {len(created_skills)} skills")
    return created_skills


async def seed_projects(skills):
    """Seed projects data with skill associations"""
    print("Seeding projects...")
    
    # Create skill lookup dictionary
    skill_lookup = {skill.slug: str(skill.id) for skill in skills}
    
    # Define skill associations for each project
    project_skill_mapping = {
        "weather-application": ["java", "spring-boot", "rest-api"],
        "news-application": ["java", "spring-boot", "rest-api", "spring-mvc"],
        "garage-management-system": ["java", "sql", "jdbc"]
    }
    
    created_projects = []
    
    for project_data in PROJECTS_DATA:
        try:
            # Check if project already exists
            existing_project = await Project.find_one(Project.slug == project_data["slug"])
            if existing_project:
                print(f"Project '{project_data['name']}' already exists. Skipping...")
                created_projects.append(existing_project)
                continue
            
            # Map skill slugs to skill IDs
            skill_slugs = project_skill_mapping.get(project_data["slug"], [])
            skill_ids = [skill_lookup[slug] for slug in skill_slugs if slug in skill_lookup]
            project_data["skillIds"] = skill_ids
            
            project = Project(**project_data)
            await project.create()
            created_projects.append(project)
            print(f"✅ Created project: {project.name} with {len(skill_ids)} skills")
        except Exception as e:
            print(f"❌ Error creating project '{project_data['name']}': {str(e)}")
    
    print(f"✅ Projects seeding completed. Created/Found {len(created_projects)} projects")
    return created_projects


async def main():
    """Main seeding function"""
    print("🌱 Starting database seeding...")
    
    try:
        # Connect to database
        await connect_to_mongo()
        
        # Seed data in order
        personal_info = await seed_personal_info()
        skills = await seed_skills()
        projects = await seed_projects(skills)
        
        print("\n🎉 Database seeding completed successfully!")
        print(f"📊 Summary:")
        print(f"   - Personal Info: {'✅' if personal_info else '❌'}")
        print(f"   - Skills: {len(skills)} records")
        print(f"   - Projects: {len(projects)} records")
        
    except Exception as e:
        print(f"❌ Error during seeding: {str(e)}")
    finally:
        # Close database connection
        await close_mongo_connection()


if __name__ == "__main__":
    asyncio.run(main())