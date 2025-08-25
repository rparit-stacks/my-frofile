// Mock data based on Rohit's resume for portfolio development
export const personalInfo = {
  name: "Rohit Parit",
  title: "Backend Developer",
  email: "rohit.parit@example.com",
  phone: "+91 9876543210",
  location: "Delhi, India",
  summary: "As a software developer, I have a strong interest in using Java, C++, and Spring Boot to create practical applications. I like using clear, effective code to solve problems, and I am proficient in database integration, REST APIs, and backend development.",
  links: {
    github: "https://github.com/rohitparit",
    linkedin: "https://linkedin.com/in/rohitparit",
    leetcode: "https://leetcode.com/rohitparit",
    resume: "https://customer-assets.emergentagent.com/job_2e179cf2-947a-4e01-a57f-cf91a1a76cb6/artifacts/6hz074yp_ROHIT-RESUME-BACKEND.pdf"
  }
};

export const skills = [
  {
    id: "1",
    name: "Java",
    slug: "java",
    category: "Language",
    iconKey: "coffee",
    summary: "Primary programming language with 2+ years of experience",
    highlight: true,
    yearsExperience: 2
  },
  {
    id: "2",
    name: "Spring Boot",
    slug: "spring-boot",
    category: "Framework",
    iconKey: "leaf",
    summary: "Building enterprise-grade REST APIs and microservices",
    highlight: true,
    yearsExperience: 2
  },
  {
    id: "3",
    name: "C++",
    slug: "cpp",
    category: "Language",
    iconKey: "code",
    summary: "System programming and algorithmic problem solving",
    highlight: false,
    yearsExperience: 2
  },
  {
    id: "4",
    name: "REST API",
    slug: "rest-api",
    category: "Technology",
    iconKey: "api",
    summary: "Designing and implementing RESTful web services",
    highlight: true,
    yearsExperience: 2
  },
  {
    id: "5",
    name: "SQL",
    slug: "sql",
    category: "Database",
    iconKey: "database",
    summary: "Database design, queries, and optimization",
    highlight: true,
    yearsExperience: 2
  },
  {
    id: "6",
    name: "Spring MVC",
    slug: "spring-mvc",
    category: "Framework",
    iconKey: "globe",
    summary: "Web application development with MVC pattern",
    highlight: false,
    yearsExperience: 1
  },
  {
    id: "7",
    name: "JPA",
    slug: "jpa",
    category: "Technology",
    iconKey: "layers",
    summary: "Object-relational mapping and data persistence",
    highlight: false,
    yearsExperience: 1
  },
  {
    id: "8",
    name: "JDBC",
    slug: "jdbc",
    category: "Technology",
    iconKey: "link",
    summary: "Direct database connectivity and operations",
    highlight: false,
    yearsExperience: 2
  },
  {
    id: "9",
    name: "HTML",
    slug: "html",
    category: "Frontend",
    iconKey: "code2",
    summary: "Markup language for web structure",
    highlight: false,
    yearsExperience: 2
  },
  {
    id: "10",
    name: "CSS",
    slug: "css",
    category: "Frontend",
    iconKey: "palette",
    summary: "Styling and responsive web design",
    highlight: false,
    yearsExperience: 2
  }
];

export const projects = [
  {
    id: "1",
    name: "Weather Application",
    slug: "weather-application",
    summary: "Spring Boot REST API that offers multi-day forecasts and real-time weather data for any location",
    description: `## Overview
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
    - **Testing**: Comprehensive unit and integration tests`,
    year: 2025,
    month: "August",
    repoUrl: "https://github.com/rohitparit/weather-app",
    demoUrl: null,
    featured: true,
    coverImage: "/api/placeholder/600/400",
    gallery: ["/api/placeholder/800/600", "/api/placeholder/800/600"],
    stackTags: ["Java 21", "Spring Boot 3.5.4", "Maven", "Lombok", "JUnit", "REST API"],
    skillIds: ["1", "2", "4"]
  },
  {
    id: "2",
    name: "News Application",
    slug: "news-application",
    summary: "RESTful news aggregation API that retrieves articles from external APIs and delivers them via endpoints",
    description: `## Overview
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
    Utilizes RestTemplate for external API communication and Lombok for reducing boilerplate code, ensuring maintainable and readable codebase.`,
    year: 2025,
    month: "August",
    repoUrl: "https://github.com/rohitparit/news-app",
    demoUrl: null,
    featured: true,
    coverImage: "/api/placeholder/600/400",
    gallery: ["/api/placeholder/800/600"],
    stackTags: ["Spring Boot", "RestTemplate", "Lombok", "REST API", "Java"],
    skillIds: ["1", "2", "4", "6"]
  },
  {
    id: "3",
    name: "Garage Management System",
    slug: "garage-management-system",
    summary: "Java console application using MySQL and JDBC to handle clients, cars, maintenance, and bills",
    description: `## Overview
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
    - Improved operational efficiency`,
    year: 2025,
    month: "July",
    repoUrl: "https://github.com/rohitparit/garage-management",
    demoUrl: null,
    featured: true,
    coverImage: "/api/placeholder/600/400",
    gallery: ["/api/placeholder/800/600"],
    stackTags: ["Java", "MySQL", "JDBC", "Console Application"],
    skillIds: ["1", "5", "8"]
  }
];

export const experience = [
  {
    id: "1",
    company: "Bluestock Fintech",
    position: "Software Development Engineer (SDE)",
    duration: "May 2025 – July 2025",
    type: "Full-time",
    description: "Gained hands-on experience in software development within the fintech domain, sharpening technical skills and applying them to real-world applications. Designed and implemented robust RESTful APIs to power core application functionalities, ensuring scalability and reliability in a fast-paced environment.",
    technologies: ["Java", "Spring Boot", "REST API", "Fintech"],
    achievements: [
      "Designed and implemented robust RESTful APIs",
      "Ensured scalability and reliability in fast-paced environment",
      "Applied technical skills to real-world fintech applications"
    ]
  }
];

export const education = [
  {
    id: "1",
    degree: "Master of Computer Application",
    institution: "Manipal University Online",
    location: "Jaipur",
    year: "2025",
    status: "Completed"
  },
  {
    id: "2",
    degree: "Bachelor of Computer Application",
    institution: "Guru Gobind Singh Indraprastha University",
    location: "Delhi",
    year: "2022 - 2025",
    status: "Completed"
  }
];

export const rotatingSkills = [
  "Java Developer",
  "Spring Boot Expert",
  "REST API Designer",
  "Backend Architect",
  "Database Developer"
];

// Skill categories for filtering
export const skillCategories = [
  "All",
  "Language",
  "Framework", 
  "Technology",
  "Database",
  "Frontend"
];

// Project-Skill mappings for filtering
export const getProjectsBySkill = (skillId) => {
  return projects.filter(project => 
    project.skillIds.includes(skillId)
  );
};

// Get skills by project
export const getSkillsByProject = (projectId) => {
  const project = projects.find(p => p.id === projectId);
  if (!project) return [];
  
  return skills.filter(skill => 
    project.skillIds.includes(skill.id)
  );
};