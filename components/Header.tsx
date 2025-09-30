import React, { useState, useEffect } from 'react';
import { SunIcon, MoonIcon } from '../constants';
import { motion, AnimatePresence } from 'framer-motion';

interface HeaderProps {
  theme: 'dark' | 'light';
  toggleTheme: () => void;
}

const Header: React.FC<HeaderProps> = ({ theme, toggleTheme }) => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  
  const navLinks = ["about", "skills", "projects", "contact"];

  const scrollToSection = (id: string) => {
    const section = document.getElementById(id);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className={`sticky top-0 z-50 transition-all duration-300 ${isScrolled ? 'py-3 shadow-lg bg-slate-900/80 dark:bg-slate-900/80 light:bg-white/80 backdrop-blur-sm' : 'py-5'}`}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
        <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
        >
          <a href="#" className="text-2xl font-bold text-indigo-500 dark:text-indigo-400 light:text-indigo-600 tracking-wider">AD</a>
        </motion.div>
        
        <nav className="hidden md:flex items-center space-x-8">
          {navLinks.map((link, i) => (
             <motion.a
                key={link}
                href={`#${link}`}
                onClick={(e) => { e.preventDefault(); scrollToSection(link); }}
                className="capitalize text-slate-300 dark:text-slate-300 light:text-slate-600 hover:text-indigo-400 dark:hover:text-indigo-400 light:hover:text-indigo-600 transition-colors"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 * i }}
             >
              {link}
            </motion.a>
          ))}
        </nav>

        <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
        >
            <button onClick={toggleTheme} className="p-2 rounded-full bg-slate-800 dark:bg-slate-800 light:bg-gray-200" data-hoverable>
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={theme}
                  initial={{ y: -20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: 20, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  {theme === 'dark' ? <SunIcon className="w-6 h-6 text-yellow-400" /> : <MoonIcon className="w-6 h-6 text-indigo-600" />}
                </motion.div>
              </AnimatePresence>
            </button>
        </motion.div>
      </div>
    </header>
  );
};

export default Header;