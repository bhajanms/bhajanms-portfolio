"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export default function Overlay() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Opacity transforms
  const opacity1 = useTransform(scrollYProgress, [0, 0.15, 0.2], [1, 1, 0]);
  const opacity2 = useTransform(scrollYProgress, [0.2, 0.3, 0.4, 0.45], [0, 1, 1, 0]);
  const opacity3 = useTransform(scrollYProgress, [0.45, 0.6, 0.7, 0.8], [0, 1, 1, 0]);

  // Parallax Y transforms (moving slightly opposite to scroll or faster)
  const y1 = useTransform(scrollYProgress, [0, 0.2], [0, -150]);
  const y2 = useTransform(scrollYProgress, [0.2, 0.45], [50, -100]);
  const y3 = useTransform(scrollYProgress, [0.45, 0.8], [50, -100]);

  return (
    <div 
      ref={containerRef} 
      className="absolute top-0 left-0 w-full h-[500vh] pointer-events-none z-10"
    >
      {/* Section 1: 0% scroll */}
      <div className="absolute top-[40vh] w-full flex justify-start px-6 md:px-24">
        <motion.div 
          style={{ opacity: opacity1, y: y1 }}
          className="text-left"
        >
          <h1 className="text-5xl md:text-7xl font-bold tracking-tighter text-gray-100 drop-shadow-2xl">
            BHAJAN M S
          </h1>
          <p className="mt-4 text-xl md:text-2xl text-gray-300 font-light tracking-wide max-w-md">
            B.Tech Graduate & Full-Stack Developer.
          </p>
        </motion.div>
      </div>

      {/* Section 2: 30% scroll */}
      <div className="absolute top-[30%] w-full flex justify-start px-6 md:px-24">
        <motion.div 
          style={{ opacity: opacity2, y: y2 }}
          className="max-w-2xl"
        >
          <h2 className="text-4xl md:text-6xl font-bold tracking-tighter text-gray-100 drop-shadow-2xl">
            AI & Full-Stack Development.
          </h2>
          <p className="mt-4 text-lg md:text-xl text-gray-400 font-light leading-relaxed">
            Driven IT student skilled in AI, Deep Learning, React, Next.js, and Node.js. Proficient in Python, Flutter, and Flask, with strong problem-solving skills.
          </p>
        </motion.div>
      </div>

      {/* Section 3: 60% scroll */}
      <div className="absolute top-[60%] w-full flex justify-start md:justify-end px-6 md:px-24 text-left md:text-right">
        <motion.div 
          style={{ opacity: opacity3, y: y3 }}
          className="max-w-xl"
        >
          <h2 className="text-4xl md:text-6xl font-bold tracking-tighter text-gray-100 drop-shadow-2xl">
            Building Real-World Solutions.
          </h2>
          <p className="mt-4 text-lg md:text-xl text-gray-400 font-light leading-relaxed">
            Experienced in creating a &quot;Wi-Fi CSI Human Activity Recognition system&quot; and &quot;Way-Made&quot;, a mobile platform empowering homemakers through digital services.
          </p>
        </motion.div>
      </div>
    </div>
  );
}
