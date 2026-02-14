"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Navigation } from "@/components/layout/Navigation";
import { Sidebar } from "@/components/layout/Sidebar";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  FileText,
  Star,
  Moon,
  Globe,
  BarChart3,
  BookOpen,
  Sparkles,
  Compass,
  Code2,
  Layers,
  Cpu,
  Palette,
  ArrowRight,
  ExternalLink,
  Terminal,
  Database,
  GitBranch,
  Zap,
  Clock,
  Calculator,
  ScrollText,
  Sun,
} from "lucide-react";

// ─── Feature documentation data ────────────────────────────────────────────────
const features = [
  {
    title: "Star Chart Generator",
    icon: Star,
    href: "/star-charts",
    color: "text-cosmic-purple",
    gradient: "from-cosmic-purple to-cosmic-violet",
    description:
      "Generate interactive sky maps displaying the 27 Nakshatras, ecliptic path, and traditional Sanskrit star names. Supports multiple projection types — Stereographic, Orthographic, and Equidistant — and allows exporting charts as PNG.",
    details: [
      "27 Nakshatra divisions overlaid on the ecliptic",
      "Three projection modes for different use-cases",
      "Configurable date, time, and observer location",
      "Toggle overlays for constellations, grid lines, and labels",
      "Export charts as high-resolution PNG images",
    ],
  },
  {
    title: "Eclipse Predictor",
    icon: Moon,
    href: "/eclipse-predictor",
    color: "text-stellar-blue",
    gradient: "from-stellar-blue to-stellar-cyan",
    description:
      "Predict solar and lunar eclipses using algorithms from the Aryabhatiya (499 CE) and Siddhanta Shiromani (1150 CE). Results include Sthityardha (half-duration), Grasa (magnitude), and side-by-side comparison with NASA data.",
    details: [
      "Aryabhata's method — accuracy within ~15 minutes",
      "Bhaskara's refined method — accuracy within ~9 minutes",
      "Computes Sthityardha (स्थित्यर्ध) and Grasa (ग्रास)",
      "Comparative analysis against modern NASA predictions",
      "Supports both solar and lunar eclipse types",
    ],
  },
  {
    title: "Planetary Calculator",
    icon: Globe,
    href: "/planetary-calculator",
    color: "text-nebula-blue",
    gradient: "from-nebula-blue to-nebula-green",
    description:
      "Calculate mean and true positions of the nine Grahas (celestial bodies) — Sun, Moon, Mercury, Venus, Mars, Jupiter, Saturn, Rahu, and Ketu — using parameters from the Surya Siddhanta.",
    details: [
      "Four calculation methods: Surya Siddhanta, Aryabhatiya, Siddhanta Shiromani, Modern Ephemeris",
      "Longitude, latitude, distance, and retrograde status",
      "Nakshatra and Rashi (zodiac sign) for each planet",
      "Orbital parameters sourced from ancient texts",
      "Real-time comparison with modern ephemeris values",
    ],
  },
  {
    title: "Nakshatra Tracker",
    icon: Compass,
    href: "/nakshatra-tracker",
    color: "text-supernova-gold",
    gradient: "from-supernova-gold to-supernova-amber",
    description:
      "Track the 27 lunar mansions (Nakshatras) that divide the ecliptic into 13°20′ segments. Each Nakshatra includes its ruling deity, associated star(s), and cultural significance in Indian astronomy and calendar systems.",
    details: [
      "All 27 Nakshatras with Sanskrit and English names",
      "Ruling deities and associated stars",
      "Current Nakshatra based on Moon's longitude",
      "Tithi (lunar day) computation",
      "Traditional Ghati/Pala time display",
    ],
  },
  {
    title: "Comparative Analysis",
    icon: BarChart3,
    href: "/comparative-analysis",
    color: "text-cosmic-purple",
    gradient: "from-nebula-purple to-cosmic-purple",
    description:
      "Overlay ancient and modern star charts to quantify accuracy across centuries. Visualize how closely Aryabhata's, Bhaskara's, and Surya Siddhanta's predictions align with contemporary astronomical data.",
    details: [
      "Side-by-side ancient vs. modern calculation results",
      "Accuracy metrics and error margins",
      "Historical trend analysis across methods",
      "Visual overlays for intuitive comparison",
    ],
  },
  {
    title: "Research Database",
    icon: BookOpen,
    href: "/research",
    color: "text-stellar-blue",
    gradient: "from-charcoal-slate to-stellar-blue",
    description:
      "Browse a curated collection of manuscripts, mathematical derivations, and historical texts that form the foundation of Indian astronomical knowledge.",
    details: [
      "Surya Siddhanta (~400 CE) source material",
      "Aryabhatiya (499 CE) mathematical derivations",
      "Siddhanta Shiromani (1150 CE) refinements",
      "Searchable reference library",
    ],
  },
  {
    title: "AI Assistant",
    icon: Sparkles,
    href: "/ai-assistant",
    color: "text-supernova-gold",
    gradient: "from-supernova-gold to-cosmic-purple",
    description:
      "Ask questions about ancient Indian astronomy, calculation methods, or any feature in Koyomi. Powered by a local Ollama/Llama 3 model for private, on-device inference.",
    details: [
      "Powered by Ollama with Llama 3 (runs locally)",
      "Context-aware answers about Indian astronomy",
      "Accessible from any page via the floating chat widget",
      "No data sent to external servers",
    ],
  },
];

