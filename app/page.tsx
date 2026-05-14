import React from "react";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import About from "../components/About";
import Experience from "../components/Experience";
import Projects from "../components/Projects";
import Contact from "../components/Contact";

export default function Home() {
  return (
    <main className="min-h-screen selection:bg-white/20 selection:text-white">
      <Navbar />
      <Hero />
      <div className="space-y-12 pb-12">
        <About />
        <Experience />
        <Projects />
        <Contact />
      </div>
    </main>
  );
}
