
import React from 'react';
import { GithubIcon, LinkedinIcon, TwitterIcon } from '../constants';

const Footer: React.FC = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-slate-900/50 dark:bg-slate-900/50 light:bg-gray-200 py-8">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center text-slate-400 dark:text-slate-400 light:text-slate-600">
                <div className="flex justify-center space-x-6 mb-4">
                     <a href="#" className="hover:text-indigo-400 transition-colors"><GithubIcon className="w-6 h-6" /></a>
                     <a href="#" className="hover:text-indigo-400 transition-colors"><LinkedinIcon className="w-6 h-6" /></a>
                     <a href="#" className="hover:text-indigo-400 transition-colors"><TwitterIcon className="w-6 h-6" /></a>
                </div>
                <p>&copy; {currentYear} Alex Doe. All Rights Reserved.</p>
                <p className="text-sm mt-2">Built with React, Tailwind CSS, and a lot of ☕.</p>
            </div>
        </footer>
    );
};

export default Footer;
