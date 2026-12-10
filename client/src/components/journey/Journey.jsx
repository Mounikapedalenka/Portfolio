// import React, { useRef } from "react";
// import { motion, useScroll, useSpring } from "framer-motion";
// import { HiOutlineBriefcase, HiOutlineAcademicCap, HiOutlineUserGroup, HiOutlineCalendarDays } from "react-icons/hi2";

// const JOURNEY = [
//   {
//     id: 1,
//     type: "work",
//     title: "Software Engineer",
//     company: "LTM • Full-time",
//     date: "Feb 2026 - Present",
//     location: "Bengaluru (Remote)",
//     description: "Leading core feature development and maintaining high-performance web systems.",
//     skills: ["JavaScript", "CSS", "Architecture"]
//   },
//   {
//     id: 2,
//     type: "work",
//     title: "Back End Developer",
//     company: "Kshema General Insurance",
//     date: "Aug 2025 - Nov 2025",
//     location: "Hyderabad (On-site)",
//     description: "Developed robust backend operations using CockroachDB for high-availability systems.",
//     skills: ["Node.js", "CockroachDB"]
//   },
//   {
//     id: 3,
//     type: "extra",
//     title: "Coordinator",
//     company: "STEM Club",
//     date: "Sep 2022 - Mar 2024",
//     location: "GMRIT",
//     description: "Organized technical workshops and managed cross-functional teams.",
//     skills: ["Leadership", "Management"]
//   },
//   {
//     id: 4,
//     type: "work",
//     title: "Frontend Developer",
//     company: "Rise Cooperation PVT. LTD",
//     date: "Jul 2023 - Aug 2023",
//     location: "Vishakhapatnam",
//     description: "Built responsive user interfaces and modernized web layouts.",
//     skills: ["HTML5", "CSS3"]
//   },
//   {
//     id: 5,
//     type: "work",
//     title: "Python Developer",
//     company: "Verzeo • Internship",
//     date: "Jun 2021 - Nov 2021",
//     location: "Remote",
//     description: "Initial steps into programming logic and data science workflows using Python.",
//     skills: ["Python", "Jupyter"]
//   },
//   {
//     id: 6,
//     type: "edu",
//     title: "B.Tech in Computer Science",
//     company: "GMR Institute of Technology",
//     date: "2021 - 2025",
//     location: "Rajam, Srikakulam",
//     description: "Deep foundation in Algorithms, Data Structures, and Software Engineering.",
//     skills: ["DSA", "DBMS", "Core CS"]
//   }
// ];

// const Journey = () => {
//   const containerRef = useRef(null);
//   const { scrollYProgress } = useScroll({
//     target: containerRef,
//     offset: ["start 20%", "end 80%"],
//   });

//   const scaleY = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });

//   return (
//     <section id="journey" ref={containerRef} className="relative py-24 bg-[#03050a] overflow-hidden">
//       <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_0%,rgba(37,99,235,0.03),transparent_70%)] pointer-events-none" />

//       <div className="max-w-6xl mx-auto px-6 relative z-10">
//         <div className="mb-20 text-center md:text-left">
//           <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} className="text-blue-500 font-black uppercase tracking-[0.4em] text-[10px] mb-3">02 . Experience</motion.p>
//           <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} className="text-4xl md:text-5xl font-black text-white tracking-tighter">
//             Career <span className="text-slate-700 italic font-medium">Trajectory.</span>
//           </motion.h2>
//         </div>

//         <div className="relative">
//           {/* Spine */}
//           <div className="absolute left-4 md:left-1/2 md:-translate-x-1/2 top-0 w-[1px] h-full bg-white/5">
//             <motion.div style={{ scaleY, transformOrigin: "top" }} className="w-full h-full bg-gradient-to-b from-blue-500 via-cyan-400 to-transparent shadow-[0_0_15px_#3b82f6]" />
//           </div>

//           <div className="space-y-12">
//             {JOURNEY.map((item, index) => (
//               <TimelineCard key={item.id} item={item} index={index} />
//             ))}
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// const TimelineCard = ({ item, index }) => {
//   const isEven = index % 2 === 0;

//   return (
//     <div className={`relative flex items-center justify-between md:justify-normal w-full ${isEven ? 'md:flex-row-reverse' : ''}`}>
      
