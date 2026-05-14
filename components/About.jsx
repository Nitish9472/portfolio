"use client";
import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Cpu, GraduationCap, MapPin } from 'lucide-react';

export default function About() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  const skills = ['JavaScript', 'Next.js', 'React', 'Tailwind CSS', 'Python', 'C++', 'Machine Learning'];

  return (
    <section id="about" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="mb-16"
      >
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-2 tracking-tight">About Me</h2>
        <div className="w-12 h-1 bg-white rounded-full"></div>
      </motion.div>
      
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="grid grid-cols-1 md:grid-cols-3 gap-6"
      >
        {/* Main Bio Box */}
        <motion.div variants={itemVariants} className="md:col-span-2 glass-panel p-8 rounded-3xl relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-20 transition-opacity">
            <Cpu size={120} />
          </div>
          <h3 className="text-2xl font-bold text-white mb-4">Engineering the Future</h3>
          <p className="text-slate-400 text-lg leading-relaxed mb-6 relative z-10">
            I am Nitish Kumar, an aspiring software engineer obsessed with building robust systems and elegant user interfaces. I bridge the gap between complex backend logic and pixel-perfect frontends.
          </p>
          <p className="text-slate-400 text-lg leading-relaxed relative z-10">
            My journey is driven by a relentless curiosity for artificial intelligence, web architecture, and creating digital products that leave a lasting impact.
          </p>
        </motion.div>

        {/* Education Box */}
        <motion.div variants={itemVariants} className="glass-panel p-8 rounded-3xl flex flex-col justify-between">
          <div>
            <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center mb-6">
              <GraduationCap className="text-slate-300" size={24} />
            </div>
            <h4 className="text-xl font-bold text-white mb-2">B.Tech in CSE</h4>
            <p className="text-slate-400">Purnea College of Engineering</p>
          </div>
          <div className="mt-8 pt-6 border-t border-white/10 flex items-center gap-2 text-sm font-medium text-slate-500">
            <MapPin size={16} />
            <span>Purnea, Bihar</span>
          </div>
        </motion.div>

        {/* Skills Box */}
        <motion.div variants={itemVariants} className="md:col-span-3 glass-panel p-8 rounded-3xl">
          <div className="flex items-center gap-3 mb-6">
            <Code2 className="text-slate-300" size={24} />
            <h4 className="text-xl font-bold text-white">Technical Arsenal</h4>
          </div>
          <div className="flex flex-wrap gap-3">
            {skills.map((skill, i) => (
              <motion.span 
                key={skill}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 * i }}
                className="px-4 py-2 bg-black/40 text-slate-300 rounded-full text-sm font-medium border border-white/5 hover:border-white/20 hover:text-white transition-colors cursor-default"
              >
                {skill}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
