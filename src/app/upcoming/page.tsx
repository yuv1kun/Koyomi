"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Navigation } from "@/components/layout/Navigation";
import { Sidebar } from "@/components/layout/Sidebar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Clock,
  Calendar,
  Moon,
  Sun,
  Star,
  Globe,
  Bookmark,
  Bell,
  ChevronRight,
  Filter,
} from "lucide-react";

// Upcoming astronomical events
const upcomingEvents = [
  {
    id: 1,
    title: "Full Moon (Purnima)",
    type: "lunar",
    date: "2024-12-15",
    time: "09:02 IST",
    nakshatra: "Mrigashira",
    tithi: "Purnima",
    description: "Full Moon in Mrigashira nakshatra",
    icon: Moon,
    color: "text-stellar-blue",
    significance: "Auspicious for spiritual practices",
  },
  {
    id: 2,
    title: "Winter Solstice (Uttarayana)",
    type: "solar",
    date: "2024-12-21",
    time: "15:20 IST",
    nakshatra: "Mula",
    tithi: "Shashti",
    description: "Sun enters Capricorn, beginning of Uttarayana",
    icon: Sun,
    color: "text-supernova-gold",
    significance: "Marks the northward journey of the Sun",
  },
  {
    id: 3,
    title: "New Moon (Amavasya)",
    type: "lunar",
    date: "2024-12-30",
    time: "22:27 IST",
    nakshatra: "Uttara Ashadha",
    tithi: "Amavasya",
    description: "New Moon in Uttara Ashadha nakshatra",
    icon: Moon,
    color: "text-ghost-white/50",
    significance: "Time for introspection and new beginnings",
  },
  {
    id: 4,
    title: "Jupiter at Opposition",
    type: "planetary",
    date: "2025-01-10",
    time: "All night",
    nakshatra: "Punarvasu",
    tithi: "Ekadashi",
    description: "Jupiter at its closest approach to Earth",
    icon: Globe,
    color: "text-cosmic-purple",
    significance: "Best time to observe Jupiter",
  },
  {
    id: 5,
    title: "Makar Sankranti",
    type: "solar",
    date: "2025-01-14",
    time: "09:03 IST",
    nakshatra: "Uttara Ashadha",
    tithi: "Chaturdashi",
    description: "Sun enters sidereal Capricorn",
    icon: Sun,
    color: "text-supernova-gold",
    significance: "Major harvest festival, Sun worship",
  },
  {
    id: 6,
    title: "Full Moon (Paush Purnima)",
    type: "lunar",
    date: "2025-01-13",
    time: "22:27 IST",
    nakshatra: "Pushya",
    tithi: "Purnima",
    description: "Full Moon in Pushya nakshatra",
    icon: Moon,
    color: "text-stellar-blue",
    significance: "Highly auspicious, Kumbh Mela bathing day",
  },
  {
    id: 7,
    title: "Mars Enters Gemini",
    type: "planetary",
    date: "2025-01-16",
    time: "14:30 IST",
    nakshatra: "Mrigashira",
    tithi: "Dwitiya",
    description: "Mars transits into Gemini (Mithuna)",
    icon: Globe,
    color: "text-red-400",
    significance: "Increased mental activity and communication",
  },
  {
    id: 8,
    title: "Total Lunar Eclipse",
    type: "eclipse",
    date: "2025-03-14",
    time: "05:30 IST",
    nakshatra: "Uttara Phalguni",
    tithi: "Purnima",
    description: "Total lunar eclipse visible from India",
    icon: Moon,
    color: "text-red-500",
    significance: "Major eclipse event, spiritual significance",
  },
];

const eventTypes = [
  { value: "all", label: "All Events" },
  { value: "lunar", label: "Lunar" },
  { value: "solar", label: "Solar" },
  { value: "planetary", label: "Planetary" },
  { value: "eclipse", label: "Eclipses" },
];

