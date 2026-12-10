// import React, { useState } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";
// import { HiOutlineCodeBracket, HiOutlineCpuChip } from "react-icons/hi2";

// const CATEGORIES = ["All", "Web Development", "Machine Learning"];

// const PROJECTS = [
//   {
//     id: 1,
//     category: "Machine Learning",
//     title: "AI Neural-Summarizer",
//     version: "v2.1.0",
//     description: "NLP platform that distills technical docs into concise insights using OpenAI API.",
//     tech: ["Python", "React", "OpenAI"],
//     link: "#",
//     github: "#",
//     image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=800",
//   },
//   {
//     id: 2,
//     category: "Web Development",
//     title: "Eco-Stream Logistics",
//     version: "v1.4.2",
//     description: "Supply chain monitoring system with real-time predictive analytics.",
//     tech: ["Next.js", "PostgreSQL", "D3.js"],
//     link: "#",
//     github: "#",
//     image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=800",
//   },
//   {
//     id: 3,
//     category: "Web Development",
//     title: "Hiring Portal Elite",
//     version: "v3.0.1",
//     description: "Full MERN stack portal with JWT auth and automated resume parsing.",
//     tech: ["MongoDB", "Express", "React"],
//     link: "#",
//     github: "#",
//     image: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&q=80&w=800",
//   },
//   {
//     id: 4,
//     category: "Machine Learning",
//     title: "Sentiment Engine",
//     version: "v1.0.5",
//     description: "Real-time twitter sentiment analysis using Scikit-learn and Flask.",
//     tech: ["Python", "Flask", "ML"],
//     link: "#",
//     github: "#",
//     image: "https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?auto=format&fit=crop&q=80&w=800",
//   },
//   {
//     id: 5,
//     category: "Web Development",
//     title: "Smart Todo Engine",
//     version: "v1.0.0",
//     description: "Task management system with PWA capabilities and localized storage.",
//     tech: ["React", "Framer Motion", "PWA"],
//     link: "#",
//     github: "#",
//     image: "https://images.unsplash.com/photo-1540350394557-8d14678e7f91?auto=format&fit=crop&q=80&w=800",
//   }
// ];

// const Projects = () => {
//   const [activeTab, setActiveTab] = useState("All");

//   const filteredProjects = activeTab === "All" 
//     ? PROJECTS 
//     : PROJECTS.filter(p => p.category === activeTab);

//   return (
//     <section id="projects" className="relative py-24 bg-[#03050a] overflow-hidden">
//       {/* Atmosphere */}
//       <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(37,99,235,0.03),transparent_70%)] pointer-events-none" />

//       <div className="max-w-7xl mx-auto px-6 relative z-10">
        
//         {/* Header */}
//         <div className="text-center mb-16">
//           <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} className="text-blue-500 font-black uppercase tracking-[0.4em] text-[10px] mb-4">
//             03 . Portfolio Archive
//           </motion.p>
//           <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} className="text-4xl md:text-6xl font-black text-white tracking-tighter mb-10">
//             Selected <span className="text-slate-700 italic">Work.</span>
//           </motion.h2>

//           {/* CATEGORY FILTER PILLS */}
//           <div className="flex flex-wrap justify-center gap-3 mb-12">
//             {CATEGORIES.map((cat) => (
//               <button
//                 key={cat}
//                 onClick={() => setActiveTab(cat)}
//                 className={`relative px-6 py-2 rounded-full text-[10px] font-black uppercase tracking-widest transition-all duration-300 border ${
//                   activeTab === cat 
//                     ? "bg-white text-black border-white" 
//                     : "bg-white/5 text-slate-500 border-white/10 hover:border-white/30"
//                 }`}
//               >
//                 {cat}
//                 {activeTab === cat && (
//                   <motion.div layoutId="activeTab" className="absolute inset-0 bg-white rounded-full -z-10" />
//                 )}
//               </button>
//             ))}
//           </div>
//         </div>

//         {/* PROJECTS GRID - Denser (3 columns) */}
//         <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//           <AnimatePresence mode="popLayout">
//             {filteredProjects.map((project) => (
//               <ProjectCard key={project.id} project={project} />
//             ))}
//           </AnimatePresence>
//         </motion.div>
//       </div>
//     </section>
//   );
// };

