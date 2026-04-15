import React from 'react';
import { personalInfo } from '../data/portfolioData';
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp';
import { animateScroll as scroll } from 'react-scroll';

const Footer = () => {
  const scrollToTop = () => {
    scroll.scrollToTop();
  };

  return (
    <footer className="bg-white dark:bg-slate-900 py-8 border-t border-slate-200 dark:border-slate-800 relative">
      {/* Back to top button */}
      <div className="absolute -top-6 left-1/2 transform -translate-x-1/2">
        <button 
          onClick={scrollToTop}
          className="w-12 h-12 bg-primary-500 hover:bg-primary-600 text-white rounded-full flex items-center justify-center shadow-lg transition-colors duration-300 transform hover:-translate-y-1"
          aria-label="Back to top"
        >
          <KeyboardArrowUpIcon />
        </button>
      </div>

      <div className="container mx-auto px-4 mt-8 flex flex-col md:flex-row items-center justify-between">
        <p className="text-slate-500 dark:text-slate-400 text-sm mb-4 md:mb-0">
          &copy; {new Date().getFullYear()} {personalInfo.name}. All rights reserved.
        </p>
        
        <div className="flex bg-clip-text text-transparent bg-gradient-to-r from-primary-500 to-indigo-600 font-medium">
          Built with React & Tailwind
        </div>
      </div>
    </footer>
  );
};

export default Footer;
