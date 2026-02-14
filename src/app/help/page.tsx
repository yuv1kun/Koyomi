"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Navigation } from "@/components/layout/Navigation";
import { Sidebar } from "@/components/layout/Sidebar";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  HelpCircle,
  Search,
  BookOpen,
  Video,
  MessageCircle,
  ChevronDown,
  ChevronRight,
  Star,
  Moon,
  Globe,
  BarChart3,
  ExternalLink,
  Mail,
} from "lucide-react";

// FAQ data
const faqs = [
  {
    category: "General",
    questions: [
      {
        q: "What is Koyomi?",
        a: "Koyomi is a platform that digitally reconstructs ancient Indian astronomical knowledge. It allows you to calculate planetary positions, predict eclipses, and generate star charts using algorithms from texts like Surya Siddhanta, Aryabhatiya, and Siddhanta Shiromani.",
      },
      {
        q: "How accurate are the ancient calculations?",
        a: "Ancient Indian astronomical calculations are remarkably accurate. Aryabhata's methods typically achieve accuracy within 15 minutes for eclipse timing, while Bhaskara's refined methods are accurate to within 9 minutes. The platform shows comparisons with modern calculations so you can see the differences.",
      },
      {
        q: "What are Nakshatras?",
        a: "Nakshatras are the 27 lunar mansions in Indian astronomy. They divide the ecliptic into 27 equal parts of 13°20' each. Each nakshatra has a ruling deity, symbol, and associated star(s). They are fundamental to Indian astrology and calendar systems.",
      },
    ],
  },
  {
    category: "Star Charts",
    questions: [
      {
        q: "How do I generate a star chart?",
        a: "Navigate to Star Charts, select your date, time, and location. The chart will automatically generate showing visible stars, nakshatras, and the ecliptic. You can toggle various overlays and export the chart as PNG.",
      },
      {
        q: "What projection types are available?",
        a: "Three projection types are available: Stereographic (preserves angles, good for navigation), Orthographic (shows hemisphere as seen from space), and Equidistant (equal spacing from center, traditional planisphere style).",
      },
    ],
  },
  {
    category: "Eclipse Predictor",
    questions: [
      {
        q: "What is Sthityardha?",
        a: "Sthityardha (स्थित्यर्ध) is the Sanskrit term for half-duration of an eclipse. It's calculated using the formula involving the sum of angular radii and lunar latitude, as described in Aryabhatiya.",
      },
      {
        q: "What is Grasa?",
        a: "Grasa (ग्रास) means 'obscuration' and represents the magnitude of an eclipse - how much of the Sun or Moon is covered. A grasa of 1.0 means total eclipse.",
      },
    ],
  },
  {
    category: "Planetary Calculator",
    questions: [
      {
        q: "What calculation methods are available?",
        a: "Four methods are available: Surya Siddhanta (~400 CE), Aryabhatiya (499 CE), Siddhanta Shiromani (1150 CE), and Modern Ephemeris. Each uses different parameters and correction factors.",
      },
      {
        q: "What are Rahu and Ketu?",
        a: "Rahu and Ketu are the ascending and descending lunar nodes - the points where the Moon's orbit crosses the ecliptic. They're crucial for eclipse prediction and are treated as shadow planets in Indian astronomy.",
      },
    ],
  },
];

// Tutorial videos
const tutorials = [
  {
    title: "Getting Started with Koyomi",
    duration: "5:30",
    description: "Introduction to the platform and its features",
    thumbnail: "🚀",
  },
  {
    title: "Understanding Nakshatras",
    duration: "12:45",
    description: "Deep dive into the 27 lunar mansions",
    thumbnail: "⭐",
  },
  {
    title: "Eclipse Prediction Methods",
    duration: "18:20",
    description: "How ancient astronomers predicted eclipses",
    thumbnail: "🌑",
  },
  {
    title: "Reading Star Charts",
    duration: "10:15",
    description: "How to interpret and use star charts",
    thumbnail: "🗺️",
  },
  {
    title: "Planetary Calculations Explained",
    duration: "15:00",
    description: "Understanding mean and true planetary positions",
    thumbnail: "🪐",
  },
];

// Quick links
const quickLinks = [
  { title: "Star Charts", href: "/star-charts", icon: Star, description: "Generate interactive sky maps" },
  { title: "Eclipse Predictor", href: "/eclipse-predictor", icon: Moon, description: "Predict solar and lunar eclipses" },
  { title: "Planetary Calculator", href: "/planetary-calculator", icon: Globe, description: "Calculate planetary positions" },
  { title: "Comparative Analysis", href: "/comparative-analysis", icon: BarChart3, description: "Compare calculation methods" },
];

