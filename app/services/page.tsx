"use client";

import Header from "@/components/Header";
import { motion } from "framer-motion";
import Footer from "@/components/Footer";
import Image from "next/image";

const navItems = ["Home", "About", "Services", "Contact"];

const services = [
  {
    title: "Fire/Smoke Curtains",
    description: "Designed with advanced fire-resistant materials, these automatic or fixed curtains spring into action when every second counts. Sealing off areas helps stop flames and heat from spreading, protects your property, and gives people more time to evacuate safely.",
    icon: "FC",
    features: [
      "Automatic Fire Compartmentation",
      "Certified Fire Resistance Standards",
      "Flexible and Easy Installation",
      "Complies with NBC Guidelines"
    ],
    gradient: "from-[#2E3192] to-[#1BFFFF]"
  },
  {
    title: "Fire-Rated Glass",
    description: "An innovative glass technology creates a vital barrier against fire and smoke, keeping escape routes safe when seconds matter most. Special glass structures form protective foam when exposed to heat, providing exceptional insulation while maintaining transparency for rescue operations.",
    icon: "FG",
    features: [
      "Hero-Fire EW 30/60/90/120",
      "Hero-Fire EI 30/60/90/120",
      "Hero-Fire A 60/SAA 60",
      "Maritime Applications"
    ],
    gradient: "from-[#FF0080] to-[#FF8C00]"
  },
  {
    title: "Fire-Rated Doors",
    description: "We offer a comprehensive range of fire-rated doors, glazed partitions, and specialized hardware to protect your property. From wooden & metal fire doors to acoustic solutions, clean room doors, and architectural systems, we deliver reliable safety products that meet all building requirements and regulations.",
    icon: "FD",
    features: [
      "120-Minute Fire Rating",
      "Galvanized Steel Construction",
      "Fire-Rated Vision Panels",
      "Premium Hardwood Options"
    ],
    gradient: "from-[#8E2DE2] to-[#4A00E0]"
  },
  {
    title: "LED Lightings",
    description: "Designed for offices, retail, hospitality, and public spaces with a focus on energy efficiency, aesthetics, comfort, and low maintenance. Includes baselights, linear lights, downlights, panel lights, track lights, and decorative fixtures.",
    icon: "LL",
    features: [
      "High efficacy (up to 140lm/W)",
      "Dimmable options",
      "Long life up to 50,000 hours",
      "Industrial & Street Lighting"
    ],
    gradient: "from-[#FFE259] to-[#FFA751]"
  }
];

