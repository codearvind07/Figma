"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Image from "next/image";
import { motion } from "framer-motion";

const navItems = ["Home", "About", "Products", "Contact"];

const commercialFeatures = [
  {
    title: "High efficacy (up to 140lm/W)",
    description: "Produces more light per watt, cutting energy bills while delivering strong, consistent illumination for offices, retail, and other professional spaces.",
    image: "/assets/DECOLINEARDEEP RECESSED.png"
  },
  {
    title: "Dimmable options for adaptable lighting",
    description: "Brightness can be adjusted to specific needs, enhancing comfort, ambience, and reducing unnecessary energy use during low-activity periods.",
    image: "/assets/SUSPENDEDINEAR SHAPES.png"
  },
  {
    title: "Long life up to 50,000 hours",
    description: "Ensures years of operation with minimal replacements, lowering maintenance interruptions and ownership costs for busy commercial environments.",
    image: "/assets/SUSPENDED.png"
  }
];

const industrialFeatures = [
  {
    title: "Heavy-duty construction (IP66, IK ratings)",
    description: "Built to endure dust, water, impacts, and extreme conditions, ensuring reliable performance in demanding industrial settings.",
    image: "/assets/INDUSTRIALBATTEN.png"
  },
  {
    title: "High surge protection (up to 10kV)",
    description: "Shields lighting from voltage spikes and electrical surges, preventing downtime and equipment failure in sensitive operations.",
    image: "/assets/LEDCIRCULARBAYLIGHT.png"
  },
  {
    title: "Uniform brightness for safer workplaces",
    description: "Even, glare-free light improves visibility, helping prevent accidents and boosting productivity on factory floors or warehouses.",
    image: "/assets/LED CIRCULARBAYLIGHT.png"
  }
];

const streetFeatures = [
  {
    title: "High efficacy (over 110lm/W)",
    description: "Delivers bright, uniform road illumination while using less power, lowering municipal operating expenses substantially.",
    image: "/assets/StreetLED.png"
  },
  {
    title: "Advanced surge protection",
    description: "Safeguards against lightning strikes and electrical disturbances, maintaining consistent streetlight performance in varied weather conditions.",
    image: "/assets/LED STREET LIGHT.png"
  },
  {
    title: "Smart control and remote monitoring (\"City Connected\")",
    description: "Allows centralised on/off scheduling, dimming control, fault alerts, and energy tracking for efficient, adaptable urban lighting management.",
    image: "/assets/CityConnected.png"
  }
];

