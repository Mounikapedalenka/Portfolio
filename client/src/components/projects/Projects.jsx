
// import React, { useState, useRef } from "react";
// import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from "framer-motion";
// import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";
// import { HiOutlineCodeBracket, HiOutlineArrowRight } from "react-icons/hi2";

// const CATEGORIES = ["All", "Web Development", "Machine Learning"];

// const PROJECTS = [
//   { id: 1, category: "Machine Learning", title: "AI Neural-Summarizer", version: "v2.1.0", description: "NLP platform that distills technical docs into concise insights.", tech: ["Python", "React", "OpenAI"], link: "#", github: "#", image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=800" },
//   { id: 2, category: "Web Development", title: "Eco-Stream Logistics", version: "v1.4.2", description: "Supply chain monitoring system with real-time analytics.", tech: ["Next.js", "PostgreSQL", "D3.js"], link: "#", github: "#", image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=800" },
//   { id: 3, category: "Web Development", title: "Hiring Portal Elite", version: "v3.0.1", description: "Full MERN stack portal with JWT and automated parsing.", tech: ["MongoDB", "Express", "React"], link: "#", github: "#", image: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&q=80&w=800" },
//   { id: 4, category: "Machine Learning", title: "Sentiment Engine", version: "v1.0.5", description: "Real-time analysis using Scikit-learn and Flask.", tech: ["Python", "Flask", "ML"], link: "#", github: "#", image: "https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?auto=format&fit=crop&q=80&w=800" },
//   { id: 5, category: "Web Development", title: "Smart Todo Engine", version: "v1.0.0", description: "Task management system with PWA capabilities.", tech: ["React", "Motion", "PWA"], link: "#", github: "#", image: "https://images.unsplash.com/photo-1540350394557-8d14678e7f91?auto=format&fit=crop&q=80&w=800" }
// ];

// const Projects = () => {
//   const [activeTab, setActiveTab] = useState("All");
//   const filteredProjects = activeTab === "All" ? PROJECTS : PROJECTS.filter(p => p.category === activeTab);

//   return (
//     <section id="projects" className="relative py-20 bg-[#03050a] overflow-hidden isolate scroll-mt-24">
//       {/* Background Aura */}
//       <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(37,99,235,0.02),transparent_70%)] pointer-events-none" />

//       <div className="max-w-6xl mx-auto px-6 relative z-10">
        
//         {/* Header Section: Scaled down for better fit */}
//         <div className="flex flex-col items-start mb-12 text-left">
//           <motion.div 
//             initial={{ opacity: 0, x: -10 }}
//             whileInView={{ opacity: 1, x: 0 }}
//             viewport={{ once: true }}
//             className="flex items-center gap-3 mb-6 justify-start"
//           >
//             <div className="w-1.5 h-1.5 rounded-full bg-blue-500 shadow-[0_0_15px_#3b82f6]" />
//             <span className="text-blue-500 font-bold uppercase tracking-[0.4em] text-[10px]">
//              Projects
//             </span>
//           </motion.div>

//           <h2 className="text-3xl md:text-5xl lg:text-6xl font-black text-white tracking-tighter mb-10">
//             Creative <span className="text-slate-700 italic font-medium">Deployments.</span>
//           </h2>

//           {/* Filter System: Compact Left-Aligned Pill */}
//           <div className="flex p-1 bg-white/[0.03] border border-white/5 rounded-2xl backdrop-blur-xl">
//             {CATEGORIES.map((cat) => (
//               <button
//                 key={cat}
//                 onClick={() => setActiveTab(cat)}
//                 className={`relative px-4 md:px-6 py-2 rounded-xl text-[9px] font-black uppercase tracking-widest transition-colors duration-300 ${
//                   activeTab === cat ? "text-black" : "text-slate-500 hover:text-white"
//                 }`}
//               >
//                 <span className="relative z-10">{cat}</span>
//                 {activeTab === cat && (
//                   <motion.div 
//                     layoutId="active-pill" 
//                     className="absolute inset-0 bg-white rounded-xl shadow-lg" 
//                     transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
//                   />
//                 )}
//               </button>
//             ))}
//           </div>
//         </div>

//         {/* Project Grid: Optimized Gaps */}
//         <motion.div 
//           layout
//           className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
//         >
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
//   const cardRef = useRef(null);
//   const x = useMotionValue(0);
//   const y = useMotionValue(0);
//   const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [8, -8]), { stiffness: 400, damping: 30 });
//   const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-8, 8]), { stiffness: 400, damping: 30 });

//   const handleMouseMove = (e) => {
//     const rect = cardRef.current.getBoundingClientRect();
//     x.set((e.clientX - rect.left) / rect.width - 0.5);
//     y.set((e.clientY - rect.top) / rect.height - 0.5);
//   };

