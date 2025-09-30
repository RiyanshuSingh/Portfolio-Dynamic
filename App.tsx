
import React, { useState, useEffect } from 'react';

import Header from './components/Header';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import SkillsSection from './components/SkillsSection';
import ProjectsSection from './components/ProjectsSection';
import AchievementsSection from './components/AchievementsSection';
import TestimonialsSection from './components/TestimonialsSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import CustomCursor from './components/CustomCursor';

const App: React.FC = () => {
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
      document.body.classList.add('bg-slate-900', 'text-slate-300');
      document.body.classList.remove('bg-gray-100', 'text-gray-800');
    } else {
      document.documentElement.classList.remove('dark');
      document.body.classList.remove('bg-slate-900', 'text-slate-300');
      document.body.classList.add('bg-gray-100', 'text-gray-800');
    }
  }, [theme]);

  useEffect(() => {
    console.log(
      `%cHello, curious developer! 🕵️‍♂️\n%cGlad you're checking out my portfolio's code. Hope you like what you see! Feel free to reach out.`,
      "color: #4f46e5; font-size: 1.5rem; font-weight: bold;",
      "font-size: 1rem;"
    );
  }, []);

  const toggleTheme = () => {
    setTheme(prevTheme => (prevTheme === 'dark' ? 'light' : 'dark'));
  };

  return (
    <>
      <CustomCursor />
      <div className="relative overflow-x-hidden">
        <div className="absolute top-0 left-0 w-full h-full -z-10">
            <div className="absolute top-0 left-0 w-full h-screen bg-gradient-to-br from-indigo-900 via-slate-900 to-slate-900 dark:from-indigo-900 dark:via-slate-900 dark:to-slate-900 light:from-indigo-200 light:via-gray-100 light:to-gray-100 animate-gradient-wave" />
        </div>
        
        <Header theme={theme} toggleTheme={toggleTheme} />
        <main className="container mx-auto px-4 sm:px-6 lg:px-8">
          <HeroSection />
          <AboutSection />
          <SkillsSection />
          <ProjectsSection />
          <AchievementsSection />
          <TestimonialsSection />
          <ContactSection />
        </main>
        <Footer />
      </div>
    </>
  );
};

export default App;
