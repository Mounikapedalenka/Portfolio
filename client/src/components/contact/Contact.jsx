import React, { useState } from "react";
import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaPaperPlane } from "react-icons/fa";
import { HiOutlineEnvelope, HiOutlineMapPin } from "react-icons/hi2";

const Contact = () => {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });

const [status, setStatus] = useState("");

const handleSubmit = async (e) => {

  e.preventDefault();

  try {
    const response = await fetch(
      "https://portfolio-backend-ha6x.onrender.com/api/contact",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: formData.name,
          email,
          message,
        }),
      }
    );

    const data = await response.json();

    if (response.ok && data.success) {
      alert("Message sent successfully!");

      setName("");
      setEmail("");
      setMessage("");
    } else {
      alert(data.message || "Something went wrong!");
    }
  } catch (error) {
    console.error("Contact form error:", error);
    alert("Unable to send message. Please try again.");
  }
};



  return (
    <section id="contact" className="relative py-24 bg-[#03050a] overflow-hidden">
      {/* Atmosphere: Subtle Glows */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-600/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-cyan-500/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        
        {/* Section Header - Clean & Professional */}
        <div className="mb-16">
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-blue-500 font-bold uppercase tracking-[0.4em] text-[10px] mb-3"
          >
            Get in touch
          </motion.p>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-3xl md:text-5xl font-black text-white tracking-tighter"
          >
            Let's start a <span className="text-slate-600 italic">conversation.</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
          
          {/* LEFT: INFO */}
          <div className="lg:col-span-5 space-y-10">
            <p className="text-slate-400 text-base md:text-lg leading-relaxed max-w-md">
              I’m currently looking for new opportunities. Whether you have a 
              question or just want to say hi, I’ll try my best to get back to you!
            </p>

            <div className="space-y-4">
               <ContactItem 
                 icon={<HiOutlineEnvelope />} 
                 label="Email" 
                 value="mounikpedalenka273@gmail.com" 
                 href="mailto:mounikpedalenka273@gmail.com"
               />
               <ContactItem 
                 icon={<HiOutlineMapPin />} 
                 label="Location" 
                 value="Bengaluru, India" 
               />
            </div>

            {/* Simple Social Row */}
            <div className="flex gap-4 pt-4">
               <a href="https://github.com" target="_blank" className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 hover:text-white hover:border-blue-500 transition-all">
                  <FaGithub size={20} />
               </a>
               <a href="https://linkedin.com" target="_blank" className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 hover:text-white hover:border-blue-500 transition-all">
                  <FaLinkedin size={20} />
               </a>
            </div>
          </div>

          {/* RIGHT: CLEAN FORM */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="lg:col-span-7"
          >
            <form
  onSubmit={handleSubmit}
  className="bg-white/[0.02] border border-white/10 backdrop-blur-2xl rounded-3xl p-8 md:p-10 space-y-6 shadow-2xl"
>
               
               <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest ml-1">Your Name</label>
                    <input 
                      type="text" 
                      placeholder="Mounika Pedalenka"
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-3.5 text-white text-sm focus:outline-none focus:border-blue-500 transition-all placeholder:text-slate-700"
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}required
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest ml-1">Email Address</label>
                    <input 
                      type="email" 
                      placeholder="example@gmail.com"
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-3.5 text-white text-sm focus:outline-none focus:border-blue-500 transition-all placeholder:text-slate-700"
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}required
                    />
                  </div>
               </div>

               <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest ml-1">Message</label>
                  <textarea 
                    rows="4"
                    placeholder="How can I help you?"
                    className="w-full bg-white/5 border border-white/10 rounded-xl p-5 text-white text-sm focus:outline-none focus:border-blue-500 transition-all placeholder:text-slate-700 resize-none"
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}required
                  />
               </div>

               <motion.button
                 whileTap={{ scale: 0.98 }}
                 type="submit"
                 className="w-full flex items-center justify-center gap-3 bg-white text-black py-4 rounded-xl font-black text-xs uppercase tracking-[0.2em] hover:bg-blue-600 hover:text-white transition-all duration-300"
               >
                  Send Message
                  <FaPaperPlane size={12} />
               </motion.button>
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

const ContactItem = ({ icon, label, value, href }) => (
  <a href={href} className="flex items-center gap-5 group cursor-pointer">
    <div className="w-10 h-10 rounded-xl bg-blue-600/10 border border-blue-500/20 flex items-center justify-center text-blue-400 group-hover:bg-blue-600 group-hover:text-white transition-all">
       {icon}
    </div>
    <div>
       <p className="text-[9px] font-bold text-slate-500 uppercase tracking-widest">{label}</p>
       <p className="text-white font-medium text-sm tracking-tight">{value}</p>
    </div>
  </a>
);

export default Contact;