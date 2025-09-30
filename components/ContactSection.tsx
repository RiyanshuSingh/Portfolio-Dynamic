import React, { useState } from 'react';
import SectionWrapper from './shared/SectionWrapper';
import { GithubIcon, LinkedinIcon, TwitterIcon } from '../constants';
import { motion } from 'framer-motion';

const ContactSection: React.FC = () => {
    const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setStatus('sending');
        // Simulate API call
        setTimeout(() => {
            setStatus('sent');
            setTimeout(() => setStatus('idle'), 3000);
        }, 1500);
    };

    return (
        <SectionWrapper id="contact">
            <div className="text-center mb-16">
                <h2 className="text-3xl sm:text-4xl font-bold mb-4">Get In Touch</h2>
                <p className="text-lg text-slate-400 dark:text-slate-400 light:text-slate-600">I'm currently available for freelance work and new opportunities.</p>
            </div>

            <div className="max-w-2xl mx-auto">
                <motion.form
                    onSubmit={handleSubmit}
                    className="space-y-6 bg-slate-800/50 dark:bg-slate-800/50 light:bg-white/80 p-8 rounded-lg shadow-xl"
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.6 }}
                >
                    <div className="relative group">
                        <input type="text" id="name" required className="w-full px-4 py-3 bg-transparent border-b-2 border-slate-600 focus:border-indigo-500 outline-none transition-colors peer" />
                        <label htmlFor="name" className="absolute left-4 top-3 text-slate-400 transition-all duration-300 transform peer-focus:-translate-y-6 peer-focus:text-indigo-400 peer-focus:text-sm peer-valid:-translate-y-6 peer-valid:text-indigo-400 peer-valid:text-sm">Name</label>
                    </div>
                     <div className="relative group">
                        <input type="email" id="email" required className="w-full px-4 py-3 bg-transparent border-b-2 border-slate-600 focus:border-indigo-500 outline-none transition-colors peer" />
                        <label htmlFor="email" className="absolute left-4 top-3 text-slate-400 transition-all duration-300 transform peer-focus:-translate-y-6 peer-focus:text-indigo-400 peer-focus:text-sm peer-valid:-translate-y-6 peer-valid:text-indigo-400 peer-valid:text-sm">Email</label>
                    </div>
                     <div className="relative group">
                        <textarea id="message" rows={4} required className="w-full px-4 py-3 bg-transparent border-b-2 border-slate-600 focus:border-indigo-500 outline-none transition-colors peer resize-none"></textarea>
                        <label htmlFor="message" className="absolute left-4 top-3 text-slate-400 transition-all duration-300 transform peer-focus:-translate-y-6 peer-focus:text-indigo-400 peer-focus:text-sm peer-valid:-translate-y-6 peer-valid:text-indigo-400 peer-valid:text-sm">Message</label>
                    </div>
                    <div className="text-center">
                        <button
                            type="submit"
                            disabled={status === 'sending'}
                            className="px-8 py-3 w-48 text-lg font-bold text-white bg-indigo-600 rounded-lg shadow-lg relative overflow-hidden group transition-all duration-300 disabled:bg-indigo-400"
                            data-hoverable
                        >
                            {status === 'idle' && 'Send Message'}
                            {status === 'sending' && 'Sending...'}
                            {status === 'sent' && '✔ Sent!'}
                        </button>
                    </div>
                </motion.form>
                
                <div className="mt-12 flex justify-center space-x-8">
                   <motion.a href="#" whileHover={{ y: -5, scale: 1.1 }} transition={{ type: 'spring', stiffness: 300 }} className="text-slate-400 hover:text-indigo-400"><GithubIcon className="w-8 h-8" /></motion.a>
                   <motion.a href="#" whileHover={{ y: -5, scale: 1.1 }} transition={{ type: 'spring', stiffness: 300 }} className="text-slate-400 hover:text-indigo-400"><LinkedinIcon className="w-8 h-8" /></motion.a>
                   <motion.a href="#" whileHover={{ y: -5, scale: 1.1 }} transition={{ type: 'spring', stiffness: 300 }} className="text-slate-400 hover:text-indigo-400"><TwitterIcon className="w-8 h-8" /></motion.a>
                </div>
            </div>
        </SectionWrapper>
    );
};

export default ContactSection;