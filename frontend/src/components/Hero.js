import React, { useState, useEffect } from 'react';
import { ArrowRight, Download, Github, Linkedin, Code, MapPin, Mail } from 'lucide-react';
import { personalInfo, rotatingSkills } from '../data/mock';
import Enhanced3DBackground from './Enhanced3DBackground';
import CodeMatrix3D from './CodeMatrix3D';
import Abstract3DGrid from './Abstract3DGrid';

const Hero = () => {
  const [currentSkillIndex, setCurrentSkillIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  // Typewriter effect for rotating skills
  useEffect(() => {
    const skill = rotatingSkills[currentSkillIndex];
    const typingSpeed = isDeleting ? 50 : 100;
    
    const timer = setTimeout(() => {
      if (!isDeleting) {
        // Typing
        if (displayText.length < skill.length) {
          setDisplayText(skill.slice(0, displayText.length + 1));
        } else {
          // Wait before starting to delete
          setTimeout(() => setIsDeleting(true), 2000);
        }
      } else {
        // Deleting
        if (displayText.length > 0) {
          setDisplayText(displayText.slice(0, -1));
        } else {
          setIsDeleting(false);
          setCurrentSkillIndex((prev) => (prev + 1) % rotatingSkills.length);
        }
      }
    }, typingSpeed);

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, currentSkillIndex]);

  const socialButtons = [
    {
      icon: Download,
      label: "Resume",
      href: personalInfo.links.resume,
      primary: true
    },
    {
      icon: Github,
      label: "GitHub",
      href: personalInfo.links.github,
      primary: false
    },
    {
      icon: Linkedin,
      label: "LinkedIn", 
      href: personalInfo.links.linkedin,
      primary: false
    },
    {
      icon: Code,
      label: "LeetCode",
      href: personalInfo.links.leetcode,
      primary: false
    }
  ];

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Enhanced 3D Background Layers */}
      <Enhanced3DBackground />
      <CodeMatrix3D />
      <Abstract3DGrid />
      
      {/* Background Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-bg-primary/80 via-transparent to-bg-primary/60 z-10"></div>
      
      {/* Content */}
      <div className="relative z-20 container mx-auto px-6 text-center">
        <div className="max-w-4xl mx-auto animate-fade-in">
          
          {/* Greeting Badge */}
          <div className="inline-flex items-center gap-2 bg-glass-bg backdrop-blur-sm border border-glass-border rounded-full px-4 py-2 mb-8">
            <div className="w-2 h-2 bg-accent-primary rounded-full animate-pulse"></div>
            <span className="text-text-secondary text-sm font-medium">Available for opportunities</span>
          </div>

          {/* Main Headline */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
            <span className="text-text-primary">Hi, I'm </span>
            <span className="text-accent-primary text-glow">{personalInfo.name}</span>
          </h1>

          {/* Typewriter Subheadline */}
          <div className="h-16 md:h-20 mb-8 flex items-center justify-center">
            <h2 className="text-2xl md:text-4xl font-semibold text-text-secondary">
              <span className="font-mono text-accent-primary">&gt;_</span>
              {' '}
              <span className="text-text-primary">{displayText}</span>
              <span className="animate-pulse text-accent-primary">|</span>
            </h2>
          </div>

          {/* Description */}
          <p className="text-lg md:text-xl text-text-secondary max-w-3xl mx-auto mb-12 leading-relaxed">
            {personalInfo.summary}
          </p>

          {/* Contact Info */}
          <div className="flex flex-wrap items-center justify-center gap-6 mb-12 text-text-muted">
            <div className="flex items-center gap-2">
              <MapPin size={16} />
              <span>{personalInfo.location}</span>
            </div>
            <div className="flex items-center gap-2">
              <Mail size={16} />
              <a 
                href={`mailto:${personalInfo.email}`}
                className="hover:text-accent-primary transition-colors"
              >
                {personalInfo.email}
              </a>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-4 mb-16">
            {socialButtons.map((button) => {
              const Icon = button.icon;
              return (
                <a
                  key={button.label}
                  href={button.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={button.primary ? 'btn-primary' : 'btn-secondary'}
                >
                  <Icon size={20} />
                  {button.label}
                </a>
              );
            })}
          </div>

          {/* Scroll Indicator */}
          <div className="animate-bounce">
            <a 
              href="#skills" 
              className="inline-flex items-center text-text-muted hover:text-accent-primary transition-colors group"
            >
              <span className="mr-2">Explore My Work</span>
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
        </div>
      </div>

      {/* Background Grid Pattern */}
      <div className="absolute inset-0 z-0 opacity-5">
        <div className="w-full h-full" style={{
          backgroundImage: `
            linear-gradient(rgba(218, 255, 1, 0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(218, 255, 1, 0.1) 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px'
        }}></div>
      </div>
    </section>
  );
};

export default Hero;