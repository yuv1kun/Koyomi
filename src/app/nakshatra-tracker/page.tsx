"use client";

import React, { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Navigation } from "@/components/layout/Navigation";
import { Sidebar } from "@/components/layout/Sidebar";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Compass,
  Calendar,
  Clock,
  MapPin,
  Star,
  Moon,
  Info,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { NAKSHATRA_DATA } from "@/lib/star-data";

// Extended nakshatra data with more details
const nakshatraDetails = NAKSHATRA_DATA.map((n, index) => ({
  ...n,
  qualities: getQualities(index),
  auspiciousFor: getAuspiciousActivities(index),
  deity: n.deity,
  animal: getAnimal(index),
  gana: getGana(index),
  element: getElement(index),
}));

function getQualities(index: number): string[] {
  const qualities = [
    ["Swift", "Healing", "Initiative"],
    ["Fierce", "Transformation", "Endings"],
    ["Sharp", "Purification", "Courage"],
    ["Soft", "Growth", "Creativity"],
    ["Soft", "Searching", "Curiosity"],
    ["Sharp", "Destruction", "Renewal"],
    ["Movable", "Return", "Restoration"],
    ["Light", "Nourishment", "Prosperity"],
    ["Sharp", "Clinging", "Intensity"],
    ["Fierce", "Ancestors", "Authority"],
    ["Fierce", "Enjoyment", "Relaxation"],
    ["Fixed", "Friendship", "Contracts"],
    ["Light", "Skill", "Craftsmanship"],
    ["Soft", "Brilliance", "Beauty"],
    ["Movable", "Independence", "Scatter"],
    ["Mixed", "Triumph", "Purpose"],
    ["Soft", "Devotion", "Friendship"],
    ["Sharp", "Seniority", "Protection"],
    ["Sharp", "Root", "Foundation"],
    ["Fierce", "Invincibility", "Courage"],
    ["Fixed", "Universal", "Permanence"],
    ["Movable", "Learning", "Connection"],
    ["Movable", "Wealth", "Music"],
    ["Movable", "Healing", "Secrecy"],
    ["Fierce", "Fire", "Purification"],
    ["Fixed", "Depth", "Stability"],
    ["Soft", "Nourishment", "Journey"],
  ];
  return qualities[index] || [];
}

function getAuspiciousActivities(index: number): string[] {
  const activities = [
    ["Travel", "Medicine", "Quick tasks"],
    ["Endings", "Confrontation", "Surgery"],
    ["Fire rituals", "Cooking", "Competition"],
    ["Marriage", "Art", "Agriculture"],
    ["Research", "Exploration", "Study"],
    ["Destruction", "Demolition", "Endings"],
    ["Return journeys", "Reconciliation", "Healing"],
    ["Religious activities", "Nourishment", "Charity"],
    ["Poison work", "Filing lawsuits", "Scheming"],
    ["Ancestral rites", "Authority", "Ceremonies"],
    ["Rest", "Enjoyment", "Romance"],
    ["Contracts", "Marriage", "Partnerships"],
    ["Crafts", "Art", "Skill work"],
    ["Ornamentation", "Art", "Fashion"],
    ["Trade", "Travel", "Independence"],
    ["Ceremonies", "Achievements", "Celebrations"],
    ["Friendship", "Devotion", "Cooperation"],
    ["Authority", "Protection", "Leadership"],
    ["Uprooting", "Destruction", "Research"],
    ["Battles", "Competition", "Courage"],
    ["Permanent works", "Foundations", "Vows"],
    ["Learning", "Teaching", "Communication"],
    ["Music", "Dance", "Wealth activities"],
    ["Healing", "Medicine", "Secrets"],
    ["Fire rituals", "Austerity", "Endings"],
    ["Meditation", "Yoga", "Stability"],
    ["Travel", "Completion", "Nourishment"],
  ];
  return activities[index] || [];
}

function getAnimal(index: number): string {
  const animals = [
    "Horse", "Elephant", "Goat", "Serpent", "Serpent", "Dog", "Cat", "Goat", "Cat",
    "Rat", "Rat", "Cow", "Buffalo", "Tiger", "Buffalo", "Tiger", "Deer", "Deer",
    "Dog", "Monkey", "Mongoose", "Monkey", "Lion", "Horse", "Lion", "Cow", "Elephant"
  ];
  return animals[index] || "";
}

