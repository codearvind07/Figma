"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Image from "next/image";

const navItems = ["Home", "About", "Services", "Contact"];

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

        <Header navItems={navItems} />

        {/* Rectangular Image Section */}
        <div className="relative mx-auto w-full max-w-7xl px-6 pt-10">
          <div className="relative h-64 w-full rounded-[24px] overflow-hidden">
            <Image 
              src="https://images.unsplash.com/photo-1581094794329-c8112a89af12?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
              alt="Engineering and Technology"
              fill
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/50 to-transparent" />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center text-white">
                <h1 className="text-5xl font-semibold leading-[1.05] tracking-tight sm:text-5xl lg:text-[64px]">
                  About SEII
                </h1> 
                <p className="mt-4 text-xl font-light text-white/90">
                  A Brief Story About The Company
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-6xl px-6 pb-24 pt-16">

          <div className="mt-16 grid gap-12 md:grid-cols-2">
            <div className="rounded-[48px] border border-white/10 bg-[#050505] p-8 md:p-12">
              <h2 className="text-3xl font-semibold text-white">Who We Are</h2>
              <p className="mt-6 text-white/70">
                SEII - Where fresh thinking meets expertise.
              </p>
              <p className="mt-4 text-white/70">
                As a dynamic, young company powered by experienced professionals, we're redefining what's possible in engineering solutions.
              </p>
              <p className="mt-4 text-white/70">
                Based in Delhi's industrial corridor, SEII combines agility and innovation with deep technical knowledge and a proven track record. Our team doesn't just solve today's challenges; we anticipate tomorrow's opportunities.
              </p>
            </div>

            <div className="rounded-[48px] border border-white/10 bg-[#050505] p-8 md:p-12">
              <h2 className="text-3xl font-semibold text-white">Our Commitment</h2>
              <p className="mt-6 text-white/70">
                Our commitment goes beyond project completion; we build lasting partnerships through innovation, precision, and unwavering quality standards, ensuring your success in an evolving industrial landscape.
              </p>
              <div className="mt-8 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-5xl font-bold text-yellow-400">2025</div>
                  <div className="mt-2 text-white/70">ESTD</div>
                </div>
              </div>
            </div>
          </div>

          {/* Redesigned Offerings Section with Images */}
          <div className="mt-16 rounded-[48px] border border-white/10 bg-[#050505] p-8 md:p-12">
            <h2 className="text-3xl font-semibold text-white text-center">Our Offerings</h2>
            <p className="mt-4 text-center text-white/70 max-w-3xl mx-auto">
              Speciality Engineering India Inc. delivers innovative fire safety and lighting solutions, blending advanced technology with expert-driven precision.
            </p>
            
            <div className="mt-12 grid gap-8 sm:grid-cols-2">
              {offerings.map((offering, index) => (
                <div 
                  key={offering.title} 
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
                </div>
              ))}
            </div>
          </div>

          <div className="mt-16 rounded-[48px] border border-white/10 bg-[#050505] p-8 md:p-12">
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
                <p className="mt-4 text-white/90">
                  Established 2025
                </p>
                <div className="mt-6 text-4xl font-bold text-white">
                  SPECIALITY<br/>ENGINEERING<br/>INDIA INC.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}