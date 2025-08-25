import React, { useState, useEffect } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { ArrowLeft, Calendar, ExternalLink, Github, Star, Code, Zap, Users, TrendingUp } from 'lucide-react';
import { projects, getSkillsByProject } from '../data/mock';
import Header from '../components/Header';
import Footer from '../components/Footer';

const ProjectDetail = () => {
  const { slug } = useParams();
  const [project, setProject] = useState(null);
  const [projectSkills, setProjectSkills] = useState([]);
  const [relatedProjects, setRelatedProjects] = useState([]);

  useEffect(() => {
    // Find project by slug
    const foundProject = projects.find(p => p.slug === slug);
    if (foundProject) {
      setProject(foundProject);
      
      // Get skills for this project
      const skills = getSkillsByProject(foundProject.id);
      setProjectSkills(skills);
      
      // Find related projects (projects that share skills with this one)
      const related = projects
        .filter(p => p.id !== foundProject.id)
        .filter(p => p.skillIds.some(skillId => foundProject.skillIds.includes(skillId)))
        .slice(0, 3);
      setRelatedProjects(related);
    }
  }, [slug]);

  if (!project) {
    return <Navigate to="/" replace />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-bg-primary to-gray-900">
      <Header />
      
      {/* Hero Section */}
      <section className="pt-24 pb-12 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-accent-primary/5 to-transparent"></div>
        
        <div className="container mx-auto px-6 relative z-10">
          {/* Breadcrumb */}
          <div className="mb-8">
            <Link 
              to="/"
              className="inline-flex items-center gap-2 text-text-secondary hover:text-accent-primary transition-colors group"
            >
              <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
              Back to Portfolio
            </Link>
          </div>

          {/* Project Header */}
          <div className="max-w-4xl">
            <div className="flex items-center gap-4 mb-6">
              {project.featured && (
                <div className="inline-flex items-center gap-2 bg-accent-primary/10 border border-accent-primary/20 rounded-full px-3 py-1">
                  <Star size={14} className="text-accent-primary fill-current" />
                  <span className="text-accent-primary text-sm font-medium">Featured Project</span>
                </div>
              )}
              <div className="flex items-center gap-2 text-text-muted">
                <Calendar size={16} />
                <span>{project.month} {project.year}</span>
              </div>
            </div>

            <h1 className="text-4xl md:text-6xl font-bold text-text-primary mb-6">
              {project.name}
            </h1>

            <p className="text-xl text-text-secondary leading-relaxed mb-8">
              {project.summary}
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap gap-4">
              {project.repoUrl && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  <Github size={20} />
                  View Source Code
                </a>
              )}
              
              {project.demoUrl && (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary"
                >
                  <ExternalLink size={20} />
                  Live Demo
                </a>
              )}

              <Link to="/#projects" className="btn-ghost">
                View All Projects
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Project Content */}
      <section className="py-12">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-12">
              
              {/* Project Image/Demo */}
              <div className="feature-card p-0 overflow-hidden">
                <div className="aspect-video bg-gradient-to-br from-bg-tertiary to-bg-secondary relative">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <Code size={64} className="text-accent-primary/40 mx-auto mb-4" />
                      <p className="text-text-muted">Project Screenshot/Demo</p>
                    </div>
                  </div>
                  
                  {/* Animated Background Pattern */}
                  <div className="absolute inset-0 opacity-10">
                    <div className="w-full h-full" style={{
                      backgroundImage: `
                        linear-gradient(rgba(218, 255, 1, 0.1) 1px, transparent 1px),
                        linear-gradient(90deg, rgba(218, 255, 1, 0.1) 1px, transparent 1px)
                      `,
                      backgroundSize: '20px 20px'
                    }}></div>
                  </div>
                </div>
              </div>

              {/* Project Description */}
              <div className="feature-card">
                <h2 className="text-2xl font-bold text-text-primary mb-6">Project Overview</h2>
                <div 
                  className="prose prose-invert max-w-none"
                  dangerouslySetInnerHTML={{ 
                    __html: project.description.replace(/\n/g, '<br/>').replace(/## (.*?)(?=\n|$)/g, '<h3 class="text-xl font-semibold text-text-primary mt-6 mb-3">$1</h3>') 
                  }}
                />
              </div>

              {/* Technical Implementation */}
              <div className="feature-card">
                <h2 className="text-2xl font-bold text-text-primary mb-6">Technical Stack</h2>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {project.stackTags.map((tech, index) => (
                    <div 
                      key={tech}
                      className="glass-card p-4 text-center hover:scale-105 transition-transform cursor-pointer"
                      style={{ animationDelay: `${index * 100}ms` }}
                    >
                      <div className="w-12 h-12 bg-accent-primary/10 rounded-lg mx-auto mb-3 flex items-center justify-center">
                        <Code size={24} className="text-accent-primary" />
                      </div>
                      <h4 className="font-medium text-text-primary">{tech}</h4>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-8">
              
              {/* Project Info Card */}
              <div className="feature-card">
                <h3 className="text-xl font-semibold text-text-primary mb-4">Project Details</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-text-muted">Timeline</span>
                    <span className="text-text-primary font-medium">{project.month} {project.year}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-text-muted">Type</span>
                    <span className="text-text-primary font-medium">Personal Project</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-text-muted">Status</span>
                    <span className="inline-flex items-center gap-2 text-accent-primary font-medium">
                      <div className="w-2 h-2 bg-accent-primary rounded-full"></div>
                      Completed
                    </span>
                  </div>
                </div>
              </div>

              {/* Skills Used */}
              <div className="feature-card">
                <h3 className="text-xl font-semibold text-text-primary mb-4">Skills Demonstrated</h3>
                <div className="space-y-3">
                  {projectSkills.map(skill => (
                    <Link
                      key={skill.id}
                      to={`/skills/${skill.slug}`}
                      className="flex items-center gap-3 p-3 glass-card hover:border-accent-primary transition-all group"
                    >
                      <div className="w-8 h-8 bg-accent-primary/10 rounded-lg flex items-center justify-center group-hover:bg-accent-primary/20 transition-colors">
                        <Zap size={16} className="text-accent-primary" />
                      </div>
                      <div>
                        <h4 className="font-medium text-text-primary group-hover:text-accent-primary transition-colors">
                          {skill.name}
                        </h4>
                        <p className="text-text-muted text-sm">{skill.category}</p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>

              {/* Quick Stats */}
              <div className="feature-card">
                <h3 className="text-xl font-semibold text-text-primary mb-4">Project Stats</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-accent-primary">{project.stackTags.length}</div>
                    <div className="text-text-muted text-sm">Technologies</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-accent-primary">{projectSkills.length}</div>
                    <div className="text-text-muted text-sm">Skills Used</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Projects */}
      {relatedProjects.length > 0 && (
        <section className="py-12 bg-bg-secondary/30">
          <div className="container mx-auto px-6">
            <h2 className="text-3xl font-bold text-text-primary mb-8 text-center">
              Related <span className="text-accent-primary">Projects</span>
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedProjects.map((relatedProject, index) => (
                <Link
                  key={relatedProject.id}
                  to={`/projects/${relatedProject.slug}`}
                  className="group"
                  style={{ animationDelay: `${index * 150}ms` }}
                >
                  <div className="feature-card hover:scale-[1.02] transition-all duration-300 cursor-pointer">
                    <div className="aspect-video bg-gradient-to-br from-bg-tertiary to-bg-secondary rounded-lg mb-4 relative overflow-hidden">
                      <div className="absolute inset-0 flex items-center justify-center">
                        <Code size={32} className="text-accent-primary/40" />
                      </div>
                    </div>
                    
                    <h3 className="text-lg font-semibold text-text-primary mb-2 group-hover:text-accent-primary transition-colors">
                      {relatedProject.name}
                    </h3>
                    
                    <p className="text-text-secondary text-sm mb-4">
                      {relatedProject.summary}
                    </p>
                    
                    <div className="flex items-center justify-between">
                      <span className="text-text-muted text-sm">
                        {relatedProject.month} {relatedProject.year}
                      </span>
                      <ExternalLink size={16} className="text-accent-primary group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <Footer />
    </div>
  );
};

export default ProjectDetail;