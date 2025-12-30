'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { Menu, X, Plane, Snowflake } from 'lucide-react';
import { clsx } from 'clsx';

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Flight Deck', href: '/' },
    { name: 'Logbook (Blog)', href: '/blog' },
  ];

  const sections = [
    { name: 'Interview', href: '/#interview' },
    { name: 'Cargo (Skills)', href: '/#skills' },
    { name: 'Missions (Projects)', href: '/#projects' },
    { name: 'Flight Path (Exp)', href: '/#experience' },
  ];

  return (
    <nav className={clsx(
      "fixed w-full z-50 transition-all duration-300",
      scrolled ? "bg-[#0c4a6e]/80 backdrop-blur-md border-b border-white/10 py-2" : "bg-transparent py-4"
    )}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center space-x-2 text-white group">
            <div className="relative">
              <Plane className="h-8 w-8 transform -rotate-45 group-hover:translate-x-1 transition-transform" />
              <Snowflake className="h-4 w-4 absolute -top-1 -right-1 text-ice-200 animate-pulse" />
            </div>
            <span className="font-bold text-xl tracking-wider">Arendelle Air</span>
          </Link>
          
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="text-ice-100 hover:text-white hover:bg-white/10 px-3 py-2 rounded-md text-sm font-medium transition-colors"
                >
                  {link.name}
                </Link>
              ))}
              {sections.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="text-ice-200 hover:text-white hover:bg-white/10 px-3 py-2 rounded-md text-sm font-medium transition-colors"
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>
          
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-ice-100 hover:text-white p-2"
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden bg-[#0c4a6e]/95 backdrop-blur-xl border-b border-white/10">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {[...navLinks, ...sections].map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-ice-100 hover:text-white hover:bg-white/10 block px-3 py-2 rounded-md text-base font-medium"
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}