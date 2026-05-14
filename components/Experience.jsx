"use client";
import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase } from 'lucide-react';

export default function Experience() {
  const experiences = [
    {
      id: 1,
      role: "Intern",
      company: "Invigo Infotech",
      duration: "Recent",
      description: "Architected and developed dynamic web applications. Collaborated closely with senior engineers to implement modern frontend architectures and optimize performance bottlenecks."
    },
    {
      id: 2,
      role: "Software Engineering Trainee",
      company: "Internshala",
      duration: "Past",
      description: "Completed rigorous structured training in full-stack web development. Engineered several capstone projects focusing on scalable backend design and responsive UI components."
    }
  ];

  return (
    <section id="experience" className="py-24 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="mb-16"
      >
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-2 tracking-tight">Experience</h2>
        <div className="w-12 h-1 bg-white rounded-full"></div>
      </motion.div>

      <div className="relative border-l border-white/10 ml-4 md:ml-0 md:pl-8 space-y-12">
        {experiences.map((exp, index) => (
          <motion.div 
            key={exp.id} 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: index * 0.2 }}
            className="relative pl-8 md:pl-0"
          >
            {/* Node */}
            <div className="absolute -left-[41px] md:-left-[41px] top-1 w-6 h-6 rounded-full bg-[#050505] border-2 border-white flex items-center justify-center">
              <div className="w-2 h-2 rounded-full bg-white"></div>
            </div>

            <div className="glass-panel p-8 rounded-2xl group hover:border-white/20 transition-colors duration-300">
              <div className="flex flex-col md:flex-row md:items-center justify-between mb-4 gap-2">
                <div>
                  <h3 className="text-xl font-bold text-white group-hover:text-slate-200 transition-colors">{exp.role}</h3>
                  <div className="flex items-center gap-2 mt-1 text-slate-400">
                    <Briefcase size={16} />
                    <span className="font-medium text-slate-300">{exp.company}</span>
                  </div>
                </div>
                <span className="inline-block px-3 py-1 bg-white/5 border border-white/10 text-slate-300 rounded-full text-xs font-semibold uppercase tracking-wider w-max">
                  {exp.duration}
                </span>
              </div>
              <p className="text-slate-400 leading-relaxed">
                {exp.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
