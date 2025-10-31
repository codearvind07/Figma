"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Image from "next/image";
import { motion } from "framer-motion";

const navItems = ["Home", "About", "Products", "Contact"];

const products = [
  {
    series: "HERO-FIRE",
    model: "EW 30",
    description: "Mano and Insulating glass",
    type: "Fire Resistance"
  },
  {
    series: "HERO-FIRE",
    model: "EW 60",
    description: "Mono and Insulating glass",
    type: "Fire Resistance"
  },
  {
    series: "HERO-FIRE",
    model: "EW 90",
    description: "Mono and Insulating glass",
    type: "Fire Resistance"
  },
  {
    series: "HERO-FIRE",
    model: "EW 120",
    description: "Mono and insulating glass",
    type: "Fire Resistance"
  },
  {
    series: "HERO-FIRE",
    model: "EI 30",
    description: "Mono and Insulating glass",
    type: "Fire Insulation"
  },
  {
    series: "HERO-FIRE",
    model: "EI 60",
    description: "Mono and Insulating glass",
    type: "Fire Insulation"
  },
  {
    series: "HERO-FIRE",
    model: "EI 90",
    description: "Mono and Insulating glass",
    type: "Fire Insulation"
  },
  {
    series: "HERO-FIRE",
    model: "EI 120",
    description: "Mono and insulating glass",
    type: "Fire Insulation"
  },
  {
    series: "HERO-FIRE®",
    model: "EI 30 GGT",
    description: "Full-glass door",
    type: "Fire Insulation"
  },
  {
    series: "HERO-FIRE",
    model: "A 60",
    description: "Mono and Insulating glass",
    type: "Maritime Applications"
  },
  {
    series: "HERO-FIRE©",
    model: "SAO",
    description: "Mono glass",
    type: "Maritime Applications"
  },
  {
    series: "HERO-FIRE",
    model: "SA 60",
    description: "Insulating glass",
    type: "Maritime Applications"
  }
];

