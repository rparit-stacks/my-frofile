import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Filter, X, Zap, Code, Database, Globe } from 'lucide-react';
import { skills, projects, getProjectsBySkill } from '../data/mock';

const SkillProjectMapping = () => {
  const [selectedSkills, setSelectedSkills] = useState([]);
  const [filteredProjects, setFilteredProjects] = useState(projects);
  const [isAnimating, setIsAnimating] = useState(false);

  // Get highlighted skills for the horizontal scroll
  const highlightedSkills = skills.filter(skill => skill.highlight);

  useEffect(() => {
    if (selectedSkills.length === 0) {
      setFilteredProjects(projects);
    } else {
      setIsAnimating(true);
      setTimeout(() => {
        const filtered = projects.filter(project =>
          selectedSkills.every(skillId =>
            project.skillIds.includes(skillId)
          )
        );
        setFilteredProjects(filtered);
        setIsAnimating(false);
      }, 300);
    }
  }, [selectedSkills]);

  const toggleSkill = (skillId) => {
    setSelectedSkills(prev =>
      prev.includes(skillId)
        ? prev.filter(id => id !== skillId)
        : [...prev, skillId]
    );
  };

  const clearFilters = () => {
    setSelectedSkills([]);
  };

  const getSkillIcon = (category) => {
    const iconMap = {
      Language: Code,
      Framework: Globe,
      Technology: Zap,
      Database: Database,
      Frontend: Globe
    };
    return iconMap[category] || Zap;
  };

  return (
    <section className="py-20 bg-gradient-to-b from-transparent to-bg-secondary/30 relative overflow-hidden">
      
      {/* Animated Background Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 left-10 w-32 h-32 bg-accent-primary/5 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-20 right-10 w-48 h-48 bg-accent-primary/3 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-accent-primary/2 rounded-full blur-3xl animate-float" style={{ animationDelay: '4s' }}></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-glass-bg backdrop-blur-sm border border-glass-border rounded-full px-4 py-2 mb-6">
            <ArrowRight size={16} className="text-accent-primary" />
            <span className="text-text-secondary text-sm font-medium">Interactive Exploration</span>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-bold text-text-primary mb-6">
            Skills <span className="text-accent-primary text-glow">×</span> Projects
          </h2>
          
          <p className="text-xl text-text-secondary max-w-2xl mx-auto">
            Explore how my technical skills come together in real projects. Select skills to see related work.
          </p>
        </div>

        {/* Interactive Skill Filter */}
        <div className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-2xl font-semibold text-text-primary flex items-center gap-2">
              <Filter className="text-accent-primary" size={24} />
              Filter by Skills
            </h3>
            
            {selectedSkills.length > 0 && (
              <button
                onClick={clearFilters}
                className="btn-ghost text-sm flex items-center gap-2 hover:text-red-400"
              >
                <X size={16} />
                Clear All ({selectedSkills.length})
              </button>
            )}
          </div>

          {/* Horizontal Scrolling Skill Chips */}
          <div className="relative overflow-hidden">
            <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
              {highlightedSkills.map((skill, index) => {
                const isSelected = selectedSkills.includes(skill.id);
                const Icon = getSkillIcon(skill.category);
                const relatedProjectsCount = getProjectsBySkill(skill.id).length;
                
                return (
                  <button
                    key={skill.id}
                    onClick={() => toggleSkill(skill.id)}
                    className={`flex-shrink-0 group relative overflow-hidden transition-all duration-300 ${
                      isSelected
                        ? 'bg-accent-primary text-bg-primary scale-105 shadow-lg shadow-accent-primary/30'
                        : 'bg-glass-bg hover:bg-accent-bg border border-glass-border hover:border-accent-primary text-text-secondary hover:text-accent-primary'
                    } px-6 py-4 rounded-xl min-w-[160px]`}
                    style={{ 
                      animationDelay: `${index * 100}ms`,
                      transform: isSelected ? 'perspective(1000px) rotateX(-5deg) rotateY(5deg)' : 'none'
                    }}
                  >
                    <div className="flex items-center gap-3">
                      <Icon size={20} />
                      <div className="text-left">
                        <div className="font-semibold">{skill.name}</div>
                        <div className={`text-xs ${isSelected ? 'text-bg-primary/70' : 'text-text-muted'}`}>
                          {relatedProjectsCount} project{relatedProjectsCount !== 1 ? 's' : ''}
                        </div>
                      </div>
                    </div>
                    
                    {/* 3D Hover Effect */}
                    <div className="absolute inset-0 bg-gradient-to-r from-accent-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </button>
                );
              })}
            </div>
            
            {/* Gradient Fade Effects */}
            <div className="absolute left-0 top-0 bottom-0 w-8 bg-gradient-to-r from-bg-primary to-transparent pointer-events-none"></div>
            <div className="absolute right-0 top-0 bottom-0 w-8 bg-gradient-to-l from-bg-primary to-transparent pointer-events-none"></div>
          </div>
        </div>

        {/* Selected Skills Display */}
        {selectedSkills.length > 0 && (
          <div className="mb-8 animate-fade-in">
            <div className="flex items-center gap-2 mb-4">
              <span className="text-text-secondary font-medium">Active filters:</span>
              <div className="flex flex-wrap gap-2">
                {selectedSkills.map(skillId => {
                  const skill = skills.find(s => s.id === skillId);
                  return (
                    <span
                      key={skillId}
                      className="inline-flex items-center gap-2 px-3 py-1 bg-accent-primary/20 border border-accent-primary/30 rounded-full text-sm text-accent-primary"
                    >
                      {skill?.name}
                      <button
                        onClick={() => toggleSkill(skillId)}
                        className="hover:bg-accent-primary/30 rounded-full p-0.5"
                      >
                        <X size={12} />
                      </button>
                    </span>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* Filtered Projects Grid */}
        <div className="relative">
          {/* Loading Animation */}
          {isAnimating && (
            <div className="absolute inset-0 bg-bg-primary/50 backdrop-blur-sm rounded-lg flex items-center justify-center z-10">
              <div className="flex items-center gap-3">
                <div className="w-6 h-6 border-2 border-accent-primary border-t-transparent rounded-full animate-spin"></div>
                <span className="text-text-secondary">Filtering projects...</span>
              </div>
            </div>
          )}

          {filteredProjects.length > 0 ? (
            <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 transition-opacity duration-300 ${isAnimating ? 'opacity-50' : 'opacity-100'}`}>
              {filteredProjects.map((project, index) => (
                <div
                  key={project.id}
                  className="group relative"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <Link to={`/projects/${project.slug}`}>
                    <div className="feature-card hover:scale-[1.02] hover:rotate-1 transition-all duration-500 cursor-pointer">
                      
                      {/* Project Preview */}
                      <div className="aspect-video bg-gradient-to-br from-bg-tertiary to-bg-secondary rounded-lg mb-4 relative overflow-hidden">
                        <div className="absolute inset-0 flex items-center justify-center">
                          <Code size={32} className="text-accent-primary/40" />
                        </div>
                        
                        {/* Skill indicators */}
                        <div className="absolute top-2 right-2 flex gap-1">
                          {project.skillIds.filter(id => selectedSkills.includes(id)).map(skillId => {
                            const skill = skills.find(s => s.id === skillId);
                            if (!skill) return null;
                            const Icon = getSkillIcon(skill.category);
                            return (
                              <div
                                key={skillId}
                                className="w-6 h-6 bg-accent-primary/20 rounded-full flex items-center justify-center"
                                title={skill.name}
                              >
                                <Icon size={12} className="text-accent-primary" />
                              </div>
                            );
                          })}
                        </div>
                      </div>

                      <h4 className="text-lg font-semibold text-text-primary mb-2 group-hover:text-accent-primary transition-colors">
                        {project.name}
                      </h4>
                      
                      <p className="text-text-secondary text-sm mb-4 line-clamp-3">
                        {project.summary}
                      </p>

                      <div className="flex items-center justify-between">
                        <span className="text-text-muted text-sm">
                          {project.month} {project.year}
                        </span>
                        <ArrowRight size={16} className="text-accent-primary group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  </Link>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12 animate-fade-in">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-bg-secondary flex items-center justify-center">
                <Filter size={24} className="text-text-muted" />
              </div>
              <h3 className="text-xl font-semibold text-text-primary mb-2">No matching projects</h3>
              <p className="text-text-secondary mb-4">
                No projects found with the selected skill combination.
              </p>
              <button
                onClick={clearFilters}
                className="btn-secondary"
              >
                Clear Filters
              </button>
            </div>
          )}
        </div>

        {/* Usage Stats */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="glass-card p-6 text-center">
            <div className="text-3xl font-bold text-accent-primary mb-2">
              {selectedSkills.length || highlightedSkills.length}
            </div>
            <div className="text-text-secondary">
              {selectedSkills.length > 0 ? 'Selected Skills' : 'Available Skills'}
            </div>
          </div>
          <div className="glass-card p-6 text-center">
            <div className="text-3xl font-bold text-accent-primary mb-2">
              {filteredProjects.length}
            </div>
            <div className="text-text-secondary">Matching Projects</div>
          </div>
          <div className="glass-card p-6 text-center">
            <div className="text-3xl font-bold text-accent-primary mb-2">
              {selectedSkills.length > 0 
                ? Math.round((filteredProjects.length / projects.length) * 100)
                : 100
              }%
            </div>
            <div className="text-text-secondary">Match Rate</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SkillProjectMapping;