"use client";
import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Download } from 'lucide-react';

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
  };

  return (
    <section className="min-h-screen flex items-center justify-center pt-32 pb-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Subtle ambient glow instead of bright blobs */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-white/[0.02] rounded-full filter blur-[100px] pointer-events-none"></div>
      
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="max-w-5xl mx-auto z-10 w-full flex flex-col items-center text-center"
      >
        <motion.div variants={itemVariants} className="mb-8 relative group cursor-pointer">
          <div className="absolute inset-0 rounded-full bg-white/10 group-hover:bg-white/20 transition-colors duration-500 blur-xl"></div>
          <div className="w-24 h-24 md:w-32 md:h-32 rounded-full p-1 bg-gradient-to-b from-white/20 to-transparent relative z-10">
            <img 
              src="/nitish%20photo.PNG" 
              alt="Nitish Kumar" 
              className="w-full h-full object-cover rounded-full filter grayscale hover:grayscale-0 transition-all duration-700"
            />
          </div>
        </motion.div>

        <motion.div variants={itemVariants} className="mb-6 inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/5 backdrop-blur-md">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
          <span className="text-xs font-medium tracking-wide text-slate-300 uppercase">Available for new opportunities</span>
        </motion.div>

        <motion.h1 variants={itemVariants} className="text-5xl md:text-7xl lg:text-8xl font-bold text-white tracking-tighter mb-6 leading-tight">
          Software Engineer <br/>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-slate-400 to-slate-600">
            & Visionary Builder
          </span>
        </motion.h1>

        <motion.p variants={itemVariants} className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto mb-12 font-light leading-relaxed">
          I craft highly polished, scalable digital experiences. Specializing in modern web technologies and artificial intelligence at Purnea College of Engineering.
        </motion.p>

        <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <a href="#projects" className="group flex items-center gap-2 px-8 py-4 rounded-full bg-white text-black font-semibold hover:bg-slate-200 transition-all duration-300 transform hover:scale-[1.02]">
            Explore Work
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </a>
          <a href="/Nitish%20Resume.pdf" target="_blank" rel="noopener noreferrer" className="group flex items-center gap-2 px-8 py-4 rounded-full bg-transparent text-white font-semibold border border-white/20 hover:bg-white/5 transition-all duration-300">
            <Download size={18} className="text-slate-400 group-hover:text-white transition-colors" />
            Download CV
          </a>
        </motion.div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-slate-500"
      >
        <span className="text-xs tracking-widest uppercase">Scroll</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-slate-500 to-transparent"></div>
      </motion.div>
    </section>
  );
}
