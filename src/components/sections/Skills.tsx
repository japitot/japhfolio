
"use client"

import React from 'react';
import { 
  Code2, 
  Layout, 
  Smartphone, 
  Database, 
  Zap, 
  Framer, 
  Shapes,
  Binary
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const skillCategories = [
  {
    title: 'Frontend',
    icon: <Layout className="w-5 h-5" />,
    skills: ['React.js', 'JavaScript', 'HTML5', 'CSS3', 'Tailwind CSS']
  },
  {
    title: 'Mobile',
    icon: <Smartphone className="w-5 h-5" />,
    skills: ['Flutter', 'Expo Go', 'React Native']
  },
  {
    title: 'Backend',
    icon: <Database className="w-5 h-5" />,
    skills: ['PHP', 'MySQL', 'Firebase', 'REST APIs']
  },
  {
    title: 'Languages',
    icon: <Binary className="w-5 h-5" />,
    skills: ['C++', 'Python', 'Java', 'JavaScript']
  },
  {
    title: 'Visualization',
    icon: <Shapes className="w-5 h-5" />,
    skills: ['Three.js', 'GSAP', 'Chart.js']
  },
  {
    title: 'Tools',
    icon: <Zap className="w-5 h-5" />,
    skills: ['Git', 'Figma', 'VS Code', 'Postman']
  }
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 bg-background px-4">
      <div className="container mx-auto">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-4xl md:text-5xl font-headline font-bold">Technical Skills</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            A comprehensive overview of the technologies and tools I use to bring ideas to life.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {skillCategories.map((cat, idx) => (
            <Card key={idx} className="border-primary/10 shadow-sm hover:shadow-md transition-shadow group overflow-hidden">
              <CardHeader className="bg-secondary/20 border-b border-primary/5 flex flex-row items-center gap-4 py-4">
                <div className="p-2 bg-background rounded-lg text-primary group-hover:scale-110 transition-transform">
                  {cat.icon}
                </div>
                <CardTitle className="text-lg font-bold">{cat.title}</CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <div className="flex flex-wrap gap-2">
                  {cat.skills.map((skill) => (
                    <Badge key={skill} variant="secondary" className="bg-secondary/50 hover:bg-primary/20 cursor-default px-3 py-1">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
