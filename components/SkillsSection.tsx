import React from 'react';
import SectionWrapper from './shared/SectionWrapper';
import FlipCard from './shared/FlipCard';
import { SKILLS, SKILLS_DATA_CHART } from '../constants';
import { motion } from 'framer-motion';
import { ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, Tooltip } from 'recharts';

const SkillBar = ({ skill }: { skill: typeof SKILLS[0] }) => {
    return (
        <div className="mb-4">
            <div className="flex justify-between mb-1">
                <span className="text-base font-medium text-slate-300 dark:text-slate-300 light:text-slate-700">{skill.name}</span>
                <span className="text-sm font-medium text-indigo-400 dark:text-indigo-400 light:text-indigo-600">{skill.level}%</span>
            </div>
            <div className="w-full bg-slate-700 dark:bg-slate-700 light:bg-gray-200 rounded-full h-2.5">
                <motion.div
                    className="bg-gradient-to-r from-indigo-500 to-cyan-500 h-2.5 rounded-full"
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true, amount: 0.8 }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                />
            </div>
        </div>
    );
};


const SkillsSection: React.FC = () => {
    return (
        <SectionWrapper id="skills">
            <div className="text-center mb-16">
                <h2 className="text-3xl sm:text-4xl font-bold mb-4">Skills & Proficiencies</h2>
                <p className="text-lg text-slate-400 dark:text-slate-400 light:text-slate-600">Technologies I'm proficient with</p>
            </div>
            <div className="grid lg:grid-cols-2 gap-16 items-center">
                <div>
                    {SKILLS.slice(0, 3).map((skill) => (
                        <SkillBar key={skill.name} skill={skill} />
                    ))}
                </div>
                <div>
                     {SKILLS.slice(3, 6).map((skill) => (
                        <SkillBar key={skill.name} skill={skill} />
                    ))}
                </div>
            </div>
            
            <div className="mt-20 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
                 {SKILLS.map((skill, index) => (
                     <motion.div
                        key={skill.name}
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.5 }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                    >
                         <FlipCard
                            frontContent={<h3 className="text-lg font-bold text-center text-slate-200 dark:text-slate-200 light:text-slate-800">{skill.name}</h3>}
                            backContent={
                                <div className="text-center">
                                    <h4 className="font-bold mb-2">Tools:</h4>
                                    <ul className="text-sm">
                                        {skill.tools.map(tool => <li key={tool}>{tool}</li>)}
                                    </ul>
                                </div>
                            }
                        />
                    </motion.div>
                 ))}
            </div>

            <motion.div 
                className="mt-20 h-96 w-full"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 1 }}
            >
                <ResponsiveContainer width="100%" height="100%">
                    <RadarChart cx="50%" cy="50%" outerRadius="80%" data={SKILLS_DATA_CHART}>
                        <PolarGrid stroke="rgba(255, 255, 255, 0.2)" />
                        <PolarAngleAxis dataKey="subject" tick={{ fill: document.documentElement.classList.contains('dark') ? '#cbd5e1' : '#475569' }} />
                        <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                        <Radar name="Proficiency" dataKey="A" stroke="#818cf8" fill="#4f46e5" fillOpacity={0.6} />
                        <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155' }} labelStyle={{ color: '#cbd5e1' }}/>
                    </RadarChart>
                </ResponsiveContainer>
            </motion.div>

        </SectionWrapper>
    );
};

export default SkillsSection;