//       {/* Content Card - Narrower md:w-[38%] */}
//       <motion.div 
//         initial={{ opacity: 0, y: 20 }} 
//         whileInView={{ opacity: 1, y: 0 }} 
//         viewport={{ once: true }}
//         className="w-[calc(100%-3.5rem)] md:w-[38%] group"
//       >
//         <div className={`relative p-6 rounded-3xl bg-white/[0.02] border border-white/5 backdrop-blur-xl hover:border-blue-500/30 transition-all duration-500 shadow-xl ${item.date.includes("Present") ? "bg-blue-500/[0.03] border-blue-500/20" : ""}`}>
          
//           {/* Header Row: Icon & Date Badge */}
//           <div className="flex justify-between items-center mb-5">
//             <div className={`w-10 h-10 rounded-xl flex items-center justify-center border ${
//               item.type === 'work' ? 'bg-blue-600/10 border-blue-500/20 text-blue-400' : 'bg-slate-800/50 border-white/10 text-slate-400'
//             }`}>
//               {item.type === 'work' ? <HiOutlineBriefcase size={20} /> : <HiOutlineAcademicCap size={20} />}
//             </div>
            
//             {/* Highlighted Date Badge */}
//             <div className="px-3 py-1 rounded-full bg-white/5 border border-white/10 shadow-inner flex items-center gap-2">
//                <HiOutlineCalendarDays size={12} className="text-blue-400" />
//                <span className="text-[10px] font-black text-white uppercase tracking-wider">{item.date}</span>
//             </div>
//           </div>

//           <div className="mb-3">
//             <h3 className="text-white font-bold text-lg tracking-tight group-hover:text-blue-400 transition-colors leading-tight">
//               {item.title}
//             </h3>
//             <p className="text-blue-500/80 font-bold text-[9px] uppercase tracking-[0.2em] mt-1.5">
//               {item.company}
//             </p>
//           </div>

//           <p className="text-slate-400 text-xs leading-relaxed mb-5">
//             {item.description}
//           </p>

//           <div className="flex flex-wrap gap-1.5">
//             {item.skills.map(skill => (
//               <span key={skill} className="px-2 py-0.5 bg-white/5 border border-white/5 rounded-md text-[8px] font-bold text-slate-500 uppercase tracking-tighter group-hover:text-slate-300 transition-colors">
//                 {skill}
//               </span>
//             ))}
//           </div>
//         </div>
//       </motion.div>

//       {/* Central Node */}
//       <div className="absolute left-4 md:left-1/2 md:-translate-x-1/2 flex items-center justify-center z-20">
//          <div className={`w-2.5 h-2.5 rounded-full border-2 bg-[#03050a] ${
//            item.date.includes("Present") ? "border-blue-500 shadow-[0_0_10px_#3b82f6]" : "border-slate-800"
//          }`} />
//       </div>

//     </div>
//   );
// };

// export default Journey;


