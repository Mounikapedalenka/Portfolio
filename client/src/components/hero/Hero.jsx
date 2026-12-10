

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HiOutlineChatAlt2, HiOutlineArrowRight } from "react-icons/hi";
import profileImg from "../../assets/profile.jpeg"; 

const roles = [
  "Software Engineer",
  "MERN Stack Developer",
  "Full Stack Developer",
  "Problem Solver"
];

function Hero() {
  const [index, setIndex] = useState(0);
  const bioText = "I build modern, scalable, and high-performance web applications using React.js, Node.js, Express.js, and MongoDB. Passionate about creating clean UI, secure APIs, and exceptional user experiences.";

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prevIndex) => (prevIndex + 1) % roles.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="hero" className="relative min-h-screen flex items-center bg-[#0B0F1A] overflow-hidden pt-28 lg:pt-10">
      
      {/* Background Visuals */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[-5%] left-[-5%] w-[60%] h-[60%] bg-blue-600/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-5%] right-[-5%] w-[60%] h-[60%] bg-cyan-500/10 rounded-full blur-[120px]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-12 w-full flex flex-col lg:flex-row items-center justify-center gap-12 lg:gap-32 z-10">
        
        {/* RIGHT CONTENT (Profile Image) */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="relative flex justify-center items-center order-1 lg:order-2"
        >
          <div className="absolute w-56 h-56 md:w-96 md:h-96 bg-blue-500/20 rounded-full blur-[80px] animate-pulse" />

          <div className="relative w-56 h-56 md:w-80 md:h-80 rounded-full flex items-center justify-center">
            {/* Spinning Ring */}
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0 rounded-full p-[2px] bg-gradient-to-tr from-transparent via-blue-400 to-cyan-300 shadow-[0_0_20px_rgba(34,211,238,0.4)]"
            />
            {/* Inner Glow */}
            <div className="absolute inset-0 rounded-full border border-blue-500/30 shadow-[0_0_40px_rgba(37,99,235,0.2)]" />

            <div className="absolute inset-[4px] rounded-full bg-[#0B0F1A] overflow-hidden border border-white/5">
               <motion.img 
                 src={profileImg}
                 alt="Mounika"
                 className="w-full h-full object-cover scale-105"
               />
               <div className="absolute inset-0 rounded-full shadow-[inset_0_0_50px_rgba(0,0,0,0.8)]" />
            </div>
          </div>
        </motion.div>

        {/* LEFT CONTENT (Text) */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="order-2 lg:order-1 text-center lg:text-left"
        >
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-white leading-tight tracking-tighter">
            Mounika <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">Pedalenka</span>
          </h1>

          <div className="mt-4 h-10 flex items-center justify-center lg:justify-start">
             <AnimatePresence mode="wait">
                <motion.span
                  key={roles[index]}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  className="text-xl md:text-2xl font-bold text-slate-400 tracking-wide"
                >
                  {roles[index]}
                </motion.span>
             </AnimatePresence>
          </div>

          {/* Subtext - Hidden on Mobile */}
          <p className="hidden lg:block mt-6 text-slate-400 text-base md:text-lg leading-relaxed max-w-xl font-medium mx-auto lg:mx-0">
            {bioText}
          </p>

          <div className="mt-10 flex flex-wrap justify-center lg:justify-start gap-4 md:gap-5">
            <motion.a
              href="#projects"
              className="group flex items-center gap-3 px-6 md:px-8 py-3.5 md:py-4 bg-blue-600 text-white rounded-full font-bold transition-all shadow-[0_10px_30px_-10px_rgba(37,99,235,0.5)] text-sm md:text-base"
            >
              <span className="uppercase tracking-widest text-[10px] md:text-xs">View Projects</span>
              <HiOutlineArrowRight className="group-hover:translate-x-1 transition-transform" />
            </motion.a>

            <motion.a
              href="#contact"
              className="group flex items-center gap-3 px-6 md:px-8 py-3.5 md:py-4 bg-transparent border border-slate-700 text-white rounded-full font-bold transition-all text-sm md:text-base hover:border-blue-500"
            >
              <HiOutlineChatAlt2 className="text-blue-500" />
              <span className="uppercase tracking-widest text-[10px] md:text-xs">Contact Me</span>
            </motion.a>
          </div>
        </motion.div>

      </div>

    {/* Scroll Indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        {/* Scroll Text - Hidden on Mobile */}
        <span className="hidden lg:block text-slate-500 text-[8px] uppercase tracking-[0.5em] font-black">
          Scroll
        </span>
        {/* Scroll Line - Hidden on Mobile */}
        <div className="hidden lg:block w-[1px] h-10 bg-gradient-to-b from-blue-600 to-transparent" />
      </div>

    </section>
  );
}

export default Hero;