import React, { useState } from 'react';
import { Filter, Star, TrendingUp } from 'lucide-react';
import { skills, skillCategories } from '../data/mock';
import SkillCard from './SkillCard';

const Skills = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortBy, setSortBy] = useState('highlight'); // highlight, name, experience

  const filteredSkills = skills.filter(skill => 
    selectedCategory === 'All' || skill.category === selectedCategory
  );

  const sortedSkills = [...filteredSkills].sort((a, b) => {
    switch (sortBy) {
      case 'highlight':
        if (a.highlight && !b.highlight) return -1;
        if (!a.highlight && b.highlight) return 1;
        return b.yearsExperience - a.yearsExperience;
      case 'experience':
        return b.yearsExperience - a.yearsExperience;
      case 'name':
        return a.name.localeCompare(b.name);
      default:
        return 0;
    }
  });

  const highlightedSkills = skills.filter(skill => skill.highlight);

  return (
    <section id="skills" className="py-20 bg-gradient-to-b from-transparent to-bg-secondary/30">
      <div className="container mx-auto px-6">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-glass-bg backdrop-blur-sm border border-glass-border rounded-full px-4 py-2 mb-6">
            <TrendingUp size={16} className="text-accent-primary" />
            <span className="text-text-secondary text-sm font-medium">Technical Expertise</span>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-bold text-text-primary mb-6">
            Skills & <span className="text-accent-primary text-glow">Technologies</span>
          </h2>
          
          <p className="text-xl text-text-secondary max-w-2xl mx-auto">
            A comprehensive overview of my technical skills and the technologies I work with to build scalable solutions.
          </p>
        </div>

        {/* Highlighted Skills Banner */}
        <div className="mb-12">
          <h3 className="text-2xl font-semibold text-text-primary mb-6 flex items-center gap-2">
            <Star className="text-accent-primary" size={24} />
            Core Expertise
          </h3>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {highlightedSkills.map(skill => (
              <div key={skill.id} className="glass-card p-4 text-center group cursor-pointer">
                <div className="w-12 h-12 mx-auto mb-3 rounded-lg bg-accent-primary/10 flex items-center justify-center group-hover:bg-accent-primary/20 transition-colors">
                  <span className="text-2xl">
                    {skill.iconKey === 'coffee' && '☕'}
                    {skill.iconKey === 'leaf' && '🌿'}
                    {skill.iconKey === 'api' && '🔗'}
                    {skill.iconKey === 'database' && '🗄️'}
                    {skill.iconKey === 'globe' && '🌐'}
                  </span>
                </div>
                <h4 className="font-semibold text-text-primary mb-1">{skill.name}</h4>
                <p className="text-sm text-text-muted">{skill.yearsExperience}+ years</p>
              </div>
            ))}
          </div>
        </div>

        {/* Filter Controls */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <div className="flex items-center gap-2">
            <Filter size={20} className="text-text-muted" />
            <span className="text-text-secondary font-medium">Filter by:</span>
          </div>
          
          <div className="flex flex-wrap gap-2">
            {skillCategories.map(category => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  selectedCategory === category
                    ? 'bg-accent-primary text-bg-primary'
                    : 'bg-bg-secondary text-text-secondary hover:text-accent-primary hover:bg-accent-bg'
                }`}
              >
                {category}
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
              <option value="highlight">Expertise</option>
              <option value="experience">Experience</option>
              <option value="name">Name</option>
            </select>
          </div>
        </div>

        {/* Skills Grid */}
        <div className="card-grid">
          {sortedSkills.map((skill, index) => (
            <SkillCard 
              key={skill.id} 
              skill={skill} 
              index={index}
            />
          ))}
        </div>

        {/* Stats */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="text-center glass-card p-6">
            <div className="text-3xl font-bold text-accent-primary mb-2">{skills.length}</div>
            <div className="text-text-secondary">Technologies</div>
          </div>
          <div className="text-center glass-card p-6">
            <div className="text-3xl font-bold text-accent-primary mb-2">{highlightedSkills.length}</div>
            <div className="text-text-secondary">Core Skills</div>
          </div>
          <div className="text-center glass-card p-6">
            <div className="text-3xl font-bold text-accent-primary mb-2">2+</div>
            <div className="text-text-secondary">Years Experience</div>
          </div>
          <div className="text-center glass-card p-6">
            <div className="text-3xl font-bold text-accent-primary mb-2">{skillCategories.length - 1}</div>
            <div className="text-text-secondary">Categories</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;