function getGana(index: number): string {
  const ganas = [
    "Deva", "Manushya", "Rakshasa", "Manushya", "Deva", "Manushya", "Deva", "Deva", "Rakshasa",
    "Rakshasa", "Manushya", "Manushya", "Deva", "Rakshasa", "Deva", "Rakshasa", "Deva", "Rakshasa",
    "Rakshasa", "Manushya", "Manushya", "Deva", "Rakshasa", "Rakshasa", "Manushya", "Manushya", "Deva"
  ];
  return ganas[index] || "";
}

function getElement(index: number): string {
  const elements = [
    "Earth", "Earth", "Fire", "Earth", "Fire", "Water", "Water", "Water", "Water",
    "Fire", "Water", "Fire", "Fire", "Fire", "Fire", "Fire", "Fire", "Air",
    "Air", "Air", "Air", "Air", "Ether", "Ether", "Ether", "Ether", "Ether"
  ];
  return elements[index] || "";
}

// Calculate current nakshatra (simplified)
function getCurrentNakshatra(date: Date): number {
  const jd = dateToJD(date);
  // Simplified calculation based on lunar longitude
  const moonLong = ((jd - 2451545.0) * 13.176358) % 360;
  const normalizedLong = ((moonLong % 360) + 360) % 360;
  return Math.floor(normalizedLong / (360 / 27));
}

function dateToJD(date: Date): number {
  const year = date.getUTCFullYear();
  const month = date.getUTCMonth() + 1;
  const day = date.getUTCDate() + date.getUTCHours() / 24;
  let y = year, m = month;
  if (m <= 2) { y -= 1; m += 12; }
  const a = Math.floor(y / 100);
  const b = 2 - a + Math.floor(a / 4);
  return Math.floor(365.25 * (y + 4716)) + Math.floor(30.6001 * (m + 1)) + day + b - 1524.5;
}

