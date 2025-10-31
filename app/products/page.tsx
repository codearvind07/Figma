"use client";

import Header from "@/components/Header";
import { motion } from "framer-motion";
import Footer from "@/components/Footer";
import Image from "next/image";
import Link from "next/link";

const navItems = ["Home", "About", "Products", "Contact"];

const products = [
  {
    title: "Fire/Smoke Curtains",
    description: "Designed with advanced fire-resistant materials, these automatic or fixed curtains spring into action when every second counts. Sealing off areas helps stop flames and heat from spreading, protects your property, and gives people more time to evacuate safely.",
    
    features: [
      "Automatic Fire Compartmentation",
      "Certified Fire Resistance Standards",
      "Flexible and Easy Installation",
      "Complies with NBC Guidelines"
    ],
    gradient: "from-[#2E3192] to-[#1BFFFF]",
    image: "/assets/FireSmoke.jpg",
    link: "/fire-smoke-curtains"
  },
  {
    title: "Fire-Rated Glass",
    description: "An innovative glass technology creates a vital barrier against fire and smoke, keeping escape routes safe when seconds matter most. Special glass structures form protective foam when exposed to heat, providing exceptional insulation while maintaining transparency for rescue operations.",
    
    features: [
      "Hero-Fire EW 30/60/90/120",
      "Hero-Fire EI 30/60/90/120",
      "Hero-Fire A 60/SAA 60",
      "Maritime Applications"
    ],
    gradient: "from-[#FF0080] to-[#FF8C00]",
    image: "/assets/fire-resistant-glass.jpg",
    link: "/fire-rated-glass"
  },
  {
    title: "Fire-Rated Doors",
    description: "We offer a comprehensive range of fire-rated doors, glazed partitions, and specialized hardware to protect your property. From wooden & metal fire doors to acoustic solutions, clean room doors, and architectural systems, we deliver reliable safety products that meet all building requirements and regulations.",
   
    features: [
      "120-Minute Fire Rating",
      "Galvanized Steel Construction",
      "Fire-Rated Vision Panels",
      "Premium Hardwood Options"
    ],
    gradient: "from-[#8E2DE2] to-[#4A00E0]",
    image: "/assets/fireresistantdoor.png",
    link: "/fire-rated-doors"
  },
  {
    title: "LED Lightings",
    description: "Designed for offices, retail, hospitality, and public spaces with a focus on energy efficiency, aesthetics, comfort, and low maintenance. Includes baselights, linear lights, downlights, panel lights, track lights, and decorative fixtures.",
    
    features: [
      "High efficacy (up to 140lm/W)",
      "Dimmable options",
      "Long life up to 50,000 hours",
      "Industrial & Street Lighting"
    ],
    gradient: "from-[#FFE259] to-[#FFA751]",
    image: "/assets/LED-Lightings.jpg",
    link: "/led-lighting"
  }
];

