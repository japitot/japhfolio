
"use client"

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Card, CardContent } from '@/components/ui/card';
import { Calendar, Code2, GraduationCap, MapPin } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".about-card", {
        scrollTrigger: {
          trigger: ".about-card",
          start: "top 80%",
        },
        y: 50,
        opacity: 0,
        duration: 1,
        stagger: 0.2
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="about" ref={sectionRef} className="py-24 bg-secondary/30 relative">
      <div className="container px-4 mx-auto">
        <div className="max-w-4xl mx-auto space-y-16">
          <div className="text-center space-y-4">
            <h2 className="text-4xl md:text-5xl font-headline font-bold">About Me</h2>
            <div className="w-20 h-1 bg-primary mx-auto rounded-full" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div className="space-y-6">
              <p className="text-xl leading-relaxed text-foreground/80">
                I am a dedicated 3rd-year Computer Science student at Pamantasan ng Lungsod ng Muntinlupa (PLMun). 
                My journey in tech is driven by curiosity and a desire to build impactful digital experiences.
              </p>
              
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-primary/20 rounded-full">
                    <GraduationCap className="w-6 h-6 text-foreground" />
                  </div>
                  <div>
                    <h4 className="font-bold">Education</h4>
                    <p className="text-sm text-muted-foreground">PLMun - BS Computer Science</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-primary/20 rounded-full">
                    <Calendar className="w-6 h-6 text-foreground" />
                  </div>
                  <div>
                    <h4 className="font-bold">Year</h4>
                    <p className="text-sm text-muted-foreground">3rd Year Student</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-primary/20 rounded-full">
                    <MapPin className="w-6 h-6 text-foreground" />
                  </div>
                  <div>
                    <h4 className="font-bold">Location</h4>
                    <p className="text-sm text-muted-foreground">Muntinlupa City, Philippines</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {[
                { label: 'Frontend', value: '85%' },
                { label: 'Mobile', value: '75%' },
                { label: 'Backend', value: '70%' },
                { label: 'UI/UX', value: '80%' },
              ].map((item) => (
                <Card key={item.label} className="about-card border-none glass-effect overflow-hidden">
                  <CardContent className="p-6 text-center space-y-2">
                    <h3 className="text-3xl font-bold text-primary">{item.value}</h3>
                    <p className="text-sm font-medium">{item.label}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          <div className="relative pt-12">
            <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-px bg-primary/20 hidden md:block" />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { year: 'Year 1', desc: 'Foundational programming in C++ and Java. Logic building.' },
                { year: 'Year 2', desc: 'Diving into Web Development, Data Structures, and Databases.' },
                { year: 'Year 3', desc: 'Advanced Mobile Apps, HCI, and Full-stack System Integration.' },
              ].map((item, idx) => (
                <div key={idx} className="about-card relative space-y-4 text-center p-6 bg-background rounded-2xl shadow-sm border border-primary/10">
                  <div className="inline-block px-4 py-1 bg-primary rounded-full text-xs font-bold mb-2">
                    {item.year}
                  </div>
                  <p className="text-sm leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