// const ProjectCard = ({ project }) => {
//   return (
//     <motion.div
//       layout
//       initial={{ opacity: 0, scale: 0.9 }}
//       animate={{ opacity: 1, scale: 1 }}
//       exit={{ opacity: 0, scale: 0.9 }}
//       transition={{ duration: 0.4 }}
//       className="group relative flex flex-col bg-white/[0.02] border border-white/5 rounded-3xl overflow-hidden hover:bg-white/[0.04] transition-all duration-500 shadow-xl"
//     >
//       {/* Image Area - Smaller Aspect Ratio */}
//       <div className="relative aspect-[16/11] w-full overflow-hidden border-b border-white/5">
//         <img 
//           src={project.image} 
//           alt={project.title}
//           className="w-full h-full object-cover grayscale-[40%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
//         />
//         <div className="absolute inset-0 bg-gradient-to-t from-[#03050a] via-transparent to-transparent opacity-80" />
        
//         {/* Overlay Actions */}
//         <div className="absolute inset-0 flex items-center justify-center gap-3 opacity-0 group-hover:opacity-100 backdrop-blur-[2px] bg-black/40 transition-all duration-500">
//            <a href={project.github} className="p-3 bg-white/10 rounded-full text-white border border-white/20 hover:bg-white hover:text-black transition-all">
//              <FaGithub size={16} />
//            </a>
//            <a href={project.link} className="p-3 bg-blue-600 rounded-full text-white hover:bg-blue-500 transition-all">
//              <FaExternalLinkAlt size={14} />
//            </a>
//         </div>

//         {/* Version Tag */}
//         <div className="absolute top-4 left-4 px-3 py-1 bg-[#03050a]/80 backdrop-blur-md border border-white/10 rounded-full">
//            <span className="text-[8px] font-mono text-blue-400 font-black">{project.version}</span>
//         </div>
//       </div>

//       {/* Content Area - Compact Padding */}
//       <div className="p-6">
//         <div className="flex items-center gap-2 mb-3">
//           <span className="text-[8px] font-black text-blue-500 uppercase tracking-widest px-2 py-0.5 bg-blue-500/10 rounded-md">
//             {project.category}
//           </span>
//         </div>
        
//         <h3 className="text-lg font-bold text-white mb-2 tracking-tight group-hover:text-blue-400 transition-colors">
//           {project.title}
//         </h3>

//         <p className="text-slate-500 text-xs leading-relaxed mb-6 line-clamp-2">
//           {project.description}
//         </p>

//         <div className="flex flex-wrap gap-2">
//           {project.tech.map(t => (
//             <span key={t} className="text-[9px] font-bold text-slate-400 font-mono">
//               #{t}
//             </span>
//           ))}
//         </div>
//       </div>
//     </motion.div>
//   );
// };

// export default Projects;

import React, { useState, useRef } from "react";
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from "framer-motion";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";
import { HiOutlineCodeBracket, HiOutlineArrowRight } from "react-icons/hi2";

const CATEGORIES = ["All", "Web Development", "Machine Learning"];

