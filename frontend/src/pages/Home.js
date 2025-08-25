import React from 'react';
import Header from '../components/Header';
import Hero from '../components/Hero';
import Skills from '../components/Skills';
import Projects from '../components/Projects';
import SkillProjectMapping from '../components/SkillProjectMapping';
import Contact from '../components/Contact';
import Footer from '../components/Footer';

const Home = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-bg-primary to-gray-900">
      <Header />
      <Hero />
      <Skills />
      <Projects />
      <SkillProjectMapping />
      <Contact />
      <Footer />
    </div>
  );
};

export default Home;