export default function Products() {
  return (
    <div className="min-h-screen w-full bg-[#0A0A0A] text-white">
      <div className="relative isolate overflow-hidden bg-gradient-to-b from-[#DCE9F9] via-[#CFE1F4] to-[#050505] pb-28">
        <div className="absolute -left-32 top-10 h-80 w-80 rounded-full bg-[#4BA4F0] opacity-90 blur-[180px]" />
        <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-white/80 to-transparent" />
        <div className="absolute inset-x-0 bottom-[140px] h-[220px] rounded-[120px] bg-[#040404]" />

        <div className="pt-8">
          <Header navItems={navItems} />
        </div>

        {/* Hero Image Section */}
        <div className="relative mx-auto w-full max-w-7xl px-6 pt-0 ">
          <div className="relative h-[580px] w-full rounded-[24px] overflow-hidden">
            <Image 
              src="/assets/fireglassprod.jpg"
              alt="Engineering and Technology"
              fill
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent" />
            <div className="absolute inset-0 flex items-center">
              <div className="text-left text-white pl-8 md:pl-16">
                <motion.h1 
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5 }}
                  className="text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl lg:text-[64px]"
                >
                  Our Products
                </motion.h1> 
                <motion.p 
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.1 }}
                  className="mt-4 text-xl font-light text-white/90 max-w-2xl"
                >
                  Specialized Solutions for Fire Safety and Lighting
                </motion.p>
              </div>
            </div>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-6xl px-6 pb-24 pt-16">
          <div className="mt-16 space-y-0">
            {products.map((product, index) => (
              <motion.div
                key={product.title}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="rounded-[40px] border border-white/10 bg-gradient-to-br from-[#0A0A0A] to-[#111111] p-6 sm:p-8 hover:border-white/20 transition-all duration-300 hover:shadow-2xl group"
              >
                <Link href={product.link} className="block">
                  <div className="grid gap-8 md:grid-cols-2 items-center">
                    <div className="relative h-80 rounded-2xl overflow-hidden">
                      <Image 
                        src={product.image}
                        alt={product.title}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                      <div className={`absolute inset-0 bg-gradient-to-r ${product.gradient} opacity-20`}></div>
                    </div>
                    <div>
                      <h3 className="text-3xl font-semibold text-white group-hover:text-yellow-400 transition-colors duration-300">{product.title}</h3>
                      <p className="mt-4 text-white/80 text-lg">{product.description}</p>
                      <div className="mt-6">
                        <div className="flex flex-wrap gap-3">
                          {product.features.map((feature, featIndex) => (
                            <span 
                              key={featIndex} 
                              className="px-4 py-2 text-sm rounded-full bg-white/5 text-white/90 border border-white/10"
                            >
                              {feature}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div className="mt-8">
                        <span className="inline-flex items-center px-8 py-4 rounded-full bg-gradient-to-r from-yellow-400 to-orange-500 text-black font-bold hover:from-yellow-300 hover:to-orange-400 transition-all duration-300 transform hover:scale-105 text-lg">
                          Learn more
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 ml-2 transition-transform duration-300 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                          </svg>
                        </span>
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mt-20 rounded-[48px] border border-white/10 bg-[#050505] p-8 md:p-12"
          >
            <div className="text-center">
              <h2 className="text-3xl font-semibold text-white">Don't compromise on safety.</h2>
              <p className="mt-6 text-white/80 text-lg max-w-4xl mx-auto leading-relaxed">
                Contact Speciality Engineering today for premium fire curtains, fire-resistant glazing solutions, comprehensive door systems, LED lighting solutions, and complete building protection. Our expert team will design the perfect safety solution for your project.
              </p>
              <div className="mt-8">
                <button className="inline-flex items-center px-8 py-4 rounded-full bg-gradient-to-r from-yellow-400 to-orange-500 text-black font-bold hover:from-yellow-300 hover:to-orange-400 transition-all duration-300 transform hover:scale-105 text-lg">
                  Contact Us
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 ml-2 transition-transform duration-300 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </button>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mt-20 rounded-[48px] border border-white/10 bg-[#050505] p-8 md:p-12"
          >
            <div className="text-center mb-12">
              <h2 className="text-3xl font-semibold text-white">NBC Guidelines Compliance</h2>
              <p className="mt-4 text-white/70 max-w-2xl mx-auto">
                Part 4 focuses on fire safety, smoke control, and safe exits.
              </p>
            </div>
            
            <div className="grid gap-12 md:grid-cols-2 items-center">
              <div>
                <div className="space-y-6">
                  <div className="flex items-start p-4 bg-gradient-to-r from-[#2E3192]/10 to-[#1BFFFF]/10 rounded-xl">
                    <span className="mr-3 text-yellow-400 text-xl">✓</span>
                    <div>
                      <h4 className="text-white font-semibold">Clause 3.4.7 (Compartmentation)</h4>
                      <p className="mt-2 text-white/80">Recommends fire curtains to stop the spread of fire in its starting zone.</p>
                    </div>
                  </div>
                  <div className="flex items-start p-4 bg-gradient-to-r from-[#8E2DE2]/10 to-[#4A00E0]/10 rounded-xl">
                    <span className="mr-3 text-yellow-400 text-xl">✓</span>
                    <div>
                      <h4 className="text-white font-semibold">Clause 3.4.10 (Smoke Control)</h4>
                      <p className="mt-2 text-white/80">Suggests using smoke curtains in large areas like atriums and basements.</p>
                    </div>
                  </div>
                </div>
                <div className="mt-8 p-6 bg-gradient-to-r from-yellow-400/10 to-orange-500/10 rounded-2xl border border-yellow-400/20">
                  <p className="text-white/90 text-center">
                    A smart alternative to heavy fire doors and walls keeps spaces safe without ruining the design. Perfect for open-plan layouts that still meet fire safety regulations.
                  </p>
                </div>
              </div>
              <div className="rounded-[30px] bg-gradient-to-br from-[#2E3192] to-[#1BFFFF] p-8 text-center">
                <h3 className="text-2xl font-semibold text-white">Why It Matters</h3>
                <div className="mt-6 space-y-4 text-white/90">
                  <div className="flex items-start bg-black/20 p-4 rounded-xl">
                    <span className="mr-3 text-yellow-300">•</span>
                    <span>Works automatically with fire alarm systems to block fire and smoke when needed.</span>
                  </div>
                  <div className="flex items-start bg-black/20 p-4 rounded-xl">
                    <span className="mr-3 text-yellow-300">•</span>
                    <span>Provides peace of mind, built right into your space.</span>
                  </div>
                  <div className="flex items-start bg-black/20 p-4 rounded-xl">
                    <span className="mr-3 text-yellow-300">•</span>
                    <span>Meets Indian certifications including BIS standards, IS 15741:2007, IS 1641:1988.</span>
                  </div>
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