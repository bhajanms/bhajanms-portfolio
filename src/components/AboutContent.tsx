"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function AboutContent() {
  const [activeSlide, setActiveSlide] = useState<"skills" | "education" | null>(null);

  const toggleSlide = (slide: "skills" | "education") => {
    setActiveSlide((prev) => (prev === slide ? null : slide));
  };

  return (
    <div className="min-h-screen bg-[#121212] pt-32 px-6 md:px-24 flex flex-col md:flex-row gap-12 relative overflow-hidden text-white">
      {/* Background Image Matching Home Page */}
      <div
        className="absolute inset-0 z-0 opacity-30"
        style={{
          backgroundImage: "url('/sequence/frame_000_delay-0.062s.webp')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          filter: "blur(24px)"
        }}
      />
      {/* Background Glow */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-600/20 rounded-full blur-[120px] pointer-events-none z-0" />

      {/* Left Column: About Info */}
      <div className="w-full md:w-1/2 flex flex-col justify-center z-10">
        <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-8 flex gap-4">
          <motion.span
            className="text-[#a78bfa] inline-block cursor-pointer"
            whileHover={{ y: [0, -10, 0] }}
            transition={{ repeat: Infinity, duration: 0.6, ease: "easeInOut" }}
          >
            About
          </motion.span>
          <motion.span
            className="text-[#a78bfa] inline-block cursor-pointer"
            whileHover={{ y: [0, -10, 0] }}
            transition={{ repeat: Infinity, duration: 0.6, ease: "easeInOut" }}
          >
            Me
          </motion.span>
        </h1>
        <p className="text-lg md:text-xl text-gray-300 font-light leading-relaxed mb-10 max-w-xl text-left md:text-justify">
          Information Technology graduate with a strong foundation in software development, programming, and application development. Experienced in building practical projects, including a Wi-Fi CSI-based Human Activity Recognition system and a digital empowerment platform for homemakers. Skilled in C, C++, Python, Data Structures & Algorithms, React,SQL,AI/ML technologies, with the ability to use modern development tools and AI-assisted technologies for faster development, efficient deployment, and scalable solutions. Strong problem-solving, teamwork, leadership, and project execution skills, with a focus on developing reliable and user-friendly applications.
        </p>

        {/* Buttons */}
        <div className="flex flex-wrap gap-4">
          <button
            onClick={() => toggleSlide("skills")}
            className={`px-8 py-3 rounded-lg font-medium transition-all duration-300 ${activeSlide === "skills"
                ? "bg-[#8b5cf6] text-white shadow-[0_0_20px_rgba(139,92,246,0.4)]"
                : "bg-white/10 text-gray-200 hover:bg-white/20"
              }`}
          >
            Skills
          </button>
          <button
            onClick={() => toggleSlide("education")}
            className={`px-8 py-3 rounded-lg font-medium transition-all duration-300 ${activeSlide === "education"
                ? "bg-[#8b5cf6] text-white shadow-[0_0_20px_rgba(139,92,246,0.4)]"
                : "bg-white/10 text-gray-200 hover:bg-white/20"
              }`}
          >
            Education
          </button>
        </div>
      </div>

      {/* Right Column: Sliding Panels */}
      <div className="w-full md:w-1/2 flex items-start md:items-center relative min-h-[600px] md:min-h-0 md:h-auto z-10 pb-12 md:pb-0">
        <AnimatePresence mode="wait">
          {activeSlide === "skills" && (
            <motion.div
              key="skills"
              initial={{ opacity: 0, x: "50vw", y: "-50vh", rotate: 720, scaleY: 0.02, scaleX: 0.3 }}
              animate={{
                opacity: [0, 1, 1, 1],
                x: ["50vw", "0vw", "0vw", "0vw"],
                y: ["-50vh", "0vh", "0vh", "0vh"],
                rotate: [720, -10, 0, 0],
                scaleX: [0.3, 0.8, 0.8, 1],
                scaleY: [0.02, 0.02, 0.02, 1]
              }}
              exit={{ opacity: 0, transition: { duration: 0.3, ease: "easeOut" } }}
              transition={{ duration: 1.2, times: [0, 0.4, 0.5, 1], ease: "easeInOut" }}
              onClick={() => setActiveSlide(null)}
              className="absolute w-full max-w-2xl p-8 rounded-2xl border border-white/10 bg-[#1a1b26] shadow-2xl backdrop-blur-xl overflow-hidden origin-center cursor-pointer hover:border-white/20 transition-colors"
            >
              <h2 className="text-3xl font-bold text-[#a78bfa] mb-6 tracking-tight">Skills</h2>
              <div className="flex flex-col md:flex-row gap-8 text-gray-300 text-[15px] leading-relaxed">
                <div className="flex-1 space-y-6">
                  <div>
                    <span className="font-bold text-gray-100">Languages:</span> Python, C, HTML, CSS, R, C++, DataStructure and Algorithm, AI
                  </div>
                  <div>
                    <span className="font-bold text-gray-100">Frameworks:</span> React, Next.js, Node.js, postman, TailwindCSS, Flutter, Flask(basics and can freely use with help of AI)
                  </div>
                  <div>
                    <span className="font-bold text-gray-100">Soft Skills:</span> Team Management, Communication, Leadership, Operational and Quality check.
                  </div>
                </div>
                <div className="flex-1 space-y-6">
                  <div>
                    <span className="font-bold text-gray-100">Databases:</span> PostgreSQL, FireBase
                  </div>
                  <div>
                    <span className="font-bold text-gray-100">Dev Tools:</span> GitHub, VS Code, Antigravity
                  </div>
                  {/*<div>
                    <span className="font-bold text-gray-100">DL/ML:</span> CNN-GRU, LSTM
                  </div>*/}
                </div>
              </div>
            </motion.div>
          )}

          {activeSlide === "education" && (
            <motion.div
              key="education"
              initial={{ opacity: 0, x: "50vw", y: "-50vh", rotate: 720, scaleY: 0.02, scaleX: 0.3 }}
              animate={{
                opacity: [0, 1, 1, 1],
                x: ["50vw", "0vw", "0vw", "0vw"],
                y: ["-50vh", "0vh", "0vh", "0vh"],
                rotate: [720, -10, 0, 0],
                scaleX: [0.3, 0.8, 0.8, 1],
                scaleY: [0.02, 0.02, 0.02, 1]
              }}
              exit={{ opacity: 0, transition: { duration: 0.3, ease: "easeOut" } }}
              transition={{ duration: 1.2, times: [0, 0.4, 0.5, 1], ease: "easeInOut" }}
              onClick={() => setActiveSlide(null)}
              className="absolute w-full max-w-2xl p-8 rounded-2xl border border-white/10 bg-[#1a1b26] shadow-2xl backdrop-blur-xl overflow-hidden origin-center cursor-pointer hover:border-white/20 transition-colors"
            >
              <h2 className="text-3xl font-bold text-[#a78bfa] mb-6 tracking-tight">Education</h2>
              <div className="flex flex-col gap-8 text-gray-300 text-[15px] leading-relaxed">
                <div className="flex flex-col">
                  <div className="flex justify-between items-start">
                    <span className="font-bold text-gray-100 text-base md:text-lg">Government Engineering College, Idukki</span>
                    <span className="font-bold text-gray-100 whitespace-nowrap text-sm md:text-base">Oct. 2022 – May. 2026</span>
                  </div>
                  <div className="flex justify-between items-start mt-1">
                    <span className="italic text-gray-400">Bachelor of Technology in Information Technology</span>
                    <span className="italic text-gray-400 text-right">Idukki, Kerala</span>
                  </div>
                  <div className="mt-2">CGPA: 7.42</div>
                </div>

                <div className="flex flex-col">
                  <div className="flex justify-between items-start">
                    <span className="font-bold text-gray-100 text-base md:text-lg">GHSS, Poovathoor</span>
                    <span className="font-bold text-gray-100 whitespace-nowrap text-sm md:text-base">Completed 2022</span>
                  </div>
                  <div className="flex justify-between items-start mt-1">
                    <span className="italic text-gray-400">Class 12 (Directorate of Higher Education, Kerala)</span>
                    <span className="italic text-gray-400 text-right">Trivandrum, Kerala</span>
                  </div>
                  <div className="mt-2">Percentage: 95%</div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