export default function FireRatedGlass() {
  return (
    <div className="min-h-screen w-full bg-[#0A0A0A] text-white">
      <div className="relative isolate overflow-hidden bg-gradient-to-b from-[#DCE9F9] via-[#CFE1F4] to-[#050505] pb-28">
        <div className="absolute -left-32 top-10 h-80 w-80 rounded-full bg-[#4BA4F0] opacity-90 blur-[180px]" />
        <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-white/80 to-transparent" />
        <div className="absolute inset-x-0 bottom-[140px] h-[220px] rounded-[120px] bg-[#040404]" />

        <div className="pt-8">
          <Header navItems={navItems} />
        </div>

        {/* Hero Section */}
        <div className="relative mx-auto w-full max-w-7xl px-6 pt-0 ">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="relative h-[580px] w-full rounded-[24px] overflow-hidden"
          >
            <Image 
              src="/assets/fire-rated-glass.jpg"
              alt="Fire-Rated Glass"
              fill
              className="object-full"
              priority
            />
            <div className="absolute inset-0 " />
            <div className="absolute inset-0 flex items-center">
              <div className="ext-left text-black pl-8 md:pl-16">
                <motion.h1 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  className="text-4xl text-black font-bold leading-[1.2] tracking-tight sm:text-5xl lg:text-6xl"
                >
                  Fire Resistence
                </motion.h1> 
                <motion.p 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  className="mt-6 text-xl font-light text-black max-w-4xl mx-auto"
                >
                  Advanced Fire-Resistant Glass Solutions
                </motion.p>
              </div>
            </div>
          </motion.div>
        </div>

        <div className="relative mx-auto w-full max-w-6xl px-6 pb-24 pt-16">
          
          {/* Text Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mt-8 rounded-[48px] border border-white/10 bg-[#050505] p-8 md:p-12 shadow-2xl"
          >
            <div className="grid gap-12 md:grid-cols-2 items-center">
              <div>
                <h2 className="text-3xl font-bold text-white">
                  PROTECTING LIVES WITH<br/>ADVANCED FIRERESISTANT GLASS
                </h2>
                <p className="mt-6 text-white/80 leading-relaxed text-lg text-justify">
                  An innovative glass technology creates a vital barrier against fire and smoke, keeping escape routes safe when seconds matter most. Special glass structures form protective foam when exposed to heat, providing exceptional insulation while maintaining transparency for rescue operations. Trust our proven fire protection solutions.
                </p>
                <div className="mt-8">
                  <p className="text-3xl font-bold text-yellow-400">
                    <Image
                      src="/assets/FireView Glasses.jpg"
                      alt="Logo"
                      width={100}   
                      height={100}
                      className="rounded-full shadow-[0_0_20px_5px_rgba(255,215,0,0.5)]"
                    />
                  </p>
                  <p className="mt-4 text-xl text-white">SAFETY I SECURITY I GLASS</p>
                </div>
              </div>
              <div className="rounded-2xl overflow-hidden shadow-xl">
                <Image 
                  src="/assets/glassfirerated.jpg"
                  alt="Fire-Rated Glass Technology"
                  width={500}
                  height={400}
                  className="object-cover rounded-2xl"
                />
              </div>
            </div>
          </motion.div>
          
          {/* Product Range in Single Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mt-16 rounded-[48px] border border-white/10 bg-gradient-to-br from-[#0A0A0A] to-[#111111] p-8 md:p-12 shadow-2xl"
          >
            <div className="text-center mb-12">
              <h2 className="text-3xl font-semibold text-white">HERO-FIRE Product Range</h2>
              <div className="mt-4 h-1 w-24 bg-gradient-to-r from-yellow-400 to-orange-500 mx-auto rounded-full"></div>
            </div>
            
            <div className="space-y-16">
              {/* Fire Resistance Products */}
              <div>
                <div className="text-center mb-8">
                  <h3 className="text-2xl font-semibold text-white">Glass products for smoke-resistant and flame-resistant integrity with reduced heat radiation:</h3>
                </div>
                
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                  {products.filter(p => p.type === "Fire Resistance").map((product, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: index * 0.1 }}
                      whileHover={{ y: -10, scale: 1.03 }}
                      className="rounded-2xl border border-white/10 bg-gradient-to-br from-[#111111] to-[#0A0A0A] p-6 text-center hover:border-yellow-400/50 transition-all duration-300 shadow-lg"
                    >
                      <div className="mb-4">
                        <div className="flex h-16 w-16 items-center mb-4">
                        </div>
                        <p className="text-lg font-semibold text-white">{product.series}</p>
                        <p className="text-2xl font-bold text-yellow-400 mt-2">{product.model}</p>
                      </div>
                      <p className="text-white/70 text-sm">{product.description}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
              
              {/* Fire Insulation Products */}
              <div className="pt-8 border-t border-white/10">
                <div className="text-center mb-8">
                  <h3 className="text-2xl font-semibold text-white">Glass products for smoke-proof and flame-proof room closure in compliance with the temperature limit on the side facing away from the fire:</h3>
                </div>
                
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                  {products.filter(p => p.type === "Fire Insulation").map((product, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: index * 0.1 }}
                      whileHover={{ y: -10, scale: 1.03 }}
                      className="rounded-2xl border border-white/10 bg-gradient-to-br from-[#111111] to-[#0A0A0A] p-6 text-center hover:border-yellow-400/50 transition-all duration-300 shadow-lg"
                    >
                      <div className="mb-4">
                        <div className="flex h-16 w-16 items-center  mx-auto mb-4">
                        </div>
                        <p className="text-lg font-semibold text-white">{product.series}</p>
                        <p className="text-2xl font-bold text-yellow-400 mt-2">{product.model}</p>
                      </div>
                      <p className="text-white/70 text-sm">{product.description}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
              
              {/* Maritime Applications Products */}
              <div className="pt-8 border-t border-white/10">
                <div className="text-center mb-8">
                  <h3 className="text-2xl font-semibold text-white">Glass products for fire protection for use in maritime applications:</h3>
                </div>
                
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                  {products.filter(p => p.type === "Maritime Applications").map((product, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: index * 0.1 }}
                      whileHover={{ y: -10, scale: 1.03 }}
                      className="rounded-2xl border border-white/10 bg-gradient-to-br from-[#111111] to-[#0A0A0A] p-6 text-center hover:border-yellow-400/50 transition-all duration-300 shadow-lg"
                    >
                      <div className="mb-4">
                        <div className="flex h-16 w-16 items-center  mx-auto mb-4">
                        </div>
                        <p className="text-lg font-semibold text-white">{product.series}</p>
                        <p className="text-2xl font-bold text-yellow-400 mt-2">{product.model}</p>
                      </div>
                      <p className="text-white/70 text-sm">{product.description}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
      <Footer />
    </div>
  );
}