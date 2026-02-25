
"use client"

import React, { useState } from 'react';
import Image from 'next/image';
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogDescription,
  DialogTrigger 
} from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ExternalLink, Github, Layers } from 'lucide-react';

const projects = [
  {
    id: 1,
    title: "Taga Baryo",
    category: "Mobile App",
    description: "A comprehensive Flutter application designed to assist local communities with essential services and connectivity.",
    longDescription: "Taga Baryo is a community-focused mobile app built with Flutter. It aims to bridge the gap between local baranggays and residents by providing real-time announcements, emergency alerts, and a marketplace for local goods. The project involved deep integration with state management and local storage.",
    tech: ["Flutter", "Dart", "Firebase"],
    image: "https://picsum.photos/seed/p1/600/400"
  },
  {
    id: 2,
    title: "PLMun AIS Payment Portal",
    category: "Web Integration",
    description: "Integration of an Online Payment Portal for the Academic Information System of PLMun.",
    longDescription: "This HCI project focused on creating a user-friendly interface for students to settle their academic fees online. The integration involved designing intuitive workflows and ensuring the user interface met accessibility standards for the university student body.",
    tech: ["HCI Principles", "UI/UX", "System Analysis"],
    image: "https://picsum.photos/seed/p2/600/400"
  },
  {
    id: 3,
    title: "Clinic System Management",
    category: "Full Stack",
    description: "A complete management system for clinics including patient records and appointment scheduling.",
    longDescription: "Developed using PHP and MySQL, this system streamlines clinic operations. It features patient registration, medical history tracking, prescription management, and a dynamic scheduling calendar for doctors.",
    tech: ["PHP", "MySQL", "Tailwind CSS", "JavaScript"],
    image: "https://picsum.photos/seed/p3/600/400"
  },
  {
    id: 4,
    title: "PLMun Facility Inventory",
    category: "Enterprise System",
    description: "Supply and Facility Inventory Management System for the University.",
    longDescription: "A sophisticated management system that tracks all university supplies and facility assets. Built with React.js for a responsive frontend and PHP/MySQL for the backend, it includes real-time analytics using Chart.js and smooth animations powered by GSAP.",
    tech: ["React.js", "GSAP", "Chart.js", "PHP", "MySQL"],
    image: "https://picsum.photos/seed/p4/600/400"
  }
];

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<typeof projects[0] | null>(null);

  return (
    <section id="projects" className="py-24 bg-secondary/10 px-4">
      <div className="container mx-auto">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-4xl md:text-5xl font-headline font-bold">Featured Projects</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            A showcase of my academic and personal development work.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {projects.map((project) => (
            <Dialog key={project.id}>
              <DialogTrigger asChild>
                <div 
                  className="group relative cursor-pointer overflow-hidden rounded-2xl bg-background border border-primary/10 shadow-sm tilt-card"
                  onClick={() => setSelectedProject(project)}
                >
                  <div className="aspect-video relative overflow-hidden">
                    <Image 
                      src={project.image} 
                      alt={project.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
                      <Button variant="secondary" className="rounded-full">View Details</Button>
                    </div>
                  </div>
                  <div className="p-6 space-y-3">
                    <div className="flex justify-between items-start">
                      <h3 className="text-2xl font-bold font-headline">{project.title}</h3>
                      <Badge className="bg-primary/20 text-foreground border-none">{project.category}</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground line-clamp-2">{project.description}</p>
                    <div className="flex flex-wrap gap-1 pt-2">
                      {project.tech.map((t) => (
                        <Badge key={t} variant="outline" className="text-xs bg-background/50">{t}</Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </DialogTrigger>
              <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-background rounded-3xl p-0">
                <div className="relative aspect-video w-full overflow-hidden rounded-t-3xl">
                  <Image 
                    src={project.image} 
                    alt={project.title}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="p-8 space-y-8">
                  <DialogHeader>
                    <div className="flex justify-between items-center mb-4">
                      <Badge className="bg-primary/20 text-foreground border-none px-4 py-1">{project.category}</Badge>
                    </div>
                    <DialogTitle className="text-4xl font-headline font-bold">{project.title}</DialogTitle>
                    <DialogDescription className="text-lg leading-relaxed pt-4">
                      {project.longDescription}
                    </DialogDescription>
                  </DialogHeader>

                  <div className="space-y-4">
                    <h4 className="font-bold text-sm uppercase tracking-widest text-primary">Technologies Used</h4>
                    <div className="flex flex-wrap gap-2">
                      {project.tech.map((t) => (
                        <Badge key={t} className="bg-secondary text-foreground hover:bg-primary/20 cursor-default px-4 py-1 text-sm">
                          {t}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-4 pt-4">
                    <Button className="rounded-full px-6 flex items-center gap-2">
                      <ExternalLink className="w-4 h-4" /> Live Demo
                    </Button>
                    <Button variant="outline" className="rounded-full px-6 flex items-center gap-2 border-foreground">
                      <Github className="w-4 h-4" /> Source Code
                    </Button>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          ))}
        </div>
      </div>
    </section>
  );
}
