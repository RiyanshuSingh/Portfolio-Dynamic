import React, { useState } from 'react';
import SectionWrapper from './shared/SectionWrapper';
import { PROJECTS, PROJECT_CATEGORIES } from '../constants';
import { useTilt } from '../hooks/useTilt';
import type { ProjectCategory } from '../types';
import { motion, AnimatePresence } from 'framer-motion';

const ProjectCard = ({ project }: { project: typeof PROJECTS[0] }) => {
    const tiltRef = useTilt();
    return (
        <motion.div
            ref={tiltRef}
            layout
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.4 }}
            className="rounded-lg overflow-hidden bg-slate-800/50 dark:bg-slate-800/50 light:bg-white shadow-xl group relative"
            style={{ transformStyle: 'preserve-3d' }}
        >
            <div className="relative">
                <img src={project.imageUrl} alt={project.title} className="w-full h-56 object-cover" />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/70 transition-all duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
                     <img src={project.previewUrl} alt={`${project.title} preview`} className="w-full h-full object-contain" />
                </div>
            </div>
            <div className="p-6">
                <h3 className="text-xl font-bold mb-2 text-slate-100 dark:text-slate-100 light:text-slate-800">{project.title}</h3>
                <p className="text-slate-400 dark:text-slate-400 light:text-slate-600 mb-4 text-sm">{project.description}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.map(tag => (
                        <span key={tag} className="text-xs font-semibold bg-indigo-500/20 text-indigo-300 px-2 py-1 rounded-full">{tag}</span>
                    ))}
                </div>
                <div className="flex justify-end space-x-4 mt-4">
                    {project.repoUrl && <a href={project.repoUrl} target="_blank" rel="noopener noreferrer" className="text-indigo-400 hover:text-indigo-300 transition" data-hoverable>Repo</a>}
                    {project.liveUrl && <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="text-indigo-400 hover:text-indigo-300 transition" data-hoverable>Live</a>}
                </div>
            </div>
        </motion.div>
    );
};

const ProjectsSection: React.FC = () => {
    const [activeFilter, setActiveFilter] = useState<ProjectCategory>('All');
    
    const filteredProjects = activeFilter === 'All'
        ? PROJECTS
        : PROJECTS.filter(p => p.category === activeFilter);
    
    return (
        <SectionWrapper id="projects">
            <div className="text-center mb-16">
                <h2 className="text-3xl sm:text-4xl font-bold mb-4">My Projects</h2>
                <p className="text-lg text-slate-400 dark:text-slate-400 light:text-slate-600">A selection of my recent work</p>
            </div>
            
            <div className="flex justify-center flex-wrap gap-4 mb-12">
                {PROJECT_CATEGORIES.map(category => (
                    <button
                        key={category}
                        onClick={() => setActiveFilter(category)}
                        className={`px-6 py-2 rounded-full font-semibold transition-all duration-300 ${activeFilter === category ? 'bg-indigo-600 text-white shadow-md' : 'bg-slate-800 dark:bg-slate-800 light:bg-gray-200 text-slate-300 dark:text-slate-300 light:text-slate-700'}`}
                        data-hoverable
                    >
                        {category}
                    </button>
                ))}
            </div>

            <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                <AnimatePresence>
                    {filteredProjects.map(project => (
                        <ProjectCard key={project.id} project={project} />
                    ))}
                </AnimatePresence>
            </motion.div>

        </SectionWrapper>
    );
};

export default ProjectsSection;