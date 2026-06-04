"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [time, setTime] = useState<string>("");
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === "/";

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      setTime(now.toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true,
      }));
    };
    
    updateClock();
    const intervalId = setInterval(updateClock, 1000);
    return () => clearInterval(intervalId);
  }, []);

  const navItems = ["Home", "About", "Project", "Contact"];

  return (
    <>
      <nav className="fixed top-0 left-0 w-full z-50 px-6 py-6 flex justify-between items-start pointer-events-none">
        {/* Real-time Clock (Left Top) */}
        <div className="pointer-events-auto">
          <div className="backdrop-blur-md bg-white/5 border border-white/10 text-white/80 px-4 py-2 rounded-full text-sm font-mono tracking-wider shadow-[0_0_15px_rgba(255,255,255,0.05)]">
            {time || "Loading..."}
          </div>
        </div>

        {/* Desktop Navigation */}
        <div className={isHome ? "hidden md:flex flex-row gap-3 pointer-events-auto" : "hidden"}>
          {navItems.map((item) => {
            let href = `/#${item.toLowerCase().replace(" ", "-")}`;
            if (item === "Home") href = "/";
            if (item === "About") href = "/about";
            if (item === "Project" || item === "Projects") href = "/projects";
            if (item === "Contact") href = "/contact";

            return (
              <Link
                key={item}
                href={href}
                className="backdrop-blur-md bg-white/5 border border-white/10 hover:bg-white/15 text-white/90 px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_0_20px_rgba(255,255,255,0.1)]"
              >
                {item}
              </Link>
            );
          })}
        </div>

        {/* Mobile Hamburger Icon */}
        <div className={isHome ? "md:hidden pointer-events-auto" : "pointer-events-auto"}>
          <button 
            onClick={() => setIsOpen(true)}
            className="backdrop-blur-md bg-white/5 border border-white/10 text-white/90 p-2 rounded-full hover:bg-white/15 transition-all"
          >
            <Menu size={20} />
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-[60] bg-[#121212]/80 backdrop-blur-2xl flex flex-col items-center justify-center pointer-events-auto"
          >
            {/* Thematic Background Image for Mobile Menu */}
            <div 
              className="absolute inset-0 z-0 opacity-40" 
              style={{ 
                backgroundImage: "url('/sequence/frame_000_delay-0.062s.webp')", 
                backgroundSize: "cover", 
                backgroundPosition: "center",
                filter: "blur(20px)"
              }} 
            />
            
            <button 
              onClick={() => setIsOpen(false)}
              className="absolute top-6 right-6 text-white/60 hover:text-white p-2 z-10"
            >
              <X size={28} />
            </button>
            <div className="flex flex-col gap-8 text-center z-10">
              {navItems.map((item) => {
                let href = `/#${item.toLowerCase().replace(" ", "-")}`;
                if (item === "Home") href = "/";
                if (item === "About") href = "/about";
                if (item === "Project" || item === "Projects") href = "/projects";
                if (item === "Contact") href = "/contact";

                return (
                  <Link
                    key={item}
                    onClick={() => setIsOpen(false)}
                    href={href}
                    className="backdrop-blur-md bg-white/5 border border-white/10 hover:bg-white/15 text-white px-12 py-4 rounded-full text-2xl font-bold tracking-wide transition-all duration-300 hover:scale-105 hover:shadow-[0_0_20px_rgba(255,255,255,0.15)] w-64 mx-auto"
                  >
                    {item}
                  </Link>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