//   return (
//     <motion.div
//       layout
//       ref={cardRef}
//       onMouseMove={handleMouseMove}
//       onMouseLeave={() => {x.set(0); y.set(0)}}
//       initial={{ opacity: 0, scale: 0.95, y: 20 }}
//       animate={{ opacity: 1, scale: 1, y: 0 }}
//       exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
//       style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
//       className="group relative flex flex-col bg-white/[0.01] border border-white/5 rounded-[2rem] overflow-hidden hover:bg-white/[0.03] transition-colors duration-500 shadow-xl"
//     >
//       {/* Image Area - Tighter Aspect Ratio (16/11) to save vertical space */}
//       <div className="relative aspect-[16/11] overflow-hidden" style={{ transform: "translateZ(20px)" }}>
//         <img 
//           src={project.image} 
//           alt={project.title}
//           className="w-full h-full object-cover grayscale-[100%] group-hover:grayscale-0 scale-105 group-hover:scale-100 transition-all duration-1000"
//         />
//         <div className="absolute inset-0 bg-gradient-to-t from-[#03050a] via-transparent to-transparent opacity-90" />
        
//         {/* Buttons Overlay */}
//         <div className="absolute inset-0 flex items-center justify-center gap-3 opacity-0 group-hover:opacity-100 backdrop-blur-[2px] transition-all duration-500 translate-y-4 group-hover:translate-y-0">
//            <motion.a whileTap={{ scale: 0.9 }} href={project.github} className="w-10 h-10 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center text-white border border-white/20 hover:bg-white hover:text-black transition-all">
//              <FaGithub size={16} />
//            </motion.a>
//            <motion.a whileTap={{ scale: 0.9 }} href={project.link} className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white shadow-xl shadow-blue-500/20">
//              <FaExternalLinkAlt size={12} />
//            </motion.a>
//         </div>
//       </div>

//       {/* Content Area - Compact Padding & Micro-Typography */}
//       <div className="p-6 flex-1 flex flex-col" style={{ transform: "translateZ(40px)" }}>
//         <div className="flex justify-between items-start mb-4">
//            <div className="px-2 py-0.5 bg-blue-500/10 border border-blue-500/20 rounded-md">
//              <span className="text-[7px] font-black text-blue-400 uppercase tracking-widest">{project.category}</span>
//            </div>
//            <span className="text-[9px] font-mono text-slate-500">{project.version}</span>
//         </div>
        
//         <h3 className="text-lg font-bold text-white mb-2 tracking-tight group-hover:text-blue-400 transition-colors leading-tight">
//           {project.title}
//         </h3>
        
//         <p className="text-slate-500 text-xs leading-relaxed mb-6 line-clamp-2">
//           {project.description}
//         </p>

//         <div className="mt-auto flex items-center justify-between pt-4 border-t border-white/5">
//            <div className="flex gap-3">
//               {project.tech.map(t => (
//                 <span key={t} className="text-[8px] font-black text-slate-600 uppercase tracking-widest">#{t}</span>
//               ))}
//            </div>
//            <HiOutlineArrowRight size={14} className="text-slate-800 group-hover:text-blue-500 group-hover:translate-x-1 transition-all" />
//         </div>
//       </div>
//     </motion.div>
//   );
// };

// export default Projects;


import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaExternalLinkAlt } from "react-icons/fa";
import {
  HiOutlineArrowRight,
  HiOutlineCodeBracket,
} from "react-icons/hi2";
import ProjectCard from "./ProjectCard";

const CATEGORIES = [
  "All",
  "Web Development",
  "Machine Learning",
];

const PROJECTS = [
  {
    id: 1,
    category: "Web Development",
    title: "Mounika Pedalenka – Portfolio",
    description:
      "A modern personal portfolio website showcasing skills, projects, achievements, and professional experience.",
    tech: ["Portfolio", "Responsive", "Web Design"],
    link: "https://mounika-pedalenka.vercel.app/",
    image: "/images/mounika-portfolio.png",
  },
];

