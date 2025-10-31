"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Image from "next/image";
import { motion } from "framer-motion";

const navItems = ["Home", "About", "Products", "Contact"];

export default function About() {
  const offerings = [
    {
      title: "Fire/Smoke Curtains",
      description: "Designed with advanced fire-resistant materials, these automatic or fixed curtains spring into action when every second counts. Sealing off areas helps stop flames and heat from spreading, protects your property, and gives people more time to evacuate safely.",
      image: "/assets/FireSmoke.jpg",
      gradient: "from-[#2E3192] to-[#1BFFFF]"
    },
    {
      title: "Fire-Rated Glass",
      description: "Innovative glass technology creates a vital barrier against fire and smoke, keeping escape routes safe when seconds matter most. Special glass structures form protective foam when exposed to heat, providing exceptional insulation while maintaining transparency for rescue operations.",
      image: "/assets/fire-resistant-glass.jpg",
      gradient: "from-[#FF0080] to-[#FF8C00]"
    },
    {
      title: "Fire-Rated Doors",
      description: "Comprehensive range of fire-rated doors, glazed partitions, and specialized hardware to protect your property. From wooden & metal fire doors to acoustic solutions, clean room doors, and architectural systems, we deliver reliable safety products that meet all building requirements and regulations.",
      image: "/assets/fireresistantdoor.png",
      gradient: "from-[#8E2DE2] to-[#4A00E0]"
    },
    {
      title: "LED Lightings",
      description: "Designed for offices, retail, hospitality, and public spaces with a focus on energy efficiency, aesthetics, comfort, and low maintenance. Includes baselights, linear lights, downlights, panel lights, track lights, and decorative fixtures.",
      image: "/assets/LED-Lightings.jpg",
      gradient: "from-[#FFE259] to-[#FFA751]"
    }
  ];

  return (
    <div className="min-h-screen w-full bg-[#0A0A0A] text-white">
      <div className="relative isolate overflow-hidden bg-gradient-to-b from-[#DCE9F9] via-[#CFE1F4] to-[#050505] pb-28">
        <div className="absolute -left-32 top-10 h-80 w-80 rounded-full bg-[#4BA4F0] opacity-90 blur-[180px]" />
        <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-white/80 to-transparent" />
        <div className="absolute inset-x-0 bottom-[140px] h-[220px] rounded-[120px] bg-[#040404]" />

        <div className="pt-8">
          <Header navItems={navItems} />
        </div>

        {/* Rectangular Image Section */}
        <div className="relative mx-auto w-full max-w-7xl px-6 pt-0 ">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="relative h-[580px] w-full rounded-[24px] overflow-hidden"
          >
            <Image 
              src="/assets/about.jpg"
              alt="Engineering and Technology"
              fill
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 " />
            <div className="absolute inset-0 flex items-center justify-center mt-64">
              <div className="text-center text-black">
                <motion.h1 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  className="text-5xl font-semibold leading-[1.05] tracking-tight sm:text-5xl lg:text-[64px]"
                >
                  About SEII
                </motion.h1> 
                <motion.p 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.4 }}
                  className="mt-4 text-xl font-light text-black"
                >
                  A Brief Story About The Company
                </motion.p>
              </div>
            </div>
          </motion.div>
        </div>

        <div className="relative mx-auto w-full max-w-6xl px-6 pb-24 pt-4">

          <div className="mt-16 grid gap-8 md:grid-cols-2">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="rounded-[48px] border border-white/10 bg-gradient-to-br from-[#0A0A0A] to-[#111111] p-8 md:p-12 shadow-xl"
            >
              <div className="flex items-center mb-6">
                <div className="h-1 w-12 bg-yellow-400 rounded-full"></div>
                <h2 className="ml-4 text-3xl font-semibold text-white">Who We Are</h2>
              </div>
              <div className="space-y-4">
                <p className="text-white/90 leading-relaxed">
                  SEII - Where fresh thinking meets expertise.
                </p>
                <p className="text-white/70 leading-relaxed">
                  As a dynamic, young company powered by experienced professionals, we're redefining what's possible in engineering solutions.
                </p>
                <p className="text-white/70 leading-relaxed">
                  Based in Delhi's industrial corridor, SEII combines agility and innovation with deep technical knowledge and a proven track record. Our team doesn't just solve today's challenges; we anticipate tomorrow's opportunities.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="rounded-[48px] border border-white/10 bg-gradient-to-br from-[#0A0A0A] to-[#111111] p-8 md:p-12 shadow-xl"
            >
              <div className="flex items-center mb-6">
                <div className="h-1 w-12 bg-yellow-400 rounded-full"></div>
                <h2 className="ml-4 text-3xl font-semibold text-white">Our Commitment</h2>
              </div>
              <p className="text-white/70 leading-relaxed">
                Our commitment goes beyond project completion; we build lasting partnerships through innovation, precision, and unwavering quality standards, ensuring your success in an evolving industrial landscape.
              </p>
              <div className="mt-8 flex items-center">
                <div className="relative h-16 w-16">
                  <div className="absolute inset-0 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full flex items-center justify-center">
                    <span className="text-black font-bold text-xl">2025</span>
                  </div>
                </div>
                <div className="ml-4">
                  <p className="text-white font-semibold">Year of Establishment</p>
                  <p className="text-white/70">Building the future since day one</p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Redesigned Offerings Section with Images */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mt-16 rounded-[48px] border border-white/10 bg-[#050505] p-8 md:p-12"
          >
            <h2 className="text-3xl font-semibold text-white text-center">Our Offerings</h2>
            <p className="mt-4 text-center text-white/70 max-w-3xl mx-auto">
              Speciality Engineering India Inc. delivers innovative fire safety and lighting solutions, blending advanced technology with expert-driven precision.
            </p>
            
            <div className="mt-12 grid gap-8 sm:grid-cols-2">
              {offerings.map((offering, index) => (
                <motion.div
                  key={offering.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ y: -10 }}
                  className="rounded-3xl border border-white/10 bg-[#0A0A0A] overflow-hidden transition-all duration-300 hover:border-white/20"
                >
                  <div className="relative h-48 w-full">
                    <Image 
                      src={offering.image}
                      alt={offering.title}
                      fill
                      className="object-cover"
                    />
                    <div className={`absolute inset-0 bg-gradient-to-r ${offering.gradient} opacity-20`}></div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-semibold text-white">{offering.title}</h3>
                    <p className="mt-3 text-white/70 text-sm">
                      {offering.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mt-16 rounded-[48px] border border-white/10 bg-[#050505] p-8 md:p-12"
          >
            <div className="grid gap-12 md:grid-cols-2 items-center">
              <div>
                <h2 className="text-3xl font-semibold text-white">Our Mission</h2>
                <p className="mt-6 text-white/70">
                  Speciality Engineering India Inc. delivers innovative fire safety and lighting solutions, blending advanced technology with expert-driven precision. Guided by a commitment to quality and reliability, the company safeguards lives and spaces with future-ready engineering.
                </p>
                <div className="mt-6">
                  <p className="text-white/70">
                    <span className="font-semibold">Website:</span> www.seii.co.in
                  </p>
                  <p className="mt-2 text-white/70">
                    <span className="font-semibold">Contact:</span> +91-9319-744-714
                  </p>
                  <p className="mt-2 text-white/70">
                    <span className="font-semibold">Email:</span> akhilesh@seii.co.in
                  </p>
                </div>
              </div>
              <div className="rounded-[30px] bg-gradient-to-br from-[#2E3192] to-[#1BFFFF] p-8 text-center">
                <h3 className="text-2xl font-semibold text-white">Future Ready</h3>
                
                <div className="mt-6 text-4xl font-bold text-white">
                  SPECIALITY<br/>ENGINEERING<br/>INDIA INC.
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