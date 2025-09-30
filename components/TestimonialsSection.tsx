import React, { useState, useEffect } from 'react';
import SectionWrapper from './shared/SectionWrapper';
import { TESTIMONIALS } from '../constants';
import { motion, AnimatePresence } from 'framer-motion';

const TestimonialsSection: React.FC = () => {
    const [currentIndex, setCurrentIndex] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentIndex(prev => (prev + 1) % TESTIMONIALS.length);
        }, 5000);
        return () => clearInterval(timer);
    }, []);

    const currentTestimonial = TESTIMONIALS[currentIndex];

    return (
        <SectionWrapper id="testimonials">
            <div className="text-center mb-16">
                <h2 className="text-3xl sm:text-4xl font-bold mb-4">What Others Say</h2>
                <p className="text-lg text-slate-400 dark:text-slate-400 light:text-slate-600">Feedback from people I've worked with</p>
            </div>
            
            <div className="relative max-w-3xl mx-auto min-h-[300px] flex items-center justify-center">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={currentIndex}
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -30 }}
                        transition={{ duration: 0.5 }}
                        className="w-full"
                    >
                        <div className="bg-slate-800/50 dark:bg-slate-800/50 light:bg-white p-8 rounded-lg shadow-xl text-center relative">
                            <motion.div 
                                className="absolute -top-6 left-1/2 -translate-x-1/2 text-8xl text-indigo-600/30"
                                initial={{ scale: 0, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1, transition: { delay: 0.2, duration: 0.4 }}}
                            >
                                “
                            </motion.div>
                            <img src={currentTestimonial.avatarUrl} alt={currentTestimonial.name} className="w-24 h-24 rounded-full mx-auto mb-4 border-4 border-indigo-500" />
                            <p className="text-lg italic text-slate-300 dark:text-slate-300 light:text-slate-600 mb-6">"{currentTestimonial.quote}"</p>
                            <h4 className="font-bold text-xl text-slate-100 dark:text-slate-100 light:text-slate-800">{currentTestimonial.name}</h4>
                            <p className="text-indigo-400 dark:text-indigo-400 light:text-indigo-600">{currentTestimonial.title}, {currentTestimonial.company}</p>
                        </div>
                    </motion.div>
                </AnimatePresence>
            </div>
             <div className="flex justify-center mt-8 space-x-2">
                {TESTIMONIALS.map((_, index) => (
                    <button 
                        key={index} 
                        onClick={() => setCurrentIndex(index)} 
                        className={`w-3 h-3 rounded-full transition-all ${currentIndex === index ? 'bg-indigo-500 scale-125' : 'bg-slate-600'}`}
                        data-hoverable
                    ></button>
                ))}
            </div>

        </SectionWrapper>
    );
};

export default TestimonialsSection;