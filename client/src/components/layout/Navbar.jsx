


import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaGithub, FaLinkedin, FaBars, FaTimes } from "react-icons/fa";
import { HiOutlineDocumentDownload, HiOutlineMail } from "react-icons/hi";

const navLinks = [
  { name: "Home", href: "#hero" },
  { name: "About", href: "#about" },
  { name: "Journey", href: "#journey" },
  { name: "Projects", href: "#projects" },
  { name: "Skills", href: "#skills" },
  { name: "Contact", href: "#contact" },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (isOpen) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "unset";
  }, [isOpen]);

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className={`fixed top-0 left-0 w-full z-[110] transition-all duration-500 ${
          scrolled ? "pt-4" : "pt-0"
        }`}
      >
        <div 
          className={`mx-auto transition-all duration-500 ${
            scrolled 
              ? "max-w-5xl px-5 py-2 bg-[#0B0F1A]/80 backdrop-blur-xl rounded-full border border-white/10 shadow-[0_0_30px_rgba(0,0,0,0.5)]" 
              : "max-w-7xl px-8 py-5 bg-transparent border-b border-white/5" 
          } flex items-center justify-between`}
        >
          {/* Logo */}
          <a href="#hero" className={`flex items-center gap-2 group transition-opacity ${isOpen ? "opacity-0 md:opacity-100" : "opacity-100"} z-[120]`}>
            <span className="text-xl font-black tracking-tighter text-white">
              Mounika<span className="text-blue-500">.</span>
            </span>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="px-4 py-2 text-sm font-bold text-slate-300 hover:text-blue-400 rounded-full hover:bg-white/5 transition-all"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Desktop Action Area */}
          <div className="hidden md:flex items-center gap-5">
            <div className="flex gap-4 items-center border-r border-white/10 pr-4">
              <SocialIcon icon={<FaGithub />} href="https://github.com/Mounikapedalenka" />
              <SocialIcon icon={<FaLinkedin />} href="https://www.linkedin.com/in/mounika-pedalenka-a95081247/" />
             <SocialIcon
  icon={<HiOutlineMail />}
  href="mailto:mounikapedalenka273@gmail.com"
/>
            </div>
            
            <div className="relative group">
              {/* Button Glow */}
              <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-cyan-400 rounded-full blur opacity-20 group-hover:opacity-50 transition duration-300" />
<a
  href="/assets/Mounika_Pedalenka.pdf"
  download="Mounika_Pedalenka_Resume.pdf"
  className="relative flex items-center gap-2 bg-white text-black px-5 py-2 rounded-full text-sm font-black tracking-wide uppercase transition-transform active:scale-95"
>
  <HiOutlineDocumentDownload className="text-lg" />
  Resume
</a>
</div>
          </div>

          {/* Mobile Toggle Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden z-[120] p-3 rounded-full bg-white text-black shadow-lg shadow-blue-500/20"
          >
            <AnimatePresence mode="wait">
              {isOpen ? (
                <motion.div key="close" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}>
                  <FaTimes size={18} />
                </motion.div>
              ) : (
                <motion.div key="menu" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}>
                  <FaBars size={18} />
                </motion.div>
              )}
            </AnimatePresence>
          </button>
        </div>
      </motion.header>

      {/* Mobile Menu Overlay - Elite Minimalist Version */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[105] bg-[#0B0F1A]/98 md:hidden flex flex-col"
          >
            {/* Soft Ambient Light */}
            <div className="absolute top-[-10%] left-[-10%] w-64 h-64 bg-blue-600/10 rounded-full blur-[100px] pointer-events-none" />

            {/* Close Button Area (Keeps the Top Clean) */}
            <div className="flex justify-end p-8">
               {/* Toggle is already fixed in the header, this space remains clear */}
            </div>

            {/* Navigation Links - Reduced Size & Sharper Spacing */}
            <div className="flex-1 flex flex-col justify-center px-10 gap-6">
              <p className="text-blue-500/40 text-[10px] font-black uppercase tracking-[0.4em] mb-2">Navigation</p>
              {navLinks.map((link, i) => (
                <motion.a
                  initial={{ x: -10, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: i * 0.05 }}
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="group flex items-center gap-4"
                >
                  <span className="text-slate-700 text-xs font-bold font-mono">0{i + 1}</span>
                  <span className="text-3xl font-bold text-white tracking-tight group-hover:text-blue-400 transition-colors">
                    {link.name}
                  </span>
                </motion.a>
              ))}
            </div>

            {/* Redesigned Footer - The "System Row" */}
            <motion.div 
              initial={{ y: 10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="p-10 space-y-8"
            >
              {/* Socials & Status Row */}
              <div className="flex items-center justify-between">
                <div className="flex gap-6">
                  <SocialIcon icon={<FaGithub />} href="https://github.com/Mounikapedalenka" />
                  <SocialIcon icon={<FaLinkedin />} href="https://www.linkedin.com/in/mounika-pedalenka-a95081247/" />
                <SocialIcon
  icon={<HiOutlineMail />}
  href="mailto:mounikapedalenka273@gmail.com"
/>
                </div>
                
               
              </div>
              
              {/* Resume Button - High Contrast & Thumb-Friendly */}

{/* Resume Button - High Contrast & Thumb-Friendly */}
<motion.a
  whileTap={{ scale: 0.98 }}
  href="/assets/Mounika_Pedalenka.pdf"
  download="Mounika_Pedalenka_Resume.pdf"
  className="group relative w-full flex items-center justify-center gap-3 bg-white text-black py-4 rounded-xl font-bold text-xs uppercase tracking-[0.2em] shadow-xl"
>
  <HiOutlineDocumentDownload size={18} className="group-hover:translate-y-0.5 transition-transform" />
  Download Resume
</motion.a>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

const SocialIcon = ({ icon, href }) => {
  const isEmail = href.startsWith("mailto:");

  return (
    <a
      href={href}
      target={isEmail ? undefined : "_blank"}
      rel={isEmail ? undefined : "noopener noreferrer"}
      className="text-slate-400 hover:text-blue-400 text-xl transition-all duration-300"
      aria-label={isEmail ? "Email" : "Open social profile"}
    >
      {icon}
    </a>
  );
};

export default Navbar;