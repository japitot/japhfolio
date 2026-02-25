
"use client"

import React, { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navbar from '@/components/layout/Navbar';
import Hero from '@/components/sections/Hero';
import About from '@/components/sections/About';
import Skills from '@/components/sections/Skills';
import Projects from '@/components/sections/Projects';
import Contact from '@/components/sections/Contact';
import Footer from '@/components/sections/Footer';
import { Toaster } from '@/components/ui/toaster';

gsap.registerPlugin(ScrollTrigger);

export default function Home() {
  useEffect(() => {
    // Parallax background elements
    gsap.to(".parallax-bg", {
      scrollTrigger: {
        trigger: "body",
        start: "top top",
        end: "bottom bottom",
        scrub: true
      },
      y: (i, target) => -target.dataset.speed * 100,
      ease: "none"
    });

    // Fade-in animations for all sections
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
      gsap.from(section, {
        scrollTrigger: {
          trigger: section,
          start: "top 90%",
          toggleActions: "play none none none"
        },
        opacity: 0,
        y: 20,
        duration: 0.8,
        ease: "power2.out"
      });
    });
  }, []);

  return (
    <main className="relative bg-background selection:bg-primary selection:text-foreground">
      {/* Decorative Parallax Shapes */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div 
          className="parallax-bg absolute top-20 -right-20 w-96 h-96 bg-primary/10 rounded-full blur-3xl"
          data-speed="0.2"
        />
        <div 
          className="parallax-bg absolute top-[40%] -left-20 w-64 h-64 bg-secondary/30 rounded-full blur-3xl"
          data-speed="0.5"
        />
        <div 
          className="parallax-bg absolute bottom-40 right-40 w-80 h-80 bg-primary/5 rounded-full blur-3xl"
          data-speed="0.1"
        />
      </div>

      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Contact />
      <Footer />
      <Toaster />
    </main>
  );
}