export default function NakshatraTrackerPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [selectedNakshatra, setSelectedNakshatra] = useState<number | null>(null);

  const currentNakshatraIndex = useMemo(() => getCurrentNakshatra(selectedDate), [selectedDate]);
  const currentNakshatra = nakshatraDetails[currentNakshatraIndex];

  const handleDateChange = (days: number) => {
    const newDate = new Date(selectedDate);
    newDate.setDate(newDate.getDate() + days);
    setSelectedDate(newDate);
  };

  const displayNakshatra = selectedNakshatra !== null 
    ? nakshatraDetails[selectedNakshatra] 
    : currentNakshatra;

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
            className="mb-6"
          >
            <h1 className="text-3xl font-serif font-bold text-ghost-white mb-2 flex items-center gap-3">
              <Compass className="w-8 h-8 text-supernova-gold" />
              Nakshatra Tracker
            </h1>
            <p className="text-ghost-white/60">
              Track the 27 lunar mansions and their significance in traditional Indian astronomy
            </p>
          </motion.div>

          {/* Date Selector */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mb-6"
          >
            <Card>
              <CardContent className="py-4">
                <div className="flex items-center justify-center gap-4">
                  <Button variant="ghost" size="icon" onClick={() => handleDateChange(-1)}>
                    <ChevronLeft className="w-5 h-5" />
                  </Button>
                  <div className="flex items-center gap-4">
                    <Calendar className="w-5 h-5 text-cosmic-purple" />
                    <Input
                      type="date"
                      value={selectedDate.toISOString().split("T")[0]}
                      onChange={(e) => setSelectedDate(new Date(e.target.value))}
                      className="w-auto"
                    />
                  </div>
                  <Button variant="ghost" size="icon" onClick={() => handleDateChange(1)}>
                    <ChevronRight className="w-5 h-5" />
                  </Button>
                  <Button variant="outline" onClick={() => setSelectedDate(new Date())}>
                    Today
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Current Nakshatra Display */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="lg:col-span-2"
            >
              <Card className="border-supernova-gold/30">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardDescription>
                        {selectedNakshatra !== null ? "Selected Nakshatra" : "Current Nakshatra"}
                      </CardDescription>
                      <CardTitle className="text-3xl flex items-center gap-3">
                        <span className="font-devanagari text-supernova-gold">
                          {displayNakshatra.sanskrit}
                        </span>
                        <span className="text-ghost-white/60">•</span>
                        <span>{displayNakshatra.english}</span>
                      </CardTitle>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-ghost-white/50">Nakshatra #{displayNakshatra.index + 1}</p>
                      <p className="text-lg text-cosmic-purple">{displayNakshatra.symbol}</p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Key Info Grid */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="p-3 rounded-lg bg-white/5">
                      <p className="text-xs text-ghost-white/50 mb-1">Ruling Planet</p>
                      <p className="text-lg text-ghost-white">{displayNakshatra.rulingPlanet}</p>
                    </div>
                    <div className="p-3 rounded-lg bg-white/5">
                      <p className="text-xs text-ghost-white/50 mb-1">Deity</p>
                      <p className="text-lg text-ghost-white">{displayNakshatra.deity}</p>
                    </div>
                    <div className="p-3 rounded-lg bg-white/5">
                      <p className="text-xs text-ghost-white/50 mb-1">Gana</p>
                      <p className="text-lg text-ghost-white">{displayNakshatra.gana}</p>
                    </div>
                    <div className="p-3 rounded-lg bg-white/5">
                      <p className="text-xs text-ghost-white/50 mb-1">Element</p>
                      <p className="text-lg text-ghost-white">{displayNakshatra.element}</p>
                    </div>
                  </div>

                  {/* Degree Range */}
                  <div className="p-4 rounded-lg bg-cosmic-purple/10 border border-cosmic-purple/30">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-ghost-white/60">Ecliptic Range</span>
                      <span className="font-mono text-cosmic-purple">
                        {displayNakshatra.startDegree.toFixed(2)}° - {displayNakshatra.endDegree.toFixed(2)}°
                      </span>
                    </div>
                    <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-cosmic-purple to-stellar-blue"
                        style={{
                          width: `${((displayNakshatra.endDegree - displayNakshatra.startDegree) / 360) * 100}%`,
                          marginLeft: `${(displayNakshatra.startDegree / 360) * 100}%`,
                        }}
                      />
                    </div>
                  </div>

                  {/* Qualities */}
                  <div>
                    <h4 className="text-sm font-medium text-ghost-white/70 mb-2">Qualities</h4>
                    <div className="flex flex-wrap gap-2">
                      {displayNakshatra.qualities.map((quality) => (
                        <span
                          key={quality}
                          className="px-3 py-1 rounded-full bg-stellar-blue/20 text-stellar-blue text-sm"
                        >
                          {quality}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Auspicious Activities */}
                  <div>
                    <h4 className="text-sm font-medium text-ghost-white/70 mb-2">Auspicious For</h4>
                    <div className="flex flex-wrap gap-2">
                      {displayNakshatra.auspiciousFor.map((activity) => (
                        <span
                          key={activity}
                          className="px-3 py-1 rounded-full bg-supernova-gold/20 text-supernova-gold text-sm"
                        >
                          {activity}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Additional Info */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-3 rounded-lg bg-white/5">
                      <p className="text-xs text-ghost-white/50 mb-1">Symbol Animal</p>
                      <p className="text-ghost-white">{displayNakshatra.animal}</p>
                    </div>
                    <div className="p-3 rounded-lg bg-white/5">
                      <p className="text-xs text-ghost-white/50 mb-1">Primary Star</p>
                      <p className="text-ghost-white">{displayNakshatra.primaryStar}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Nakshatra List */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
            >
              <Card className="h-fit max-h-[700px] overflow-hidden">
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm">All 27 Nakshatras</CardTitle>
                </CardHeader>
                <CardContent className="p-0 overflow-y-auto max-h-[600px]">
                  <div className="divide-y divide-white/10">
                    {nakshatraDetails.map((nakshatra, index) => (
                      <button
                        key={index}
                        onClick={() => setSelectedNakshatra(selectedNakshatra === index ? null : index)}
                        className={`w-full p-3 text-left hover:bg-white/5 transition-colors ${
                          index === currentNakshatraIndex ? "bg-supernova-gold/10 border-l-2 border-supernova-gold" : ""
                        } ${selectedNakshatra === index ? "bg-cosmic-purple/20" : ""}`}
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <span className="text-xs text-ghost-white/40 w-5">{index + 1}</span>
                            <div>
                              <p className="font-devanagari text-supernova-gold text-sm">
                                {nakshatra.sanskrit}
                              </p>
                              <p className="text-xs text-ghost-white/60">{nakshatra.english}</p>
                            </div>
                          </div>
                          {index === currentNakshatraIndex && (
                            <span className="text-xs px-2 py-0.5 rounded bg-supernova-gold/20 text-supernova-gold">
                              Current
                            </span>
                          )}
                        </div>
                      </button>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </main>
    </div>
  );
}
