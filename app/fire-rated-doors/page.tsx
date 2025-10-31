"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Image from "next/image";
import { motion } from "framer-motion";

const navItems = ["Home", "About", "Products", "Contact"];

const features = [
  {
    title: "120-Minute Fire Rating with Multi-Layer Construction",
    description: "Fire Rating 120 mins with Shutter Thickness 46 mm and fire rated insulation. Critical for industrial escape routes and equipment rooms.",
    icon: "120",
    image: "/assets/120-Minute.png"
  },
  {
    title: "Galvanized Steel Construction with Multiple Hardware Options",
    description: "Frame Thickness - 1.20 mm/ 1.60 mm Galvanized Steel, Shutter Sheet Thickness – 1.0 / 1.2 mm Galvanized Steel with Fire Rated Panic Bar and Mortise Dead Lock Set options for emergency exits and controlled access.",
    icon: "GS",
    image: "/assets/doorsteel.png"      
  },
  {
    title: "Optional Fire-Rated Vision Panels with Custom Finishes",
    description: "2hrs. Fire rated Toughened clear Glass with Powder Coating in desired RAL Shade Code, Wood Grain Finishes available. Security rooms use vision panels for monitoring with architectural integration.",
    icon: "VP",
    image: "/assets/doorvision.png"
  },
  {
    title: "Premium Hardwood Construction with Fire-Rated Insulation",
    description: "Hardwood teak frame with fire-rated mineral wool and calcium silicate board, offering aesthetic appeal and fire safety for hotels and residences.",
    icon: "HW",
    image: "/assets/doorwood.png"
  },
  {
    title: "Advanced Intumescent Sealing System",
    description: "Healthcare facilities use intumescent seals to prevent smoke infiltration in patient areas, ensuring clean air during evacuations and protecting critical medical equipment.",
    icon: "AS",
    image: "/assets/doorintumescent.png"
  },
  {
    title: "Dual Fire Rating Options (60/120 Minutes)",
    description: "Office buildings use 60-minute doors for general areas and 120-minute doors for server rooms and electrical panels requiring extended protection.",
    icon: "DR",
    image: "/assets/DualFire.png"
  }
];

