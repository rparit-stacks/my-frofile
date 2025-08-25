import React, { useState } from 'react';
import { Mail, MessageSquare, Send, CheckCircle, AlertCircle, MapPin, Phone, Linkedin, Github } from 'lucide-react';
import { personalInfo } from '../data/mock';
import { useToast } from '../hooks/use-toast';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    setTimeout(() => {
      toast({
        title: "Message sent successfully!",
        description: "Thank you for reaching out. I'll get back to you soon.",
        duration: 5000,
      });
      
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: ''
      });
      setIsSubmitting(false);
    }, 2000);
  };

  const contactMethods = [
    {
      icon: Mail,
      title: "Email",
      value: personalInfo.email,
      href: `mailto:${personalInfo.email}`,
      description: "Drop me a line anytime"
    },
    {
      icon: Phone,
      title: "Phone",
      value: personalInfo.phone,
      href: `tel:${personalInfo.phone}`,
      description: "Let's have a quick chat"
    },
    {
      icon: MapPin,
      title: "Location",
      value: personalInfo.location,
      href: "#",
      description: "Available for opportunities"
    }
  ];

  const socialLinks = [
    {
      icon: Linkedin,
      name: "LinkedIn",
      href: personalInfo.links.linkedin,
      color: "hover:text-blue-400"
    },
    {
      icon: Github,
      name: "GitHub", 
      href: personalInfo.links.github,
      color: "hover:text-purple-400"
    }
  ];

  return (
    <section id="contact" className="py-20 bg-gradient-to-b from-bg-secondary/30 to-transparent relative overflow-hidden">
      
      {/* Animated Background Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-10 right-20 w-40 h-40 bg-accent-primary/3 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-20 left-20 w-32 h-32 bg-accent-primary/5 rounded-full blur-3xl animate-float" style={{ animationDelay: '3s' }}></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-glass-bg backdrop-blur-sm border border-glass-border rounded-full px-4 py-2 mb-6">
            <MessageSquare size={16} className="text-accent-primary" />
            <span className="text-text-secondary text-sm font-medium">Let's Connect</span>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-bold text-text-primary mb-6">
            Get In <span className="text-accent-primary text-glow">Touch</span>
          </h2>
          
          <p className="text-xl text-text-secondary max-w-2xl mx-auto">
            Have a project in mind or want to discuss opportunities? I'd love to hear from you.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          
          {/* Contact Form */}
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-semibold text-text-primary mb-4">Send a Message</h3>
              <p className="text-text-secondary">
                Fill out the form below and I'll get back to you as soon as possible.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name and Email Row */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="group">
                  <label className="block text-text-secondary font-medium mb-2">
                    Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className="w-full bg-bg-secondary border-2 border-border-primary rounded-lg px-4 py-3 text-text-primary focus:border-accent-primary focus:outline-none transition-all duration-200 group-hover:border-border-primary/60"
                    placeholder="Your name"
                  />
                </div>
                
                <div className="group">
                  <label className="block text-text-secondary font-medium mb-2">
                    Email *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="w-full bg-bg-secondary border-2 border-border-primary rounded-lg px-4 py-3 text-text-primary focus:border-accent-primary focus:outline-none transition-all duration-200 group-hover:border-border-primary/60"
                    placeholder="your.email@example.com"
                  />
                </div>
              </div>

              {/* Subject */}
              <div className="group">
                <label className="block text-text-secondary font-medium mb-2">
                  Subject *
                </label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleInputChange}
                  required
                  className="w-full bg-bg-secondary border-2 border-border-primary rounded-lg px-4 py-3 text-text-primary focus:border-accent-primary focus:outline-none transition-all duration-200 group-hover:border-border-primary/60"
                  placeholder="What's this about?"
                />
              </div>

              {/* Message */}
              <div className="group">
                <label className="block text-text-secondary font-medium mb-2">
                  Message *
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  required
                  rows="6"
                  className="w-full bg-bg-secondary border-2 border-border-primary rounded-lg px-4 py-3 text-text-primary focus:border-accent-primary focus:outline-none transition-all duration-200 resize-none group-hover:border-border-primary/60"
                  placeholder="Tell me about your project or opportunity..."
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="btn-primary w-full relative overflow-hidden group disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <>
                    <div className="w-5 h-5 border-2 border-bg-primary border-t-transparent rounded-full animate-spin mr-2"></div>
                    Sending...
                  </>
                ) : (
                  <>
                    <Send size={20} />
                    Send Message
                  </>
                )}
                
                {/* Animated Background */}
                <div className="absolute inset-0 bg-gradient-to-r from-accent-hover to-accent-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10"></div>
              </button>
            </form>
          </div>

          {/* Contact Info */}
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-semibold text-text-primary mb-4">Contact Information</h3>
              <p className="text-text-secondary">
                Prefer direct contact? Reach out through any of these channels.
              </p>
            </div>

            {/* Contact Methods */}
            <div className="space-y-6">
              {contactMethods.map((method, index) => {
                const Icon = method.icon;
                return (
                  <div
                    key={method.title}
                    className="group"
                    style={{ animationDelay: `${index * 200}ms` }}
                  >
                    <a
                      href={method.href}
                      className="feature-card block hover:scale-[1.02] hover:border-accent-primary transition-all duration-300 cursor-pointer"
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-accent-primary/10 rounded-xl flex items-center justify-center group-hover:bg-accent-primary/20 transition-colors">
                          <Icon size={24} className="text-accent-primary" />
                        </div>
                        <div>
                          <h4 className="font-semibold text-text-primary group-hover:text-accent-primary transition-colors">
                            {method.title}
                          </h4>
                          <p className="text-text-secondary">{method.value}</p>
                          <p className="text-text-muted text-sm">{method.description}</p>
                        </div>
                      </div>
                    </a>
                  </div>
                );
              })}
            </div>

            {/* Social Links */}
            <div className="pt-6 border-t border-border-subtle">
              <h4 className="font-semibold text-text-primary mb-4">Connect on Social</h4>
              <div className="flex gap-4">
                {socialLinks.map(social => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={social.name}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`w-12 h-12 bg-bg-secondary border border-border-primary rounded-xl flex items-center justify-center text-text-muted hover:border-accent-primary transition-all duration-200 hover:scale-110 ${social.color}`}
                      title={social.name}
                    >
                      <Icon size={20} />
                    </a>
                  );
                })}
              </div>
            </div>

            {/* Availability Status */}
            <div className="glass-card p-6">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-3 h-3 bg-accent-primary rounded-full animate-pulse"></div>
                <span className="font-semibold text-text-primary">Available for Work</span>
              </div>
              <p className="text-text-secondary text-sm">
                I'm currently open to new opportunities and interesting projects. Let's build something amazing together!
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;