const Projects = () => {
  const [activeTab, setActiveTab] = useState("All");

  const filteredProjects =
    activeTab === "All"
      ? PROJECTS
      : PROJECTS.filter(
          (project) => project.category === activeTab
        );

  return (
    <section
      id="projects"
      className="relative py-20 bg-[#03050a] overflow-hidden isolate scroll-mt-24"
    >
      {/* Background Aura */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(37,99,235,0.02),transparent_70%)] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 relative z-10">

        {/* Header Section */}
        <div className="flex flex-col items-start mb-12 text-left">

          <motion.div
            initial={{ opacity: 0, x: -10 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-3 mb-6"
          >
            <div className="w-1.5 h-1.5 rounded-full bg-blue-500 shadow-[0_0_15px_#3b82f6]" />

            <span className="text-blue-500 font-bold uppercase tracking-[0.4em] text-[10px]">
              Projects
            </span>
          </motion.div>

          <h2 className="text-3xl md:text-5xl lg:text-6xl font-black text-white tracking-tighter mb-10">
            Creative{" "}
            <span className="text-slate-700 italic font-medium">
              Deployments.
            </span>
          </h2>

          {/* Category Filters */}
          <div className="flex flex-wrap p-1 bg-white/[0.03] border border-white/5 rounded-2xl backdrop-blur-xl">

            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveTab(cat)}
                aria-pressed={activeTab === cat}
                className={`relative px-4 md:px-6 py-2 rounded-xl text-[9px] font-black uppercase tracking-widest transition-colors duration-300 ${
                  activeTab === cat
                    ? "text-black"
                    : "text-slate-500 hover:text-white"
                }`}
              >
                <span className="relative z-10">
                  {cat}
                </span>

                {activeTab === cat && (
                  <motion.div
                    layoutId="active-pill"
                    className="absolute inset-0 bg-white rounded-xl shadow-lg"
                    transition={{
                      type: "spring",
                      bounce: 0.2,
                      duration: 0.6,
                    }}
                  />
                )}
              </button>
            ))}

          </div>
        </div>

        {/* Project Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">

            {filteredProjects.map((project) => (
              <motion.a
                key={project.id}
                layout
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visit ${project.title} in a new tab`}
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                whileHover={{ y: -6 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.3 }}
                className="group relative flex flex-col bg-white/[0.01] border border-white/5 rounded-[2rem] overflow-hidden hover:bg-white/[0.03] hover:border-blue-500/30 transition-colors duration-500 shadow-xl cursor-pointer focus-visible:outline focus-visible:outline-blue-500"
              >

                {/* Project Image */}
                <div className="relative aspect-[16/11] overflow-hidden bg-slate-900">

                  {/* Fallback when screenshot is unavailable */}
                  <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
                    <HiOutlineCodeBracket
                      size={48}
                      className="text-blue-500"
                    />
                    <span className="text-white text-sm font-semibold">
                      Personal Portfolio
                    </span>
                  </div>

                  {/* Save screenshot in public/images/ */}
                  <img
                    src={project.image}
                    alt={project.title}
                    loading="lazy"
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                    }}
                    className="relative w-full h-full object-cover object-top grayscale group-hover:grayscale-0 scale-105 group-hover:scale-100 transition-all duration-1000"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#03050a] via-transparent to-transparent opacity-80" />

                  {/* Website Indicator */}
                  <div className="absolute top-4 right-4 flex items-center gap-2 bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/10">

                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />

                      <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500" />
                    </span>

                    <span className="text-[9px] font-bold text-white uppercase tracking-widest">
                      Website
                    </span>
                  </div>

                  {/* Hover Overlay */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 backdrop-blur-[2px] bg-black/20 transition-all duration-500">

                    <div className="flex items-center gap-3 px-5 py-3 bg-blue-600 rounded-full text-white shadow-xl shadow-blue-500/20 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">

                      <span className="text-xs font-bold">
                        Visit Website
                      </span>

                      <FaExternalLinkAlt size={12} />

                    </div>
                  </div>
                </div>

                {/* Content Area */}
                <div className="p-6 flex-1 flex flex-col">

                  {/* Category */}
                  <div className="flex justify-between items-center mb-4">

                    <div className="px-2 py-1 bg-blue-500/10 border border-blue-500/20 rounded-md">

                      <span className="text-[8px] font-black text-blue-400 uppercase tracking-widest">
                        {project.category}
                      </span>

                    </div>

                    <FaExternalLinkAlt
                      size={11}
                      className="text-slate-500 group-hover:text-blue-400 transition-colors"
                    />

                  </div>

                  {/* Existing ProjectCard Component */}
                  <div className="text-white mb-6 [&_h3]:text-lg [&_h3]:mb-2 [&_h3]:tracking-tight [&_p]:text-xs [&_p]:text-slate-400 [&_p]:leading-relaxed group-hover:[&_h3]:text-blue-400">

                    <ProjectCard
                      title={project.title}
                      description={project.description}
                    />

                  </div>

                  {/* Technology Tags */}
                  <div className="mt-auto flex items-center justify-between gap-3 pt-4 border-t border-white/5">

                    <div className="flex flex-wrap gap-2">

                      {project.tech.map((tech) => (
                        <span
                          key={tech}
                          className="text-[8px] font-bold text-slate-400 uppercase tracking-wider bg-white/5 px-2 py-1 rounded-md"
                        >
                          {tech}
                        </span>
                      ))}

                    </div>

                    <HiOutlineArrowRight
                      size={18}
                      className="shrink-0 text-slate-500 group-hover:text-blue-500 group-hover:translate-x-1 transition-all"
                    />

                  </div>
                </div>
              </motion.a>
            ))}

          </AnimatePresence>
        </motion.div>

        {/* Empty Category */}
        {filteredProjects.length === 0 && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center justify-center py-20 border border-dashed border-white/10 rounded-[2rem]"
          >
            <HiOutlineCodeBracket
              size={40}
              className="text-slate-600 mb-4"
            />

            <h3 className="text-white font-bold text-lg">
              Projects Coming Soon
            </h3>

            <p className="text-slate-500 text-sm mt-2">
              New projects will be added here.
            </p>

          </motion.div>
        )}

      </div>
    </section>
  );
};

export default Projects;