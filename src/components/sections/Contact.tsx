
"use client"

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { 
  Form, 
  FormControl, 
  FormField, 
  FormItem, 
  FormLabel, 
  FormMessage 
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Github, Mail, Send, Linkedin, Twitter, Loader2 } from 'lucide-react';
import { toast } from '@/hooks/use-toast';
import { db } from '@/lib/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

const formSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

export default function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      message: "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsSubmitting(true);
    try {
      await addDoc(collection(db, 'messages'), {
        ...values,
        createdAt: serverTimestamp(),
      });
      
      toast({
        title: "Message Sent!",
        description: "Thanks for reaching out, I'll get back to you soon.",
      });
      form.reset();
    } catch (error) {
      console.error("Error adding document: ", error);
      toast({
        variant: "destructive",
        title: "Error",
        description: "Something went wrong. Please try again later.",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section id="contact" className="py-24 bg-background relative px-4">
      <div className="container mx-auto">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-4xl md:text-5xl font-headline font-bold">Get In Touch</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Have a project in mind or just want to say hi? Feel free to reach out!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 max-w-6xl mx-auto">
          <div className="lg:col-span-2 space-y-8">
            <div className="space-y-6">
              <h3 className="text-2xl font-bold">Contact Information</h3>
              <p className="text-muted-foreground">
                I'm currently available for freelance projects or internship opportunities.
              </p>
              
              <div className="space-y-4">
                <a href="mailto:carljaphet321@gmail.com" className="flex items-center gap-4 p-4 rounded-2xl bg-secondary/20 hover:bg-primary/20 transition-colors">
                  <Mail className="text-primary w-6 h-6" />
                  <div>
                    <h4 className="font-bold text-sm uppercase">Email</h4>
                    <p className="text-sm font-medium">carljaphet321@gmail.com</p>
                  </div>
                </a>
                <a href="https://github.com/japitott_" target="_blank" className="flex items-center gap-4 p-4 rounded-2xl bg-secondary/20 hover:bg-primary/20 transition-colors">
                  <Github className="text-primary w-6 h-6" />
                  <div>
                    <h4 className="font-bold text-sm uppercase">GitHub</h4>
                    <p className="text-sm font-medium">@japitott_</p>
                  </div>
                </a>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-lg font-bold">Follow Me</h3>
              <div className="flex gap-4">
                {[
                  { icon: <Twitter className="w-5 h-5" />, href: "#" },
                  { icon: <Linkedin className="w-5 h-5" />, href: "#" },
                  { icon: <Github className="w-5 h-5" />, href: "https://github.com/japitott_" },
                ].map((social, idx) => (
                  <a key={idx} href={social.href} className="p-3 rounded-full bg-foreground text-background hover:bg-primary hover:text-foreground transition-all">
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-3">
            <div className="p-8 md:p-12 rounded-3xl glass-effect border border-primary/10">
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="font-bold">Name</FormLabel>
                          <FormControl>
                            <Input placeholder="Your Name" className="bg-background/50 border-primary/20 focus:border-primary rounded-xl" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="font-bold">Email</FormLabel>
                          <FormControl>
                            <Input placeholder="your@email.com" className="bg-background/50 border-primary/20 focus:border-primary rounded-xl" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                  <FormField
                    control={form.control}
                    name="message"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="font-bold">Message</FormLabel>
                        <FormControl>
                          <Textarea placeholder="How can I help you?" className="min-h-[150px] bg-background/50 border-primary/20 focus:border-primary rounded-xl" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <Button 
                    type="submit" 
                    disabled={isSubmitting}
                    className="w-full rounded-full py-6 bg-primary hover:bg-foreground text-foreground hover:text-background flex items-center gap-2 font-bold text-lg transition-all"
                  >
                    {isSubmitting ? (
                      <Loader2 className="w-5 h-5 animate-spin" />
                    ) : (
                      <Send className="w-5 h-5" />
                    )}
                    {isSubmitting ? "Sending..." : "Send Message"}
                  </Button>
                </form>
              </Form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