// ─── Ancient methods data ───────────────────────────────────────────────────────
const ancientMethods = [
  {
    name: "Surya Siddhanta",
    period: "~400 CE",
    icon: Sun,
    description:
      "One of the earliest known Sanskrit astronomical treatises. It provides foundational algorithms for celestial mechanics, including mean and true planetary motions, eclipses, and cosmological models.",
    contributions: [
      "Mean motion parameters for all nine Grahas",
      "Epicyclic model for planetary corrections",
      "Eclipse prediction framework",
      "Sidereal year length: 365.2587565 days",
    ],
  },
  {
    name: "Aryabhatiya",
    period: "499 CE",
    icon: Calculator,
    description:
      "Composed by Aryabhata, this text introduced a heliocentric-leaning model and remarkably precise calculations. His eclipse timing achieves accuracy within ~15 minutes.",
    contributions: [
      "Earth's rotation as cause of apparent celestial motion",
      "Sine-difference table for trigonometric calculations",
      "Improved eclipse timing algorithms",
      "Sidereal rotation period: 23h 56m 4.1s",
    ],
  },
  {
    name: "Siddhanta Shiromani",
    period: "1150 CE",
    icon: ScrollText,
    description:
      "Written by Bhaskara II, this work refined earlier methods with better correction factors. Eclipse predictions are accurate to within ~9 minutes.",
    contributions: [
      "Refined planetary eccentricity parameters",
      "Improved Sthityardha computation",
      "Differential calculus concepts applied to astronomy",
      "More accurate lunar node calculations",
    ],
  },
];

// ─── Tech stack data ────────────────────────────────────────────────────────────
const techStack = [
  { name: "Next.js 14", detail: "App Router, Server & Client Components", icon: Zap },
  { name: "TypeScript", detail: "End-to-end type safety", icon: Code2 },
  { name: "TailwindCSS", detail: "Utility-first styling with custom Deep Space theme", icon: Palette },
  { name: "shadcn/ui", detail: "Radix-based accessible component primitives", icon: Layers },
  { name: "Framer Motion", detail: "Physics-based animations and transitions", icon: Sparkles },
  { name: "Zustand", detail: "Lightweight global state management", icon: Database },
  { name: "Lucide React", detail: "Consistent icon set", icon: Star },
  { name: "Ollama + Llama 3", detail: "Local LLM for the AI Assistant", icon: Cpu },
];

// ─── API routes data ────────────────────────────────────────────────────────────
const apiRoutes = [
  { endpoint: "/api/chat", methods: "GET · POST", description: "AI chat via Ollama — GET checks status, POST sends a message" },
  { endpoint: "/api/calculate/eclipse", methods: "GET · POST", description: "Compute eclipse predictions using ancient algorithms" },
  { endpoint: "/api/calculate/planetary-position", methods: "GET · POST", description: "Calculate planetary positions for a given date" },
  { endpoint: "/api/convert/calendar", methods: "GET · POST", description: "Convert between Gregorian, Julian Day, and Panchanga dates" },
  { endpoint: "/api/stars", methods: "GET · POST", description: "Query the star catalog and Nakshatra data" },
];

// ─── Color palette ──────────────────────────────────────────────────────────────
const colorPalette = [
  { name: "Void Black", hex: "#000000", css: "bg-[#000000]", usage: "Background" },
  { name: "Cosmic Purple", hex: "#6A0DAD", css: "bg-[#6A0DAD]", usage: "Primary accent" },
  { name: "Stellar Blue", hex: "#4169E1", css: "bg-[#4169E1]", usage: "Secondary accent" },
  { name: "Supernova Gold", hex: "#FFD700", css: "bg-[#FFD700]", usage: "Highlights & Sanskrit text" },
  { name: "Ghost White", hex: "#F8F8FF", css: "bg-[#F8F8FF]", usage: "Body text" },
];

