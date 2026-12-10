// import React from "react";
// import { motion } from "framer-motion";
// import { 
//   FaReact, FaNodeJs, FaJs, FaGitAlt, FaGithub, FaAws 
// } from "react-icons/fa";
// import { 
//   SiMongodb, SiExpress, SiTailwindcss, SiFramer, SiTypescript, SiPostman, SiVite, SiNextdotjs 
// } from "react-icons/si";
// import { HiOutlineShieldCheck } from "react-icons/hi2";

// const SKILL_GROUPS = [
//   {
//     category: "Frontend",
//     skills: [
//       { name: "React", icon: <FaReact />, color: "text-blue-400" },
//       { name: "Next.js", icon: <SiNextdotjs />, color: "text-white" },
//       { name: "TypeScript", icon: <SiTypescript />, color: "text-blue-500" },
//       { name: "Tailwind", icon: <SiTailwindcss />, color: "text-cyan-400" },
//       { name: "Framer", icon: <SiFramer />, color: "text-pink-500" },
//     ],
//   },
//   {
//     category: "Backend",
//     skills: [
//       { name: "Node.js", icon: <FaNodeJs />, color: "text-green-500" },
//       { name: "Express", icon: <SiExpress />, color: "text-slate-400" },
//       { name: "Rest API", icon: <FaJs />, color: "text-yellow-400" },
//       { name: "MongoDB", icon: <SiMongodb />, color: "text-green-400" },
//       { name: "JWT", icon: <HiOutlineShieldCheck />, color: "text-purple-400" },
//     ],
//   },
//   {
//     category: "Tools",
//     skills: [
//       { name: "Git", icon: <FaGitAlt />, color: "text-orange-500" },
//       { name: "GitHub", icon: <FaGithub />, color: "text-white" },
//       { name: "Postman", icon: <SiPostman />, color: "text-orange-400" },
//       { name: "Vite", icon: <SiVite />, color: "text-purple-500" },
//       { name: "AWS", icon: <FaAws />, color: "text-yellow-500" },
//     ],
//   },
// ];

// const Skills = () => {
//   return (
//     <section id="skills" className="relative py-20 bg-[#03050a] overflow-hidden isolate scroll-mt-32">
//       {/* Background Atmosphere - Subtle and controlled */}
//       <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(37,99,235,0.015),transparent_70%)] pointer-events-none" />

//       <div className="max-w-6xl mx-auto px-6 relative z-10">
        
//         {/* Header Section: Aligned & Balanced */}
//         <div className="flex flex-col items-start mb-16 text-left">
//           <motion.div 
//             initial={{ opacity: 0, x: -10 }}
//             whileInView={{ opacity: 1, x: 0 }}
//             viewport={{ once: true }}
//             className="flex items-center gap-3 mb-6 justify-start"
//           >
//             <div className="w-1.5 h-1.5 rounded-full bg-blue-500 shadow-[0_0_15px_#3b82f6]" />
//             <span className="text-blue-500 font-bold uppercase tracking-[0.4em] text-[10px]">
//            Skills
//             </span>
//           </motion.div>

//           <motion.h2 
//             initial={{ opacity: 0, y: 20 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: true }}
//             className="text-3xl md:text-5xl lg:text-6xl font-black text-white tracking-tighter"
//           >
//             Technical <span className="text-slate-700 italic font-medium">Stack.</span>
//           </motion.h2>
//         </div>

//         {/* Skills Grid: Tightened gaps and padding */}
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//           {SKILL_GROUPS.map((group, idx) => (
//             <motion.div
//               key={idx}
//               initial={{ opacity: 0, y: 20 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               transition={{ delay: idx * 0.1 }}
//               viewport={{ once: true }}
//               className="bg-white/[0.01] border border-white/5 backdrop-blur-3xl rounded-[2rem] p-8 hover:bg-white/[0.03] transition-all duration-500 shadow-xl flex flex-col h-full"
//             >
//               <h3 className="text-white font-bold text-sm mb-10 tracking-widest uppercase opacity-40">
//                 {group.category}
//               </h3>

//               <div className="grid grid-cols-2 gap-x-4 gap-y-8 mt-auto">
//                 {group.skills.map((skill, i) => (
//                   <motion.div 
//                     key={i}
//                     whileHover={{ y: -3 }}
//                     className="flex flex-col items-center gap-2 group/skill cursor-default"
//                   >
//                     {/* Icons scaled down to text-3xl for better fit */}
//                     <div className={`text-3xl md:text-4xl ${skill.color} transition-all duration-300 opacity-60 group-hover/skill:opacity-100 group-hover/skill:scale-110 group-hover/skill:drop-shadow-[0_0_12px_currentColor]`}>
//                       {skill.icon}
//                     </div>
//                     <span className="text-[9px] font-black text-slate-500 uppercase tracking-widest group-hover/skill:text-white transition-colors">
//                       {skill.name}
//                     </span>
//                   </motion.div>
//                 ))}
//               </div>
//             </motion.div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Skills;




import React from "react";
import { SiC } from "react-icons/si";
import { motion } from "framer-motion";

