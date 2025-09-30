import React from 'react';
import SectionWrapper from './shared/SectionWrapper';
import { PERSONAL_INFO, EXPERIENCES, EDUCATIONS } from '../constants';
import { motion } from 'framer-motion';

const TimelineItem = ({ item, isLast }: { item: any, isLast: boolean }) => (
    <div className="flex">
        <div className="flex flex-col items-center mr-4">
            <div>
                <div className="flex items-center justify-center w-10 h-10 border-2 border-indigo-500 rounded-full">
                    <div className="w-4 h-4 bg-indigo-500 rounded-full animate-pulse"></div>
                </div>
            </div>
            {!isLast && <div className="w-px h-full bg-indigo-400/30"></div>}
        </div>
        <div className="pb-8">
            <p className="mb-2 text-xl font-bold text-slate-100 dark:text-slate-100 light:text-slate-800">{item.role || item.degree}</p>
            <p className="text-indigo-400 dark:text-indigo-400 light:text-indigo-600 mb-2">{item.company || item.institution}</p>
            <p className="text-sm text-slate-400 dark:text-slate-400 light:text-slate-500 mb-3">{item.period}</p>
            {Array.isArray(item.description) ? (
                <ul className="list-disc list-inside text-slate-400 dark:text-slate-400 light:text-slate-600 space-y-1">
                    {item.description.map((desc: string, i: number) => <li key={i}>{desc}</li>)}
                </ul>
            ) : (
                <p className="text-slate-400 dark:text-slate-400 light:text-slate-600">{item.description}</p>
            )}
        </div>
    </div>
);


const AboutSection: React.FC = () => {
    return (
        <SectionWrapper id="about">
            <div className="text-center mb-16">
                <h2 className="text-3xl sm:text-4xl font-bold mb-4">About Me</h2>
                <p className="text-lg text-slate-400 dark:text-slate-400 light:text-slate-600">A little bit about my journey</p>
            </div>
            <div className="grid md:grid-cols-3 gap-12 items-center">
                <motion.div 
                    className="md:col-span-1 flex justify-center"
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{ duration: 0.6 }}
                >
                    <div className="relative w-64 h-64 rounded-full overflow-hidden shadow-2xl group">
                        <img src={PERSONAL_INFO.profilePic} alt={PERSONAL_INFO.name} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 ease-in-out transform group-hover:scale-110" />
                        <div className="absolute inset-0 bg-indigo-500/30 group-hover:opacity-0 transition-opacity duration-500"></div>
                    </div>
                </motion.div>
                <motion.div 
                    className="md:col-span-2 text-lg text-slate-400 dark:text-slate-400 light:text-slate-600 text-center md:text-left"
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                >
                    <p>{PERSONAL_INFO.about}</p>
                </motion.div>
            </div>

            <div className="mt-20 grid md:grid-cols-2 gap-16">
                 <div>
                    <h3 className="text-2xl font-bold mb-8 text-center md:text-left">Work Experience</h3>
                    <div className="relative">
                        {EXPERIENCES.map((item, index) => (
                           <motion.div
                                key={index}
                                initial={{ opacity: 0, x: -50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true, amount: 0.5 }}
                                transition={{ duration: 0.5, delay: index * 0.2 }}
                           >
                                <TimelineItem item={item} isLast={index === EXPERIENCES.length - 1} />
                           </motion.div>
                        ))}
                    </div>
                </div>
                 <div>
                    <h3 className="text-2xl font-bold mb-8 text-center md:text-left">Education</h3>
                     <div className="relative">
                        {EDUCATIONS.map((item, index) => (
                           <motion.div
                                key={index}
                                initial={{ opacity: 0, x: 50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true, amount: 0.5 }}
                                transition={{ duration: 0.5, delay: index * 0.2 }}
                            >
                                <TimelineItem item={item} isLast={index === EDUCATIONS.length - 1} />
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </SectionWrapper>
    );
};

export default AboutSection;