// ─── Animation helpers ──────────────────────────────────────────────────────────
const fadeUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 },
};

const stagger = {
  animate: { transition: { staggerChildren: 0.08 } },
};

// ─── Page Component ─────────────────────────────────────────────────────────────
export default function DocsPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen">
      <Navigation />
      <Sidebar isOpen={sidebarOpen} onToggle={() => setSidebarOpen(!sidebarOpen)} />

      <main className={`pt-16 transition-all duration-300 ${sidebarOpen ? "lg:ml-64" : "lg:ml-16"}`}>
        <div className="p-6 max-w-6xl mx-auto">
          {/* ── Header ─────────────────────────────────────────────── */}
          <motion.div {...fadeUp} className="mb-10 text-center">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cosmic-purple/10 border border-cosmic-purple/30 text-cosmic-purple text-sm mb-4">
              <FileText className="w-4 h-4" />
              Documentation
            </div>
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-ghost-white mb-3">
              Koyomi{" "}
              <span className="text-supernova-gold font-devanagari">(暦)</span>
            </h1>
            <p className="text-xl text-ghost-white/60 max-w-3xl mx-auto leading-relaxed">
              A comprehensive platform that digitally reconstructs ancient Indian astronomical knowledge — mapping Nakshatras, computing planetary positions with Aryabhata&apos;s and Bhaskara&apos;s algorithms, and predicting eclipses with comparative modern analysis.
            </p>
          </motion.div>

          {/* ── Tabs ───────────────────────────────────────────────── */}
          <Tabs defaultValue="overview" className="space-y-8">
            <TabsList className="bg-white/5 flex-wrap">
              <TabsTrigger value="overview" className="flex items-center gap-2">
                <Layers className="w-4 h-4" />
                Overview
              </TabsTrigger>
              <TabsTrigger value="features" className="flex items-center gap-2">
                <Zap className="w-4 h-4" />
                Features
              </TabsTrigger>
              <TabsTrigger value="methods" className="flex items-center gap-2">
                <ScrollText className="w-4 h-4" />
                Ancient Methods
              </TabsTrigger>
              <TabsTrigger value="tech" className="flex items-center gap-2">
                <Code2 className="w-4 h-4" />
                Tech & API
              </TabsTrigger>
            </TabsList>

            {/* ════════════════════════════════════════════════════════
                OVERVIEW TAB
               ════════════════════════════════════════════════════════ */}
            <TabsContent value="overview">
              <motion.div variants={stagger} initial="initial" animate="animate" className="space-y-8">
                {/* What is Koyomi */}
                <motion.div variants={fadeUp}>
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Sparkles className="w-5 h-5 text-supernova-gold" />
                        What is Koyomi?
                      </CardTitle>
                      <CardDescription>Ancient Wisdom Meets Modern Computing</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4 text-ghost-white/70 leading-relaxed">
                      <p>
                        <strong className="text-ghost-white">Koyomi</strong> (暦 — Japanese for &ldquo;calendar&rdquo;) is a comprehensive web platform that <strong className="text-ghost-white">digitally reconstructs and preserves ancient Indian astronomical knowledge</strong>. It translates the mathematical algorithms found in classical Sanskrit texts into interactive, modern tools that anyone can use — researchers, students, astronomy enthusiasts, or anyone curious about India&apos;s scientific heritage.
                      </p>
                      <p>
                        Ancient Indian astronomers made extraordinary contributions to our understanding of the cosmos. Aryabhata proposed that the Earth rotates on its axis centuries before Copernicus. Bhaskara II applied early differential calculus to astronomical problems 500 years before Newton. The Surya Siddhanta described planetary orbits with remarkable precision. Yet much of this knowledge remains locked in Sanskrit manuscripts, inaccessible to modern audiences. <strong className="text-ghost-white">Koyomi bridges that gap</strong> by implementing these algorithms as live, interactive computations and placing them side-by-side with contemporary astronomical data.
                      </p>
                    </CardContent>
                  </Card>
                </motion.div>

                {/* The Problem & Solution */}
                <motion.div variants={fadeUp}>
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Globe className="w-5 h-5 text-stellar-blue" />
                        The Problem &amp; Our Approach
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-5 text-ghost-white/70 leading-relaxed">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="p-5 rounded-xl bg-white/5 border border-white/10">
                          <h4 className="text-sm font-semibold text-ghost-white uppercase tracking-wider mb-3 flex items-center gap-2">
                            <span className="w-6 h-6 rounded-full bg-red-500/20 text-red-400 flex items-center justify-center text-xs">!</span>
                            The Problem
                          </h4>
                          <ul className="space-y-2 text-sm">
                            <li className="flex items-start gap-2"><ArrowRight className="w-4 h-4 mt-0.5 text-red-400 flex-shrink-0" />Ancient Indian astronomical methods are documented in Sanskrit texts that are difficult to access and interpret</li>
                            <li className="flex items-start gap-2"><ArrowRight className="w-4 h-4 mt-0.5 text-red-400 flex-shrink-0" />No interactive tools exist to run these historical algorithms and visualise their results</li>
                            <li className="flex items-start gap-2"><ArrowRight className="w-4 h-4 mt-0.5 text-red-400 flex-shrink-0" />It is hard to quantify how accurate ancient predictions were without side-by-side modern comparisons</li>
                            <li className="flex items-start gap-2"><ArrowRight className="w-4 h-4 mt-0.5 text-red-400 flex-shrink-0" />Traditional star chart formats (Nakshatras, Rashis) are not represented in mainstream astronomy software</li>
                          </ul>
                        </div>
                        <div className="p-5 rounded-xl bg-white/5 border border-white/10">
                          <h4 className="text-sm font-semibold text-ghost-white uppercase tracking-wider mb-3 flex items-center gap-2">
                            <span className="w-6 h-6 rounded-full bg-green-500/20 text-green-400 flex items-center justify-center text-xs">✓</span>
                            What Koyomi Does
                          </h4>
                          <ul className="space-y-2 text-sm">
                            <li className="flex items-start gap-2"><ArrowRight className="w-4 h-4 mt-0.5 text-green-400 flex-shrink-0" />Implements algorithms from Surya Siddhanta, Aryabhatiya, and Siddhanta Shiromani as live computations</li>
                            <li className="flex items-start gap-2"><ArrowRight className="w-4 h-4 mt-0.5 text-green-400 flex-shrink-0" />Generates interactive star charts with all 27 Nakshatras, ecliptic overlays, and Sanskrit labels</li>
                            <li className="flex items-start gap-2"><ArrowRight className="w-4 h-4 mt-0.5 text-green-400 flex-shrink-0" />Predicts eclipses and planetary positions, then compares results against NASA / modern ephemeris data</li>
                            <li className="flex items-start gap-2"><ArrowRight className="w-4 h-4 mt-0.5 text-green-400 flex-shrink-0" />Provides an AI assistant (local Llama 3) to answer questions about Indian astronomy concepts</li>
                          </ul>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>

                {/* Who is it for */}
                <motion.div variants={fadeUp}>
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Star className="w-5 h-5 text-cosmic-purple" />
                        Who Is It For?
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                        {[
                          { title: "Researchers", desc: "Scholars studying the history of science, archaeoastronomy, or Indian mathematical traditions", icon: "🔬" },
                          { title: "Students", desc: "Learners exploring astronomy, astrophysics, or the history of mathematics through hands-on tools", icon: "🎓" },
                          { title: "Astronomy Enthusiasts", desc: "Hobbyists who want to generate star charts, track Nakshatras, or predict upcoming eclipses", icon: "🔭" },
                          { title: "Cultural Preservationists", desc: "Anyone passionate about digitising and safeguarding India's scientific heritage for future generations", icon: "📜" },
                        ].map((item) => (
                          <div key={item.title} className="p-4 rounded-lg bg-white/5 border border-white/5 hover:border-cosmic-purple/30 transition-colors">
                            <span className="text-2xl mb-2 block">{item.icon}</span>
                            <p className="font-medium text-ghost-white text-sm mb-1">{item.title}</p>
                            <p className="text-xs text-ghost-white/50 leading-relaxed">{item.desc}</p>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>

                {/* Core Capabilities at a glance */}
                <motion.div variants={fadeUp}>
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Zap className="w-5 h-5 text-supernova-gold" />
                        Core Capabilities
                      </CardTitle>
                      <CardDescription>Seven integrated modules working together</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                        {features.map((f) => {
                          const Icon = f.icon;
                          return (
                            <Link key={f.title} href={f.href}>
                              <div className="flex items-start gap-3 p-3 rounded-lg bg-white/5 border border-white/5 hover:border-cosmic-purple/30 transition-all group cursor-pointer">
                                <div className={`w-9 h-9 rounded-md bg-gradient-to-br ${f.gradient} flex items-center justify-center flex-shrink-0`}>
                                  <Icon className="w-4 h-4 text-white" />
                                </div>
                                <div className="flex-1 min-w-0">
                                  <p className="text-sm font-medium text-ghost-white group-hover:text-cosmic-purple transition-colors">{f.title}</p>
                                  <p className="text-xs text-ghost-white/50 mt-0.5 line-clamp-2">{f.description}</p>
                                </div>
                              </div>
                            </Link>
                          );
                        })}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>

                {/* Ancient Texts Foundation */}
                <motion.div variants={fadeUp}>
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <ScrollText className="w-5 h-5 text-supernova-gold" />
                        Built on Three Landmark Texts
                      </CardTitle>
                      <CardDescription>The mathematical foundations powering every calculation</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        {ancientMethods.map((m) => {
                          const Icon = m.icon;
                          return (
                            <div key={m.name} className="p-5 rounded-xl bg-white/5 border border-white/10 hover:border-supernova-gold/30 transition-colors">
                              <div className="flex items-center gap-2 mb-3">
                                <div className="w-8 h-8 rounded-full bg-supernova-gold/10 border border-supernova-gold/20 flex items-center justify-center">
                                  <Icon className="w-4 h-4 text-supernova-gold" />
                                </div>
                                <div>
                                  <p className="font-semibold text-ghost-white text-sm">{m.name}</p>
                                  <p className="text-xs text-supernova-gold">{m.period}</p>
                                </div>
                              </div>
                              <p className="text-sm text-ghost-white/60 leading-relaxed">{m.description}</p>
                            </div>
                          );
                        })}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>

                {/* How It Works */}
                <motion.div variants={fadeUp}>
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Layers className="w-5 h-5 text-stellar-blue" />
                        How It Works
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                        {[
                          { step: "1", title: "Choose a Tool", desc: "Pick from Star Charts, Eclipse Predictor, Planetary Calculator, Nakshatra Tracker, or Comparative Analysis.", color: "text-cosmic-purple", bg: "bg-cosmic-purple/10 border-cosmic-purple/30" },
                          { step: "2", title: "Set Parameters", desc: "Select a date, time, and observer location. Choose which ancient method to use (Surya Siddhanta, Aryabhata, or Bhaskara).", color: "text-stellar-blue", bg: "bg-stellar-blue/10 border-stellar-blue/30" },
                          { step: "3", title: "Compute & Visualise", desc: "The app runs the historical algorithm in real time, rendering interactive charts, tables, and visual overlays.", color: "text-supernova-gold", bg: "bg-supernova-gold/10 border-supernova-gold/30" },
                          { step: "4", title: "Compare & Learn", desc: "View results alongside modern NASA data. Explore accuracy metrics, read about the underlying mathematics, or ask the AI Assistant.", color: "text-green-400", bg: "bg-green-500/10 border-green-500/30" },
                        ].map((s) => (
                          <div key={s.step} className={`p-4 rounded-xl border ${s.bg} text-center`}>
                            <div className={`text-2xl font-bold ${s.color} mb-2`}>{s.step}</div>
                            <p className="font-medium text-ghost-white text-sm mb-1">{s.title}</p>
                            <p className="text-xs text-ghost-white/50 leading-relaxed">{s.desc}</p>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>

                {/* Key Concepts */}
                <motion.div variants={fadeUp}>
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <BookOpen className="w-5 h-5 text-stellar-blue" />
                        Key Concepts
                      </CardTitle>
                      <CardDescription>Core astronomical terms used throughout the platform</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                        {[
                          { term: "Nakshatra", def: "One of 27 lunar mansions dividing the ecliptic into 13°20′ segments" },
                          { term: "Tithi", def: "Lunar day — 1/30th of a synodic month" },
                          { term: "Rashi", def: "Zodiac sign — a 30° division of the ecliptic" },
                          { term: "Graha", def: "Planet or celestial body (nine in Indian astronomy)" },
                          { term: "Sthityardha", def: "Half-duration of an eclipse (स्थित्यर्ध)" },
                          { term: "Grasa", def: "Eclipse magnitude / obscuration (ग्रास)" },
                          { term: "Ayanamsha", def: "Precession correction angle between tropical and sidereal zodiacs" },
                          { term: "Viksepa", def: "Celestial latitude of a body" },
                          { term: "Ghati / Pala", def: "Traditional Indian time units — 1 day = 60 Ghati, 1 Ghati = 60 Pala" },
                        ].map((item) => (
                          <div key={item.term} className="p-3 rounded-lg bg-white/5 border border-white/5">
                            <span className="font-medium text-cosmic-purple">{item.term}</span>
                            <p className="text-sm text-ghost-white/60 mt-1">{item.def}</p>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>

                {/* The Nine Grahas */}
                <motion.div variants={fadeUp}>
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Globe className="w-5 h-5 text-nebula-blue" />
                        The Nine Grahas
                      </CardTitle>
                      <CardDescription>Celestial bodies tracked in Indian astronomy</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-3 sm:grid-cols-5 lg:grid-cols-9 gap-3">
                        {[
                          { symbol: "☉", name: "Sun", sanskrit: "सूर्य", color: "#FFD700" },
                          { symbol: "☽", name: "Moon", sanskrit: "चन्द्र", color: "#C0C0C0" },
                          { symbol: "☿", name: "Mercury", sanskrit: "बुध", color: "#B5B5B5" },
                          { symbol: "♀", name: "Venus", sanskrit: "शुक्र", color: "#FFC649" },
                          { symbol: "♂", name: "Mars", sanskrit: "मंगल", color: "#FF6B6B" },
                          { symbol: "♃", name: "Jupiter", sanskrit: "बृहस्पति", color: "#D4A574" },
                          { symbol: "♄", name: "Saturn", sanskrit: "शनि", color: "#C9B896" },
                          { symbol: "☊", name: "Rahu", sanskrit: "राहु", color: "#4169E1" },
                          { symbol: "☋", name: "Ketu", sanskrit: "केतु", color: "#8B4513" },
                        ].map((p) => (
                          <div
                            key={p.name}
                            className="flex flex-col items-center p-3 rounded-lg bg-white/5 border border-white/5 hover:border-white/20 transition-colors"
                          >
                            <span className="text-2xl mb-1" style={{ color: p.color }}>
                              {p.symbol}
                            </span>
                            <span className="text-xs text-ghost-white font-medium">{p.name}</span>
                            <span className="text-xs text-ghost-white/40 font-devanagari">{p.sanskrit}</span>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>

                {/* Quick-start */}
                <motion.div variants={fadeUp}>
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Terminal className="w-5 h-5 text-supernova-gold" />
                        Quick Start
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="rounded-lg bg-black/60 border border-white/10 p-4 font-mono text-sm text-ghost-white/80 space-y-2 overflow-x-auto">
                        <p className="text-ghost-white/40"># Install dependencies</p>
                        <p>npm install</p>
                        <p className="text-ghost-white/40 mt-3"># Start the development server</p>
                        <p>npm run dev</p>
                        <p className="text-ghost-white/40 mt-3"># (Optional) Start Ollama for the AI Assistant</p>
                        <p>ollama pull llama3.2:3b</p>
                        <p>ollama serve</p>
                      </div>
                      <p className="text-sm text-ghost-white/50">
                        Open{" "}
                        <code className="px-1.5 py-0.5 rounded bg-white/10 text-ghost-white/70">
                          http://localhost:3000
                        </code>{" "}
                        to view the application. The AI Assistant will automatically connect when Ollama is running.
                      </p>
                    </CardContent>
                  </Card>
                </motion.div>
              </motion.div>
            </TabsContent>

            {/* ════════════════════════════════════════════════════════
                FEATURES TAB
               ════════════════════════════════════════════════════════ */}
            <TabsContent value="features">
              <motion.div variants={stagger} initial="initial" animate="animate" className="space-y-6">
                {features.map((feature) => {
                  const Icon = feature.icon;
                  return (
                    <motion.div key={feature.title} variants={fadeUp}>
                      <Card className="overflow-hidden">
                        <CardHeader>
                          <div className="flex items-start gap-4">
                            <div
                              className={`w-12 h-12 rounded-lg bg-gradient-to-br ${feature.gradient} flex items-center justify-center flex-shrink-0`}
                            >
                              <Icon className="w-6 h-6 text-white" />
                            </div>
                            <div className="flex-1">
                              <CardTitle className="mb-1">{feature.title}</CardTitle>
                              <CardDescription className="text-ghost-white/60 leading-relaxed">
                                {feature.description}
                              </CardDescription>
                            </div>
                          </div>
                        </CardHeader>
                        <CardContent>
                          <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
                            {feature.details.map((d, i) => (
                              <li key={i} className="flex items-start gap-2 text-sm text-ghost-white/70">
                                <ArrowRight className="w-4 h-4 mt-0.5 text-cosmic-purple flex-shrink-0" />
                                {d}
                              </li>
                            ))}
                          </ul>
                          <div className="mt-4">
                            <Link href={feature.href}>
                              <Button variant="outline" size="sm" className="group">
                                Open {feature.title}
                                <ExternalLink className="w-3.5 h-3.5 ml-2 group-hover:translate-x-0.5 transition-transform" />
                              </Button>
                            </Link>
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  );
                })}
              </motion.div>
            </TabsContent>

            {/* ════════════════════════════════════════════════════════
                ANCIENT METHODS TAB
               ════════════════════════════════════════════════════════ */}
            <TabsContent value="methods">
              <motion.div variants={stagger} initial="initial" animate="animate" className="space-y-8">
                {ancientMethods.map((method) => {
                  const Icon = method.icon;
                  return (
                    <motion.div key={method.name} variants={fadeUp}>
                      <Card>
                        <CardHeader>
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-supernova-gold/20 to-cosmic-purple/20 border border-supernova-gold/30 flex items-center justify-center">
                              <Icon className="w-5 h-5 text-supernova-gold" />
                            </div>
                            <div>
                              <CardTitle>{method.name}</CardTitle>
                              <CardDescription>{method.period}</CardDescription>
                            </div>
                          </div>
                        </CardHeader>
                        <CardContent className="space-y-4">
                          <p className="text-ghost-white/70 leading-relaxed">{method.description}</p>
                          <div>
                            <h4 className="text-sm font-semibold text-ghost-white/50 uppercase tracking-wider mb-2">
                              Key Contributions
                            </h4>
                            <ul className="space-y-2">
                              {method.contributions.map((c, i) => (
                                <li key={i} className="flex items-start gap-2 text-sm text-ghost-white/70">
                                  <ArrowRight className="w-4 h-4 mt-0.5 text-supernova-gold flex-shrink-0" />
                                  {c}
                                </li>
                              ))}
                            </ul>
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  );
                })}

                {/* Timeline */}
                <motion.div variants={fadeUp}>
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Clock className="w-5 h-5 text-stellar-blue" />
                        Historical Timeline
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="relative pl-8 space-y-8 before:absolute before:left-3 before:top-2 before:bottom-2 before:w-px before:bg-gradient-to-b before:from-cosmic-purple before:via-stellar-blue before:to-supernova-gold">
                        {[
                          { year: "~400 CE", event: "Surya Siddhanta composed — foundational celestial mechanics algorithms" },
                          { year: "476 CE", event: "Aryabhata born in Kusumapura (modern Patna)" },
                          { year: "499 CE", event: "Aryabhatiya published — heliocentric insights, sine tables, eclipse methods" },
                          { year: "1114 CE", event: "Bhaskara II born in Bijapur, Karnataka" },
                          { year: "1150 CE", event: "Siddhanta Shiromani published — refined parameters and early calculus concepts" },
                          { year: "Present", event: "Koyomi digitises these methods for modern exploration and comparison" },
                        ].map((item, i) => (
                          <div key={i} className="relative">
                            <div className="absolute -left-[22px] top-1 w-3 h-3 rounded-full bg-cosmic-purple border-2 border-background-void" />
                            <p className="text-xs font-mono text-supernova-gold mb-1">{item.year}</p>
                            <p className="text-sm text-ghost-white/70">{item.event}</p>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              </motion.div>
            </TabsContent>

            {/* ════════════════════════════════════════════════════════
                TECH & API TAB
               ════════════════════════════════════════════════════════ */}
            <TabsContent value="tech">
              <motion.div variants={stagger} initial="initial" animate="animate" className="space-y-8">
                {/* Tech Stack */}
                <motion.div variants={fadeUp}>
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Code2 className="w-5 h-5 text-cosmic-purple" />
                        Tech Stack
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                        {techStack.map((t) => {
                          const Icon = t.icon;
                          return (
                            <div
                              key={t.name}
                              className="p-4 rounded-lg bg-white/5 border border-white/5 hover:border-cosmic-purple/30 transition-colors"
                            >
                              <Icon className="w-5 h-5 text-cosmic-purple mb-2" />
                              <p className="font-medium text-ghost-white text-sm">{t.name}</p>
                              <p className="text-xs text-ghost-white/50 mt-1">{t.detail}</p>
                            </div>
                          );
                        })}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>

                {/* Project Structure */}
                <motion.div variants={fadeUp}>
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <GitBranch className="w-5 h-5 text-stellar-blue" />
                        Project Structure
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="rounded-lg bg-black/60 border border-white/10 p-4 font-mono text-sm text-ghost-white/70 overflow-x-auto whitespace-pre leading-relaxed">
{`src/
├── app/
│   ├── api/                        # API routes
│   │   ├── chat/                   #   AI chat (Ollama)
│   │   ├── calculate/              #   Eclipse & planetary endpoints
│   │   ├── convert/                #   Calendar conversion
│   │   └── stars/                  #   Star catalog queries
│   ├── star-charts/                # Star chart generator page
│   ├── eclipse-predictor/          # Eclipse prediction page
│   ├── planetary-calculator/       # Planetary positions page
│   ├── nakshatra-tracker/          # Nakshatra tracking page
│   ├── comparative-analysis/       # Method comparison page
│   ├── ai-assistant/               # AI chat interface page
│   ├── research/                   # Research database page
│   ├── docs/                       # This documentation page
│   ├── help/                       # Help & tutorials
│   └── ...                         # Bookmarks, history, etc.
├── components/
│   ├── ui/                         # shadcn/ui primitives
│   ├── layout/                     # Navigation & Sidebar
│   ├── chat/                       # AI Chat Assistant widget
│   └── star-chart/                 # Star chart canvas
└── lib/
    ├── utils.ts                    # Helpers, Nakshatra & Tithi data
    ├── star-data.ts                # Star catalog (RA, Dec, magnitude)
    ├── eclipse-calculations.ts     # Eclipse algorithms
    └── planetary-calculations.ts   # Planetary position algorithms`}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>

                {/* API Reference */}
                <motion.div variants={fadeUp}>
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Database className="w-5 h-5 text-supernova-gold" />
                        API Reference
                      </CardTitle>
                      <CardDescription>All endpoints accept JSON bodies and return JSON responses</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="overflow-x-auto">
                        <table className="data-table w-full">
                          <thead>
                            <tr>
                              <th>Endpoint</th>
                              <th>Methods</th>
                              <th>Description</th>
                            </tr>
                          </thead>
                          <tbody>
                            {apiRoutes.map((r) => (
                              <tr key={r.endpoint}>
                                <td className="text-cosmic-purple">{r.endpoint}</td>
                                <td className="text-supernova-gold">{r.methods}</td>
                                <td>{r.description}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>

                {/* Color Palette */}
                <motion.div variants={fadeUp}>
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Palette className="w-5 h-5 text-cosmic-purple" />
                        Deep Space Color Palette
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
                        {colorPalette.map((c) => (
                          <div key={c.name} className="text-center">
                            <div
                              className={`w-full aspect-square rounded-lg border border-white/10 mb-2 ${c.css}`}
                            />
                            <p className="text-sm font-medium text-ghost-white">{c.name}</p>
                            <p className="text-xs font-mono text-ghost-white/50">{c.hex}</p>
                            <p className="text-xs text-ghost-white/40">{c.usage}</p>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>

                {/* Environment Variables */}
                <motion.div variants={fadeUp}>
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Terminal className="w-5 h-5 text-stellar-blue" />
                        Environment Variables
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="rounded-lg bg-black/60 border border-white/10 p-4 font-mono text-sm text-ghost-white/80 space-y-1 overflow-x-auto">
                        <p className="text-ghost-white/40"># .env.local</p>
                        <p>
                          <span className="text-supernova-gold">OLLAMA_URL</span>=http://localhost:11434
                        </p>
                        <p>
                          <span className="text-supernova-gold">OLLAMA_MODEL</span>=llama3.2:3b
                        </p>
                      </div>
                      <p className="text-sm text-ghost-white/50 mt-3">
                        These are only required if you want to use the AI Assistant. The rest of the platform works without any environment variables.
                      </p>
                    </CardContent>
                  </Card>
                </motion.div>
              </motion.div>
            </TabsContent>
          </Tabs>

          {/* ── Footer ─────────────────────────────────────────────── */}
          <footer className="mt-16 border-t border-white/10 pt-8 pb-12 text-center">
            <p className="text-ghost-white/40 text-sm">
              Koyomi • Ancient Indian Astronomy Star Chart Digitization Platform
            </p>
            <p className="text-ghost-white/30 text-xs mt-2 italic">
              &ldquo;The stars are the landmarks of the universe.&rdquo; — Ancient Indian Astronomical Wisdom
            </p>
            <p className="text-ghost-white/20 text-xs mt-4">
              MIT License — Honoring the mathematical brilliance of ancient Indian astronomers.
            </p>
          </footer>
        </div>
      </main>
    </div>
  );
}
