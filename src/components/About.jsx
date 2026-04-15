import React from 'react';
import { motion } from 'framer-motion';
import { personalInfo } from '../data/portfolioData';

const About = () => {
  return (
    <section id="about" className="py-20 bg-slate-50 dark:bg-slate-900/50">
      <div className="container mx-auto px-4 md:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">About <span className="text-primary-500">Me</span></h2>
          <div className="w-20 h-1 bg-primary-500 mx-auto rounded-full"></div>
        </motion.div>

        <div className="flex flex-col md:flex-row items-center gap-12">
          {/* Decorative image/avatar setup */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8 }}
            className="w-full md:w-1/3 flex justify-center"
          >
            <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full border-4 border-white dark:border-slate-800 shadow-xl overflow-hidden glass-card p-2 group">
              <div className="w-full h-full rounded-full bg-gradient-to-br from-primary-400 to-indigo-600 flex items-center justify-center text-8xl text-white font-bold group-hover:scale-105 transition-transform duration-500">
                {personalInfo.name.charAt(0)}
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8 }}
            className="w-full md:w-2/3"
          >
            <h3 className="text-2xl font-bold mb-4">Professional Resume</h3>
            <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed mb-6">
              {personalInfo.about}
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-8">
              <div className="p-6 rounded-2xl glass-card">
                <h4 className="text-4xl font-bold text-primary-500 mb-2">2+</h4>
                <p className="text-slate-700 dark:text-slate-200 font-medium">Years Experience</p>
              </div>
              <div className="p-6 rounded-2xl glass-card">
                <h4 className="text-4xl font-bold text-primary-500 mb-2">10+</h4>
                <p className="text-slate-700 dark:text-slate-200 font-medium">Projects Completed</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
