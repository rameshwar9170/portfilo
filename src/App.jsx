import { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { useTheme } from './hooks/useTheme';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Education from './components/Education';
import WorkProcess from './components/WorkProcess';
import Contact from './components/Contact';
import Footer from './components/Footer';
import BackToTop from './components/BackToTop';
import CommandPalette from './components/CommandPalette';

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [selectedProjectType, setSelectedProjectType] = useState('');

  const handlePaletteClose = (action) => {
    setPaletteOpen(action === 'open');
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen overflow-x-hidden bg-[#FAFAFA] text-zinc-900 dark:bg-[#07090E] dark:text-[#F4F4F5]">
        <Navbar
          theme={theme}
          toggleTheme={toggleTheme}
          onOpenPalette={() => setPaletteOpen(true)}
        />
        <main id="main-content">
          <Hero />
          <About />
          <Services onSelectService={(type) => setSelectedProjectType(type)} />
          <Projects />
          <Skills />
          <Experience />
          <Education />
          <WorkProcess />
          <Contact selectedProjectType={selectedProjectType} />
        </main>
        <Footer />
        <BackToTop />
        <CommandPalette
          isOpen={paletteOpen}
          onClose={handlePaletteClose}
          theme={theme}
          toggleTheme={toggleTheme}
        />
      </div>
    </MotionConfig>
  );
}
