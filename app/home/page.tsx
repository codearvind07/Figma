"use client";

import { useMemo, useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import HeroSlider from "@/components/HeroSlider";
import Image from "next/image";
import AssociatedBrands from "../associatedbrands/page";

const navItems = ["Home", "About", "Products", "Contact"];

const heroMetrics = [
  { label: "Fire/Smoke Curtains", description: "Advanced protection systems" },
  { label: "Fire-Rated Glass", description: "Safety and transparency combined" },
  { label: "Fire-Rated Doors", description: "Secure entry with fire resistance" },
  { label: "LED Lightings", description: "Energy-efficient illumination" },
];

const features = [
  {
    title: "Fire Curtains/Smoke Curtain",
    description:
      "Designed with advanced fireresistant materials, these automatic or fixed curtains spring into action when every second counts. Sealing off areas helps stop flames and heat from spreading, protects your property, and gives people more time to evacuate safely. More than safety, it's peace of mind, built right into your spаce.",
    media: "/assets/FireSmoke.jpg",
    accent: "from-[#2E3192] via-[#1BFFFF] to-[#1BFFFF]",
  },
  {
    title: "Fire Rated Door",
    description:
      "We offer a comprehensive range of fire-rated doors, glazed partitions, and specialized hardware to protect your property. From wooden & metal fire doors to acoustic solutions, clean room doors, and architectural systems, we deliver reliable safety products that meet all building requirements and regulations.",
    media: "/assets/fireresistantdoor.png",
    accent: "from-[#FF0080] via-[#FF8C00] to-[#FF8C00]",
  },
  {
    title: "Commercial LED Lightings",
    description:
      "Designed for offices, retail, hospitality, and public spaces with a focus on energyefficiency, aesthetics, comfort, and lowmaintenance. Includes baselights, linear lights, downlights, panel lights, track lights, and decorative fixtures.",
    media: "/assets/LED-Lightings.jpg",
    accent: "from-[#8E2DE2] via-[#4A00E0] to-[#4A00E0]",
   
  },
  {
    title: "Fire Rated Glass",
    description:
      "Designed for modern buildings, commercial complexes, and public infrastructure with a focus on safety, transparency, aesthetics, and durability. Fire-Rated Glass offers superior fire resistance while maintaining natural light and design elegance. Available in clear, laminated, and insulated variants for doors, partitions, facade, and windows.",
    media: "/assets/Fire-Rated.jpg",
    accent: "from-[#8E2DE2] via-[#4A00E0] to-[#4A00E0]",
   
  },
  {
    title: "Stronger Through SEII Partnerships",
    description:
      "Partnerships are the foundation of our success. By joining hands with industry pioneers and strategic allies, SEII harnesses the power of collective innovation to shape sustainable, intelligent infrastructures. Every collaboration strengthens our vision of a connected, secure, and future-focused world.",
    portraits: ["/assets/lighting1.png", "/assets/glass.png", "/assets/glass1.png", "/assets/curtains.png"],
    accent: "from-[#FFE259] via-[#FFA751] to-[#FFA751]",
  },
];

const PortraitGallery = ({ portraits }: { portraits: string[] }) => {
  const [shuffledPortraits, setShuffledPortraits] = useState(portraits);

  useEffect(() => {
    const interval = setInterval(() => {
      setShuffledPortraits((prev) => {
        const shuffled = [...prev];
        // Simple shuffle: move the first element to the end
        shuffled.push(shuffled.shift()!);
        return shuffled;
      });
    }, 2000); // Swap every 2 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
      <AnimatePresence>
        {shuffledPortraits.map((portrait) => (
          <motion.div
            key={portrait}
            layout
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ type: "spring", stiffness: 100, damping: 20 }}
            className="overflow-hidden rounded-[20px] border border-white/10 bg-gradient-to-br from-white/10 via-white/5 to-black/30"
          >
            <Image src={portrait} alt="Portrait" width={150} height={150} className="h-full w-full object-cover" />
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};

export default function Home() {
  const featureColumns = useMemo(
    () =>
      features.map((feature, idx) => {
        const isEven = idx % 2 === 0;
        return (
          <motion.section
            key={feature.title}
            initial={{ opacity: 0, y: 48 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: idx * 0.1 }}
            className="grid gap-10 rounded-[48px] border border-white/10 bg-[#050505] p-8 md:p-12 lg:grid-cols-[1.1fr_1fr]"
          >
            <div className={`space-y-6 ${!isEven ? "lg:order-2" : ""}`}>
              <motion.h3
                className="text-3xl md:text-[40px] font-semibold tracking-tight leading-snug"
                initial={{ y: 24, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ delay: idx * 0.1 + 0.1 }}
              >
                {feature.title}
              </motion.h3>
              <p className="text-base md:text-lg max-w-xl text-white/70">
                {feature.description}
              </p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex h-12 items-center justify-center rounded-full bg-white px-8 text-base font-semibold text-black shadow-[0_12px_30px_rgba(0,0,0,0.25)]"
              >
                Start
              </motion.button>
            </div>

            {feature.media ? (
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ delay: idx * 0.1 + 0.2 }}
                className={`relative mx-auto flex w-full max-w-[320px] flex-col items-center ${isEven ? "" : "lg:order-1"}`}
              >
                <div className="relative w-full">
                  <div
                    className={`absolute -inset-5 rounded-[48px] blur-3xl bg-gradient-to-br ${feature.accent} opacity-70`}
                  />
                  <div className="relative overflow-hidden rounded-[40px] border border-white/10">
                    <Image
                      src={feature.media}
                      alt={feature.title}
                      width={320}
                      height={240}
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>
                
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0, x: 48 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ delay: idx * 0.1 + 0.2 }}
                className={`flex flex-col gap-6 ${isEven ? "" : "lg:order-1"}`}
              >
                <PortraitGallery portraits={feature.portraits || []} />
                <div className="relative overflow-hidden rounded-[20px] border border-white/10">
                  <Image
                    src="/assets/poster.png"
                    alt="Additional Gallery Image"
                    width={300}
                    height={200}
                    className="h-full w-full object-cover"
                  />
                </div>
              </motion.div>
            )}
          </motion.section>
        );
      }),
    []
  );

  return (
    <div className="min-h-screen w-full bg-[#0A0A0A] text-white">
      <div className="relative isolate overflow-hidden bg-gradient-to-b from-[#DCE9F9] via-[#CFE1F4] to-[#050505] pb-28">
        <div className="absolute -left-32 top-10 h-80 w-80 rounded-full bg-[#4BA4F0] opacity-90 blur-[180px] hidden sm:block" />
        <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-white/80 to-transparent" />
        <div className="absolute inset-x-0 bottom-[140px] h-[220px] rounded-[120px] bg-[#040404] hidden sm:block" />

        <div className="pt-8">
          <Header navItems={navItems} />
        </div>

        <div className="relative mx-auto grid w-full max-w-6xl gap-8 sm:gap-12 px-4 sm:px-6 pb-16 sm:pb-24 pt-0 -mt-2 lg:grid-cols-[1.1fr_0.9fr]">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8 sm:space-y-10"
          >
           
            <div className="space-y-3 text-black">
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1, duration: 0.8 }}
                className="text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl lg:text-[64px]"
              >
                Fire & Smoke Protection Solutions
              </motion.h1>
              <p className="max-w-lg text-base font-light text-black/70 md:text-lg">
                Advanced fire-rated doors, glass systems, curtains, and LED lighting for comprehensive safety and protection
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-6">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.96 }}
                className="inline-flex h-12 shrink-0 items-center justify-between rounded-full bg-white pl-6 pr-2 text-sm font-semibold text-black shadow-[0_10px_30px_rgba(0,0,0,0.2)]"
              >
                <span className="tracking-[0.3em]">Let's</span>
                <span className="ml-4 flex items-center gap-1 rounded-full bg-black px-2 py-1 text-white">
                  <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-white text-xs font-medium text-black">G</span>
                  <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-white text-xs font-medium text-black">O</span>
                </span>
              </motion.button>

              <div className="flex items-center gap-4">
                {["/assets/fire.png", "/assets/glass.png", "/assets/door.png"].map((badge, badgeIdx) => (
                  <motion.span
                    key={badgeIdx}
                    whileHover={{ y: -6 }}
                    transition={{ type: "spring", stiffness: 400, damping: 20 }}
                    className={`inline-flex h-14 w-14 items-center justify-center overflow-hidden rounded-3xl border border-black/10 bg-white/70 p-1 shadow-[0_12px_24px_rgba(0,0,0,0.12)] ${
                      badgeIdx === 1 ? "-translate-y-2" : ""
                    }`}
                  >
                    <Image src={badge} alt="Badge" width={56} height={56} className="h-full w-full object-cover" />
                  </motion.span>
                ))}
              </div>
            </div>
            <motion.div
              initial={{ opacity: 0, x: -30, rotate: -6 }}
              animate={{ opacity: 1, x: 0, rotate: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              className="pointer-events-none mt-10 hidden max-w-[320px] rounded-[40px] border border-black/10 bg-white/80 p-4 shadow-[0_20px_50px_rgba(0,0,0,0.25)] md:block"
            >
              <div className="overflow-hidden rounded-[28px] relative">
                <Image src="/assets/glassfire.jpg" alt="Innovation detail" width={320} height={200} className="h-full w-full object-cover" />
              </div>
            </motion.div>
            {/* Advanced Tech Integration - Moved below the image */}
            <div className="mt-4 hidden md:block text-center">
              <h3 className="text-xl font-semibold text-white">Speciality Engineering India Inc. delivers innovative fire safety and lighting solutions, blending advanced technology with expert-driven precision.</h3>
            </div>
          </motion.div>

          {/* Hero Image Slider */}
          <div className="order-first lg:order-last flex justify-center">
            <HeroSlider />
          </div>
        </div>
      </div>

       <main className="relative z-10 mx-auto flex w-full max-w-6xl flex-col gap-16 px-6 pb-32 pt-12">
        <div className="grid gap-10 rounded-[60px] border border-white/10 bg-gradient-to-r from-white/5 via-transparent to-white/5 px-6 py-12 text-white md:grid-cols-[1fr_auto] md:items-center md:px-12">
          <div className="space-y-4">
            <p className="max-w-sm text-sm text-white/70">
              Our Offerings - SEII Products & Solutions
            </p>
            <div className="flex flex-wrap items-center gap-10">
              {heroMetrics.map((metric) => (
                <div key={metric.label} className="text-white">
                  <p className="text-3xl font-semibold md:text-4xl">{metric.label}</p>
                  <p className="text-xs uppercase tracking-[0.3em] text-white/50">{metric.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6 max-w-md mx-auto">
            {["/assets/car1.png", "/assets/car2.png", "/assets/car4.png", "/assets/feature-icon-1.png"].map((badge, index) => (
              <motion.span
                key={index}
                initial={{ 
                  opacity: 0, 
                  x: index < 2 ? -50 : 50 
                }}
                whileInView={{ 
                  opacity: 1, 
                  x: 0 
                }}
                viewport={{ once: true }}
                transition={{ 
                  duration: 0.6, 
                  delay: index * 0.1 
                }}
                className="inline-flex h-24 w-24 items-center justify-center overflow-hidden rounded-3xl border border-white/10 bg-white/10 mx-auto"
              >
                <Image src={badge} alt="Badge" width={96} height={96} className="h-full w-full object-cover" />
              </motion.span>
            ))}
          </div>
        </div>

        <div className="grid gap-12 rounded-[60px] bg-gradient-to-b from-black via-[#040404] to-[#060606] p-8 md:p-12">
          {featureColumns}
        </div>
            <AssociatedBrands />
        <Footer />
      </main>
    </div>
  );
}