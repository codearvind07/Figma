"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Image from "next/image";
import { motion } from "framer-motion";

const navItems = ["Home", "About", "Products", "Contact"];

const features = [
  {
    title: "Fire Curtains/Smoke Curtain",
    description: "Designed with advanced fireresistant materials, these automatic or fixed curtains spring into action when every second counts. Sealing off areas helps stop flames and heat from spreading, protects your property, and gives people more time to evacuate safely. More than safety, it's peace of mind, built right into your spаce."
  },
  {
    title: "Certified Fire Resistance Standards",
    description: "Fire curtains comply with Indian certifications, including BIS standards, IS 15741:2007, IS 1641:1988, and National Building Code requirements."
  },
  {
    title: "Automatic Fire Compartmentation",
    description: "They can be deployed automatically when fire detection systems are triggered, creating instant fire barriers."
  }
];

const specifications = [
  {
    title: "Flexible and Easy Installation with No Extra Efforts",
    description: "There are various types of fire curtains, including vertical and horizontal configurations, each tailored to suit your different architectural and fire safety requirements"
  }
];

const fireResistanceTable = [
  { model: "WFC-01", maxWidth: "6", maxDrop: "25", fireResistance: "240", irradiance: "30", standard: "EN 1634-1" },
  { model: "WFC-02", maxWidth: "UNLIMITED", maxDrop: "25", fireResistance: "240", irradiance: "30", standard: "EN 1634-1" },
  { model: "WFC-03", maxWidth: "UNLIMITED", maxDrop: "UNLIMITED", fireResistance: "240", irradiance: "30", standard: "EN 1634-1" }
];

const smokeResistanceTable = [
  { model: "WSC-01", maxWidth: "6", maxDrop: "25", classification: "D120", standard: "EN 1634-1" },
  { model: "WSC-02", maxWidth: "UNLIMITED", maxDrop: "25", classification: "D120", standard: "EN 1634-1" },
  { model: "WSC-03", maxWidth: "UNLIMITED", maxDrop: "UNLIMITED", classification: "D120", standard: "EN 1634-1" }
];