const PROJECTS = [
  { id: 1, category: "Machine Learning", title: "AI Neural-Summarizer", version: "v2.1.0", description: "NLP platform that distills technical docs into concise insights.", tech: ["Python", "React", "OpenAI"], link: "#", github: "#", image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=800" },
  { id: 2, category: "Web Development", title: "Eco-Stream Logistics", version: "v1.4.2", description: "Supply chain monitoring system with real-time analytics.", tech: ["Next.js", "PostgreSQL", "D3.js"], link: "#", github: "#", image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=800" },
  { id: 3, category: "Web Development", title: "Hiring Portal Elite", version: "v3.0.1", description: "Full MERN stack portal with JWT and automated parsing.", tech: ["MongoDB", "Express", "React"], link: "#", github: "#", image: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&q=80&w=800" },
  { id: 4, category: "Machine Learning", title: "Sentiment Engine", version: "v1.0.5", description: "Real-time analysis using Scikit-learn and Flask.", tech: ["Python", "Flask", "ML"], link: "#", github: "#", image: "https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?auto=format&fit=crop&q=80&w=800" },
  { id: 5, category: "Web Development", title: "Smart Todo Engine", version: "v1.0.0", description: "Task management system with PWA capabilities.", tech: ["React", "Motion", "PWA"], link: "#", github: "#", image: "https://images.unsplash.com/photo-1540350394557-8d14678e7f91?auto=format&fit=crop&q=80&w=800" }
];

const Projects = () => {
  const [activeTab, setActiveTab] = useState("All");
  const filteredProjects = activeTab === "All" ? PROJECTS : PROJECTS.filter(p => p.category === activeTab);

  return (
    <section id="projects" className="relative py-20 bg-[#03050a] overflow-hidden isolate scroll-mt-24">
      {/* Background Aura */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(37,99,235,0.02),transparent_70%)] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        
        {/* Header Section: Scaled down for better fit */}
        <div className="flex flex-col items-start mb-12 text-left">
          <motion.div 
            initial={{ opacity: 0, x: -10 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-3 mb-6 justify-start"
          >
            <div className="w-1.5 h-1.5 rounded-full bg-blue-500 shadow-[0_0_15px_#3b82f6]" />
            <span className="text-blue-500 font-bold uppercase tracking-[0.4em] text-[10px]">
             Projects
            </span>
          </motion.div>

          <h2 className="text-3xl md:text-5xl lg:text-6xl font-black text-white tracking-tighter mb-10">
            Creative <span className="text-slate-700 italic font-medium">Deployments.</span>
          </h2>

          {/* Filter System: Compact Left-Aligned Pill */}
          <div className="flex p-1 bg-white/[0.03] border border-white/5 rounded-2xl backdrop-blur-xl">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveTab(cat)}
                className={`relative px-4 md:px-6 py-2 rounded-xl text-[9px] font-black uppercase tracking-widest transition-colors duration-300 ${
                  activeTab === cat ? "text-black" : "text-slate-500 hover:text-white"
                }`}
              >
                <span className="relative z-10">{cat}</span>
                {activeTab === cat && (
                  <motion.div 
                    layoutId="active-pill" 
                    className="absolute inset-0 bg-white rounded-xl shadow-lg" 
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Project Grid: Optimized Gaps */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

const ProjectCard = ({ project }) => {
  const cardRef = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [8, -8]), { stiffness: 400, damping: 30 });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-8, 8]), { stiffness: 400, damping: 30 });

  const handleMouseMove = (e) => {
    const rect = cardRef.current.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  return (
    <motion.div
      layout
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => {x.set(0); y.set(0)}}
      initial={{ opacity: 0, scale: 0.95, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      className="group relative flex flex-col bg-white/[0.01] border border-white/5 rounded-[2rem] overflow-hidden hover:bg-white/[0.03] transition-colors duration-500 shadow-xl"
    >
      {/* Image Area - Tighter Aspect Ratio (16/11) to save vertical space */}
      <div className="relative aspect-[16/11] overflow-hidden" style={{ transform: "translateZ(20px)" }}>
        <img 
          src={project.image} 
          alt={project.title}
          className="w-full h-full object-cover grayscale-[100%] group-hover:grayscale-0 scale-105 group-hover:scale-100 transition-all duration-1000"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#03050a] via-transparent to-transparent opacity-90" />
        
        {/* Buttons Overlay */}
        <div className="absolute inset-0 flex items-center justify-center gap-3 opacity-0 group-hover:opacity-100 backdrop-blur-[2px] transition-all duration-500 translate-y-4 group-hover:translate-y-0">
           <motion.a whileTap={{ scale: 0.9 }} href={project.github} className="w-10 h-10 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center text-white border border-white/20 hover:bg-white hover:text-black transition-all">
             <FaGithub size={16} />
           </motion.a>
           <motion.a whileTap={{ scale: 0.9 }} href={project.link} className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white shadow-xl shadow-blue-500/20">
             <FaExternalLinkAlt size={12} />
           </motion.a>
        </div>
      </div>

      {/* Content Area - Compact Padding & Micro-Typography */}
      <div className="p-6 flex-1 flex flex-col" style={{ transform: "translateZ(40px)" }}>
        <div className="flex justify-between items-start mb-4">
           <div className="px-2 py-0.5 bg-blue-500/10 border border-blue-500/20 rounded-md">
             <span className="text-[7px] font-black text-blue-400 uppercase tracking-widest">{project.category}</span>
           </div>
           <span className="text-[9px] font-mono text-slate-500">{project.version}</span>
        </div>
        
        <h3 className="text-lg font-bold text-white mb-2 tracking-tight group-hover:text-blue-400 transition-colors leading-tight">
          {project.title}
        </h3>
        
        <p className="text-slate-500 text-xs leading-relaxed mb-6 line-clamp-2">
          {project.description}
        </p>

        <div className="mt-auto flex items-center justify-between pt-4 border-t border-white/5">
           <div className="flex gap-3">
              {project.tech.map(t => (
                <span key={t} className="text-[8px] font-black text-slate-600 uppercase tracking-widest">#{t}</span>
              ))}
           </div>
           <HiOutlineArrowRight size={14} className="text-slate-800 group-hover:text-blue-500 group-hover:translate-x-1 transition-all" />
        </div>
      </div>
    </motion.div>
  );
};

export default Projects;