export default function FireRatedDoors() {
  return (
    <div className="min-h-screen w-full bg-[#0A0A0A] text-white overflow-hidden">
      <div className="relative isolate overflow-hidden bg-gradient-to-b from-[#DCE9F9] via-[#CFE1F4] to-[#050505] pb-16 pt-0 mt-0 -top-0">
        {/* Animated background elements */}
        <motion.div 
          className="absolute -left-32 top-10 h-60 w-60 rounded-full bg-[#4BA4F0] opacity-70 blur-[150px] md:h-80 md:w-80 md:opacity-90 md:blur-[180px]"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.5, 0.8, 0.5],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            repeatType: "reverse",
          }}
        />
        <motion.div 
          className="absolute -right-20 top-1/3 h-40 w-40 rounded-full bg-[#f6d365] opacity-50 blur-[120px] md:-right-32 md:top-1/3 md:h-60 md:w-60 md:opacity-70 md:blur-[150px]"
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            repeatType: "reverse",
          }}
        />
        <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-white/80 to-transparent md:h-32" />
        <div className="absolute inset-x-0 bottom-[100px] h-[150px] rounded-[80px] bg-[#040404] md:bottom-[140px] md:h-[220px] md:rounded-[120px]" />

        <div className="pt-8">
          <Header navItems={navItems} />
        </div>

        {/* Hero Section */}
        <div className="relative mx-auto w-full max-w-7xl px-4 pt-0 sm:px-6">
          <div className="relative h-[400px] w-full rounded-[20px] overflow-hidden md:h-[580px] md:rounded-[24px]">
            <Image 
              src="/assets/doorfire.jpg"
              alt="Fire-Rated Doors"
              fill
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 " />
            <div className="absolute inset-0 flex items-center">
              <div className="text-left text-white px-4 sm:px-8 md:pl-16">
                <motion.h1 
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5 }}
                  className="text-3xl font-bold leading-[1.1] tracking-tight sm:text-4xl md:text-5xl lg:text-6xl"
                >
                  Fire Rated Door
                </motion.h1> 
                <motion.p 
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.1 }}
                  className="mt-4 text-lg font-light text-white/90 max-w-md sm:max-w-lg sm:text-xl md:mt-6 md:max-w-2xl md:text-xl"
                >
                  Comprehensive range of fire-rated doors and specialized hardware for property protection
                </motion.p>
              </div>
            </div>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-6xl px-4 pb-16 pt-12 sm:px-6 md:pb-24 md:pt-16">
          
          {/* Product Overview Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mt-8 rounded-[32px] border border-white/10 bg-[#050505] p-6 shadow-xl sm:p-8 md:mt-8 md:rounded-[48px] md:p-10 lg:p-12"
          >
            <div className="grid gap-8 md:grid-cols-2 md:items-center md:gap-12">
              <div>
                <motion.h2 
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                  className="text-2xl font-semibold text-white sm:text-3xl"
                >
                  Reliable Fire Protection
                </motion.h2>
                <motion.p 
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.1 }}
                  className="mt-4 text-white/80 leading-relaxed text-base sm:text-lg md:mt-6 md:text-lg text-justify"
                >
                  We offer a comprehensive range of fire-rated doors, glazed partitions, and specialized hardware to protect your property. From wooden & metal fire doors to acoustic solutions, clean room doors, and architectural systems, we deliver reliable safety products that meet all building requirements and regulations.
                </motion.p>
              </div>
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="rounded-2xl overflow-hidden shadow-xl"
              >
                <Image 
                  src="/assets/firedoor.jpg"
                  alt="Fire-Rated Door System"
                  width={500}
                  height={400}
                  className="object-cover w-full h-auto rounded-2xl"
                />
              </motion.div>
            </div>
          </motion.div>
          
          {/* Key Features in Single Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mt-12 rounded-[32px] border border-white/10 bg-gradient-to-br from-[#0A0A0A] to-[#121212] p-6 shadow-xl sm:p-8 md:mt-16 md:rounded-[48px] md:p-10 lg:p-12"
          >
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-2xl font-semibold text-white text-center sm:text-3xl"
            >
              KEY FEATURES
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-center text-white/70 max-w-md mx-auto mt-3 text-base sm:text-lg md:mt-4 md:max-w-2xl"
            >
              Advanced engineering meets elegant design in our fire-rated door solutions
            </motion.p>
            
            <div className="mt-8 grid gap-6 sm:gap-8 md:mt-10 md:grid-cols-2">
              {features.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  whileHover={{ y: -8, scale: 1.02 }}
                  className="rounded-2xl border border-white/10 bg-gradient-to-b from-[#121212] to-[#0A0A0A] p-5 hover:border-yellow-400/30 transition-all duration-300 shadow-lg group sm:p-6"
                >
                  <motion.div
                    whileHover={{ scale: 1.03 }}
                    className="rounded-xl overflow-hidden mb-5 sm:mb-6"
                  >
                    <div className="relative h-48 w-full rounded-lg overflow-hidden sm:h-52">
                      <Image 
                        src={feature.image}
                        alt={feature.title}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                    </div>
                  </motion.div>
                  <div className="flex items-start gap-4 sm:gap-6">
                    <motion.div
                      whileHover={{ scale: 1.1 }}
                      className="flex-shrink-0"
                    >
                      <div className={`flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-[#f6d365] to-[#fda085] shadow-md group-hover:shadow-yellow-500/20 transition-all duration-300 sm:h-16 sm:w-16 sm:rounded-2xl`}>
                        <span className="text-base font-bold text-[#0A0A0A] sm:text-lg">{feature.icon}</span>
                      </div>
                    </motion.div>
                    <div className="flex-1">
                      <motion.h3 
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.3 }}
                        className="text-lg font-semibold text-white group-hover:text-yellow-300 transition-colors duration-300 sm:text-xl"
                      >
                        {feature.title}
                      </motion.h3>
                      <motion.p 
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.3, delay: 0.1 }}
                        className="mt-3 text-white/70 leading-relaxed text-sm sm:text-base"
                      >
                        {feature.description}
                      </motion.p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
      <Footer />
    </div>
  );
}