import React, { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { HiOutlineBriefcase, HiOutlineAcademicCap, HiOutlineMapPin, HiOutlineCalendarDays } from "react-icons/hi2";

const JOURNEY = [
  {
    id: 1,
    type: "work",
    title: "Software Engineer",
    company: "LTM • Full-time",
    date: "Feb 2026 - Present",
    location: "Bengaluru (Remote)",
    description: "Leading core feature development and maintaining high-performance systems.",
    skills: ["JavaScript", "React", "Architecture"]
  },
  {
    id: 2,
    type: "work",
    title: "Back End Developer",
    company: "Kshema Insurance",
    date: "Aug 2025 - Nov 2025",
    location: "Hyderabad (On-site)",
    description: "Developed robust backend operations using CockroachDB for high-availability.",
    skills: ["Node.js", "CockroachDB"]
  },
  {
    id: 3,
    type: "work",
    title: "Frontend Developer",
    company: "Rise Cooperation",
    date: "Jul 2023 - Aug 2023",
    location: "Vishakhapatnam",
    description: "Built responsive user interfaces and modernized web layouts.",
    skills: ["HTML5", "CSS3"]
  },
  {
    id: 4,
    type: "edu",
    title: "B.Tech in Computer Science",
    company: "GMRIT",
    date: "2021 - 2025",
    location: "Rajam, Srikakulam",
    description: "Focusing on Algorithms, Data Structures, and Software Engineering.",
    skills: ["DSA", "DBMS", "Core CS"]
  }
];

const Journey = () => {
  const containerRef = useRef(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 20%", "end 80%"],
  });

  const scaleY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <section id="journey" ref={containerRef} className="relative py-24 bg-[#03050a] overflow-hidden isolate scroll-mt-24">
      {/* Background Atmosphere */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(circle_at_50%_20%,rgba(37,99,235,0.02),transparent_70%)] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        
        {/* Header: Scaled and Aligned to match the About section */}
        <div className="mb-20 text-left">
          <motion.div 
            initial={{ opacity: 0, x: -10 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-3 mb-6 justify-start"
          >
            <div className="w-1.5 h-1.5 rounded-full bg-blue-500 shadow-[0_0_15px_#3b82f6]" />
            <span className="text-blue-500 font-bold uppercase tracking-[0.4em] text-[10px]">
              Timeline
            </span>
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl lg:text-6xl font-black text-white tracking-tighter"
          >
            Temporal <span className="text-slate-700 italic font-medium">Roadmap.</span>
          </motion.h2>
        </div>

        {/* Timeline Engine */}
        <div className="relative">
          
          {/* Central Line: Left-aligned on mobile, centered on desktop */}
          <div className="absolute left-[14px] md:left-1/2 md:-translate-x-1/2 top-0 w-[1px] h-full bg-white/5">
            <motion.div 
              style={{ scaleY, transformOrigin: "top" }}
              className="w-full h-full bg-gradient-to-b from-blue-500 via-cyan-400 to-transparent shadow-[0_0_20px_#3b82f6]"
            />
          </div>

          <div className="space-y-12 md:space-y-20">
            {JOURNEY.map((item, index) => (
              <TimelineItem key={item.id} item={item} index={index} />
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

const TimelineItem = ({ item, index }) => {
  const isEven = index % 2 === 0;

  return (
    <div className={`relative flex items-center justify-between md:justify-normal w-full ${isEven ? 'md:flex-row-reverse' : ''}`}>
      
      {/* Content Card: Narrower width for desktop elite look */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ type: "spring", stiffness: 100, damping: 25, delay: 0.1 }}
        className="w-[calc(100%-3rem)] md:w-[40%] ml-10 md:ml-0 group"
      >
        <div className={`relative p-6 rounded-[2rem] bg-white/[0.01] border border-white/5 backdrop-blur-3xl hover:border-blue-500/20 transition-all duration-500 shadow-xl ${item.date.includes("Present") ? "bg-blue-500/[0.02] border-blue-500/10" : ""}`}>
          
          {/* Card Top HUD */}
          <div className="flex justify-between items-center mb-5">
            <div className={`w-9 h-9 rounded-xl flex items-center justify-center border transition-all ${
              item.date.includes("Present") ? "bg-blue-600/10 border-blue-500/20 text-blue-400" : "bg-white/5 border-white/10 text-slate-500"
            }`}>
              {item.type === 'work' ? <HiOutlineBriefcase size={18} /> : <HiOutlineAcademicCap size={18} />}
            </div>
            
            <div className="flex items-center gap-2 px-2.5 py-1 rounded-full bg-white/5 border border-white/10 shadow-inner">
               <HiOutlineCalendarDays size={12} className="text-blue-500" />
               <span className="text-[9px] font-black text-slate-300 uppercase tracking-wider">{item.date}</span>
            </div>
          </div>

          {/* Title & Info */}
          <div className="mb-4">
            <h3 className="text-white font-bold text-lg tracking-tight group-hover:text-blue-400 transition-colors">
              {item.title}
            </h3>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-2">
               <span className="text-blue-500 font-bold text-[9px] uppercase tracking-widest">{item.company}</span>
               <div className="flex items-center gap-1 text-slate-500 text-[9px] font-medium uppercase tracking-widest border-l border-white/10 pl-3">
                  <HiOutlineMapPin size={10} />
                  {item.location}
               </div>
            </div>
          </div>

          <p className="text-slate-500 text-xs md:text-sm leading-relaxed mb-5">
            {item.description}
          </p>

          {/* Mini-Skills Pills */}
          <div className="flex flex-wrap gap-1.5 pt-5 border-t border-white/5">
            {item.skills.map(skill => (
              <span key={skill} className="px-2 py-0.5 rounded-md bg-white/5 border border-white/10 text-[8px] font-bold text-slate-500 uppercase tracking-tighter hover:text-white transition-all">
                {skill}
              </span>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Central Connector Node */}
      <div className="absolute left-[14px] md:left-1/2 md:-translate-x-1/2 flex items-center justify-center z-20">
         <motion.div 
           initial={{ scale: 0 }}
           whileInView={{ scale: 1 }}
           className={`w-3 h-3 rounded-full border-2 bg-[#03050a] ${
             item.date.includes("Present") ? "border-blue-500 shadow-[0_0_15px_#3b82f6]" : "border-slate-800"
           }`}
         />
      </div>

    </div>
  );
};

export default Journey;