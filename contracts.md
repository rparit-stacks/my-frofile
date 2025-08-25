# API Contracts & Integration Plan

## Overview
This document defines the contracts between frontend and backend for Rohit's Backend Developer Portfolio. It serves as a guide for seamless full-stack integration.

## Database Schema (MongoDB)

### Skills Collection
```javascript
{
  _id: ObjectId,
  name: String, // "Java", "Spring Boot"
  slug: String, // "java", "spring-boot" 
  category: String, // "Language", "Framework", "Technology", "Database", "Frontend"
  iconKey: String, // "coffee", "leaf", "api", "database"
  summary: String, // Brief description
  highlight: Boolean, // Core skill flag
  yearsExperience: Number, // 1, 2, 3+
  createdAt: Date,
  updatedAt: Date
}
```

### Projects Collection
```javascript
{
  _id: ObjectId,
  name: String, // "Weather Application"
  slug: String, // "weather-application"
  summary: String, // One-line description
  description: String, // Full markdown description
  year: Number, // 2025
  month: String, // "August"
  repoUrl: String, // GitHub URL
  demoUrl: String, // Live demo URL (optional)
  featured: Boolean, // Featured project flag
  coverImage: String, // Image URL
  gallery: [String], // Array of image URLs
  stackTags: [String], // ["Java 21", "Spring Boot", "Maven"]
  skillIds: [ObjectId], // References to skills
  createdAt: Date,
  updatedAt: Date
}
```

### PersonalInfo Collection (Single Document)
```javascript
{
  _id: ObjectId,
  name: String,
  title: String,
  email: String,
  phone: String,
  location: String,
  summary: String,
  links: {
    github: String,
    linkedin: String,
    leetcode: String,
    resume: String
  },
  updatedAt: Date
}
```

### Contact Messages Collection
```javascript
{
  _id: ObjectId,
  name: String,
  email: String,
  subject: String,
  message: String,
  status: String, // "new", "read", "replied"
  createdAt: Date
}
```

## API Endpoints

### Public APIs (Frontend)

#### GET /api/personal-info
**Response:**
```javascript
{
  "success": true,
  "data": {
    "name": "Rohit Parit",
    "title": "Backend Developer",
    "email": "rohit.parit@example.com",
    "phone": "+91 9876543210",
    "location": "Delhi, India",
    "summary": "As a software developer...",
    "links": {
      "github": "https://github.com/rohitparit",
      "linkedin": "https://linkedin.com/in/rohitparit",
      "leetcode": "https://leetcode.com/rohitparit",
      "resume": "https://..."
    }
  }
}
```

#### GET /api/skills
**Query Parameters:** 
- `category` (optional): Filter by category
- `highlight` (optional): true/false for highlighted skills only

**Response:**
```javascript
{
  "success": true,
  "data": [
    {
      "_id": "64a...",
      "name": "Java",
      "slug": "java",
      "category": "Language",
      "iconKey": "coffee",
      "summary": "Primary programming language with 2+ years of experience",
      "highlight": true,
      "yearsExperience": 2
    }
  ]
}
```

#### GET /api/skills/:slug
**Response:**
```javascript
{
  "success": true,
  "data": {
    // Single skill object
    "relatedProjects": [
      // Array of projects using this skill
    ]
  }
}
```

#### GET /api/projects
**Query Parameters:**
- `featured` (optional): true/false
- `skill` (optional): skill slug to filter by
- `limit` (optional): number of projects
- `sort` (optional): "featured", "year", "name"

**Response:**
```javascript
{
  "success": true,
  "data": [
    {
      "_id": "64a...",
      "name": "Weather Application",
      "slug": "weather-application",
      "summary": "Spring Boot REST API for weather data",
      "year": 2025,
      "month": "August",
      "featured": true,
      "stackTags": ["Java 21", "Spring Boot 3.5.4"],
      "skills": [
        // Populated skill objects
      ]
    }
  ]
}
```

#### GET /api/projects/:slug
**Response:**
```javascript
{
  "success": true,
  "data": {
    // Full project object with populated skills
    "relatedProjects": [
      // Array of related projects
    ]
  }
}
```

#### POST /api/contact
**Request Body:**
```javascript
{
  "name": "John Doe",
  "email": "john@example.com", 
  "subject": "Project Inquiry",
  "message": "Hi Rohit, I'd like to discuss..."
}
```

**Response:**
```javascript
{
  "success": true,
  "message": "Message sent successfully!"
}
```

### Admin APIs (Protected)

#### POST /api/admin/login
**Request Body:**
```javascript
{
  "username": "admin",
  "password": "securepassword"
}
```

