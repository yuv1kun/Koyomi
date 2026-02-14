"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Navigation } from "@/components/layout/Navigation";
import { Sidebar } from "@/components/layout/Sidebar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Star,
  Moon,
  Globe,
  BarChart3,
  BookOpen,
  Sparkles,
  ArrowRight,
  Calendar,
  Compass,
} from "lucide-react";
import { NAKSHATRAS, TITHI_NAMES } from "@/lib/utils";

const featureCards = [
  {
    title: "Star Chart Generator",
    description: "Interactive sky maps with 27 Nakshatras, ecliptic path, and traditional Sanskrit star names",
    icon: Star,
    href: "/star-charts",
    gradient: "from-cosmic-purple to-cosmic-violet",
    glowColor: "glow-purple",
  },
  {
    title: "Eclipse Calculator",
    description: "Predict solar and lunar eclipses using Aryabhata's and Bhaskara's ancient algorithms",
    icon: Moon,
    href: "/eclipse-predictor",
    gradient: "from-stellar-blue to-stellar-cyan",
    glowColor: "glow-blue",
  },
  {
    title: "Planetary Positions",
    description: "Calculate planetary coordinates using Surya Siddhanta and compare with modern ephemeris",
    icon: Globe,
    href: "/planetary-calculator",
    gradient: "from-nebula-blue to-nebula-green",
    glowColor: "glow-blue",
  },
  {
    title: "Nakshatra Tracker",
    description: "Track lunar mansions and their significance in traditional Indian astronomy",
    icon: Compass,
    href: "/nakshatra-tracker",
    gradient: "from-supernova-gold to-supernova-amber",
    glowColor: "glow-gold",
  },
  {
    title: "Historical Comparisons",
    description: "Overlay ancient and modern star charts to analyze accuracy over centuries",
    icon: BarChart3,
    href: "/comparative-analysis",
    gradient: "from-nebula-purple to-cosmic-purple",
    glowColor: "glow-purple",
  },
  {
    title: "Research Database",
    description: "Access manuscripts, mathematical derivations, and historical astronomical texts",
    icon: BookOpen,
    href: "/research",
    gradient: "from-charcoal-slate to-stellar-blue",
    glowColor: "glow-blue",
  },
];

// Get current astronomical data (simplified for demo)
function getCurrentAstronomicalData() {
  const now = new Date();
  const dayOfYear = Math.floor((now.getTime() - new Date(now.getFullYear(), 0, 0).getTime()) / 86400000);
  
  // Simplified calculations for demo
  const tithiIndex = (dayOfYear + 15) % 15;
  const nakshatraIndex = dayOfYear % 27;
  
  return {
    tithi: TITHI_NAMES[tithiIndex],
    nakshatra: NAKSHATRAS[nakshatraIndex],
    nextEclipse: "March 14, 2025", // Placeholder
  };
}