export default function LEDLighting() {
  return (
    <div className="min-h-screen w-full bg-[#0A0A0A] text-white overflow-hidden">
      <div className="relative isolate overflow-hidden bg-gradient-to-b from-[#DCE9F9] via-[#CFE1F4] to-[#050505] pb-28">
        {/* Animated background elements */}
        <motion.div 
          className="absolute -left-32 top-10 h-80 w-80 rounded-full bg-[#4BA4F0] opacity-90 blur-[180px]"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.7, 0.9, 0.7],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            repeatType: "reverse",
          }}
        />
        <motion.div 
          className="absolute -right-32 top-1/3 h-60 w-60 rounded-full bg-[#f6d365] opacity-70 blur-[150px]"
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.5, 0.8, 0.5],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            repeatType: "reverse",
          }}
        />
        <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-white/80 to-transparent" />
        <div className="absolute inset-x-0 bottom-[140px] h-[220px] rounded-[120px] bg-[#040404]" />

        <div className="pt-8">
          <Header navItems={navItems} />
        </div>

        {/* Hero Section */}
        <div className="relative mx-auto w-full max-w-7xl px-6 pt-0 ">
          <div className="relative h-[590px] w-full rounded-[24px] overflow-hidden">
            <Image 
              src="/assets/ledhero.jpg"
              alt="LED Lighting"
              fill
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/40" />
            <div className="absolute inset-0 flex items-center">
              <div className="text-left text-white pl-8 md:pl-16">
                <motion.h1 
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5 }}
                  className="text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl"
                >
                  LED Lighting Solutions
                </motion.h1> 
                <motion.p 
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.1 }}
                  className="mt-6 text-xl font-light text-white/90 max-w-2xl"
                >
                  Energy-efficient lighting solutions for commercial, industrial, and municipal applications
                </motion.p>
              </div>
            </div>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-6xl px-6 pb-24 pt-16">
          
          {/* Unified LED Lighting Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mt-8 rounded-[48px] border border-white/10 bg-gradient-to-br from-[#0A0A0A] to-[#121212] p-8 md:p-12 shadow-2xl"
          >
            {/* Commercial LED Lighting Section */}
            <div className="grid gap-12 md:grid-cols-2 items-center">
              <div>
                <h2 className="text-3xl font-semibold text-white">Commercial LED Lightings</h2>
                <p className="mt-6 text-white/80 leading-relaxed text-lg text-justify">
                  Designed for offices, retail, hospitality, and public spaces with a focus on energy efficiency, aesthetics, comfort, and low maintenance. Includes baselights, linear lights, downlights, panel lights, track lights, and decorative fixtures.
                </p>
              </div>
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="rounded-2xl overflow-hidden shadow-xl"
              >
                <Image 
                  src="/assets/CommercialLEDLightings.png"
                  alt="Commercial LED Lighting"
                  width={500}
                  height={400}
                  className="object-cover rounded-2xl"
                />
              </motion.div>
            </div>
            
            {/* Commercial Key Features */}
            <div className="mt-16">
              <h3 className="text-2xl font-semibold text-white text-center mb-4">KEY FEATURES</h3>
              
              <div className="mt-8 grid gap-8 sm:grid-cols-1 md:grid-cols-3">
                {commercialFeatures.map((feature, index) => (
                  <motion.div
                    key={feature.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                    whileHover={{ y: -10, scale: 1.03 }}
                    className="rounded-2xl border border-white/10 bg-gradient-to-b from-[#121212] to-[#0A0A0A] p-6 hover:border-yellow-400/30 transition-all duration-300 shadow-xl group"
                  >
                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      className="rounded-xl overflow-hidden mb-6"
                    >
                      <div className="relative h-40 w-full rounded-lg overflow-hidden mx-auto" style={{ maxWidth: '300px' }}>
                        <Image 
                          src={feature.image}
                          alt={feature.title}
                          fill
                          className="object-contain transition-transform duration-500 group-hover:scale-110"
                        />
                      </div>
                    </motion.div>
                    <div className="flex items-start gap-6">
                      <div className="flex-1">
                        <motion.h4 
                          initial={{ opacity: 0 }}
                          whileInView={{ opacity: 1 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.3 }}
                          className="text-xl font-semibold text-white group-hover:text-yellow-300 transition-colors duration-300"
                        >
                          {feature.title}
                        </motion.h4>
                        <motion.p 
                          initial={{ opacity: 0 }}
                          whileInView={{ opacity: 1 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.3, delay: 0.1 }}
                          className="mt-3 text-white/70 leading-relaxed"
                        >
                          {feature.description}
                        </motion.p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Divider */}
            <div className="mt-16 mb-16 h-px bg-gradient-to-r from-transparent via-yellow-500/30 to-transparent"></div>

            {/* Industrial LED Lighting Section */}
            <div className="grid gap-12 md:grid-cols-2 items-center">
              <div className="md:order-2">
                <h2 className="text-3xl font-semibold text-white">Industrial LED Lightings</h2>
                <p className="mt-6 text-white/80 leading-relaxed text-lg text-justify">
                  Industrial lighting is not just about lighting production lines, machinery, and stocks; it is also about providing light for the people who need it to do their work effectively.
                </p>
              </div>
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="rounded-2xl overflow-hidden shadow-xl md:order-1"
              >
                <Image 
                  src="/assets/Industrial LED Lightings.jpg"
                  alt="Industrial LED Lighting"
                  width={500}
                  height={400}
                  className="object-cover rounded-2xl"
                />
              </motion.div>
            </div>
            
            {/* Industrial Key Features */}
            <div className="mt-16">
              <h3 className="text-2xl font-semibold text-white text-center mb-4">KEY FEATURES</h3>
              
              <div className="mt-8 grid gap-8 sm:grid-cols-1 md:grid-cols-3">
                {industrialFeatures.map((feature, index) => (
                  <motion.div
                    key={feature.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                    whileHover={{ y: -10, scale: 1.03 }}
                    className="rounded-2xl border border-white/10 bg-gradient-to-b from-[#121212] to-[#0A0A0A] p-6 hover:border-yellow-400/30 transition-all duration-300 shadow-xl group"
                  >
                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      className="rounded-xl overflow-hidden mb-6"
                    >
                      <div className="relative h-40 w-full rounded-lg overflow-hidden mx-auto" style={{ maxWidth: '300px' }}>
                        <Image 
                          src={feature.image}
                          alt={feature.title}
                          fill
                          className="object-contain transition-transform duration-500 group-hover:scale-110"
                        />
                      </div>
                    </motion.div>
                    <div className="flex items-start gap-6">
                      <div className="flex-1">
                        <motion.h4 
                          initial={{ opacity: 0 }}
                          whileInView={{ opacity: 1 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.3 }}
                          className="text-xl font-semibold text-white group-hover:text-yellow-300 transition-colors duration-300"
                        >
                          {feature.title}
                        </motion.h4>
                        <motion.p 
                          initial={{ opacity: 0 }}
                          whileInView={{ opacity: 1 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.3, delay: 0.1 }}
                          className="mt-3 text-white/70 leading-relaxed"
                        >
                          {feature.description}
                        </motion.p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Divider */}
            <div className="mt-16 mb-16 h-px bg-gradient-to-r from-transparent via-yellow-500/30 to-transparent"></div>

            {/* Street LED Lighting Section */}
            <div className="grid gap-12 md:grid-cols-2 items-center">
              <div>
                <h2 className="text-3xl font-semibold text-white">Street LED Lightings</h2>
                <p className="mt-6 text-white/80 leading-relaxed text-lg text-justify">
                  LED luminaires for roads, parking, and highways, providing optimal illumination and smart control options. Flood lights are used to illuminate a wide area while projecting a broad angle. You can cover a wider range of surfaces when mounted at a well-defined and proper position.
                </p>
              </div>
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="rounded-2xl overflow-hidden shadow-xl"
              >
                <Image 
                  src="/assets/Street LED Lightings.jpg"
                  alt="Street LED Lighting"
                  width={500}
                  height={400}
                  className="object-cover rounded-2xl"
                />
              </motion.div>
            </div>
            
            {/* Street Key Features */}
            <div className="mt-16">
              <h3 className="text-2xl font-semibold text-white text-center mb-4">KEY FEATURES</h3>
              
              <div className="mt-8 grid gap-8 sm:grid-cols-1 md:grid-cols-3">
                {streetFeatures.map((feature, index) => (
                  <motion.div
                    key={feature.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                    whileHover={{ y: -10, scale: 1.03 }}
                    className="rounded-2xl border border-white/10 bg-gradient-to-b from-[#121212] to-[#0A0A0A] p-6 hover:border-yellow-400/30 transition-all duration-300 shadow-xl group"
                  >
                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      className="rounded-xl overflow-hidden mb-6"
                    >
                      <div className="relative h-40 w-full rounded-lg overflow-hidden mx-auto" style={{ maxWidth: '300px' }}>
                        <Image 
                          src={feature.image}
                          alt={feature.title}
                          fill
                          className="object-contain transition-transform duration-500 group-hover:scale-110"
                        />
                      </div>
                    </motion.div>
                    <div className="flex items-start gap-6">
                      <div className="flex-1">
                        <motion.h4 
                          initial={{ opacity: 0 }}
                          whileInView={{ opacity: 1 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.3 }}
                          className="text-xl font-semibold text-white group-hover:text-yellow-300 transition-colors duration-300"
                        >
                          {feature.title}
                        </motion.h4>
                        <motion.p 
                          initial={{ opacity: 0 }}
                          whileInView={{ opacity: 1 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.3, delay: 0.1 }}
                          className="mt-3 text-white/70 leading-relaxed"
                        >
                          {feature.description}
                        </motion.p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
      <Footer />
    </div>
  );
}