import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section id="hero" className="relative h-screen w-full flex flex-col items-center justify-center overflow-hidden bg-[#FAFAF9] snap-start">
      {/* Background Abstract Elements */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="absolute w-[600px] h-[600px] rounded-full bg-gradient-to-br from-red-100 to-transparent blur-3xl opacity-60 -top-20 -left-20"
      />
      <motion.div 
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.5, delay: 0.3, ease: "easeOut" }}
        className="absolute w-[500px] h-[500px] rounded-full bg-gradient-to-tl from-green-100 to-transparent blur-3xl opacity-60 bottom-0 right-0"
      />

      <div className="z-10 text-center px-6 max-w-4xl">
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          <span className="inline-block py-1 px-3 rounded-full bg-red-50 text-red-700 text-sm font-semibold tracking-wide mb-6 border border-red-100">
            Curriculum & Teaching Theory
          </span>
        </motion.div>

        <motion.h1 
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="text-5xl md:text-7xl font-bold text-[#1C1917] mb-6 leading-tight tracking-tight"
        >
          课程与教学论<br />
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-red-600 to-red-800">
            “苹果树”
          </span> 主题学习
        </motion.h1>

        <motion.p 
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="text-xl md:text-2xl text-stone-600 font-light max-w-2xl mx-auto leading-relaxed"
        >
          知识生长与传承的具象化演绎<br/>
          沉浸式探索教育思想的演变脉络
        </motion.p>
      </div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-2 text-stone-400"
      >
        <span className="text-sm font-light tracking-widest uppercase">Scroll to Explore</span>
        <ArrowDown className="w-5 h-5 animate-bounce" />
      </motion.div>
    </section>
  );
};

export default Hero;