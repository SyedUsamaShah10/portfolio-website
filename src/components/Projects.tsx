"use client";

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { ExternalLink, Github, ArrowUpRight } from 'lucide-react';
import Link from 'next/link';
import { Button } from './ui/button';

const projects = [
  {
    id: 'flowsphere-dashboard',
    title: 'FlowSphere SaaS Dashboard',
    description: 'A comprehensive project management platform with real-time collaboration, task tracking, and analytics.',
    image: '/placeholder.svg',
    technologies: ['Next.js', 'TypeScript', 'Tailwind', 'Supabase'],
    liveUrl: 'https://flowsphere-dashboard.vercel.app/',
    githubUrl: 'https://github.com/SyedUsamaShah10/flowsphere-dashboard',
    featured: true,
  },
  {
    id: 'ecommerce-mobile-app',
    title: 'E-Commerce Mobile App',
    description: 'Cross-platform shopping app with seamless checkout, push notifications, and order tracking.',
    image: '/placeholder.svg',
    technologies: ['React Native', 'Node.js', 'MongoDB', 'Stripe'],
    liveUrl: '#',
    githubUrl: '#',
  },
  {
    id: 'ai-content-generator',
    title: 'AI Content Generator',
    description: 'Web application leveraging GPT APIs to generate marketing copy, blog posts, and social content.',
    image: '/placeholder.svg',
    technologies: ['React', 'OpenAI', 'Node.js', 'PostgreSQL'],
    liveUrl: '#',
    githubUrl: '#',
  },
  {
    id: 'real-estate-platform',
    title: 'Real Estate Platform',
    description: 'Property listing and management system with virtual tours, scheduling, and CRM integration.',
    image: '/placeholder.svg',
    technologies: ['Next.js', 'Prisma', 'PostgreSQL', 'AWS'],
    liveUrl: '#',
    githubUrl: '#',
  },
  {
    id: 'fitness-tracking-app',
    title: 'Fitness Tracking App',
    description: 'Mobile app for workout logging, progress tracking, and personalized fitness plans.',
    image: '/placeholder.svg',
    technologies: ['React Native', 'Firebase', 'HealthKit'],
    liveUrl: '#',
    githubUrl: '#',
  },
  {
    id: 'restaurant-ordering-system',
    title: 'Restaurant Ordering System',
    description: 'Digital menu and ordering platform with table management and kitchen display integration.',
    image: '/placeholder.svg',
    technologies: ['React', 'Node.js', 'Socket.io', 'MongoDB'],
    liveUrl: '#',
    githubUrl: '#',
  },
];

const Projects = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="projects" className="py-24 lg:py-32 relative overflow-hidden">
      {/* Background */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
      <div className="absolute top-1/3 right-0 w-96 h-96 bg-primary/10 rounded-full blur-[150px]" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div ref={ref} className="max-w-6xl mx-auto">
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <span className="text-primary text-sm font-semibold tracking-wider uppercase mb-4 block">
              Portfolio
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
              Featured <span className="gradient-text">Projects</span>
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              A selection of projects showcasing my expertise in building modern, 
              scalable web and mobile applications.
            </p>
          </motion.div>

          {/* Projects Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`group rounded-2xl glass-card overflow-hidden hover-glow ${
                  project.featured ? 'md:col-span-2 lg:col-span-1' : ''
                }`}
              >
                {/* Clickable Link Wrapper */}
                <Link href={`/projects/${project.id}`} className="block">
                  {/* Image */}
                  <div className="aspect-video bg-secondary/50 relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-4xl font-display font-bold text-foreground/10">
                        {project.title.charAt(0)}
                      </span>
                    </div>
                    
                    {/* Overlay on hover */}
                    <div className="absolute inset-0 bg-background/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
                      <a
                        href={project.liveUrl}
                        onClick={(e) => e.stopPropagation()}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-3 rounded-full bg-primary text-primary-foreground hover:scale-110 transition-transform"
                      >
                        <ExternalLink size={20} />
                      </a>
                      <a
                        href={project.githubUrl}
                        onClick={(e) => e.stopPropagation()}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-3 rounded-full bg-secondary text-foreground hover:scale-110 transition-transform"
                      >
                        <Github size={20} />
                      </a>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="font-display text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
                        {project.title}
                      </h3>
                      <ArrowUpRight className="w-5 h-5 text-muted-foreground opacity-0 group-hover:opacity-100 group-hover:text-primary transition-all -translate-y-1 translate-x-1 group-hover:translate-y-0 group-hover:translate-x-0" />
                    </div>
                    <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-1 rounded text-xs bg-primary/10 text-primary"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>

          {/* View All Button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="text-center mt-12"
          >
            <Link href="/projects">
              <Button variant="outline" size="lg">
                View All Projects
                <ArrowUpRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Projects;