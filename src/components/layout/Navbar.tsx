'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header className="fixed top-0 w-full bg-white/90 backdrop-blur-md border-b border-zinc-200 z-50 h-20 flex items-center transition-all duration-300">
      <div className="max-w-7xl mx-auto px-6 w-full flex items-center justify-between">
        
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-1 hover:opacity-80 transition-opacity" onClick={closeMenu}>
          <span className="font-extrabold text-2xl tracking-tight text-brand-navy">HATRIK</span>
          <span className="font-bold text-2xl tracking-tight text-academy-blue">Academy</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          <Link href="/courses" className="text-brand-navy font-bold text-sm hover:text-academy-blue transition-colors">
            ALL COURSES
          </Link>
          <Link href="/verify" className="text-brand-navy font-bold text-sm hover:text-academy-blue transition-colors">
            VERIFY
          </Link>
          <Link href="/about" className="text-brand-navy font-bold text-sm hover:text-academy-blue transition-colors">
            WHY US
          </Link>
          <Link href="https://hatrik-ventures.vercel.app/" target="_blank" className="text-zinc-500 font-medium text-sm hover:text-brand-navy transition-colors flex items-center gap-1">
            Venture Studio 
            <span className="text-xs">&rarr;</span>
          </Link>
        </nav>

        {/* Mobile menu toggle button */}
        <button 
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="md:hidden text-brand-navy font-bold text-sm tracking-widest focus:outline-none"
        >
          {isMenuOpen ? 'CLOSE' : 'MENU'}
        </button>

      </div>

      {/* Mobile Dropdown Menu */}
      <div 
        className={`absolute top-20 left-0 w-full bg-white border-b border-zinc-200 shadow-xl transition-all duration-300 ease-in-out md:hidden overflow-hidden ${
          isMenuOpen ? 'max-h-72 opacity-100 py-6' : 'max-h-0 opacity-0 py-0'
        }`}
      >
        <nav className="flex flex-col items-center gap-6 px-6">
          <Link 
            href="/courses" 
            onClick={closeMenu}
            className="text-brand-navy font-bold text-sm tracking-widest hover:text-academy-blue transition-colors w-full text-center"
          >
            ALL COURSES
          </Link>
          <Link 
            href="/verify" 
            onClick={closeMenu}
            className="text-brand-navy font-bold text-sm tracking-widest hover:text-academy-blue transition-colors w-full text-center"
          >
            VERIFY CERTIFICATE
          </Link>
          <Link 
            href="/about" 
            onClick={closeMenu}
            className="text-brand-navy font-bold text-sm tracking-widest hover:text-academy-blue transition-colors w-full text-center"
          >
            WHY US
          </Link>
          <Link 
            href="https://hatrik-ventures.vercel.app/" 
            target="_blank" 
            onClick={closeMenu}
            className="text-academy-blue font-bold text-sm tracking-widest transition-colors w-full text-center pt-4 border-t border-zinc-100"
          >
            VENTURE STUDIO &rarr;
          </Link>
        </nav>
      </div>
    </header>
  );
}
