
"use client"

import React, { useEffect, useRef } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import Scene3D from '../visuals/Scene3D';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);
  const profileImg = PlaceHolderImages.find(img => img.id === 'profile');

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".hero-content > *", {
        y: 50,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        ease: "power3.out"
      });
      
      gsap.from(".hero-image", {
        scale: 0.8,
        opacity: 0,
        duration: 1.2,
        ease: "back.out(1.7)"
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      ref={heroRef}
      className="relative min-h-screen flex flex-col items-center justify-center pt-24 overflow-hidden px-4"
    >
      <Scene3D />
      
      <div className="container relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="hero-content space-y-6 text-center lg:text-left">
          <Badge variant="secondary" className="px-4 py-1 text-sm border-primary/20 bg-secondary/50 text-foreground">
            3rd Year Computer Science Student @ PLMun
          </Badge>
          
          <h1 className="text-6xl md:text-8xl font-headline font-bold leading-tight tracking-tight">
            Carl <span className="text-primary italic">Japhet</span>
          </h1>
          
          <p className="text-lg text-muted-foreground max-w-xl mx-auto lg:mx-0">
            Passionate developer specializing in building modern web and mobile applications. 
            Transforming complex problems into elegant, user-centric solutions.
          </p>

          <div className="flex flex-wrap gap-2 justify-center lg:justify-start">
            {['React.js', 'Flutter', 'React Native', 'PHP', 'MySQL', 'Three.js'].map((skill) => (
              <Badge key={skill} variant="outline" className="bg-background/50 border-primary/20">
                {skill}
              </Badge>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row gap-4 pt-4 justify-center lg:justify-start">
            <Button size="lg" className="rounded-full px-8 bg-primary hover:bg-foreground text-foreground hover:text-background transition-all" asChild>
              <a href="#projects">View Projects</a>
            </Button>
            <Button size="lg" variant="outline" className="rounded-full px-8 border-foreground text-foreground hover:bg-foreground hover:text-background" asChild>
              <a href="#contact">Contact Me</a>
            </Button>
          </div>
        </div>

        <div className="flex justify-center lg:justify-end">
          <div className="hero-image relative w-64 h-64 md:w-96 md:h-96">
            <div className="absolute inset-0 bg-primary/20 rounded-[30%_70%_70%_30%/30%_30%_70%_70%] animate-pulse blur-2xl" />
            <div className="relative w-full h-full overflow-hidden border-8 border-background rounded-[30%_70%_70%_30%/30%_30%_70%_70%] shadow-2xl">
              <Image 
                src={profileImg?.imageUrl || ''}
                alt={profileImg?.description || 'Profile Photo'}
                fill
                className="object-cover"
                data-ai-hint={profileImg?.imageHint}
              />
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce cursor-pointer z-10 hidden md:block">
        <div className="w-1 h-12 bg-primary rounded-full" />
      </div>
    </section>
  );
}
