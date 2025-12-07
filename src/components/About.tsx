"use client";
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Code2, Smartphone, Database, Rocket } from 'lucide-react';

const highlights = [
  {
    icon: Code2,
    title: '5+ Years Experience',
    description: 'Professional full-stack development',
  },
  {
    icon: Smartphone,
    title: 'Web & Mobile Apps',
    description: 'React, Next.js, React Native',
  },
  {
    icon: Database,
    title: 'APIs & Databases',
    description: 'Node.js, MongoDB, SQL',
  },
  {
    icon: Rocket,
    title: 'Production Ready',
    description: 'Scalable & performant solutions',
  },
];

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="about" className="py-24 lg:py-32 relative overflow-hidden">
      {/* Background */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-b from-background via-card/20 to-background" />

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
              About Me
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
              Passionate about building{' '}
              <span className="gradient-text">exceptional</span> digital experiences
            </h2>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Bio Section */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="space-y-6"
            >
              <p className="text-lg text-muted-foreground leading-relaxed">
                I&apos;m a <span className="text-foreground font-medium">Certified Full Stack Software Engineer</span> with 
                over 5 years of hands-on experience crafting web and mobile solutions that make an impact.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                My expertise spans the entire development lifecycle — from architecting robust backends with{' '}
                <span className="text-primary">Node.js</span> and databases like{' '}
                <span className="text-primary">MongoDB</span> and{' '}
                <span className="text-primary">PostgreSQL</span>, to building intuitive frontends with{' '}
                <span className="text-primary">React</span> and{' '}
                <span className="text-primary">Next.js</span>.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                I&apos;m equally passionate about mobile development with{' '}
                <span className="text-primary">React Native</span>, delivering seamless cross-platform experiences 
                for iOS and Android. My focus? Clean architecture, exceptional UX, and code that scales.
              </p>

              {/* Stats */}
              <div className="flex gap-8 pt-4">
                <div>
                  <div className="font-display text-4xl font-bold gradient-text">5+</div>
                  <div className="text-muted-foreground text-sm">Years Experience</div>
                </div>
                <div>
                  <div className="font-display text-4xl font-bold gradient-text">50+</div>
                  <div className="text-muted-foreground text-sm">Projects Completed</div>
                </div>
                <div>
                  <div className="font-display text-4xl font-bold gradient-text">30+</div>
                  <div className="text-muted-foreground text-sm">Happy Clients</div>
                </div>
              </div>
            </motion.div>

            {/* Highlights Grid */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="grid grid-cols-2 gap-4"
            >
              {highlights.map((item, index) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                  className="group p-6 rounded-xl glass-card hover-glow cursor-default"
                >
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                    <item.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-display font-semibold text-foreground mb-1">
                    {item.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {item.description}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
