"use client";

import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";

// Array of hero images for the slider
const heroImages = [
  {
    src: "/assets/FireSmoke.jpg",
    alt: "Digital interface",
    innovators: "567K+ Innovators",
    touchpoints: "169M Digital Touchpoints"
  },
  {
    src: "/assets/Fire-Rated.jpg",
    alt: "Technology showcase",
    innovators: "580K+ Innovators",
    touchpoints: "180M Digital Touchpoints"
  },
  {
    src: "/assets/LED-Lightings.jpg",
    alt: "Innovation lab",
    innovators: "600K+ Innovators",
    touchpoints: "200M Digital Touchpoints"
  },
  {
    src: "/assets/fireresistantdoor.png",
    alt: "Future technology",
    innovators: "620K+ Innovators",
    touchpoints: "220M Digital Touchpoints"
  }
];

export default function HeroSlider() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  
  // Auto-advance the slider every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % heroImages.length);
    }, 5000);
    
    return () => clearInterval(interval);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.3 }}
      className="relative ml-auto h-[320px] sm:h-[400px] md:h-[520px] w-full max-w-full sm:max-w-[500px] md:max-w-[600px] overflow-hidden rounded-[40px] sm:rounded-[80px] md:rounded-[160px] bg-white shadow-[0_40px_100px_rgba(0,0,0,0.3)] drop-shadow-2xl border-4 border-gray z-10"
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={currentImageIndex}
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -100 }}
          transition={{ duration: 0.5 }}
          className="absolute inset-0"
        >
          <Image
            src={heroImages[currentImageIndex].src}
            alt={heroImages[currentImageIndex].alt}
            fill
            className="absolute inset-0 h-full w-full object-cover"
            priority 
          />
          <div className="absolute inset-x-4 sm:inset-x-6 md:inset-x-8 bottom-8 sm:bottom-12 md:bottom-11 rounded-[40px] sm:rounded-[80px] md:rounded-[120px] border border-white/20 bg-black/70 p-2 sm:p-3 md:p-4 text-center">
            <p className="text-[10px] sm:text-xs uppercase tracking-[0.3em] sm:tracking-[0.5em] text-white/50">{heroImages[currentImageIndex].innovators}</p>
            <p className="pt-1 sm:pt-2 text-base sm:text-xl font-semibold text-white">{heroImages[currentImageIndex].touchpoints}</p>
          </div>
          <div className="absolute -left-6 sm:-left-8 md:-left-12 top-6 sm:top-8 md:top-12 h-16 sm:h-20 md:h-24 w-16 sm:w-20 md:w-24 rounded-full bg-[#1BFFFF]/60 blur-2xl" />
          <div className="absolute -right-6 sm:-right-8 md:-right-10 bottom-6 sm:bottom-8 md:bottom-10 h-16 sm:h-20 md:h-24 w-16 sm:w-20 md:w-24 rounded-full bg-[#2E3192]/60 blur-2xl" />
        </motion.div>
      </AnimatePresence>
      
      {/* Navigation Dots */}
      <div className="absolute bottom-4 left-1/2 z-10 flex -translate-x-1/2 gap-2">
        {heroImages.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentImageIndex(index)}
            className={`h-1.5 w-1.5 sm:h-2 sm:w-2 rounded-full transition-all ${
              index === currentImageIndex ? 'w-4 sm:w-6 bg-white' : 'bg-white/50'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </motion.div>
  );
}