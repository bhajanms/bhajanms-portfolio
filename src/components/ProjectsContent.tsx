"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const projects = [
  {
    id: 1,
    title: "WAYMADE",
    description: "A digital platform designed to empower homemakers by providing networking opportunities, digital services, business support, and skill development resources.",
    image: "/homemakers_app.png",
    github: "https://github.com/bhajanms/WAYMADE_PUBLIC_EMPOWERING_APP",
  },
  {
    id: 2,
    title: "Wi-Fi CSI-Based Human Activity Recognition System",
    description: "A Deep Learning-based project developed to recognize human activities and detect falls using Wi-Fi CSI signals. A human activity recognition system using Wi-Fi Channel State Information (CSI) data to classify indoor human activities accurately.",
    image: "/har_recognition.png",
    github: "https://github.com/bhajanms/Wi-Fi-CSI-Based-Human-Activity-Recognition-System",
  }
];

export default function ProjectsContent() {
  const openRepo = (url: string) => {
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="min-h-screen bg-[#121212] pt-32 px-6 md:px-24 flex flex-col relative overflow-hidden text-white">
      {/* Background Image Matching Home Page */}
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

      <div className="relative z-10 max-w-6xl mx-auto w-full">
        <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-16 flex gap-4 justify-center">
          <motion.span
            className="text-[#a78bfa] inline-block cursor-pointer"
            whileHover={{ y: [0, -10, 0] }}
            transition={{ repeat: Infinity, duration: 0.6, ease: "easeInOut" }}
          >
            My
          </motion.span>
          <motion.span
            className="text-[#a78bfa] inline-block cursor-pointer"
            whileHover={{ y: [0, -10, 0] }}
            transition={{ repeat: Infinity, duration: 0.6, ease: "easeInOut" }}
          >
            Projects
          </motion.span>
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          {projects.map((project, index) => (
            <motion.div 
              key={project.id}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="group flex flex-col bg-[#1a1b2a] rounded-xl overflow-hidden border border-white/5 hover:border-[#a78bfa]/30 transition-all duration-300 shadow-xl hover:shadow-2xl hover:shadow-[#a78bfa]/10 cursor-pointer"
            >
              <div 
                onClick={() => openRepo(project.github)}
                className="block h-full"
              >
                {/* Image Container */}
                <div className="w-full h-64 md:h-72 overflow-hidden relative">
                  <Image 
                    src={project.image} 
                    alt={project.title} 
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    priority={index < 2}
                    className="object-cover transform group-hover:scale-105 transition-transform duration-500 ease-in-out"
                  />
                </div>
                
                {/* Content Container */}
                <div className="p-8 flex flex-col flex-grow">
                  <h3 className="text-[#a78bfa] text-xl font-bold mb-4 uppercase tracking-wide">
                    {project.title}
                  </h3>
                  <p className="text-gray-300 leading-relaxed text-[15px] mb-8 flex-grow">
                    {project.description}
                  </p>
                  
                  <div className="text-gray-400 group-hover:text-white transition-colors duration-300 text-sm mt-auto">
                    Click to view GitHub &rarr;
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
