import React from 'react';
import { useTypewriter } from '../hooks/useTypewriter';
import { PERSONAL_INFO } from '../constants';
import SectionWrapper from './shared/SectionWrapper';
import { motion } from 'framer-motion';

const FloatingShape = ({ className, delay }: { className: string, delay: number }) => (
    <motion.div 
        className={className}
        initial={{ y: 0, scale: 0.5, opacity: 0 }}
        animate={{ y: [0, -20, 0], opacity: [0, 0.5, 0] }}
        transition={{ duration: Math.random() * 5 + 5, repeat: Infinity, delay, ease: 'easeInOut' }}
    />
);

const HeroSection: React.FC = () => {
  const typedText = useTypewriter(PERSONAL_INFO.roles, 150, 100);

  return (
    <SectionWrapper id="home" className="min-h-[calc(100vh-80px)] flex items-center justify-center text-center relative overflow-hidden">
        {/* Floating Shapes */}
        <FloatingShape className="absolute top-1/4 left-1/4 w-16 h-16 bg-indigo-500/20 rounded-full" delay={0.2} />
        <FloatingShape className="absolute top-1/2 right-1/4 w-24 h-24 bg-purple-500/20 rounded-xl transform rotate-45" delay={1.5} />
        <FloatingShape className="absolute bottom-1/4 left-1/3 w-12 h-12 bg-teal-500/20 rounded-lg" delay={2.8} />

      <div className="z-10">
        <motion.h1 
            className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-cyan-400 pb-2"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
        >
          {PERSONAL_INFO.name}
        </motion.h1>
        <motion.h2 
            className="text-2xl sm:text-3xl md:text-4xl font-semibold text-slate-300 dark:text-slate-300 light:text-slate-700 mt-4 h-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
        >
          I'm a <span className="text-indigo-400">{typedText}</span>
          <span className="animate-ping">|</span>
        </motion.h2>
        <motion.p 
            className="mt-6 max-w-2xl mx-auto text-lg text-slate-400 dark:text-slate-400 light:text-slate-600"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
        >
          Crafting digital experiences with code and creativity. Welcome to my corner of the web.
        </motion.p>
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
        >
          <motion.a
            href="#contact"
            className="mt-10 inline-block px-8 py-4 text-lg font-bold text-white bg-indigo-600 rounded-lg shadow-lg relative overflow-hidden group"
            whileHover="hover"
            data-hoverable
          >
            <span className="relative z-10">Hire Me</span>
            <motion.div 
                className="absolute inset-0 bg-white"
                variants={{
                    initial: { scaleY: 0 },
                    hover: { scaleY: 1, originY: 'bottom' }
                }}
                transition={{ duration: 0.3, ease: 'easeOut' }}
            />
             <motion.span 
                className="absolute inset-0 z-20"
                variants={{
                    initial: { color: '#FFF' },
                    hover: { color: '#4F46E5' }
                }}
                transition={{ duration: 0.3, ease: 'easeOut' }}
             >
                <span className="absolute inset-0 flex items-center justify-center">Hire Me</span>
            </motion.span>
          </motion.a>
        </motion.div>
      </div>
    </SectionWrapper>
  );
};

export default HeroSection;