import React from 'react';
import Hero from './components/Hero';
import SectionLayout from './components/SectionLayout';
import Navbar from './components/Navbar';
import { SECTIONS } from './constants';

function App() {
  return (
    <div className="bg-[#FAFAF9] text-stone-900 selection:bg-red-100 selection:text-red-900 h-screen overflow-y-scroll snap-y snap-mandatory scroll-smooth">
      <Navbar />
      <Hero />
      <main className="flex flex-col gap-0">
        {SECTIONS.map((section) => (
          <SectionLayout key={section.id} data={section} />
        ))}
      </main>
      
      <footer className="py-12 text-center text-stone-400 text-sm bg-stone-900 snap-start">
        <p>© 2024 课程与教学论主题学习. All rights reserved.</p>
        <p className="mt-2 text-xs opacity-50">Designed with Academic Rigor & Visual Elegance</p>
      </footer>
    </div>
  );
}

export default App;