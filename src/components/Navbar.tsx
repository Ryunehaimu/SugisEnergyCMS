'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';

export default function Navbar({ cms }: { cms?: any }) {
  const site = cms?.site;
  const logoText = site?.logoText || 'SUGIH ENERGY';
  const [scrolled, setScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Prevent scrolling when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMobileMenuOpen]);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <nav className={`fixed w-full z-[60] transition-all duration-300 ${scrolled ? 'bg-[#0B1117] shadow-lg py-2 md:py-3 border-b border-white/5' : 'bg-gradient-to-b from-black/80 via-black/40 to-transparent py-3 md:py-4 sm:py-6'}`}>
        <div className="max-w-[90%] xl:max-w-[88%] mx-auto px-3 md:px-4 sm:px-6 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2" onClick={closeMobileMenu}>
            {site?.logoImage ? (
              <img src={site.logoImage} alt={logoText} className="h-6 md:h-8 w-auto object-contain" />
            ) : (
              <div className="w-6 h-6 md:w-8 md:h-8 rounded-full bg-primary flex items-center justify-center">
                <span className="text-white font-bold text-[10px] md:text-sm">{logoText[0] || 'S'}</span>
              </div>
            )}
            <span className="font-bold text-lg md:text-xl tracking-tight text-white">{logoText}</span>
          </Link>
          
          <div className="hidden md:flex items-center gap-4 md:gap-8 text-xs md:text-sm font-medium text-gray-300">
            <Link href="/about" className="hover:text-primary transition-colors text-white">ABOUT US</Link>
            <Link href="/assets" className="hover:text-primary transition-colors text-white">EXPLORATION & PRODUCTION</Link>
            <Link href="/about#vision" className="hover:text-primary transition-colors text-white">STRATEGY</Link>
            <Link href="/board" className="hover:text-primary transition-colors text-white">BOARD & GOVERNANCE</Link>
            <Link href="/foreword" className="hover:text-primary transition-colors text-white">FOREWORD</Link>
            <Link href="/#contact" className="hover:text-primary transition-colors text-white">CONTACT</Link>
          </div>
          
          <div className="hidden md:block">
            <Link href="/investor" className="inline-flex border border-white/20 px-3 md:px-4 py-1.5 md:py-2 rounded-full text-xs md:text-sm font-medium hover:bg-white/10 transition-colors text-white">
              INVESTOR PORTAL
            </Link>
          </div>

          {/* Mobile menu button */}
          <button 
            className="md:hidden text-white p-2 focus:outline-none" 
            onClick={toggleMobileMenu}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? (
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></svg>
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-50 bg-[#0B1117] pt-20 md:pt-24 pb-6 px-4 sm:px-6 flex flex-col md:hidden overflow-y-auto">
          <div className="flex flex-col gap-4 md:gap-6 text-base md:text-lg font-medium">
            <Link href="/about" className="text-white hover:text-primary transition-colors" onClick={closeMobileMenu}>ABOUT US</Link>
            <Link href="/assets" className="text-white hover:text-primary transition-colors" onClick={closeMobileMenu}>EXPLORATION & PRODUCTION</Link>
            <Link href="/about#vision" className="text-white hover:text-primary transition-colors" onClick={closeMobileMenu}>STRATEGY</Link>
            <Link href="/board" className="text-white hover:text-primary transition-colors" onClick={closeMobileMenu}>BOARD & GOVERNANCE</Link>
            <Link href="/foreword" className="text-white hover:text-primary transition-colors" onClick={closeMobileMenu}>FOREWORD</Link>
            <Link href="/#contact" className="text-white hover:text-primary transition-colors" onClick={closeMobileMenu}>CONTACT</Link>
            
            <div className="pt-4 md:pt-6 border-t border-white/10 mt-2">
              <Link href="/investor" className="inline-flex border border-white/20 px-5 md:px-6 py-2.5 md:py-3 rounded-full text-xs md:text-sm font-medium hover:bg-white/10 transition-colors text-white text-center" onClick={closeMobileMenu}>
                INVESTOR PORTAL
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
