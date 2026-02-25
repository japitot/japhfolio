
"use client"

import React, { useEffect, useState } from 'react';
import { cn } from '@/lib/utils';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={cn(
      "fixed top-4 left-1/2 -translate-x-1/2 z-50 transition-all duration-300 w-[90%] max-w-4xl px-6 py-3 rounded-full flex items-center justify-between",
      isScrolled ? "glass-effect shadow-lg py-4" : "bg-transparent"
    )}>
      <span className="font-headline font-bold text-xl tracking-tighter text-foreground">
        JAPHET<span className="text-primary">.</span>
      </span>
      <div className="hidden md:flex items-center gap-8 text-sm font-medium">
        {['About', 'Skills', 'Projects', 'Contact'].map((item) => (
          <a
            key={item}
            href={`#${item.toLowerCase()}`}
            className="hover:text-primary transition-colors cursor-pointer"
          >
            {item}
          </a>
        ))}
      </div>
      <a 
        href="#contact"
        className="bg-foreground text-background px-4 py-2 rounded-full text-xs font-bold hover:bg-primary hover:text-foreground transition-all duration-300"
      >
        LET'S TALK
      </a>
    </nav>
  );
}
