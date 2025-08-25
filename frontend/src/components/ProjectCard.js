import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ExternalLink, Github, Calendar, Star, Code, Zap } from 'lucide-react';
import { getSkillsByProject } from '../data/mock';

const ProjectCard = ({ project, index }) => {
  const [isHovered, setIsHovered] = useState(false);
  const projectSkills = getSkillsByProject(project.id);

  const getRandomRotation = () => {
    return Math.random() * 6 - 3; // Random rotation between -3 and 3 degrees
  };

  return (
    <div 
      className="group relative"
      style={{ 
        animationDelay: `${index * 150}ms`,
        transform: `perspective(1000px) rotateX(${getRandomRotation()}deg) rotateY(${getRandomRotation()}deg)`
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="feature-card h-full overflow-hidden relative transition-all duration-500 hover:scale-[1.02] hover:rotate-0 hover:shadow-2xl hover:shadow-accent-primary/20">
        
        {/* 3D Floating Badge */}
        {project.featured && (
          <div className="absolute -top-2 -right-2 z-10">
            <div className="bg-accent-primary text-bg-primary px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1 shadow-lg animate-float">
              <Star size={12} className="fill-current" />
              Featured
            </div>
          </div>
        )}

        {/* Project Image with 3D Effect */}
        <div className="relative mb-6 overflow-hidden rounded-lg group-hover:scale-105 transition-transform duration-500">
          <div className="aspect-video bg-gradient-to-br from-bg-tertiary to-bg-secondary relative">
            {/* Simulated Project Screenshot */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-full h-full bg-gradient-to-br from-accent-primary/5 to-accent-primary/20 flex items-center justify-center">
                <Code size={48} className="text-accent-primary/60" />
              </div>
            </div>
            
            {/* Animated Code Matrix Overlay */}
            <div className="absolute inset-0 opacity-20">
              <div className="matrix-rain h-full w-full"></div>
            </div>
            
            {/* Hover Overlay */}
            <div className={`absolute inset-0 bg-accent-primary/10 transition-opacity duration-300 ${isHovered ? 'opacity-100' : 'opacity-0'}`}>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="bg-accent-primary/20 backdrop-blur-sm rounded-full p-4">
                  <ExternalLink size={24} className="text-accent-primary" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Project Info */}
        <div className="space-y-4">
          
          {/* Title and Date */}
          <div className="flex items-start justify-between">
            <h3 className="text-xl font-semibold text-text-primary group-hover:text-accent-primary transition-colors duration-300">
              {project.name}
            </h3>
            <div className="flex items-center gap-1 text-text-muted text-sm">
              <Calendar size={14} />
              <span>{project.month} {project.year}</span>
            </div>
          </div>

          {/* Description */}
          <p className="text-text-secondary leading-relaxed">
            {project.summary}
          </p>

          {/* Tech Stack */}
          <div className="flex flex-wrap gap-2">
            {project.stackTags.slice(0, 4).map((tech, techIndex) => (
              <span 
                key={tech}
                className="px-3 py-1 bg-bg-tertiary border border-border-subtle rounded-full text-xs font-medium text-text-secondary hover:border-accent-primary hover:text-accent-primary transition-all duration-200"
                style={{ animationDelay: `${(index * 100) + (techIndex * 50)}ms` }}
              >
                {tech}
              </span>
            ))}
            {project.stackTags.length > 4 && (
              <span className="px-3 py-1 bg-accent-primary/10 border border-accent-primary/20 rounded-full text-xs font-medium text-accent-primary">
                +{project.stackTags.length - 4} more
              </span>
            )}
          </div>

          {/* Skills Used */}
          <div className="flex flex-wrap gap-2">
            {projectSkills.slice(0, 3).map(skill => (
              <Link
                key={skill.id}
                to={`/skills/${skill.slug}`}
                className="inline-flex items-center gap-1 px-2 py-1 bg-glass-bg border border-glass-border rounded-lg text-xs text-text-muted hover:text-accent-primary hover:border-accent-primary transition-all duration-200"
              >
                <Zap size={10} />
                {skill.name}
              </Link>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center justify-between mt-6 pt-4 border-t border-border-subtle">
          <Link 
            to={`/projects/${project.slug}`}
            className="btn-ghost text-sm px-4 py-2 hover:bg-accent-bg hover:text-accent-primary"
          >
            View Details
          </Link>
          
          <div className="flex items-center gap-2">
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg border border-border-primary text-text-muted hover:text-accent-primary hover:border-accent-primary transition-all duration-200 hover:scale-110"
                title="View Source Code"
              >
                <Github size={16} />
              </a>
            )}
            
            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg border border-border-primary text-text-muted hover:text-accent-primary hover:border-accent-primary transition-all duration-200 hover:scale-110"
                title="Live Demo"
              >
                <ExternalLink size={16} />
              </a>
            )}
          </div>
        </div>

        {/* 3D Hover Effect Overlay */}
        <div className="absolute inset-0 rounded-16 bg-gradient-to-br from-accent-primary/5 via-transparent to-accent-primary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
        
        {/* Glow Effect */}
        <div className="absolute -inset-1 rounded-16 bg-gradient-to-r from-accent-primary/20 to-accent-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-sm -z-10"></div>
      </div>
    </div>
  );
};

export default ProjectCard;