import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Education from './components/Education';
import Services from './components/Services';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';
import RocketCursor from './components/RocketCursor';

export default function App() {
  return (
    <div className="min-h-screen bg-[#1f242d] text-white selection:bg-[#0ef] selection:text-[#1f242d]">
      <RocketCursor />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Education />
        <Services />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}