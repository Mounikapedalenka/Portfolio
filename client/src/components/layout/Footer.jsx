// import React from "react";
// import { motion } from "framer-motion";

// const Footer = () => {
//   const currentYear = new Date().getFullYear();

//   return (
//     <footer className="relative py-20 bg-[#03050a] overflow-hidden border-t border-white/5">
//       {/* Background Atmosphere - Balanced Blue Glow */}
//       <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(37,99,235,0.03),transparent_70%)] pointer-events-none" />

//       <div className="max-w-5xl mx-auto px-6 relative z-10 text-center">
        
//         {/* THE MAIN BRANDING - Resized for perfect fit */}
//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           className="mb-8"
//         >
//           <h2 className="text-3xl md:text-6xl font-black tracking-[0.2em] text-white">
//             MOUNIKA <span className="text-blue-600">×</span> ASTRA
//           </h2>
//         </motion.div>

//         {/* THE MANIFESTO - Clean, centered, and readable */}
//         <motion.div
//           initial={{ opacity: 0 }}
//           whileInView={{ opacity: 1 }}
//           viewport={{ once: true }}
//           transition={{ delay: 0.2 }}
//           className="max-w-2xl mx-auto mb-16"
//         >
//           <p className="text-slate-400 text-[10px] md:text-xs font-bold uppercase tracking-[0.2em] leading-relaxed md:leading-[2.2]">
//             Four developers, forged in the intensity of shared training, now united as <br className="hidden md:block" />
//             <span className="text-blue-500">Team Astra</span>. We are a collective of minds dedicated to pushing the boundaries <br className="hidden md:block" />
//             of digital architecture and achieving the impossible, together.
//           </p>
//         </motion.div>

//         {/* MINIMAL SEPARATOR - Blue Accent */}
//         <div className="w-12 h-[1px] bg-blue-600/20 mx-auto mb-12" />

//         {/* COPYRIGHT & CREDITS - Precision Alignment */}
//         <div className="space-y-4">
//           <motion.p 
//             initial={{ opacity: 0 }}
//             whileInView={{ opacity: 1 }}
//             className="text-slate-600 text-[9px] font-black uppercase tracking-[0.4em]"
//           >
//             © {currentYear} ALL RIGHTS RESERVED
//           </motion.p>
          
//           <motion.p 
//             initial={{ opacity: 0 }}
//             whileInView={{ opacity: 1 }}
//             transition={{ delay: 0.3 }}
//             className="text-slate-500 text-[9px] font-bold uppercase tracking-[0.2em] flex flex-wrap justify-center items-center gap-y-2"
//           >
//             Designed & Developed by 
//             <span className="text-white ml-2">Mounika</span> 
//             <span className="mx-2 text-blue-600">&</span> 
//             <span className="text-blue-600">Team Astra</span>
//           </motion.p>
//         </div>

//       </div>

//       {/* Subtle Bottom Glow */}
//       <div className="absolute -bottom-20 left-1/2 -translate-x-1/2 w-72 h-32 bg-blue-600/10 blur-[80px] rounded-full" />
//     </footer>
//   );
// };

// export default Footer;

import React from "react";
import { motion } from "framer-motion";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative py-20 bg-[#03050a] overflow-hidden border-t border-white/5">
      {/* Background Atmosphere - Balanced Blue Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(37,99,235,0.03),transparent_70%)] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-6 relative z-10 text-center">
        
        {/* THE MAIN BRANDING - Resized for perfect fit */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-8"
        >
          <h2 className="text-3xl md:text-6xl font-black tracking-[0.2em] text-white">
            MOUNIKA <span className="text-blue-600">×</span> ASTRA
          </h2>
        </motion.div>

        {/* THE MANIFESTO - FIXED ALIGNMENT */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="max-w-2xl mx-auto mb-16"
        >
          <p className="text-slate-400 text-[10px] md:text-xs font-bold uppercase tracking-[0.2em] leading-relaxed md:leading-[2.2]">
            Four developers, forged in the intensity of shared training, now united as{" "}
            <span className="text-blue-500">Team Astra</span>. We are a collective of 
            minds dedicated to pushing the boundaries of digital architecture and 
            achieving the impossible, together.
          </p>
        </motion.div>

        {/* MINIMAL SEPARATOR - Blue Accent */}
        <div className="w-12 h-[1px] bg-blue-600/20 mx-auto mb-12" />

        {/* COPYRIGHT & CREDITS - Precision Alignment */}
        <div className="space-y-4">
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-slate-600 text-[9px] font-black uppercase tracking-[0.4em]"
          >
            © {currentYear} ALL RIGHTS RESERVED
          </motion.p>
          
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-slate-500 text-[9px] font-bold uppercase tracking-[0.2em] flex flex-wrap justify-center items-center gap-y-2"
          >
            Designed & Developed by 
            <span className="text-white ml-2">Mounika</span> 
            <span className="mx-2 text-blue-600">&</span> 
            <span className="text-blue-600">Team Astra</span>
          </motion.p>
        </div>

      </div>

      {/* Subtle Bottom Glow */}
      <div className="absolute -bottom-20 left-1/2 -translate-x-1/2 w-72 h-32 bg-blue-600/10 blur-[80px] rounded-full" />
    </footer>
  );
};

export default Footer;