export default function HomePage() {
  const [sidebarOpen, setSidebarOpen] = React.useState(false);
  const astroData = getCurrentAstronomicalData();

  return (
    <div className="min-h-screen">
      <Navigation />
      <Sidebar isOpen={sidebarOpen} onToggle={() => setSidebarOpen(!sidebarOpen)} />

      {/* Main Content */}
      <main className={`pt-16 transition-all duration-300 ${sidebarOpen ? "lg:ml-64" : "lg:ml-16"}`}>
        {/* Hero Section */}
        <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden">
          {/* Animated Background */}
          <div className="absolute inset-0">
            {/* Constellation lines animation */}
            <svg className="absolute inset-0 w-full h-full opacity-20">
              <defs>
                <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#6A0DAD" stopOpacity="0" />
                  <stop offset="50%" stopColor="#6A0DAD" stopOpacity="1" />
                  <stop offset="100%" stopColor="#4169E1" stopOpacity="0" />
                </linearGradient>
              </defs>
              {/* Animated constellation paths */}
              <motion.path
                d="M100,200 L200,150 L350,180 L400,100 L550,150"
                stroke="url(#lineGradient)"
                strokeWidth="1"
                fill="none"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 3, ease: "easeInOut" }}
              />
              <motion.path
                d="M600,300 L700,250 L850,280 L900,200 L1050,250"
                stroke="url(#lineGradient)"
                strokeWidth="1"
                fill="none"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 3, delay: 0.5, ease: "easeInOut" }}
              />
              <motion.path
                d="M200,400 L350,350 L500,380 L600,300"
                stroke="url(#lineGradient)"
                strokeWidth="1"
                fill="none"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 3, delay: 1, ease: "easeInOut" }}
              />
            </svg>

            {/* Glowing orbs */}
            <motion.div
              className="absolute top-1/4 left-1/4 w-96 h-96 bg-cosmic-purple/20 rounded-full blur-3xl"
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.3, 0.5, 0.3],
              }}
              transition={{
                duration: 8,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
            <motion.div
              className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-stellar-blue/20 rounded-full blur-3xl"
              animate={{
                scale: [1.2, 1, 1.2],
                opacity: [0.3, 0.5, 0.3],
              }}
              transition={{
                duration: 8,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 2,
              }}
            />
          </div>

          {/* Hero Content */}
          <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              {/* Sanskrit Symbol */}
              <motion.div
                className="inline-block mb-6"
                animate={{ rotate: 360 }}
                transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
              >
                <div className="relative w-24 h-24 mx-auto">
                  <div className="absolute inset-0 bg-gradient-to-br from-cosmic-purple to-stellar-blue rounded-full opacity-20 animate-glow-pulse" />
                  <div className="absolute inset-2 bg-gradient-to-br from-cosmic-purple/10 to-stellar-blue/10 rounded-full backdrop-blur-sm border border-white/10" />
                  <span className="absolute inset-0 flex items-center justify-center text-5xl font-devanagari text-supernova-gold">
                    ॐ
                  </span>
                </div>
              </motion.div>

              {/* Main Title */}
              <h1 className="text-5xl md:text-7xl font-serif font-bold mb-4 text-ghost-white">
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-ghost-white via-supernova-gold to-ghost-white">
                  Ancient Wisdom
                </span>
                <br />
                <span className="text-ghost-white/90">Meets Modern Computing</span>
              </h1>

              {/* Subtitle */}
              <p className="text-xl md:text-2xl text-ghost-white/70 mb-8 max-w-3xl mx-auto font-light">
                Digitally reconstruct ancient Indian astronomical knowledge through
                <span className="text-cosmic-purple font-medium"> Nakshatras</span>,
                <span className="text-stellar-blue font-medium"> Eclipse Predictions</span>, and
                <span className="text-supernova-gold font-medium"> Planetary Calculations</span>
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
                <Button size="lg" className="group">
                  <Sparkles className="w-5 h-5 mr-2" />
                  Explore Star Charts
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
                <Button variant="outline" size="lg">
                  Learn About Ancient Methods
                </Button>
              </div>

              {/* Quick Stats */}
              <motion.div
                className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-2xl mx-auto"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
              >
                <Card className="bg-white/5 border-cosmic-purple/30 hover:border-cosmic-purple/50 transition-colors">
                  <CardContent className="p-4 text-center">
                    <Calendar className="w-6 h-6 mx-auto mb-2 text-cosmic-purple" />
                    <p className="text-xs text-ghost-white/50 uppercase tracking-wider">Today&apos;s Tithi</p>
                    <p className="text-lg font-devanagari text-ghost-white">{astroData.tithi}</p>
                  </CardContent>
                </Card>
                <Card className="bg-white/5 border-stellar-blue/30 hover:border-stellar-blue/50 transition-colors">
                  <CardContent className="p-4 text-center">
                    <Star className="w-6 h-6 mx-auto mb-2 text-stellar-blue" />
                    <p className="text-xs text-ghost-white/50 uppercase tracking-wider">Current Nakshatra</p>
                    <p className="text-lg font-devanagari text-ghost-white">{astroData.nakshatra.sanskrit}</p>
                    <p className="text-xs text-ghost-white/50">{astroData.nakshatra.english}</p>
                  </CardContent>
                </Card>
                <Card className="bg-white/5 border-supernova-gold/30 hover:border-supernova-gold/50 transition-colors">
                  <CardContent className="p-4 text-center">
                    <Moon className="w-6 h-6 mx-auto mb-2 text-supernova-gold" />
                    <p className="text-xs text-ghost-white/50 uppercase tracking-wider">Next Eclipse</p>
                    <p className="text-lg text-ghost-white">{astroData.nextEclipse}</p>
                  </CardContent>
                </Card>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* Feature Cards Section */}
        <section className="py-20 px-4">
          <div className="max-w-7xl mx-auto">
            <motion.div
              className="text-center mb-12"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-ghost-white mb-4">
                Explore Ancient Astronomy
              </h2>
              <p className="text-ghost-white/60 max-w-2xl mx-auto">
                Discover the mathematical brilliance of ancient Indian astronomers through interactive tools and visualizations
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featureCards.map((card, index) => {
                const Icon = card.icon;
                return (
                  <motion.div
                    key={card.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                  >
                    <Link href={card.href}>
                      <Card className="feature-card h-full group">
                        <CardHeader>
                          <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${card.gradient} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                            <Icon className="w-6 h-6 text-white" />
                          </div>
                          <CardTitle className="group-hover:text-cosmic-purple transition-colors">
                            {card.title}
                          </CardTitle>
                          <CardDescription>{card.description}</CardDescription>
                        </CardHeader>
                        <CardContent>
                          <div className="flex items-center text-sm text-cosmic-purple group-hover:text-stellar-blue transition-colors">
                            <span>Explore</span>
                            <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-2 transition-transform" />
                          </div>
                        </CardContent>
                      </Card>
                    </Link>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t border-white/10 py-8 px-4">
          <div className="max-w-7xl mx-auto text-center">
            <p className="text-ghost-white/40 text-sm">
              Koyomi • Ancient Indian Astronomy Star Chart Digitization Platform
            </p>
            <p className="text-ghost-white/30 text-xs mt-2">
              Honoring the mathematical brilliance of Aryabhata, Bhaskara, and the Surya Siddhanta
            </p>
          </div>
        </footer>
      </main>
    </div>
  );
}