export default function FireSmokeCurtains() {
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
              src="/assets/poster.png"
              alt="Fire/Smoke Curtains"
              fill
              className="object-full"
              priority
            />
            <div className="absolute inset-0 " />
            <div className="absolute inset-0 flex items-center">
              <div className="text-left text-black pl-8 md:pl-16">
                <motion.h1 
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5 }}
                  className="text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl"
                >
                  Fire Resistence
                </motion.h1> 
                <motion.p 
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.1 }}
                  className="mt-6 text-xl font-light text-black max-w-2xl"
                >
                  Fire Curtains/Smoke Curtain
                </motion.p>
              </div>
            </div>
          </motion.div>
        </div>

        <div className="relative mx-auto w-full max-w-6xl px-6 pb-24 pt-16">
          
          {/* Product Overview */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mt-16 rounded-[48px] border border-white/10 bg-[#050505] p-8 md:p-12 shadow-2xl"
          >
            <div className="grid gap-12 md:grid-cols-2 items-center">
              <div>
                <motion.h2 
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                  className="text-3xl font-semibold text-white"
                >
                  Fire Curtains/Smoke Curtain
                </motion.h2>
                <motion.p 
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.1 }}
                  className="mt-6 text-white/70 leading-relaxed"
                >
                  Designed with advanced fireresistant materials, these automatic or fixed curtains spring into action when every second counts. Sealing off areas helps stop flames and heat from spreading, protects your property, and gives people more time to evacuate safely. More than safety, it's peace of mind, built right into your spаce.
                </motion.p>
                <motion.div 
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  className="mt-8 flex items-center"
                >
                  <div className={`flex h-16 w-16 items-center justify-center `}>
                    <span className="text-2xl font-bold text-white">
                      <Image
                        src="/assets/glass1.png"
                        alt="Fire/Smoke Curtain"
                        width={100}
                        height={100}
                        className="object-cover"
                      />
                    </span>
                  </div>
                  <div className="ml-4">
                    <p className="text-white font-semibold">Fire/Smoke Curtain Technology</p>
                    <p className="text-white/70">Advanced protection systems</p>
                  </div>
                </motion.div>
              </div>
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="rounded-2xl overflow-hidden shadow-xl"
              >
                <Image 
                  src="/assets/FireSmoke.jpg"
                  alt="Fire/Smoke Curtain System"
                  width={500}
                  height={400}
                  className="object-cover rounded-2xl"
                />
              </motion.div>
            </div>
          </motion.div>

          {/* Combined Features, Specifications and Technical Specifications */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mt-16 rounded-[48px] border border-white/10 bg-[#050505] p-8 md:p-12 shadow-2xl"
          >
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-3xl font-semibold text-white text-center"
            >
              Product Details
            </motion.h2>
            
            {/* Key Features */}
            <div className="mt-12">
              <motion.h3 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="text-2xl font-semibold text-white text-center mb-8"
              >
                Key Features
              </motion.h3>
              
              <div className="grid gap-8 sm:grid-cols-1 md:grid-cols-3">
                {features.map((feature, index) => (
                  <motion.div
                    key={feature.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                    whileHover={{ y: -10 }}
                    className="rounded-3xl border border-white/10 bg-gradient-to-br from-[#0A0A0A] to-[#111111] p-8 hover:border-yellow-400/30 transition-all duration-300 shadow-xl"
                  >
                    <div className="flex flex-col items-center text-center">
                      <div className={`flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-[#2E3192] to-[#1BFFFF] mb-6`}>
                        <span className="text-2xl font-bold text-white">{index + 1}</span>
                      </div>
                      <h4 className="text-xl font-semibold text-white mb-4">{feature.title}</h4>
                      <p className="text-white/70 leading-relaxed text-sm">
                        {feature.description}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
            
            {/* Specifications */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mt-16 pt-8 border-t border-white/10"
            >
              <motion.h3 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="text-2xl font-semibold text-white text-center mb-8"
              >
                Specifications
              </motion.h3>
              
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="rounded-2xl bg-gradient-to-br from-[#2E3192]/10 to-[#1BFFFF]/10 p-6 border border-[#2E3192]/20"
              >
                <h4 className="text-xl font-semibold text-white">Flexible and Easy Installation with No Extra Efforts</h4>
                <p className="mt-4 text-white/70 leading-relaxed">
                  There are various types of fire curtains, including vertical and horizontal configurations, each tailored to suit your different architectural and fire safety requirements
                </p>
              </motion.div>
            </motion.div>
            
            {/* Technical Specifications Tables */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="mt-16 pt-8 border-t border-white/10"
            >
              <motion.h3 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="text-2xl font-semibold text-white text-center mb-8"
              >
                Technical Specifications
              </motion.h3>
              
              <div className="space-y-12">
                {/* Fire Resistance Table */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.1 }}
                >
                  <h4 className="text-xl font-semibold text-white mb-6">Fire Resistance (Minutes)</h4>
                  <div className="overflow-x-auto rounded-2xl border border-white/10">
                    <table className="min-w-full">
                      <thead>
                        <tr className="bg-gradient-to-r from-[#2E3192]/20 to-[#1BFFFF]/20">
                          <th className="py-4 px-6 text-left text-white font-semibold rounded-tl-2xl">Model</th>
                          <th className="py-4 px-6 text-left text-white font-semibold">Max Width (M)</th>
                          <th className="py-4 px-6 text-left text-white font-semibold">Max Drop (M)</th>
                          <th className="py-4 px-6 text-left text-white font-semibold">Integrity (Е)</th>
                          <th className="py-4 px-6 text-left text-white font-semibold">Irradiance (W)</th>
                          <th className="py-4 px-6 text-left text-white font-semibold rounded-tr-2xl">Test Standard</th>
                        </tr>
                      </thead>
                      <tbody>
                        {fireResistanceTable.map((row, index) => (
                          <motion.tr 
                            key={index} 
                            initial={{ opacity: 0, y: 10 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.2, delay: index * 0.05 }}
                            className="border-t border-white/10 hover:bg-white/5 transition-colors"
                          >
                            <td className="py-4 px-6 text-white font-medium">{row.model}</td>
                            <td className="py-4 px-6 text-white/80">{row.maxWidth}</td>
                            <td className="py-4 px-6 text-white/80">{row.maxDrop}</td>
                            <td className="py-4 px-6 text-white/80">{row.fireResistance}</td>
                            <td className="py-4 px-6 text-white/80">{row.irradiance}</td>
                            <td className="py-4 px-6 text-white/80">{row.standard}</td>
                          </motion.tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </motion.div>

                {/* Smoke Resistance Table */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                >
                  <h4 className="text-xl font-semibold text-white mb-6">Smoke Resistance Classification</h4>
                  <div className="overflow-x-auto rounded-2xl border border-white/10">
                    <table className="min-w-full">
                      <thead>
                        <tr className="bg-gradient-to-r from-[#8E2DE2]/20 to-[#4A00E0]/20">
                          <th className="py-4 px-6 text-left text-white font-semibold rounded-tl-2xl">Model</th>
                          <th className="py-4 px-6 text-left text-white font-semibold">Max Width (M)</th>
                          <th className="py-4 px-6 text-left text-white font-semibold">Max Drop (M)</th>
                          <th className="py-4 px-6 text-left text-white font-semibold">Classification</th>
                          <th className="py-4 px-6 text-left text-white font-semibold rounded-tr-2xl">Test Standard</th>
                        </tr>
                      </thead>
                      <tbody>
                        {smokeResistanceTable.map((row, index) => (
                          <motion.tr 
                            key={index} 
                            initial={{ opacity: 0, y: 10 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.2, delay: index * 0.05 }}
                            className="border-t border-white/10 hover:bg-white/5 transition-colors"
                          >
                            <td className="py-4 px-6 text-white font-medium">{row.model}</td>
                            <td className="py-4 px-6 text-white/80">{row.maxWidth}</td>
                            <td className="py-4 px-6 text-white/80">{row.maxDrop}</td>
                            <td className="py-4 px-6 text-white/80">{row.classification}</td>
                            <td className="py-4 px-6 text-white/80">{row.standard}</td>
                          </motion.tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </motion.div>
              </div>
            </motion.div>

            {/* Advantages Section */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="mt-16 pt-8 border-t border-white/10"
            >
              <motion.h3 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="text-2xl font-semibold text-white text-center mb-8"
              >
                Key Advantages
              </motion.h3>
              
              <div className="grid gap-8 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
                {[
                  {
                    title: "Space Optimization",
                    description: "Unlike traditional fire walls, fire curtains integrate seamlessly into architectural designs without compromising space or aesthetics."
                  },
                  {
                    title: "Automatic Deployment",
                    description: "Integrated with fire detection systems for instant activation, ensuring immediate protection when it matters most."
                  },
                  {
                    title: "Customizable Solutions",
                    description: "Available in various sizes, configurations, and activation methods to suit specific architectural requirements."
                  },
                  {
                    title: "Cost-Effective Installation",
                    description: "Easier and more affordable to install compared to traditional fire compartmentation methods."
                  },
                  {
                    title: "Minimal Maintenance",
                    description: "Durable materials and reliable mechanisms require minimal upkeep throughout their lifecycle."
                  },
                  {
                    title: "Comprehensive Protection",
                    description: "Provides both fire and smoke barrier capabilities in a single integrated solution."
                  }
                ].map((advantage, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                    whileHover={{ y: -5 }}
                    className="rounded-2xl border border-white/10 bg-gradient-to-br from-[#0A0A0A] to-[#111111] p-6 hover:border-yellow-400/30 transition-all duration-300 shadow-lg"
                  >
                    <div className="flex items-start gap-4">
                      <div className={`flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-[#f6d365] to-[#fda085] flex-shrink-0`}>
                        <span className="text-lg font-bold text-[#0A0A0A]">{index + 1}</span>
                      </div>
                      <div>
                        <h4 className="text-lg font-semibold text-white mb-2">{advantage.title}</h4>
                        <p className="text-white/70 leading-relaxed text-sm">
                          {advantage.description}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Where to Use Section */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="mt-16 pt-8 border-t border-white/10"
            >
              <motion.h3 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="text-2xl font-semibold text-white text-center mb-8"
              >
                Applications & Installation Areas
              </motion.h3>
              
              <div className="grid gap-8 sm:grid-cols-1 md:grid-cols-2">
                {[
                  {
                    title: "Shopping Malls & Retail Spaces",
                    description: "Ideal for creating fire compartments in large open areas, atriums, and retail zones without obstructing customer flow."
                  },
                  {
                    title: "Airports & Transportation Hubs",
                    description: "Perfect for isolating concourses, gate areas, and corridors to prevent fire and smoke spread in high-traffic environments."
                  },
                  {
                    title: "Hospitals & Healthcare Facilities",
                    description: "Essential for maintaining safe evacuation routes and protecting critical care areas during emergencies."
                  },
                  {
                    title: "Hotels & Hospitality",
                    description: "Discreet protection for atriums, corridors, and function areas while preserving architectural aesthetics."
                  },
                  {
                    title: "Industrial Facilities",
                    description: "Effective compartmentation in manufacturing areas, warehouses, and processing zones with high fire risk."
                  },
                  {
                    title: "Theatres & Entertainment Venues",
                    description: "Maintains open sightlines while providing critical safety barriers in auditoriums and performance spaces."
                  }
                ].map((application, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                    whileHover={{ y: -5 }}
                    className="rounded-2xl border border-white/10 bg-gradient-to-br from-[#111111] to-[#0A0A0A] p-6 hover:border-yellow-400/30 transition-all duration-300 shadow-lg"
                  >
                    <h4 className="text-lg font-semibold text-white mb-3 flex items-center">
                      <span className="mr-3 flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-[#2E3192] to-[#1BFFFF] text-sm font-bold">
                        {index + 1}
                      </span>
                      {application.title}
                    </h4>
                    <p className="text-white/70 leading-relaxed">
                      {application.description}
                    </p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
      <Footer />
    </div>
  );
}