export default function HelpPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [expandedFaq, setExpandedFaq] = useState<string | null>(null);

  const toggleFaq = (id: string) => {
    setExpandedFaq(expandedFaq === id ? null : id);
  };

  return (
    <div className="min-h-screen">
      <Navigation />
      <Sidebar isOpen={sidebarOpen} onToggle={() => setSidebarOpen(!sidebarOpen)} />

      <main className={`pt-16 transition-all duration-300 ${sidebarOpen ? "lg:ml-64" : "lg:ml-16"}`}>
        <div className="p-6">
          {/* Page Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6 text-center"
          >
            <h1 className="text-3xl font-serif font-bold text-ghost-white mb-2 flex items-center justify-center gap-3">
              <HelpCircle className="w-8 h-8 text-stellar-blue" />
              Help & Tutorials
            </h1>
            <p className="text-ghost-white/60 max-w-2xl mx-auto">
              Learn how to use Koyomi and understand ancient Indian astronomical concepts
            </p>
          </motion.div>

          {/* Search */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mb-8 max-w-xl mx-auto"
          >
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-ghost-white/40" />
              <Input
                placeholder="Search for help..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-12 py-6 text-lg"
              />
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mb-8"
          >
            <h2 className="text-lg font-serif text-ghost-white mb-4">Quick Links</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {quickLinks.map((link) => {
                const Icon = link.icon;
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    className="block p-4 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 hover:border-cosmic-purple/50 transition-all"
                  >
                    <Icon className="w-6 h-6 text-cosmic-purple mb-2" />
                    <h3 className="font-medium text-ghost-white mb-1">{link.title}</h3>
                    <p className="text-sm text-ghost-white/50">{link.description}</p>
                  </a>
                );
              })}
            </div>
          </motion.div>

          <Tabs defaultValue="faq" className="space-y-6">
            <TabsList className="bg-white/5">
              <TabsTrigger value="faq" className="flex items-center gap-2">
                <MessageCircle className="w-4 h-4" />
                FAQ
              </TabsTrigger>
              <TabsTrigger value="tutorials" className="flex items-center gap-2">
                <Video className="w-4 h-4" />
                Tutorials
              </TabsTrigger>
              <TabsTrigger value="glossary" className="flex items-center gap-2">
                <BookOpen className="w-4 h-4" />
                Glossary
              </TabsTrigger>
              <TabsTrigger value="contact" className="flex items-center gap-2">
                <Mail className="w-4 h-4" />
                Contact
              </TabsTrigger>
            </TabsList>

            {/* FAQ Tab */}
            <TabsContent value="faq">
              <div className="space-y-6">
                {faqs.map((category) => (
                  <Card key={category.category}>
                    <CardHeader>
                      <CardTitle>{category.category}</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-2">
                      {category.questions.map((faq, index) => {
                        const id = `${category.category}-${index}`;
                        const isExpanded = expandedFaq === id;
                        return (
                          <div
                            key={index}
                            className="border border-white/10 rounded-lg overflow-hidden"
                          >
                            <button
                              onClick={() => toggleFaq(id)}
                              className="w-full flex items-center justify-between p-4 text-left hover:bg-white/5 transition-colors"
                            >
                              <span className="font-medium text-ghost-white">{faq.q}</span>
                              {isExpanded ? (
                                <ChevronDown className="w-5 h-5 text-ghost-white/50" />
                              ) : (
                                <ChevronRight className="w-5 h-5 text-ghost-white/50" />
                              )}
                            </button>
                            {isExpanded && (
                              <div className="px-4 pb-4 text-ghost-white/70">
                                {faq.a}
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            {/* Tutorials Tab */}
            <TabsContent value="tutorials">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {tutorials.map((tutorial, index) => (
                  <Card key={index} className="hover:border-cosmic-purple/50 transition-all cursor-pointer">
                    <CardContent className="p-4">
                      <div className="aspect-video bg-white/5 rounded-lg mb-3 flex items-center justify-center text-4xl">
                        {tutorial.thumbnail}
                      </div>
                      <h3 className="font-medium text-ghost-white mb-1">{tutorial.title}</h3>
                      <p className="text-sm text-ghost-white/50 mb-2">{tutorial.description}</p>
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-ghost-white/40">{tutorial.duration}</span>
                        <Button variant="ghost" size="sm">
                          Watch <ExternalLink className="w-3 h-3 ml-1" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            {/* Glossary Tab */}
            <TabsContent value="glossary">
              <Card>
                <CardHeader>
                  <CardTitle>Astronomical Terms</CardTitle>
                  <CardDescription>Common terms used in Indian astronomy</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {[
                      { term: "Nakshatra", def: "Lunar mansion, one of 27 divisions of the ecliptic" },
                      { term: "Tithi", def: "Lunar day, 1/30th of a synodic month" },
                      { term: "Rashi", def: "Zodiac sign, 30° division of the ecliptic" },
                      { term: "Graha", def: "Planet or celestial body" },
                      { term: "Sthityardha", def: "Half-duration of an eclipse" },
                      { term: "Grasa", def: "Eclipse magnitude/obscuration" },
                      { term: "Ayanamsha", def: "Precession correction angle" },
                      { term: "Viksepa", def: "Celestial latitude" },
                    ].map((item) => (
                      <div key={item.term} className="p-3 rounded-lg bg-white/5">
                        <span className="font-medium text-cosmic-purple">{item.term}</span>
                        <p className="text-sm text-ghost-white/60">{item.def}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Contact Tab */}
            <TabsContent value="contact">
              <Card>
                <CardHeader>
                  <CardTitle>Get in Touch</CardTitle>
                  <CardDescription>Have questions or feedback? We&apos;d love to hear from you.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Input placeholder="Your Name" />
                    <Input placeholder="Email Address" type="email" />
                  </div>
                  <Input placeholder="Subject" />
                  <textarea
                    placeholder="Your message..."
                    className="w-full h-32 px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-ghost-white placeholder:text-ghost-white/40 focus:outline-none focus:border-cosmic-purple/50 resize-none"
                  />
                  <Button className="w-full md:w-auto">
                    <Mail className="w-4 h-4 mr-2" />
                    Send Message
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </main>
    </div>
  );
}
