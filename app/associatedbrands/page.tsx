"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const brands = [
  {
    name: "Window Techs India PVT LTD",
    description:
      "Innovative advanced fire and smoke curtains for superior safety, compliance, and reliable business protection.",
    image: "/assets/window_tech.jpg",
  },
  {
    name: "FireView Glasses",
    description: "Independent manufacturer of high-quality fire resistant glasses.",
    image: "/assets/FireView Glasses.jpg",
  },
  {
    name: "Bhawani Fire Protection",
    description: "A house of complete fire exit solutions.",
    image: "/assets/Bhawani Fire Protection.png",
  },
  {
    name: "Panasonic",
    description:
      "Panasonic LED lighting provides a clear advantage over conventional lighting solutions.",
    image: "/assets/Panasonic.png",
  },
];

export default function AssociatedBrands() {
  return (
    <div className="min-h-screen w-full bg-[#0A0A0A] text-white">
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col gap-16 px-6 pb-32 pt-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight tracking-tight text-white mb-6">
            Our Trusted Partners
          </h1>
          <p className="max-w-3xl mx-auto text-lg md:text-xl font-light text-white/80 leading-relaxed">
            Collaborating with industry leaders to deliver cutting-edge fire
            safety and lighting solutions
          </p>
        </motion.div>

        <div className="relative w-full overflow-hidden">
          <div className="animate-marquee flex">
            {[...brands, ...brands].map((brand, index) => (
              <div key={index} className="flex-shrink-0 mx-4" style={{ width: '300px' }}>
                <Card className="bg-white/5 border-white/20 text-white h-full flex flex-col rounded-2xl overflow-hidden transform transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-[#f6d365]/20">
                  <CardHeader>
                    <div className="relative h-40 w-full mb-4">
                      <Image
                        src={brand.image}
                        alt={brand.name}
                        fill
                        className="object-contain p-4"
                      />
                    </div>
                    <CardTitle className="text-xl font-bold text-center">
                      {brand.name}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="text-center text-white/70 text-sm flex-grow">
                    <p>{brand.description.replace("<br/>", " ")}</p>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </div>

        <div className="text-center mt-16">
          <p className="text-xl font-light text-white/70 max-w-3xl mx-auto">
            Together, we're shaping the future of fire safety and lighting
            technology
          </p>
        </div>
      </div>
    </div>
  );
}
