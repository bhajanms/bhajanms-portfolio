"use client";

import { motion } from "framer-motion";

const roles = [
  {
    id: 1,
    title: "Full Stack Developer",
    category: "Web & App",
    description: "Building scalable, responsive applications from front to back, focusing on modern frameworks like React, Next.js, and robust backend APIs.",
  },
  {
    id: 2,
    title: "Software Engineer",
    category: "Architecture",
    description: "Designing, developing, and optimizing complex software solutions with a strong foundation in algorithms and system design.",
  },
  {
    id: 3,
    title: "Network Engineer",
    category: "Infrastructure",
    description: "Architecting and managing secure, high-performance network infrastructures, ensuring seamless communication and connectivity.",
  },
  {
    id: 4,
    title: "Data Engineer",
    category: "Data Systems",
    description: "Constructing data pipelines, architectures, and deep learning models to process and analyze large datasets efficiently.",
  },
];

export default function Projects() {
  return (
    <section className="relative min-h-screen py-24 px-6 md:px-24 overflow-hidden flex items-center justify-center">
      {/* Special Background - Animated Gradient Mesh */}
      <div className="absolute inset-0 bg-[#0a0a12] z-0">
        <motion.div 
          animate={{ 
            scale: [1, 1.2, 1],
            rotate: [0, 90, 0],
            opacity: [0.3, 0.5, 0.3]
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute -top-1/4 -right-1/4 w-[800px] h-[800px] bg-purple-900/30 rounded-full blur-[120px]"
        />
        <motion.div 
          animate={{ 
            scale: [1, 1.5, 1],
            rotate: [0, -90, 0],
            opacity: [0.2, 0.4, 0.2]
          }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="absolute -bottom-1/4 -left-1/4 w-[800px] h-[800px] bg-blue-900/20 rounded-full blur-[120px]"
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto w-full">
        <motion.h3 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-6xl font-bold text-white mb-20 tracking-tight text-center drop-shadow-lg"
        >
          Interested <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400">Work</span>
        </motion.h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {roles.map((role, index) => (
            <motion.div 
              key={role.id}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              whileHover={{ y: -10 }}
              className="group relative p-8 md:p-10 rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl overflow-hidden shadow-2xl transition-all duration-500 hover:border-purple-500/30 hover:bg-white/10 hover:shadow-purple-500/20 cursor-default"
            >
              {/* Dynamic Hover Glow inside the card */}
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 via-transparent to-blue-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
              
              <div className="relative z-10 flex flex-col h-full justify-between gap-6">
                <div>
                  <p className="text-xs font-semibold text-purple-400 mb-3 uppercase tracking-widest">
                    {role.category}
                  </p>
                  <h4 className="text-3xl font-bold text-white mb-4 transition-transform duration-500 group-hover:translate-x-2">
                    {role.title}
                  </h4>
                  <p className="text-gray-300 leading-relaxed font-light text-lg">
                    {role.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
