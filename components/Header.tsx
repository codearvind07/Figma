"use client";

import { Disclosure } from "@headlessui/react";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from 'next/navigation';
import { useRouter } from 'next/navigation';
import { useRef } from 'react';

interface HeaderProps {
  navItems: string[];
}

export default function Header({ navItems }: HeaderProps) {
  const pathname = usePathname();
  const router = useRouter();
  const closeRef = useRef<HTMLButtonElement>(null);
  
  // Function to convert nav item to proper path
  const getItemPath = (item: string) => {
    // For home, we want to go to the root path
    if (item.toLowerCase() === 'home') {
      return '/';
    }
    // For other items, use lowercase paths
    return `/${item.toLowerCase()}`;
  };

  // Function to get display name from path for active state checking
  const getDisplayName = (path: string) => {
    if (path === '/associatedbrands') {
      return 'Associated Brands';
    }
    // For other paths, capitalize the first letter
    const name = path.substring(1);
    return name.charAt(0).toUpperCase() + name.slice(1);
  };

  // Function to handle navigation
  const handleNavigation = (path: string) => {
    router.push(path);
    if (closeRef.current) {
      closeRef.current.click();
    }
  };

  // Function to check if a nav item is active
  const isNavItemActive = (item: string, path: string) => {
    const itemPath = getItemPath(item);
    
    // Special handling for home page
    if (itemPath === '/' && (pathname === '/' || pathname === '/home')) {
      return true;
    }
    
    // For other items
    if (itemPath !== '/' && pathname === itemPath) {
      return true;
    }
    
    return false;
  };

  return (
    <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-0 relative z-50">
      {/* Logo */}
      <div className="flex items-center">
        <motion.div
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="relative cursor-pointer"
          onClick={() => handleNavigation('/')}
        >
          <Image 
            src="/logo og.png" 
            alt="Company Logo" 
            width={180} 
            height={60} 
            className="object-contain drop-shadow-lg"
            priority
          />
          <div className="absolute -inset-2 rounded-full "></div>
        </motion.div>
      </div>
      
      {/* Desktop Navigation */}
      <nav className="hidden items-center gap-10 text-sm font-semibold uppercase text-black md:flex">
        {navItems.map((item) => {
          const path = getItemPath(item);
          const isActive = isNavItemActive(item, path);
          
          return (
            <motion.div
              key={item}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`tracking-[0.2em] transition-all duration-300 px-4 py-2 rounded-full cursor-pointer ${
                isActive 
                  ? 'text-black font-bold bg-black/10' 
                  : 'text-black/70 hover:text-black hover:bg-gradient-to-r from-yellow-400/20 to-orange-500/20'
              }`}
              onClick={() => handleNavigation(path)}
            >
              {item}
            </motion.div>
          );
        })}
        <span className="text-black/30">|||</span>
        <span className="text-sm font-semibold text-black">+91-9319744714</span>
      </nav>
      
      {/* Mobile Menu */}
      <Disclosure as="div" className="md:hidden">
        {({ open }) => (
          <>
            <Disclosure.Button ref={closeRef} className="rounded-full border border-black/20 px-3 py-2 text-sm font-semibold text-black hover:bg-gray-100 transition-colors z-50 relative">
              {open ? 'Close' : 'Menu'}
            </Disclosure.Button>
            <AnimatePresence>
              {open && (
                <Disclosure.Panel
                  as={motion.div}
                  initial={{ opacity: 0, y: -16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  className="absolute left-4 right-4 top-20 z-50 rounded-32 border border-gray-200 bg-white p-6 shadow-2xl"
                >
                  <div className="space-y-4 text-base font-medium text-gray-900">
                    {navItems.map((item) => {
                      const path = getItemPath(item);
                      const isActive = isNavItemActive(item, path);
                      
                      return (
                        <motion.div
                          key={item}
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          onClick={() => {
                            handleNavigation(path);
                          }}
                          className={`block py-3 transition-all duration-300 px-4 rounded-full cursor-pointer ${
                            isActive 
                              ? 'text-black font-bold bg-black/10' 
                              : 'text-gray-900 hover:text-gray-700 hover:bg-gradient-to-r from-yellow-400/20 to-orange-500/20'
                          }`}
                        >
                          {item}
                        </motion.div>
                      );
                    })}
                    <div className="pt-4 border-t border-gray-200">
                      <p className="text-sm font-semibold text-gray-900">||| +91-9319744714</p>
                    </div>
                  </div>
                </Disclosure.Panel>
              )}
            </AnimatePresence>
          </>
        )}
      </Disclosure>
    </header>
  );
}