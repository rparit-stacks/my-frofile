import React, { useState } from 'react';
import { Folder, Star, Calendar, ExternalLink, Github, Filter } from 'lucide-react';
import { projects, skills } from '../data/mock';
import ProjectCard from './ProjectCard';

const Projects = () => {
  const [selectedSkill, setSelectedSkill] = useState('all');
  const [sortBy, setSortBy] = useState('featured'); // featured, year, name

  const skillFilterOptions = [
    { id: 'all', name: 'All Projects' },
    ...skills.filter(skill => skill.highlight).map(skill => ({ id: skill.id, name: skill.name }))
  ];

  const filteredProjects = projects.filter(project => {
    if (selectedSkill === 'all') return true;
    return project.skillIds.includes(selectedSkill);
  });

  const sortedProjects = [...filteredProjects].sort((a, b) => {
    switch (sortBy) {
      case 'featured':
        if (a.featured && !b.featured) return -1;
        if (!a.featured && b.featured) return 1;
        return b.year - a.year;
      case 'year':
        return b.year - a.year;
      case 'name':
        return a.name.localeCompare(b.name);
      default:
        return 0;
    }
  });

  const featuredProjects = projects.filter(project => project.featured);

  return (
    <section id="projects" className="py-20 bg-gradient-to-b from-bg-secondary/30 to-transparent">
      <div className="container mx-auto px-6">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-glass-bg backdrop-blur-sm border border-glass-border rounded-full px-4 py-2 mb-6">
            <Folder size={16} className="text-accent-primary" />
            <span className="text-text-secondary text-sm font-medium">Portfolio Showcase</span>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-bold text-text-primary mb-6">
            Featured <span className="text-accent-primary text-glow">Projects</span>
          </h2>
          
          <p className="text-xl text-text-secondary max-w-2xl mx-auto">
            A collection of projects that demonstrate my technical skills and problem-solving abilities in backend development.
          </p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="glass-card p-6 text-center">
            <div className="text-3xl font-bold text-accent-primary mb-2">{projects.length}</div>
            <div className="text-text-secondary">Total Projects</div>
          </div>
          <div className="glass-card p-6 text-center">
            <div className="text-3xl font-bold text-accent-primary mb-2">{featuredProjects.length}</div>
            <div className="text-text-secondary">Featured Projects</div>
          </div>
          <div className="glass-card p-6 text-center">
            <div className="text-3xl font-bold text-accent-primary mb-2">
              {new Set(projects.flatMap(p => p.stackTags)).size}
            </div>
            <div className="text-text-secondary">Technologies Used</div>
          </div>
        </div>

        {/* Filter Controls */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <div className="flex items-center gap-2">
            <Filter size={20} className="text-text-muted" />
            <span className="text-text-secondary font-medium">Filter by skill:</span>
          </div>
          
          <div className="flex flex-wrap gap-2">
            {skillFilterOptions.map(option => (
              <button
                key={option.id}
                onClick={() => setSelectedSkill(option.id)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  selectedSkill === option.id
                    ? 'bg-accent-primary text-bg-primary'
                    : 'bg-bg-secondary text-text-secondary hover:text-accent-primary hover:bg-accent-bg'
                }`}
              >
                {option.name}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <span className="text-text-secondary font-medium">Sort by:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-bg-secondary border border-border-primary rounded-lg px-3 py-2 text-text-primary text-sm focus:border-accent-primary focus:outline-none"
            >
              <option value="featured">Featured First</option>
              <option value="year">Most Recent</option>
              <option value="name">Name</option>
            </select>
          </div>
        </div>

        {/* Projects Grid */}
        {sortedProjects.length > 0 ? (
          <div className="card-grid">
            {sortedProjects.map((project, index) => (
              <ProjectCard 
                key={project.id} 
                project={project} 
                index={index}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-bg-secondary flex items-center justify-center">
              <Folder size={24} className="text-text-muted" />
            </div>
            <h3 className="text-xl font-semibold text-text-primary mb-2">No projects found</h3>
            <p className="text-text-secondary">Try adjusting your filter criteria.</p>
          </div>
        )}

        {/* View All Projects CTA */}
        <div className="text-center mt-12">
          <a 
            href="/projects" 
            className="btn-secondary inline-flex items-center gap-2"
          >
            <Folder size={20} />
            View All Projects
            <ExternalLink size={16} />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Projects;