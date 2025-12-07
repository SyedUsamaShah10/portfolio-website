"use client";
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { GraduationCap } from 'lucide-react';

const Education = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section className="py-16 relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div ref={ref} className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="p-8 rounded-2xl glass-card hover-glow flex flex-col sm:flex-row items-start sm:items-center gap-6"
          >
            <div className="w-16 h-16 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
              <GraduationCap className="w-8 h-8 text-primary" />
            </div>
            <div>
              <span className="text-primary text-sm font-semibold uppercase tracking-wider">
                Education
              </span>
              <h3 className="font-display text-xl font-semibold text-foreground mt-1">
                Bachelor of Science in Software Engineering
              </h3>
              <p className="text-muted-foreground mt-2">
                Comprehensive program covering software development, algorithms, data structures, 
                and modern development practices.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Education;
