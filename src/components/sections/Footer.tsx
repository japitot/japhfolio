
import React from 'react';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="py-12 bg-foreground text-background">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="space-y-2 text-center md:text-left">
            <h4 className="text-2xl font-headline font-bold">Carl <span className="text-primary">Japhet</span></h4>
            <p className="text-sm text-background/60">3rd Year Computer Science Student at PLMun</p>
          </div>

          <div className="flex gap-8 text-sm font-medium text-background/80">
            <a href="#about" className="hover:text-primary transition-colors">About</a>
            <a href="#projects" className="hover:text-primary transition-colors">Projects</a>
            <a href="https://github.com/japitott_" className="hover:text-primary transition-colors">GitHub</a>
            <a href="mailto:carljaphet321@gmail.com" className="hover:text-primary transition-colors">Email</a>
          </div>

          <p className="text-xs text-background/40">
            &copy; {year} Carl Japhet. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
