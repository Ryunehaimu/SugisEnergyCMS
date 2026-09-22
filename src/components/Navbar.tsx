'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-[#0B1117] shadow-lg py-3 border-b border-white/5' : 'bg-gradient-to-b from-black/80 via-black/40 to-transparent py-6'}`}>
      <div className="max-w-[90%] xl:max-w-[88%] mx-auto px-6 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
            <span className="text-white font-bold text-sm">S</span>
          </div>
          <span className="font-bold text-xl tracking-tight text-white">SUGIH<span className="text-gray-400 font-normal"> ENERGY</span></span>
        </div>
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-300">
          <Link href="/about" className="hover:text-primary transition-colors text-white">ABOUT US</Link>
          <Link href="/assets" className="hover:text-primary transition-colors text-white">EXPLORATION & PRODUCTION</Link>
          <Link href="/about#vision" className="hover:text-primary transition-colors text-white">STRATEGY</Link>
          <Link href="/board" className="hover:text-primary transition-colors text-white">BOARD & GOVERNANCE</Link>
          <Link href="/foreword" className="hover:text-primary transition-colors text-white">FOREWORD</Link>
          <Link href="/#contact" className="hover:text-primary transition-colors text-white">CONTACT</Link>
        </div>
        <div>
          <Link href="#" className="hidden md:inline-flex border border-white/20 px-4 py-2 rounded-full text-sm font-medium hover:bg-white/10 transition-colors text-white">
            INVESTOR PORTAL
          </Link>
        </div>
      </div>
    </nav>
  );
}
