"use client";

import Header from "@/components/Header";
import { motion } from "framer-motion";
import Footer from "@/components/Footer";
import { useState } from "react";

const navItems = ["Home", "About", "Products", "Contact"];

const contactInfo = [
  {
    title: "Address",
    value: "G&JU-72A, Pitampura, North West Delhi-110034",
    icon: "📍"
  },
  {
    title: "Phone",
    value: "+91-9319-744-714",
    icon: "📞"
  },
  {
    title: "Email",
    value: "akhilesh@seii.co.in",
    icon: "✉️"
  },
  {
    title: "Website",
    value: "www.seii.co.in",
    icon: "🌐"
  }
];

export default function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Get form data
    const formData = new FormData(e.currentTarget);
    const name = formData.get('name') as string;
    const email = formData.get('email') as string;
    const subject = formData.get('subject') as string;
    const message = formData.get('message') as string;
    
    // In a real application, you would send this data to your backend
    console.log({ name, email, subject, message });
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      alert('Thank you for your message! We will get back to you soon.');
      e.currentTarget.reset();
    }, 1000);
  };

  return (
    <div className="min-h-screen w-full bg-[#0A0A0A] text-white">
      <div className="relative isolate overflow-hidden bg-gradient-to-b from-[#DCE9F9] via-[#CFE1F4] to-[#050505] pb-28">
        <div className="absolute -left-32 top-10 h-80 w-80 rounded-full bg-[#4BA4F0] opacity-90 blur-[180px]" />
        <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-white/80 to-transparent" />
        <div className="absolute inset-x-0 bottom-[140px] h-[220px] rounded-[120px] bg-[#040404]" />

        <div className="pt-8">
          <Header navItems={navItems} />
        </div>

        <div className="relative mx-auto w-full max-w-6xl px-6 pb-24 pt-16">
          <div className="text-center">
            <h1 className="text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl lg:text-[64px] text-black">
              Contact Us
            </h1>
            <p className="mt-6 max-w-2xl mx-auto text-base font-light text-black/70 md:text-lg">
              Don't compromise on safety. Contact Speciality Engineering today.
            </p>
          </div>

          <div className="mt-16 grid gap-12 md:grid-cols-2">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="rounded-[40px] border border-white/10 bg-[#050505] p-8 md:p-12"
            >
              <h2 className="text-3xl font-semibold text-white">Get in touch</h2>
              <p className="mt-4 text-white/70">
                Get your free consultation now - because every second counts in fire safety.
              </p>
              
              <div className="mt-8 space-y-6">
                {contactInfo.map((info) => (
                  <div key={info.title} className="flex items-start">
                    <span className="text-2xl">{info.icon}</span>
                    <div className="ml-4">
                      <h3 className="font-semibold text-white">{info.title}</h3>
                      <p className="mt-1 text-white/70">{info.value}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8 rounded-[30px] border border-white/10 bg-[#050505] p-6">
                <h3 className="text-xl font-semibold text-white mb-4">Our Location</h3>
                <div className="rounded-2xl overflow-hidden bg-black/20">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3499.9999999999995!2d77.1444!3d28.7144!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d0140a6a6a6a6%3A0x1234567890abcdef!2sSpeciality%20Engineering%20India%20Inc.!5e0!3m2!1sen!2sin!4v1234567890123!5m2!1sen!2sin"
                    width="100%"
                    height="300"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Speciality Engineering India Inc. Location"
                  ></iframe>
                </div>
                <p className="mt-4 text-white/90 text-sm">
                  Visit our office at G&JU-72A, Pitampura, North West Delhi-110034
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="space-y-8"
            >
              <div className="rounded-[40px] border border-white/10 bg-[#050505] p-8 md:p-12">
                <h2 className="text-3xl font-semibold text-white">Send us a message</h2>
                <form onSubmit={handleSubmit} className="mt-8 space-y-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-white/80">
                      Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      className="mt-2 block w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-white placeholder-white/50 focus:border-white/30 focus:outline-none focus:ring-1 focus:ring-white/30"
                      placeholder="Your name"
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-white/80">
                      Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      className="mt-2 block w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-white placeholder-white/50 focus:border-white/30 focus:outline-none focus:ring-1 focus:ring-white/30"
                      placeholder="your.email@example.com"
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="subject" className="block text-sm font-medium text-white/80">
                      Subject
                    </label>
                    <input
                      type="text"
                      id="subject"
                      name="subject"
                      className="mt-2 block w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-white placeholder-white/50 focus:border-white/30 focus:outline-none focus:ring-1 focus:ring-white/30"
                      placeholder="How can we help?"
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-white/80">
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      className="mt-2 block w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-white placeholder-white/50 focus:border-white/30 focus:outline-none focus:ring-1 focus:ring-white/30"
                      placeholder="Tell us about your project..."
                      required
                    ></textarea>
                  </div>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex h-12 items-center justify-center rounded-full bg-gradient-to-r from-[#f6d365] to-[#fda085] px-8 text-base font-semibold text-black shadow-[0_12px_30px_rgba(0,0,0,0.25)] hover:from-[#fda085] hover:to-[#f6d365] transition-all disabled:opacity-50"
                  >
                    {isSubmitting ? 'Sending...' : 'Send Message'}
                  </button>
                </form>
              </div>

              <div className="rounded-[40px] border border-white/10 bg-[#050505] p-8 md:p-12">
                <h3 className="text-2xl font-semibold text-white">Office Hours</h3>
                <ul className="mt-6 space-y-3 text-white/70">
                  <li className="flex justify-between">
                    <span>Monday - Friday</span>
                    <span>9:00 AM - 6:00 PM</span>
                  </li>
                  <li className="flex justify-between">
                    <span>Saturday</span>
                    <span>10:00 AM - 4:00 PM</span>
                  </li>
                  <li className="flex justify-between">
                    <span>Sunday</span>
                    <span>Closed</span>
                  </li>
                </ul>
              </div>
            </motion.div>
          </div>

          <div className="mt-16 rounded-[48px] border border-white/10 bg-[#050505] p-8 md:p-12 text-center">
            <h2 className="text-3xl font-semibold text-white">Thank You</h2>
            <p className="mt-6 max-w-2xl mx-auto text-white/70">
              Don't compromise on safety. Contact Speciality Engineering today for premium fire curtains, fire-resistant glazing solutions, comprehensive door systems, LED lighting solutions, and complete building protection. Our expert team will design the perfect safety solution for your project.
            </p>
            <div className="mt-8 text-4xl font-bold bg-gradient-to-r from-[#f6d365] to-[#fda085] bg-clip-text text-transparent">
              SPECIALITY<br/>ENGINEERING<br/>INDIA INC.
            </div>
            <p className="mt-6 text-xl text-white/70">FUTURE READY ESTD 2025</p>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}