export default function Services() {
  return (
    <div className="min-h-screen w-full bg-[#0A0A0A] text-white">
      <div className="relative isolate overflow-hidden bg-gradient-to-b from-[#DCE9F9] via-[#CFE1F4] to-[#050505] pb-28">
        <div className="absolute -left-32 top-10 h-80 w-80 rounded-full bg-[#4BA4F0] opacity-90 blur-[180px]" />
        <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-white/80 to-transparent" />
        <div className="absolute inset-x-0 bottom-[140px] h-[220px] rounded-[120px] bg-[#040404]" />

        <Header navItems={navItems} />

        <div className="relative mx-auto w-full max-w-6xl px-6 pb-24 pt-16">
          <div className="text-center">
            <h1 className="text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl lg:text-[64px] text-black">
              Our Products
            </h1>
            <p className="mt-6 max-w-2xl mx-auto text-base font-light text-black/70 md:text-lg">
              Specialized Solutions for Fire Safety and Lighting
            </p>
          </div>

          <div className="mt-16 grid gap-8 sm:gap-6 md:grid-cols-2 lg:grid-cols-2">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="rounded-[40px] border border-white/10 bg-[#050505] p-6 sm:p-8 hover:border-white/20 transition-colors"
              >
                <div className="flex items-start gap-6">
                  <div className={`flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br ${service.gradient}`}>
                    <span className="text-2xl font-bold text-white">{service.icon}</span>
                  </div>
                  <div>
                    <h3 className="text-2xl font-semibold text-white">{service.title}</h3>
                    <p className="mt-4 text-white/70">{service.description}</p>
                    <ul className="mt-6 space-y-2">
                      {service.features.map((feature) => (
                        <li key={feature} className="flex items-center text-white/80">
                          <span className="mr-2 text-green-400">✓</span>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-16 rounded-[48px] border border-white/10 bg-[#050505] p-8 md:p-12">
            <div className="grid gap-12 md:grid-cols-2 items-center">
              <div>
                <h2 className="text-3xl font-semibold text-white">NBC Guidelines Compliance</h2>
                <p className="mt-6 text-white/70">
                  Part 4 focuses on fire safety, smoke control, and safe exits.
                </p>
                <div className="mt-6 space-y-4">
                  <div className="flex items-start">
                    <span className="mr-2 text-green-400">✓</span>
                    <p className="text-white/80"><strong>Clause 3.4.7 (Compartmentation):</strong> Recommends fire curtains to stop the spread of fire in its starting zone.</p>
                  </div>
                  <div className="flex items-start">
                    <span className="mr-2 text-green-400">✓</span>
                    <p className="text-white/80"><strong>Clause 3.4.10 (Smoke Control):</strong> Suggests using smoke curtains in large areas like atriums and basements.</p>
                  </div>
                </div>
                <div className="mt-8 p-4 bg-gradient-to-r from-yellow-400/10 to-orange-500/10 rounded-xl">
                  <p className="text-white/90">
                    A smart alternative to heavy fire doors and walls keeps spaces safe without ruining the design. Perfect for open-plan layouts that still meet fire safety regulations.
                  </p>
                </div>
              </div>
              <div className="rounded-[30px] bg-gradient-to-br from-[#2E3192] to-[#1BFFFF] p-8 text-center">
                <h3 className="text-2xl font-semibold text-white">Why It Matters</h3>
                <ul className="mt-6 space-y-4 text-white/90 text-left">
                  <li className="flex items-start">
                    <span className="mr-2">•</span>
                    <span>Works automatically with fire alarm systems to block fire and smoke when needed.</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2">•</span>
                    <span>Provides peace of mind, built right into your space.</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2">•</span>
                    <span>Meets Indian certifications including BIS standards, IS 15741:2007, IS 1641:1988.</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-16 rounded-[48px] border border-white/10 bg-[#050505] p-8 md:p-12">
            <h2 className="text-3xl font-semibold text-white text-center">Our Associated Brands</h2>
            <div className="mt-12 grid gap-8 sm:grid-cols-2 md:grid-cols-3">
              <div className="text-center rounded-2xl border border-white/10 p-6">
                <div className="mx-auto h-16 w-16 rounded-full bg-gradient-to-br from-[#2E3192] to-[#1BFFFF] flex items-center justify-center">
                  <span className="text-xl font-bold text-white">FV</span>
                </div>
                <h3 className="mt-4 text-xl font-semibold text-white">FireView</h3>
                <p className="mt-2 text-white/70">Independent manufacturer of high-quality fire resistant glasses.</p>
              </div>
              <div className="text-center rounded-2xl border border-white/10 p-6">
                <div className="mx-auto h-16 w-16 rounded-full bg-gradient-to-br from-[#8E2DE2] to-[#4A00E0] flex items-center justify-center">
                  <span className="text-xl font-bold text-white">BP</span>
                </div>
                <h3 className="mt-4 text-xl font-semibold text-white">Bhawani Fire Protection</h3>
                <p className="mt-2 text-white/70">A house of complete fire exit solutions.</p>
              </div>
              <div className="text-center rounded-2xl border border-white/10 p-6">
                <div className="mx-auto h-16 w-16 rounded-full bg-gradient-to-br from-[#FFE259] to-[#FFA751] flex items-center justify-center">
                  <span className="text-xl font-bold text-white">P</span>
                </div>
                <h3 className="mt-4 text-xl font-semibold text-white">Panasonic</h3>
                <p className="mt-2 text-white/70">Panasonic LED lighting provides a clear advantage over conventional lighting solutions.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}