**Response:**
```javascript
{
  "success": true,
  "token": "jwt_token_here",
  "message": "Login successful"
}
```

#### Skills Management
- `GET /api/admin/skills` - List all skills with pagination
- `POST /api/admin/skills` - Create new skill
- `PUT /api/admin/skills/:id` - Update skill
- `DELETE /api/admin/skills/:id` - Delete skill

#### Projects Management  
- `GET /api/admin/projects` - List all projects with pagination
- `POST /api/admin/projects` - Create new project
- `PUT /api/admin/projects/:id` - Update project
- `DELETE /api/admin/projects/:id` - Delete project

#### Contact Messages
- `GET /api/admin/messages` - List contact messages
- `PUT /api/admin/messages/:id` - Update message status

## Frontend Integration Changes

### Mock Data Removal
**Files to update:**
- Remove `import { ... } from '../data/mock'` 
- Replace with API calls using axios
- Add loading states and error handling

### API Service Layer
**Create:** `/app/frontend/src/services/api.js`
```javascript
import axios from 'axios';

const API_BASE = process.env.REACT_APP_BACKEND_URL + '/api';

export const personalInfoService = {
  get: () => axios.get(`${API_BASE}/personal-info`)
};

export const skillsService = {
  getAll: (params) => axios.get(`${API_BASE}/skills`, { params }),
  getBySlug: (slug) => axios.get(`${API_BASE}/skills/${slug}`)
};

export const projectsService = {
  getAll: (params) => axios.get(`${API_BASE}/projects`, { params }),
  getBySlug: (slug) => axios.get(`${API_BASE}/projects/${slug}`)
};

export const contactService = {
  sendMessage: (data) => axios.post(`${API_BASE}/contact`, data)
};
```

### Component Updates Required

#### Hero Component
- Replace `personalInfo` import with API call
- Add loading state for personal info
- Handle async data loading

#### Skills Component  
- Replace `skills` import with `skillsService.getAll()`
- Add loading skeleton
- Handle filtering with API params

#### Projects Component
- Replace `projects` import with `projectsService.getAll()`
- Add loading states
- Handle skill-based filtering via API

#### Project Detail Page
- Use `projectsService.getBySlug(slug)`
- Add 404 handling for invalid slugs
- Load related projects via API

#### Skill Detail Page
- Use `skillsService.getBySlug(slug)`
- Load related projects via API
- Add error boundaries

#### Contact Component
- Use `contactService.sendMessage()`
- Add form validation
- Show success/error messages

### Loading States & Error Handling
**Add to each component:**
```javascript
const [loading, setLoading] = useState(true);
const [error, setError] = useState(null);
const [data, setData] = useState(null);

useEffect(() => {
  const fetchData = async () => {
    try {
      setLoading(true);
      const response = await apiService.getData();
      setData(response.data.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };
  
  fetchData();
}, []);
```

## Admin Panel Requirements

### Dashboard Overview
- Total skills, projects, messages count
- Recent contact messages
- Quick actions (add skill/project)

### Skills Management
- CRUD operations for skills
- Drag-and-drop reordering
- Bulk operations (highlight/unhighlight)

### Projects Management
- CRUD operations for projects  
- Image upload for covers/gallery
- Skill assignment interface
- Markdown editor for descriptions

### Contact Messages
- View all messages
- Mark as read/replied
- Delete messages
- Search and filter

## Data Migration Plan

### Step 1: Seed Database
Create seed script with current mock data:
- 10 skills from mock.js
- 3 projects from mock.js  
- 1 personal info document

### Step 2: Frontend Integration
- Component by component replacement
- Test each section individually
- Maintain visual consistency

### Step 3: Admin Panel
- Build admin routes
- Add authentication
- Implement CRUD operations

### Step 4: Production Ready
- Add input validation
- Error handling
- Performance optimization
- Security hardening

## Environment Variables Required

### Backend (.env)
```
MONGO_URL=mongodb://localhost:27017/rohit_portfolio
JWT_SECRET=your_jwt_secret_here
ADMIN_USERNAME=admin
ADMIN_PASSWORD=secure_password_123
NODE_ENV=development
```

### Frontend (.env)
```
REACT_APP_BACKEND_URL=http://localhost:8001
```

## Testing Strategy

### Backend Testing
- API endpoint testing with sample data
- Authentication flow testing
- Database operations testing

### Frontend Testing  
- Component rendering with real data
- Loading states testing
- Error boundary testing
- Admin panel functionality

### Integration Testing
- End-to-end user flows
- Admin workflow testing
- Contact form submission

This contract ensures smooth backend development and seamless frontend integration without breaking the existing beautiful UI.