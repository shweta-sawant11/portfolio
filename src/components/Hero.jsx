import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-scroll';
import { personalInfo } from '../data/portfolioData';
import FileDownloadOutlinedIcon from '@mui/icons-material/FileDownloadOutlined';
import ArrowRightAltIcon from '@mui/icons-material/ArrowRightAlt';

const Hero = () => {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center pt-20 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-1/4 left-10 w-72 h-72 bg-primary-500/20 rounded-full blur-3xl -z-10 mix-blend-multiply dark:mix-blend-lighten animate-blob"></div>
      <div className="absolute top-1/3 right-10 w-72 h-72 bg-indigo-500/20 rounded-full blur-3xl -z-10 mix-blend-multiply dark:mix-blend-lighten animate-blob animation-delay-2000"></div>

      <div className="container mx-auto px-4 md:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-12">
          
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="flex-1 text-center md:text-left"
          >
            <h2 className="text-xl md:text-2xl font-medium text-slate-600 dark:text-slate-400 mb-4">
              Hello there, I'm
            </h2>
            <h1 className="text-5xl md:text-7xl font-bold mb-6 text-slate-900 dark:text-white">
              <span className="block overflow-hidden whitespace-nowrap border-r-4 border-primary-500 pr-2 animate-typing max-w-fit mx-auto md:mx-0">
                {personalInfo.name}
              </span>
            </h1>
            <h3 className="text-2xl md:text-4xl font-semibold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-primary-500 to-indigo-500">
              {personalInfo.title}
            </h3>
            <p className="text-lg text-slate-600 dark:text-slate-300 mb-8 max-w-2xl mx-auto md:mx-0 leading-relaxed">
              I build modern, responsive, and pixel-perfect web experiences focusing on clean code and exceptional user interfaces.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center md:justify-start space-y-4 sm:space-y-0 sm:space-x-6">
              <Link to="projects" smooth={true} duration={500}>
                <button className="px-8 py-3.5 bg-primary-600 hover:bg-primary-700 text-white rounded-full font-medium transition-all duration-300 transform hover:-translate-y-1 hover:shadow-lg hover:shadow-primary-500/30 flex items-center gap-2">
                  View Projects <ArrowRightAltIcon />
                </button>
              </Link>
              <a href="#" className="px-8 py-3.5 bg-white dark:bg-slate-800 text-slate-800 dark:text-white border border-slate-200 dark:border-slate-700 rounded-full font-medium transition-all duration-300 hover:bg-slate-50 dark:hover:bg-slate-700 flex items-center gap-2">
                Download Resume <FileDownloadOutlinedIcon fontSize="small"/>
              </a>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex-1 flex justify-center w-full max-w-md hidden lg:flex"
          >
            {/* Optional abstract 3D element or illustration here, since we don't have an image, let's build a nice abstract code window */}
            <div className="relative w-full aspect-square rounded-2xl glass-card p-6 rotate-3 hover:rotate-0 transition-transform duration-500 flex flex-col justify-center">
                <div className="flex gap-2 mb-4">
                  <div className="w-3 h-3 rounded-full bg-red-400"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                  <div className="w-3 h-3 rounded-full bg-green-400"></div>
                </div>
                <pre className="text-sm font-mono text-slate-700 dark:text-slate-300 overflow-hidden">
                  <code>
                    <span className="text-pink-500">const</span> developer = {'{'}
                    <br/>
                    &nbsp;&nbsp;name: <span className="text-green-500">'{personalInfo.name}'</span>,
                    <br/>
                    &nbsp;&nbsp;skills: [<span className="text-green-500">'React'</span>, <span className="text-green-500">'Tailwind'</span>, <span className="text-green-500">'MUI'</span>],
                    <br/>
                    &nbsp;&nbsp;passion: <span className="text-green-500">'UI/UX'</span>,
                    <br/>
                    &nbsp;&nbsp;isAwesome: <span className="text-purple-500">true</span>
                    <br/>
                    {'}'};
                  </code>
                </pre>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
