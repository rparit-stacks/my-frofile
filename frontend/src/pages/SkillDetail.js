import React, { useState, useEffect } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { ArrowLeft, Star, TrendingUp, Code, Calendar, ExternalLink, Github } from 'lucide-react';
import { skills, getProjectsBySkill } from '../data/mock';
import Header from '../components/Header';
import Footer from '../components/Footer';

const SkillDetail = () => {
  const { slug } = useParams();
  const [skill, setSkill] = useState(null);
  const [relatedProjects, setRelatedProjects] = useState([]);
  const [skillStats, setSkillStats] = useState({});

  useEffect(() => {
    // Find skill by slug
    const foundSkill = skills.find(s => s.slug === slug);
    if (foundSkill) {
      setSkill(foundSkill);
      
      // Get projects that use this skill
      const projects = getProjectsBySkill(foundSkill.id);
      setRelatedProjects(projects);
      
      // Calculate stats
      setSkillStats({
        projectsCount: projects.length,
        yearsExperience: foundSkill.yearsExperience,
        category: foundSkill.category,
        isHighlighted: foundSkill.highlight
      });
    }
  }, [slug]);

  if (!skill) {
    return <Navigate to="/" replace />;
  }

  const getSkillIcon = (iconKey) => {
    const iconMap = {
      coffee: '☕',
      leaf: '🌿',
      code: '💻',
      api: '🔗',
      database: '🗄️',
      globe: '🌐',
      layers: '📚',
      link: '🔗',
      code2: '📝',
      palette: '🎨'
    };
    return iconMap[iconKey] || '⚡';
  };

  const getExperienceLevel = (years) => {
    if (years >= 2) return { level: 'Expert', color: 'text-accent-primary', icon: Star };
    if (years >= 1) return { level: 'Intermediate', color: 'text-blue-400', icon: TrendingUp };
    return { level: 'Beginner', color: 'text-yellow-400', icon: Code };
  };

  const experienceInfo = getExperienceLevel(skill.yearsExperience);
  const ExperienceIcon = experienceInfo.icon;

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

          {/* Skill Header */}
          <div className="max-w-4xl">
            <div className="flex items-center gap-6 mb-8">
              <div className="w-20 h-20 bg-accent-primary/10 rounded-2xl flex items-center justify-center text-4xl">
                {getSkillIcon(skill.iconKey)}
              </div>
              
              <div>
                <div className="flex items-center gap-4 mb-2">
                  <span className="px-3 py-1 bg-bg-secondary border border-border-primary rounded-full text-sm text-text-secondary">
                    {skill.category}
                  </span>
                  {skill.highlight && (
                    <div className="flex items-center gap-2 px-3 py-1 bg-accent-primary/10 border border-accent-primary/20 rounded-full">
                      <Star size={12} className="text-accent-primary fill-current" />
                      <span className="text-accent-primary text-sm font-medium">Core Skill</span>
                    </div>
                  )}
                </div>
                
                <h1 className="text-4xl md:text-6xl font-bold text-text-primary">
                  {skill.name}
                </h1>
              </div>
            </div>

            <p className="text-xl text-text-secondary leading-relaxed mb-8">
              {skill.summary}
            </p>

            {/* Experience Level */}
            <div className="flex items-center gap-4 mb-8">
              <div className="flex items-center gap-2">
                <ExperienceIcon size={20} className={experienceInfo.color} />
                <span className={`text-lg font-semibold ${experienceInfo.color}`}>
                  {experienceInfo.level}
                </span>
              </div>
              <div className="text-text-muted">
                {skill.yearsExperience}+ year{skill.yearsExperience !== 1 ? 's' : ''} of experience
              </div>
            </div>

            {/* Progress Bar */}
            <div className="mb-8">
              <div className="w-full max-w-md bg-bg-tertiary rounded-full h-3">
                <div 
                  className="bg-accent-primary rounded-full h-3 transition-all duration-1000 ease-out"
                  style={{ width: `${Math.min(100, (skill.yearsExperience / 3) * 100)}%` }}
                ></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skill Stats */}
      <section className="py-12 bg-bg-secondary/30">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="feature-card text-center">
              <div className="text-3xl font-bold text-accent-primary mb-2">
                {skillStats.projectsCount}
              </div>
              <div className="text-text-secondary">Projects Built</div>
            </div>
            
            <div className="feature-card text-center">
              <div className="text-3xl font-bold text-accent-primary mb-2">
                {skillStats.yearsExperience}+
              </div>
              <div className="text-text-secondary">Years Experience</div>
            </div>
            
            <div className="feature-card text-center">
              <div className="text-3xl font-bold text-accent-primary mb-2">
                {skillStats.isHighlighted ? 'Core' : 'Supporting'}
              </div>
              <div className="text-text-secondary">Skill Level</div>
            </div>
            
            <div className="feature-card text-center">
              <div className="text-3xl font-bold text-accent-primary mb-2">
                {skillStats.category}
              </div>
              <div className="text-text-secondary">Category</div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Using This Skill */}
      <section className="py-12">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-bold text-text-primary mb-8 text-center">
            Projects Using <span className="text-accent-primary">{skill.name}</span>
          </h2>

          {relatedProjects.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedProjects.map((project, index) => (
                <div
                  key={project.id}
                  className="group"
                  style={{ animationDelay: `${index * 150}ms` }}
                >
                  <Link to={`/projects/${project.slug}`}>
                    <div className="feature-card hover:scale-[1.02] hover:rotate-1 transition-all duration-500 cursor-pointer">
                      
                      {/* Featured Badge */}
                      {project.featured && (
                        <div className="absolute -top-2 -right-2 z-10">
                          <div className="bg-accent-primary text-bg-primary px-2 py-1 rounded-full text-xs font-bold flex items-center gap-1">
                            <Star size={10} className="fill-current" />
                            Featured
                          </div>
                        </div>
                      )}

                      {/* Project Preview */}
                      <div className="aspect-video bg-gradient-to-br from-bg-tertiary to-bg-secondary rounded-lg mb-4 relative overflow-hidden">
                        <div className="absolute inset-0 flex items-center justify-center">
                          <Code size={32} className="text-accent-primary/40" />
                        </div>
                        
                        {/* Skill indicator */}
                        <div className="absolute top-2 right-2">
                          <div className="w-8 h-8 bg-accent-primary/20 rounded-full flex items-center justify-center">
                            <span className="text-lg">{getSkillIcon(skill.iconKey)}</span>
                          </div>
                        </div>
                      </div>

                      <h3 className="text-xl font-semibold text-text-primary mb-2 group-hover:text-accent-primary transition-colors">
                        {project.name}
                      </h3>
                      
                      <p className="text-text-secondary mb-4 leading-relaxed">
                        {project.summary}
                      </p>

                      {/* Tech Stack */}
                      <div className="flex flex-wrap gap-2 mb-4">
                        {project.stackTags.slice(0, 3).map(tech => (
                          <span 
                            key={tech}
                            className="px-2 py-1 bg-bg-tertiary border border-border-subtle rounded-lg text-xs text-text-muted"
                          >
                            {tech}
                          </span>
                        ))}
                        {project.stackTags.length > 3 && (
                          <span className="px-2 py-1 bg-accent-primary/10 border border-accent-primary/20 rounded-lg text-xs text-accent-primary">
                            +{project.stackTags.length - 3}
                          </span>
                        )}
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-1 text-text-muted text-sm">
                          <Calendar size={14} />
                          <span>{project.month} {project.year}</span>
                        </div>
                        
                        <div className="flex items-center gap-2">
                          {project.repoUrl && (
                            <Github size={16} className="text-text-muted hover:text-accent-primary transition-colors" />
                          )}
                          <ExternalLink size={16} className="text-accent-primary group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                        </div>
                      </div>
                    </div>
                  </Link>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-bg-secondary flex items-center justify-center">
                <Code size={24} className="text-text-muted" />
              </div>
              <h3 className="text-xl font-semibold text-text-primary mb-2">No projects yet</h3>
              <p className="text-text-secondary">
                This skill hasn't been used in any featured projects yet.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Related Skills */}
      <section className="py-12 bg-bg-secondary/30">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-bold text-text-primary mb-8 text-center">
            Related <span className="text-accent-primary">Skills</span>
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {skills
              .filter(s => s.category === skill.category && s.id !== skill.id)
              .slice(0, 6)
              .map((relatedSkill, index) => (
                <Link
                  key={relatedSkill.id}
                  to={`/skills/${relatedSkill.slug}`}
                  className="group"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="glass-card p-4 text-center hover:border-accent-primary transition-all cursor-pointer">
                    <div className="w-12 h-12 mx-auto mb-3 rounded-lg bg-accent-primary/10 flex items-center justify-center text-2xl group-hover:bg-accent-primary/20 transition-colors">
                      {getSkillIcon(relatedSkill.iconKey)}
                    </div>
                    <h4 className="font-medium text-text-primary group-hover:text-accent-primary transition-colors text-sm">
                      {relatedSkill.name}
                    </h4>
                  </div>
                </Link>
              ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default SkillDetail;