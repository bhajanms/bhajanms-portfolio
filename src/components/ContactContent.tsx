"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, Download } from "lucide-react";

export default function ContactContent() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio Contact from ${formData.name}`);
    const body = encodeURIComponent(`Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`);
    window.open(`mailto:msbhajan2003@gmail.com?subject=${subject}&body=${body}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-[#121212] pt-32 pb-20 px-6 md:px-24 flex flex-col relative overflow-hidden text-white">
      {/* Background Image Matching Previous Pages */}
      <div
        className="absolute inset-0 z-0 opacity-30 fixed"
        style={{
          backgroundImage: "url('/sequence/frame_000_delay-0.062s.webp')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          filter: "blur(24px)"
        }}
      />
      {/* Background Glow */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-600/20 rounded-full blur-[120px] pointer-events-none z-0 fixed" />

      <div className="relative z-10 max-w-4xl mx-auto w-full flex flex-col items-center">

        {/* Heading */}
        <h1 className="text-5xl md:text-6xl font-bold tracking-tighter mb-12 flex gap-4 justify-center">
          <motion.span
            className="text-[#a78bfa] inline-block cursor-pointer"
            whileHover={{ y: [0, -10, 0] }}
            transition={{ repeat: Infinity, duration: 0.6, ease: "easeInOut" }}
          >
            Contact
          </motion.span>
          <motion.span
            className="text-[#a78bfa] inline-block cursor-pointer"
            whileHover={{ y: [0, -10, 0] }}
            transition={{ repeat: Infinity, duration: 0.6, ease: "easeInOut" }}
          >
            Me
          </motion.span>
        </h1>

        {/* Contact Info */}
        <div className="flex flex-col items-center gap-6 mb-12">
          <a href="mailto:msbhajan2003@gmail.com" className="flex items-center gap-3 text-gray-300 hover:text-[#a78bfa] transition-colors text-lg">
            <Mail className="w-5 h-5 text-[#a78bfa]" />
            createlogbhajan@gmail.com
          </a>

          <a href="tel:+919846800619" className="flex items-center gap-3 text-gray-300 hover:text-[#a78bfa] transition-colors text-lg">
            <Phone className="w-5 h-5 text-[#22c55e]" />
            +91 9846800619
          </a>

          {/* Social Links */}
          <div className="flex gap-6 mt-4">
            <a href="https://www.instagram.com/invites/contact/?utm_source=ig_contact_invite&utm_medium=copy_link&utm_content=nv4lyz4" target="_blank" rel="noopener noreferrer" className="p-3 bg-white/5 rounded-full hover:bg-white/10 hover:text-[#a78bfa] transition-all border border-white/10">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><line x1="17.5" x2="17.51" y1="6.5" y2="6.5" /></svg>
            </a>
            <a href="https://github.com/bhajanms" target="_blank" rel="noopener noreferrer" className="p-3 bg-white/5 rounded-full hover:bg-white/10 hover:text-[#a78bfa] transition-all border border-white/10">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" /><path d="M9 18c-4.51 2-5-2-7-2" /></svg>
            </a>
            <a href="https://linkedin.com/in/bhajan-ms-9b1a4b240" target="_blank" rel="noopener noreferrer" className="p-3 bg-white/5 rounded-full hover:bg-white/10 hover:text-[#a78bfa] transition-all border border-white/10">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" /><rect width="4" height="12" x="2" y="9" /><circle cx="4" cy="4" r="2" /></svg>
            </a>
          </div>
        </div>

        {/* Download CV Button */}
        <a
          href="/bhajan cv edited.pdf"
          download="Bhajan_Resume.pdf"
          className="flex items-center gap-2 px-6 py-3 bg-transparent border border-white/20 rounded-lg text-white hover:bg-white/5 hover:border-white/40 transition-all mb-16"
        >
          <Download className="w-4 h-4" />
          Download CV
        </a>

        {/* Contact Form */}
        <div className="w-full max-w-2xl">
          <h2 className="text-3xl font-bold text-center mb-8 text-white">Send Message</h2>

          <form onSubmit={handleSubmit} className="flex flex-col gap-6">
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              required
              value={formData.name}
              onChange={handleChange}
              className="w-full bg-[#1a1b2a]/60 border border-white/10 rounded-lg px-6 py-4 text-white placeholder-gray-400 focus:outline-none focus:border-[#a78bfa]/50 transition-colors backdrop-blur-sm"
            />

            <input
              type="email"
              name="email"
              placeholder="Your Email"
              required
              value={formData.email}
              onChange={handleChange}
              className="w-full bg-[#1a1b2a]/60 border border-white/10 rounded-lg px-6 py-4 text-white placeholder-gray-400 focus:outline-none focus:border-[#a78bfa]/50 transition-colors backdrop-blur-sm"
            />

            <textarea
              name="message"
              placeholder="Ask Anything"
              required
              rows={5}
              value={formData.message}
              onChange={handleChange}
              className="w-full bg-[#1a1b2a]/60 border border-white/10 rounded-lg px-6 py-4 text-white placeholder-gray-400 focus:outline-none focus:border-[#a78bfa]/50 transition-colors backdrop-blur-sm resize-none"
            />

            <button
              type="submit"
              className="w-full bg-[#8b5cf6] hover:bg-[#7c3aed] text-white font-medium rounded-lg px-6 py-4 transition-all hover:shadow-[0_0_20px_rgba(139,92,246,0.4)]"
            >
              Send Message
            </button>
          </form>
        </div>

      </div>
    </div>
  );
}
