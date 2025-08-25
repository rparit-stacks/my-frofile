import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, Github, Linkedin, FileText, Code } from 'lucide-react';
import { personalInfo } from '../data/mock';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  const navLinks = [
    { href: "#home", label: "Home" },
    { href: "#skills", label: "Skills" },
    { href: "#projects", label: "Projects" },
    { href: "#contact", label: "Contact" }
  ];

  const socialLinks = [
    { href: personalInfo.links.resume, icon: FileText, label: "Resume" },
    { href: personalInfo.links.github, icon: Github, label: "GitHub" },
    { href: personalInfo.links.linkedin, icon: Linkedin, label: "LinkedIn" },
    { href: personalInfo.links.leetcode, icon: Code, label: "LeetCode" }
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 glass-card border-0 border-b-2 border-border-subtle rounded-none backdrop-blur-md">
      <div className="container mx-auto">
        <div className="flex items-center justify-between py-4">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-accent-primary rounded-lg flex items-center justify-center">
              <span className="font-mono font-bold text-bg-primary text-lg">></span>
            </div>
            <span className="font-mono font-semibold text-text-primary text-lg">
              {personalInfo.name.split(' ')[0].toLowerCase()}
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-text-secondary hover:text-accent-primary transition-colors duration-200 font-medium"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Desktop Social Links */}
          <div className="hidden md:flex items-center space-x-4">
            {socialLinks.map((link) => {
              const Icon = link.icon;
              return (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-lg border border-border-primary flex items-center justify-center text-text-muted hover:text-accent-primary hover:border-accent-primary transition-all duration-200 hover:transform hover:scale-105"
                  title={link.label}
                >
                  <Icon size={18} />
                </a>
              );
            })}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMenu}
            className="md:hidden p-2 rounded-lg hover:bg-bg-secondary transition-colors"
            aria-label="Toggle mobile menu"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-border-subtle animate-fade-in">
            <nav className="flex flex-col space-y-4 mb-6">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={toggleMenu}
                  className="text-text-secondary hover:text-accent-primary transition-colors duration-200 font-medium py-2"
                >
                  {link.label}
                </a>
              ))}
            </nav>
            
            <div className="flex items-center justify-center space-x-4 pt-4 border-t border-border-subtle">
              {socialLinks.map((link) => {
                const Icon = link.icon;
                return (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-lg border border-border-primary flex items-center justify-center text-text-muted hover:text-accent-primary hover:border-accent-primary transition-all duration-200"
                    title={link.label}
                  >
                    <Icon size={18} />
                  </a>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;