export default function UpcomingPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [selectedType, setSelectedType] = useState("all");

  const filteredEvents = upcomingEvents.filter(
    (event) => selectedType === "all" || event.type === selectedType
  );

  const getDaysUntil = (dateStr: string) => {
    const eventDate = new Date(dateStr);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const diff = eventDate.getTime() - today.getTime();
    const days = Math.ceil(diff / (1000 * 60 * 60 * 24));
    if (days === 0) return "Today";
    if (days === 1) return "Tomorrow";
    if (days < 7) return `${days} days`;
    if (days < 30) return `${Math.floor(days / 7)} weeks`;
    return `${Math.floor(days / 30)} months`;
  };

  // Group events by month
  const groupByMonth = (events: typeof upcomingEvents) => {
    const groups: { [key: string]: typeof upcomingEvents } = {};
    events.forEach((event) => {
      const date = new Date(event.date);
      const monthKey = date.toLocaleDateString("en-IN", { month: "long", year: "numeric" });
      if (!groups[monthKey]) groups[monthKey] = [];
      groups[monthKey].push(event);
    });
    return groups;
  };

  const groupedEvents = groupByMonth(filteredEvents);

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
              <Clock className="w-8 h-8 text-cosmic-purple" />
              Upcoming Events
            </h1>
            <p className="text-ghost-white/60">
              Astronomical events and celestial phenomena to watch
            </p>
          </motion.div>

          {/* Filters */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mb-6"
          >
            <Card>
              <CardContent className="py-4">
                <div className="flex items-center gap-4">
                  <Filter className="w-4 h-4 text-ghost-white/40" />
                  <div className="flex items-center gap-2">
                    {eventTypes.map((type) => (
                      <Button
                        key={type.value}
                        variant={selectedType === type.value ? "default" : "ghost"}
                        size="sm"
                        onClick={() => setSelectedType(type.value)}
                      >
                        {type.label}
                      </Button>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Events Timeline */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="space-y-8"
          >
            {Object.entries(groupedEvents).map(([month, events]) => (
              <div key={month}>
                <h2 className="text-lg font-serif text-ghost-white mb-4 flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-cosmic-purple" />
                  {month}
                </h2>
                <div className="space-y-3">
                  {events.map((event) => {
                    const Icon = event.icon;
                    const daysUntil = getDaysUntil(event.date);

                    return (
                      <Card key={event.id} className="hover:border-cosmic-purple/50 transition-all">
                        <CardContent className="p-4">
                          <div className="flex items-start gap-4">
                            {/* Date Badge */}
                            <div className="flex flex-col items-center w-16 text-center">
                              <span className="text-2xl font-bold text-ghost-white">
                                {new Date(event.date).getDate()}
                              </span>
                              <span className="text-xs text-ghost-white/50 uppercase">
                                {new Date(event.date).toLocaleDateString("en-IN", { weekday: "short" })}
                              </span>
                            </div>

                            {/* Event Icon */}
                            <div className={`w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center`}>
                              <Icon className={`w-5 h-5 ${event.color}`} />
                            </div>

                            {/* Event Details */}
                            <div className="flex-1">
                              <div className="flex items-center justify-between mb-1">
                                <h3 className="font-medium text-ghost-white">{event.title}</h3>
                                <span className={`text-sm font-medium ${
                                  daysUntil === "Today" || daysUntil === "Tomorrow"
                                    ? "text-supernova-gold"
                                    : "text-ghost-white/50"
                                }`}>
                                  {daysUntil}
                                </span>
                              </div>
                              <p className="text-sm text-ghost-white/60 mb-2">
                                {event.description}
                              </p>
                              <div className="flex items-center gap-4 text-xs text-ghost-white/50 mb-2">
                                <span className="flex items-center gap-1">
                                  <Clock className="w-3 h-3" />
                                  {event.time}
                                </span>
                                <span className="flex items-center gap-1">
                                  <Star className="w-3 h-3" />
                                  {event.nakshatra}
                                </span>
                                <span className="flex items-center gap-1">
                                  <Moon className="w-3 h-3" />
                                  {event.tithi}
                                </span>
                              </div>
                              <p className="text-xs text-cosmic-purple">
                                {event.significance}
                              </p>
                            </div>

                            {/* Actions */}
                            <div className="flex items-center gap-2">
                              <Button variant="ghost" size="icon" title="Set Reminder">
                                <Bell className="w-4 h-4" />
                              </Button>
                              <Button variant="ghost" size="icon" title="Bookmark">
                                <Bookmark className="w-4 h-4" />
                              </Button>
                              <Button variant="ghost" size="icon">
                                <ChevronRight className="w-4 h-4" />
                              </Button>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    );
                  })}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </main>
    </div>
  );
}