import {
  FaJava,
  FaJs,
  FaPython,
  FaReact,
  FaNodeJs,
  FaGitAlt,
  FaGithub,
  FaHtml5,
  FaCss3Alt,
  FaBootstrap,
  FaCode
} from "react-icons/fa";

import {
  SiExpress,
  SiTailwindcss,
  SiMongodb,
  SiSpringboot,
  SiMysql,
  SiCockroachlabs,
  SiPostman,
  SiCamunda,
  SiEclipseide
} from "react-icons/si";

import {
  VscAzureDevops,
  VscVscode
} from "react-icons/vsc";

const SKILL_GROUPS = [
  {
    category: "Languages",
    skills: [
      { name: "Java", icon: <FaJava />, color: "text-orange-400" },
      { name: "JavaScript", icon: <FaJs />, color: "text-yellow-400" },
      { name: "Python", icon: <FaPython />, color: "text-blue-400" },
      { name: "C", icon: <SiC />, color: "text-blue-500" },
    ],
  },
    {
    category: "Databases",
    skills: [
      { name: "MongoDB", icon: <SiMongodb />, color: "text-green-400" },
      { name: "SQL", icon: <SiMysql />, color: "text-blue-400" },
      { name: "CockroachDB", icon: <SiCockroachlabs />, color: "text-red-400" },
    ],
  },

  {
    category: "Backend & APIs",
    skills: [
      { name: "Node.js", icon: <FaNodeJs />, color: "text-green-500" },
      { name: "Express.js", icon: <SiExpress />, color: "text-slate-400" },
      { name: "Spring Boot", icon: <SiSpringboot />, color: "text-green-400" },
      { name: "REST APIs", icon: <FaCode />, color: "text-yellow-400" },
    ],
  },
  {
    category: "Frontend",
    skills: [
      { name: "React.js", icon: <FaReact />, color: "text-blue-400" },
      { name: "HTML5", icon: <FaHtml5 />, color: "text-orange-500" },
      { name: "CSS3", icon: <FaCss3Alt />, color: "text-blue-500" },
      { name: "Bootstrap", icon: <FaBootstrap />, color: "text-purple-400" },
      { name: "Tailwind CSS", icon: <SiTailwindcss />, color: "text-cyan-400" },
    ],
  },
  {
    category: "Tools & Platforms",
    skills: [
      { name: "Git", icon: <FaGitAlt />, color: "text-orange-500" },
      { name: "GitHub", icon: <FaGithub />, color: "text-white" },
      { name: "Azure DevOps", icon: <VscAzureDevops />, color: "text-blue-400" },
      { name: "Postman", icon: <SiPostman />, color: "text-orange-400" },
      { name: "Camunda", icon: <SiCamunda />, color: "text-blue-400" },
      { name: "VS Code", icon: <VscVscode />, color: "text-blue-400" },
    ],
  },
];

const Skills = () => {
  return (
    <section
      id="skills"
      className="relative py-20 bg-[#03050a] overflow-hidden isolate scroll-mt-32"
    >
      {/* Background Atmosphere */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(37,99,235,0.015),transparent_70%)] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 relative z-10">

        {/* Header Section */}
        <div className="flex flex-col items-start mb-16 text-left">

          <motion.div
            initial={{ opacity: 0, x: -10 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-3 mb-6 justify-start"
          >
            <div className="w-1.5 h-1.5 rounded-full bg-blue-500 shadow-[0_0_15px_#3b82f6]" />

            <span className="text-blue-500 font-bold uppercase tracking-[0.4em] text-[10px]">
              Skills
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl lg:text-6xl font-black text-white tracking-tighter"
          >
            Technical{" "}
            <span className="text-slate-700 italic font-medium">
              Stack.
            </span>
          </motion.h2>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

          {SKILL_GROUPS.map((group, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="bg-white/[0.01] border border-white/5 backdrop-blur-3xl rounded-[2rem] p-8 hover:bg-white/[0.03] transition-all duration-500 shadow-xl flex flex-col min-h-[280px]"
            >
              <h3 className="text-white font-bold text-sm mb-10 tracking-widest uppercase opacity-40">
                {group.category}
              </h3>

              <div className="grid grid-cols-2 gap-x-4 gap-y-8 mt-auto">

                {group.skills.map((skill, i) => (
                  <motion.div
                    key={i}
                    whileHover={{ y: -3 }}
                    className="flex flex-col items-center gap-2 group/skill cursor-default"
                  >
                    {/* Skill Icon */}
                    <div
                      className={`text-3xl md:text-4xl ${skill.color} transition-all duration-300 opacity-60 group-hover/skill:opacity-100 group-hover/skill:scale-110 group-hover/skill:drop-shadow-[0_0_12px_currentColor]`}
                    >
                      {skill.icon}
                    </div>

                    {/* Skill Name */}
                    <span className="text-[9px] font-black text-slate-500 uppercase tracking-widest group-hover/skill:text-white transition-colors text-center">
                      {skill.name}
                    </span>
                  </motion.div>
                ))}

              </div>
            </motion.div>
          ))}

        </div>
      </div>
    </section>
  );
};

export default Skills;
