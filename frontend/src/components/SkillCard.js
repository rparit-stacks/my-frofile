import React from 'react';
import { Star, TrendingUp, Code, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';

const SkillCard = ({ skill, index }) => {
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

  const getCategoryColor = (category) => {
    const colorMap = {
      Language: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
      Framework: 'bg-green-500/10 text-green-400 border-green-500/20',
      Technology: 'bg-purple-500/10 text-purple-400 border-purple-500/20',
      Database: 'bg-orange-500/10 text-orange-400 border-orange-500/20',
      Frontend: 'bg-pink-500/10 text-pink-400 border-pink-500/20'
    };
    return colorMap[category] || 'bg-gray-500/10 text-gray-400 border-gray-500/20';
  };

  const getExperienceLevel = (years) => {
    if (years >= 2) return { level: 'Expert', color: 'text-accent-primary', icon: Star };
    if (years >= 1) return { level: 'Intermediate', color: 'text-blue-400', icon: TrendingUp };
    return { level: 'Beginner', color: 'text-yellow-400', icon: Code };
  };

  const experienceInfo = getExperienceLevel(skill.yearsExperience);
  const ExperienceIcon = experienceInfo.icon;

  return (
    <Link to={`/skills/${skill.slug}`} className="block group">
      <div 
        className="feature-card h-full hover:scale-[1.02] cursor-pointer transition-all duration-300"
        style={{ animationDelay: `${index * 100}ms` }}
      >
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-accent-primary/10 flex items-center justify-center text-2xl group-hover:bg-accent-primary/20 transition-colors">
              {getSkillIcon(skill.iconKey)}
            </div>
            <div>
              <h3 className="text-xl font-semibold text-text-primary group-hover:text-accent-primary transition-colors">
                {skill.name}
              </h3>
              <div className="flex items-center gap-2 mt-1">
                <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getCategoryColor(skill.category)}`}>
                  {skill.category}
                </span>
                {skill.highlight && (
                  <div className="flex items-center gap-1">
                    <Star size={12} className="text-accent-primary fill-current" />
                    <span className="text-xs text-accent-primary font-medium">Core</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Description */}
        <p className="text-text-secondary mb-4 leading-relaxed">
          {skill.summary}
        </p>

        {/* Experience Level */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ExperienceIcon size={16} className={experienceInfo.color} />
            <span className={`text-sm font-medium ${experienceInfo.color}`}>
              {experienceInfo.level}
            </span>
          </div>
          <div className="text-text-muted text-sm">
            {skill.yearsExperience}+ year{skill.yearsExperience !== 1 ? 's' : ''}
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mt-4">
          <div className="w-full bg-bg-tertiary rounded-full h-2">
            <div 
              className="bg-accent-primary rounded-full h-2 transition-all duration-1000 ease-out"
              style={{ 
                width: `${Math.min(100, (skill.yearsExperience / 3) * 100)}%`,
                animationDelay: `${index * 200}ms`
              }}
            ></div>
          </div>
        </div>

        {/* Hover Effect */}
        <div className="absolute inset-0 rounded-16 bg-gradient-to-r from-accent-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
      </div>
    </Link>
  );
};

export default SkillCard;