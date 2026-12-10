

import React, { useRef } from "react";
import { motion, useScroll, useTransform, useSpring, useMotionValue } from "framer-motion";
import { HiOutlineAcademicCap, HiOutlineMapPin, HiCheckBadge, HiOutlineCodeBracket } from "react-icons/hi2";

const About = () => {
  const containerRef = useRef(null);
  const cardRef = useRef(null);
  
  const { scrollYProgress } = useScroll({ 
    target: containerRef, 
    offset: ["start end", "end start"] 
  });
  
  const mvX = useMotionValue(0);
  const mvY = useMotionValue(0);
  const rotateX = useSpring(useTransform(mvY, [-0.5, 0.5], [8, -8]), { stiffness: 100, damping: 25 });
  const rotateY = useSpring(useTransform(mvX, [-0.5, 0.5], [-8, 8]), { stiffness: 100, damping: 25 });

  const handleMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    mvX.set((e.clientX - rect.left) / rect.width - 0.5);
    mvY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  return (
    <section 
      id="about" 
      ref={containerRef} 
      className="relative scroll-mt-24 bg-[#03050a] min-h-screen flex items-center py-20 overflow-hidden isolate"
    >
      {/* Subtle Atmosphere */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(37,99,235,0.02),transparent_70%)] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-12 lg:gap-20 items-center">
          
          {/* LEFT CONTENT: Balanced Editorial Typography */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }} 
            whileInView={{ opacity: 1, y: 0 }} 
            viewport={{ once: true }}
            className="text-left"
          >
            {/* Minimal Badge */}
            <div className="flex items-center gap-3 mb-6 justify-start">
              <div className="w-1.5 h-1.5 rounded-full bg-blue-500" />
              <span className="text-blue-500/80 font-bold uppercase tracking-[0.4em] text-[10px]">
                About Me
              </span>
            </div>

            {/* Scaled-down Headline */}
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-black text-white leading-tight tracking-tighter mb-8">
              Building with <br />
              <span className="text-slate-500 italic font-medium">Passion & Purpose.</span>
            </h2>

            {/* Refined Body Text */}
            <div className="space-y-5 max-w-lg text-slate-400 text-sm md:text-base leading-relaxed">
              <p>
                I am <span className="text-white font-semibold">Mounika Pedalenka</span>. 
                A software engineer focused on architecting digital systems where 
                complex logic meets minimalist design.
              </p>
              <p>
                Specializing in the <span className="text-blue-400">MERN stack</span>, 
                I treat every line of code as a commitment to scalability and 
                technical precision.
              </p>

              {/* Minimal Stats */}
              <div className="grid grid-cols-2 gap-6 pt-8 border-t border-white/5 mt-8">
                <div>
                  <p className="text-[9px] font-bold text-slate-500 uppercase tracking-widest mb-1">Main Stack</p>
                  <p className="text-white font-black text-xl italic tracking-tighter">MERN</p>
                </div>
                <div>
                  <p className="text-[9px] font-bold text-slate-500 uppercase tracking-widest mb-1">Experience</p>
                  <p className="text-white font-black text-xl italic tracking-tighter">0.8 Years</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* RIGHT CONTENT: Compact 3D Card */}
          <div className="relative flex justify-center items-center">
            <motion.div 
              ref={cardRef} 
              style={{ rotateX, rotateY, transformStyle: "preserve-3d" }} 
              onMouseMove={handleMove} 
              onMouseLeave={() => {mvX.set(0); mvY.set(0)}} 
              className="relative w-full bg-white/[0.02] border border-white/10 backdrop-blur-3xl rounded-[2rem] p-1 shadow-2xl group overflow-hidden"
            >
              {/* Refractive Light Border */}
              <div className="absolute inset-0 p-[1.5px] rounded-[2rem] overflow-hidden">
                <motion.div 
                  animate={{ rotate: 360 }} 
                  transition={{ duration: 15, repeat: Infinity, ease: "linear" }} 
                  className="absolute inset-[-100%] bg-[conic-gradient(from_0deg,transparent,rgba(255,255,255,0.1),transparent,rgba(59,130,246,0.2),transparent)]" 
                />
                <div className="absolute inset-0 bg-[#03050a] rounded-[2rem]" />
              </div>

              {/* Card Content - Compact Spacing */}
              <div className="relative z-10 h-full w-full p-8 flex flex-col" style={{ transform: "translateZ(40px)" }}>
                
                {/* Header */}
                <div className="flex justify-between items-start mb-10">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="text-white font-bold text-lg tracking-tight">Mounika P.</h3>
                      <HiCheckBadge className="text-blue-500" size={18} />
                    </div>
                    <div className="flex items-center gap-1.5 text-slate-500 text-[9px] font-bold uppercase tracking-widest">
                      <HiOutlineMapPin size={12} />
                      <span>India</span>
                    </div>
                  </div>
                  <div className="w-10 h-10 rounded-xl bg-blue-600/10 border border-blue-500/20 flex items-center justify-center text-blue-500">
                    <HiOutlineCodeBracket size={20} />
                  </div>
                </div>

                {/* Focus List */}
               
{/* Technical Expertise */}
<div className="mb-8 space-y-5">
  <p className="text-[9px] font-black text-blue-500 uppercase tracking-[0.2em]">
    Technical_Expertise
  </p>

  <HUDRow label="Frontend" value="React.js & Tailwind CSS" />
  <HUDRow label="Backend" value="Node.js & Express.js" />
  <HUDRow label="Database" value="MongoDB & SQL" />
  <HUDRow label="Languages" value="Java, JavaScript & Python" />
  <HUDRow label="Tools" value="Git, GitHub & VS Code" />
</div>

{/* Education Card */}
<div className="mt-auto bg-white/[0.03] border border-white/5 rounded-xl p-4 flex items-center gap-3">
  <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white">
    <HiOutlineAcademicCap size={18} />
  </div>
  <div>
    <p className="text-[8px] font-bold text-slate-500 uppercase tracking-widest">
      Education
    </p>
    <p className="text-white font-bold text-[11px] tracking-tight">
      B.Tech – Computer Science
    </p>
  </div>
</div>

              </div>

              {/* Texture */}
              <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

const HUDRow = ({ label, value }) => (
  <div className="flex flex-col group/row">
    <span className="text-[8px] font-bold text-slate-500 uppercase tracking-widest mb-1">
      {label}
    </span>
    <div className="text-xs text-slate-200 font-medium tracking-tight border-l border-white/10 pl-3 group-hover/row:border-blue-500 transition-colors">
      {value}
    </div>
  </div>
);

export default About;