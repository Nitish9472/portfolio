"use client";
import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';

const GithubIcon = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
  </svg>
);

export default function Projects() {
  const projects = [
    {
      id: 1,
      title: "Deep Fake Image Detection",
      description: "An advanced machine learning architecture focused on identifying manipulated visual content. Built using modern computer vision techniques (CNNs) to analyze and detect deep fakes with high accuracy.",
      tags: ["Python", "TensorFlow", "Computer Vision", "React"],
      link: "#",
      github: "#"
    },
    {
      id: 2,
      title: "System Monitor CLI",
      description: "A high-performance command-line tool written in C++ for monitoring system resources in real-time with zero overhead. Features custom memory allocators for speed.",
      tags: ["C++", "Systems", "CLI"],
      link: "#",
      github: "#"
    }
  ];

  return (
    <section id="projects" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="mb-16 flex flex-col md:flex-row md:items-end justify-between gap-4"
      >
        <div>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-2 tracking-tight">Selected Work</h2>
          <div className="w-12 h-1 bg-white rounded-full"></div>
        </div>
        <a href="#" className="text-sm font-medium text-slate-400 hover:text-white flex items-center gap-2 transition-colors">
          View All Archive <ExternalLink size={16} />
        </a>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {projects.map((project, index) => (
          <motion.div 
            key={project.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: index * 0.2 }}
            className="group relative"
          >
            <div className="absolute -inset-0.5 bg-gradient-to-r from-white/0 via-white/10 to-white/0 rounded-3xl blur opacity-0 group-hover:opacity-100 transition duration-1000 group-hover:duration-200"></div>
            
            <div className="relative glass-panel rounded-3xl h-full flex flex-col overflow-hidden border border-white/10 group-hover:border-white/20 transition-colors duration-500">
              
              <div className="h-48 w-full bg-[#0a0a0a] relative overflow-hidden flex items-center justify-center border-b border-white/5">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:12px_12px] opacity-20 group-hover:opacity-50 transition-opacity duration-500"></div>
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] to-transparent"></div>
                <h3 className="text-slate-800 text-6xl font-black tracking-tighter mix-blend-overlay group-hover:scale-110 transition-transform duration-700 ease-out">0{project.id}</h3>
              </div>
              
              <div className="p-8 flex flex-col flex-grow">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-2xl font-bold text-white group-hover:text-slate-300 transition-colors duration-300">
                    {project.title}
                  </h3>
                  <div className="flex gap-3 text-slate-400">
                    <a href={project.github} className="hover:text-white transition-colors"><GithubIcon size={20} /></a>
                    <a href={project.link} className="hover:text-white transition-colors"><ExternalLink size={20} /></a>
                  </div>
                </div>
                
                <p className="text-slate-400 mb-8 leading-relaxed flex-grow">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2 mt-auto">
                  {project.tags.map((tag) => (
                    <span key={tag} className="px-3 py-1 bg-black/50 text-slate-300 rounded-md text-xs font-medium font-mono border border-white/5">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
