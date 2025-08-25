import React from 'react';
import { Link } from 'react-router-dom';
import { Github, Linkedin, Mail, Phone, MapPin, Code, Heart, ExternalLink } from 'lucide-react';
import { personalInfo } from '../data/mock';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    navigation: [
      { name: 'Home', href: '#home' },
      { name: 'Skills', href: '#skills' },
      { name: 'Projects', href: '#projects' },
      { name: 'Contact', href: '#contact' }
    ],
    projects: [
      { name: 'Weather Application', href: '/projects/weather-application' },
      { name: 'News Application', href: '/projects/news-application' },
      { name: 'Garage Management System', href: '/projects/garage-management-system' }
    ],
    external: [
      { name: 'Resume', href: personalInfo.links.resume, icon: ExternalLink },
      { name: 'GitHub', href: personalInfo.links.github, icon: Github },
      { name: 'LinkedIn', href: personalInfo.links.linkedin, icon: Linkedin },
      { name: 'LeetCode', href: personalInfo.links.leetcode, icon: Code }
    ]
  };

  const socialLinks = [
    {
      name: 'GitHub',
      href: personalInfo.links.github,
      icon: Github,
      color: 'hover:text-gray-300'
    },
    {
      name: 'LinkedIn',
      href: personalInfo.links.linkedin,
      icon: Linkedin,
      color: 'hover:text-blue-400'
    },
    {
      name: 'Email',
      href: `mailto:${personalInfo.email}`,
      icon: Mail,
      color: 'hover:text-accent-primary'
    }
  ];

  return (
    <footer className="bg-bg-secondary border-t border-border-subtle relative overflow-hidden">
      
      {/* Animated Background Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-10 left-20 w-32 h-32 bg-accent-primary/2 rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 right-20 w-40 h-40 bg-accent-primary/3 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 py-12">
          
          {/* Brand Section */}
          <div className="lg:col-span-2 space-y-6">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-accent-primary rounded-xl flex items-center justify-center">
                <span className="font-mono font-bold text-bg-primary text-xl">></span>
              </div>
              <div>
                <h3 className="text-2xl font-bold text-text-primary">{personalInfo.name}</h3>
                <p className="text-text-secondary">{personalInfo.title}</p>
              </div>
            </div>
            
            <p className="text-text-secondary leading-relaxed max-w-md">
              Passionate backend developer specializing in Java, Spring Boot, and scalable API development. 
              Always eager to take on new challenges and build innovative solutions.
            </p>

            {/* Contact Info */}
            <div className="space-y-2">
              <div className="flex items-center gap-3 text-text-muted">
                <MapPin size={16} />
                <span>{personalInfo.location}</span>
              </div>
              <div className="flex items-center gap-3 text-text-muted">
                <Mail size={16} />
                <a 
                  href={`mailto:${personalInfo.email}`}
                  className="hover:text-accent-primary transition-colors"
                >
                  {personalInfo.email}
                </a>
              </div>
              <div className="flex items-center gap-3 text-text-muted">
                <Phone size={16} />
                <a 
                  href={`tel:${personalInfo.phone}`}
                  className="hover:text-accent-primary transition-colors"
                >
                  {personalInfo.phone}
                </a>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex gap-4">
              {socialLinks.map(social => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-10 h-10 bg-bg-tertiary border border-border-primary rounded-lg flex items-center justify-center text-text-muted transition-all duration-200 hover:scale-110 hover:border-accent-primary ${social.color}`}
                    title={social.name}
                  >
                    <Icon size={18} />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Navigation Links */}
          <div>
            <h4 className="text-text-primary font-semibold mb-4">Navigation</h4>
            <ul className="space-y-3">
              {footerLinks.navigation.map(link => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-text-muted hover:text-accent-primary transition-colors duration-200 block"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Projects Links */}
          <div>
            <h4 className="text-text-primary font-semibold mb-4">Projects</h4>
            <ul className="space-y-3">
              {footerLinks.projects.map(link => (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    className="text-text-muted hover:text-accent-primary transition-colors duration-200 block"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* External Links Section */}
        <div className="py-6 border-t border-border-subtle">
          <div className="flex flex-wrap items-center justify-center gap-6">
            {footerLinks.external.map(link => {
              const Icon = link.icon;
              return (
                <a
                  key={link.name}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2 bg-glass-bg border border-glass-border rounded-lg text-text-secondary hover:text-accent-primary hover:border-accent-primary transition-all duration-200 hover:scale-105"
                >
                  <Icon size={16} />
                  {link.name}
                </a>
              );
            })}
          </div>
        </div>

        {/* Bottom Section */}
        <div className="py-6 border-t border-border-subtle">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            
            {/* Copyright */}
            <div className="flex items-center gap-2 text-text-muted text-sm">
              <span>&copy; {currentYear} {personalInfo.name}. All rights reserved.</span>
            </div>

            {/* Tech Stack */}
            <div className="flex items-center gap-2 text-text-muted text-sm">
              <span>Built with</span>
              <Heart size={14} className="text-red-400 animate-pulse" />
              <span>using React, FastAPI & MongoDB</span>
            </div>

            {/* Status */}
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-accent-primary rounded-full animate-pulse"></div>
              <span className="text-text-muted text-sm">Available for opportunities</span>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Code Animation */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent-primary/20 to-transparent"></div>
    </footer>
  );
};

export default Footer;