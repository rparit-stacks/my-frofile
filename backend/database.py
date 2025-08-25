import os
from motor.motor_asyncio import AsyncIOMotorClient
from beanie import init_beanie
from models.skill import Skill
from models.project import Project
from models.personal_info import PersonalInfo
from models.contact import ContactMessage


class Database:
    client: AsyncIOMotorClient = None
    database = None


db = Database()


async def get_database() -> AsyncIOMotorClient:
    return db.database


async def connect_to_mongo():
    """Create database connection"""
    mongo_url = os.environ['MONGO_URL']
    db_name = os.environ.get('DB_NAME', 'rohit_portfolio')
    
    db.client = AsyncIOMotorClient(mongo_url)
    db.database = db.client[db_name]
    
    # Initialize Beanie with document models
    await init_beanie(
        database=db.database,
        document_models=[
            Skill,
            Project, 
            PersonalInfo,
            ContactMessage
        ]
    )
    
    print("Connected to MongoDB successfully!")


async def close_mongo_connection():
    """Close database connection"""
    if db.client:
        db.client.close()
        print("Disconnected from MongoDB")