"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { Heart, Menu, X, Phone, Mail, ChevronDown, Facebook, Instagram, Twitter, Music2 } from "lucide-react";

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* Top Bar */}
      <div className="bg-[#1f2937] text-white text-[12px] py-2 border-b border-gray-700">
        <div className="container mx-auto px-4 md:px-6 flex justify-between items-center">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-2">
              <Phone className="w-3 h-3 text-teal-400" />
              +1 (555) 123-4567
            </span>
            <span className="hidden sm:flex items-center gap-2">
              <Mail className="w-3 h-3 text-teal-400" />
              contact@donaty.org
            </span>
          </div>
          <div className="flex gap-4 items-center">
            <a href="#" className="hover:scale-110 transition-transform text-white bg-social-facebook rounded-full p-1">
              <Facebook className="w-3 h-3 fill-current" />
            </a>
            <a href="#" className="hover:scale-110 transition-transform text-white bg-social-twitter rounded-full p-1">
              <Twitter className="w-3 h-3 fill-current" />
            </a>
            <a href="#" className="hover:scale-110 transition-transform text-white bg-social-instagram rounded-full p-1">
              <Instagram className="w-3 h-3" />
            </a>
            <a href="#" className="hover:scale-110 transition-transform text-white bg-social-tiktok rounded-full p-1">
              <Music2 className="w-3 h-3" />
            </a>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <header className={`sticky top-0 z-50 bg-white transition-all duration-300 ${scrolled ? "h-16 shadow-md" : "h-24 border-b border-gray-100"}`}>
        <div className="container mx-auto flex h-full items-center justify-between px-4 md:px-6">
          <Link href="/" className="flex items-center gap-2 group shrink-0">
            <div className="relative">
              <Heart className="h-8 w-8 text-teal-400 fill-teal-400 group-hover:scale-110 transition-all duration-300" />
              <div className="absolute -top-0.5 -right-0.5 w-3 h-3 bg-purple-600 rounded-full border-2 border-white" />
            </div>
            <span className="font-heading font-extrabold text-2xl tracking-tighter text-gray-900 group-hover:text-purple-600 transition-colors">
              Donaty
            </span>
          </Link>

          <nav className="hidden lg:flex items-center gap-9">
            <Link href="/" className="text-[14px] font-bold text-gray-800 hover:text-purple-600 transition-colors">Home</Link>
            
            <div className="relative group" onMouseEnter={() => setDropdownOpen(true)} onMouseLeave={() => setDropdownOpen(false)}>
              <button className="flex items-center gap-1.5 text-[14px] font-bold text-gray-800 hover:text-purple-600 transition-colors">
                Who we are
                <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${dropdownOpen ? "rotate-180" : ""}`} />
              </button>
              
              <div className={`absolute top-full -left-4 w-52 bg-white shadow-xl rounded-xl border border-gray-100 overflow-hidden transition-all duration-300 origin-top ${dropdownOpen ? "opacity-100 scale-y-100 visible" : "opacity-0 scale-y-95 invisible"}`}>
                <div className="p-2 space-y-1">
                  <Link href="/about" className="block px-4 py-2.5 text-[13px] font-semibold text-gray-700 hover:bg-purple-50 hover:text-purple-600 rounded-lg transition-colors">About Us</Link>
                  <Link href="/about#mission" className="block px-4 py-2.5 text-[13px] font-semibold text-gray-700 hover:bg-purple-50 hover:text-purple-600 rounded-lg transition-colors">Our Mission</Link>
                  <Link href="/about#team" className="block px-4 py-2.5 text-[13px] font-semibold text-gray-700 hover:bg-purple-50 hover:text-purple-600 rounded-lg transition-colors">Our Team</Link>
                  <Link href="/about#history" className="block px-4 py-2.5 text-[13px] font-semibold text-gray-700 hover:bg-purple-50 hover:text-purple-600 rounded-lg transition-colors">Our Story</Link>
                </div>
              </div>
            </div>

            <Link href="/campaigns" className="text-[14px] font-bold text-gray-800 hover:text-purple-600 transition-colors">Our Campaign</Link>
            <Link href="/news" className="text-[14px] font-bold text-gray-800 hover:text-purple-600 transition-colors">News</Link>
            <Link href="/contact" className="text-[14px] font-bold text-gray-800 hover:text-purple-600 transition-colors">Contact Us</Link>
          </nav>

          <div className="flex items-center gap-5">
            <Link href="/donate" className="hidden sm:inline-flex items-center gap-2 bg-teal-400 hover:bg-teal-500 text-white font-extrabold py-3 px-8 rounded-lg shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all text-[15px]">
              <Heart className="w-4 h-4 fill-white" />
              Donate Now
            </Link>
            <button className="lg:hidden p-2 text-gray-700 hover:text-purple-600 transition-colors" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
              {menuOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        <div className={`lg:hidden fixed inset-0 z-[60] bg-white transition-all duration-500 ease-in-out ${menuOpen ? "translate-x-0" : "translate-x-full"}`}>
          <div className="flex flex-col h-full">
            <div className="flex items-center justify-between p-6 border-b border-gray-100">
              <Link href="/" className="flex items-center gap-2.5" onClick={() => setMenuOpen(false)}>
                <Heart className="h-8 w-8 text-teal-400 fill-teal-400" />
                <span className="font-heading font-extrabold text-2xl text-gray-900">Donaty</span>
              </Link>
              <button className="p-2 text-gray-700 hover:text-purple-600" onClick={() => setMenuOpen(false)}>
                <X className="w-8 h-8" />
              </button>
            </div>
            
            <nav className="flex-grow p-6 space-y-2">
              <Link href="/" className="block py-3 text-lg font-bold text-gray-800 hover:text-purple-600" onClick={() => setMenuOpen(false)}>Home</Link>
              <div className="py-2 space-y-2">
                <p className="text-sm font-bold text-gray-400 uppercase tracking-widest pl-2 pt-2">Who we are</p>
                <Link href="/about" className="block py-2 pl-4 text-base font-bold text-gray-700 hover:text-purple-600" onClick={() => setMenuOpen(false)}>About Us</Link>
                <Link href="/about#mission" className="block py-2 pl-4 text-base font-bold text-gray-700 hover:text-purple-600" onClick={() => setMenuOpen(false)}>Our Mission</Link>
              </div>
              <Link href="/campaigns" className="block py-3 text-lg font-bold text-gray-800 hover:text-purple-600" onClick={() => setMenuOpen(false)}>Our Campaign</Link>
              <Link href="/news" className="block py-3 text-lg font-bold text-gray-800 hover:text-purple-600" onClick={() => setMenuOpen(false)}>News</Link>
              <Link href="/contact" className="block py-3 text-lg font-bold text-gray-800 hover:text-purple-600" onClick={() => setMenuOpen(false)}>Contact Us</Link>
            </nav>
            
            <div className="p-6 border-t border-gray-100">
              <Link href="/donate" className="flex items-center justify-center gap-2 bg-teal-400 hover:bg-teal-500 text-white font-extrabold py-4 px-8 rounded-xl shadow-lg transition-all" onClick={() => setMenuOpen(false)}>
                <Heart className="w-5 h-5 fill-white" />
                Donate Now
              </Link>
            </div>
          </div>
        </div>
      </header>
    </>
  );
}
