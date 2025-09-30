import React, { useState, useEffect, useRef } from 'react';
import SectionWrapper from './shared/SectionWrapper';
import { ACHIEVEMENTS } from '../constants';
import { useOnScreen } from '../hooks/useOnScreen';
import { motion } from 'framer-motion';

const AnimatedCounter = ({ end, duration = 2 }: { end: number, duration?: number }) => {
    const [count, setCount] = useState(0);
    const [ref, isVisible] = useOnScreen({ threshold: 0.5 });
    const hasAnimated = useRef(false);

    useEffect(() => {
        if (isVisible && !hasAnimated.current) {
            hasAnimated.current = true;
            let start = 0;
            const stepTime = Math.abs(Math.floor(duration * 1000 / end));
            const timer = setInterval(() => {
                start += 1;
                setCount(start);
                if (start === end) {
                    clearInterval(timer);
                }
            }, stepTime);
            return () => clearInterval(timer);
        }
    }, [isVisible, end, duration]);

    return <span ref={ref as React.RefObject<HTMLSpanElement>}>{count}</span>;
};

const AchievementsSection: React.FC = () => {
    const [currentIndex, setCurrentIndex] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentIndex(prevIndex => (prevIndex + 1) % ACHIEVEMENTS.length);
        }, 3000);
        return () => clearInterval(timer);
    }, []);

    return (
        <SectionWrapper id="achievements">
            <div className="text-center mb-16">
                <h2 className="text-3xl sm:text-4xl font-bold mb-4">Achievements & Certifications</h2>
                <p className="text-lg text-slate-400 dark:text-slate-400 light:text-slate-600">Milestones and recognitions in my career</p>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center mb-20">
                <div className="bg-slate-800/50 dark:bg-slate-800/50 light:bg-white p-6 rounded-lg shadow-lg">
                    <h3 className="text-4xl font-bold text-indigo-400"><AnimatedCounter end={3} />+</h3>
                    <p className="text-slate-400 dark:text-slate-400 light:text-slate-600">Years of Experience</p>
                </div>
                <div className="bg-slate-800/50 dark:bg-slate-800/50 light:bg-white p-6 rounded-lg shadow-lg">
                    <h3 className="text-4xl font-bold text-indigo-400"><AnimatedCounter end={15} />+</h3>
                    <p className="text-slate-400 dark:text-slate-400 light:text-slate-600">Projects Completed</p>
                </div>
                <div className="bg-slate-800/50 dark:bg-slate-800/50 light:bg-white p-6 rounded-lg shadow-lg">
                    <h3 className="text-4xl font-bold text-indigo-400"><AnimatedCounter end={4} /></h3>
                    <p className="text-slate-400 dark:text-slate-400 light:text-slate-600">Certifications</p>
                </div>
                 <div className="bg-slate-800/50 dark:bg-slate-800/50 light:bg-white p-6 rounded-lg shadow-lg">
                    <h3 className="text-4xl font-bold text-indigo-400"><AnimatedCounter end={99} />%</h3>
                    <p className="text-slate-400 dark:text-slate-400 light:text-slate-600">Client Satisfaction</p>
                </div>
            </div>

            <div className="relative w-full max-w-3xl mx-auto h-80 overflow-hidden">
                {ACHIEVEMENTS.map((cert, index) => (
                     <motion.div
                        key={cert.id}
                        className="absolute w-full h-full"
                        initial={{ x: '100%', opacity: 0 }}
                        animate={{
                            x: `${(index - currentIndex) * 100}%`,
                            opacity: index === currentIndex ? 1 : 0.3,
                            scale: index === currentIndex ? 1 : 0.8,
                            zIndex: ACHIEVEMENTS.length - Math.abs(index-currentIndex),
                        }}
                        transition={{ type: 'spring', stiffness: 200, damping: 25 }}
                    >
                       <img src={cert.imageUrl} alt={cert.title} className="w-full h-full object-cover rounded-lg shadow-2xl" />
                       <div className="absolute inset-0 bg-black/50 flex flex-col justify-end p-6 rounded-lg">
                           <h3 className="text-white text-2xl font-bold">{cert.title}</h3>
                           <p className="text-indigo-300">{cert.issuer}</p>
                       </div>
                   </motion.div>
                ))}
            </div>
             <div className="flex justify-center mt-6 space-x-2">
                {ACHIEVEMENTS.map((_, index) => (
                    <button key={index} onClick={() => setCurrentIndex(index)} className={`w-3 h-3 rounded-full transition-all ${currentIndex === index ? 'bg-indigo-500 scale-125' : 'bg-slate-600'}`}></button>
                ))}
            </div>

        </SectionWrapper>
    );
};

export default AchievementsSection;