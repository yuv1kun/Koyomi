"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Navigation } from "@/components/layout/Navigation";
import { Sidebar } from "@/components/layout/Sidebar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Bookmark,
  Search,
  Trash2,
  Calendar,
  MapPin,
  Moon,
  Sun,
  Star,
  Clock,
  Bell,
  ExternalLink,
} from "lucide-react";

// Sample bookmarked events
const bookmarkedEvents = [
  {
    id: 1,
    title: "Total Lunar Eclipse",
    type: "eclipse",
    date: "2025-03-14",
    time: "05:30 IST",
    location: "Visible from India",
    description: "Total lunar eclipse with maximum totality of 1h 5m",
    icon: Moon,
    color: "text-stellar-blue",
    bgColor: "bg-stellar-blue/20",
    reminder: true,
  },
  {
    id: 2,
    title: "Annular Solar Eclipse",
    type: "eclipse",
    date: "2025-10-02",
    time: "15:45 IST",
    location: "Partial visibility in South India",
    description: "Annular solar eclipse crossing South America and Atlantic",
    icon: Sun,
    color: "text-supernova-gold",
    bgColor: "bg-supernova-gold/20",
    reminder: true,
  },
  {
    id: 3,
    title: "Jupiter at Opposition",
    type: "planetary",
    date: "2025-01-10",
    time: "All night",
    location: "Worldwide",
    description: "Jupiter at its closest and brightest for the year",
    icon: Star,
    color: "text-cosmic-purple",
    bgColor: "bg-cosmic-purple/20",
    reminder: false,
  },
  {
    id: 4,
    title: "Maha Shivaratri - Nakshatra Alignment",
    type: "cultural",
    date: "2025-02-26",
    time: "Midnight",
    location: "India",
    description: "Auspicious alignment of Moon in Ardra nakshatra",
    icon: Moon,
    color: "text-nebula-green",
    bgColor: "bg-nebula-green/20",
    reminder: true,
  },
  {
    id: 5,
    title: "Saturn Retrograde Begins",
    type: "planetary",
    date: "2025-06-01",
    time: "N/A",
    location: "Worldwide",
    description: "Saturn begins retrograde motion in Pisces",
    icon: Star,
    color: "text-cosmic-purple",
    bgColor: "bg-cosmic-purple/20",
    reminder: false,
  },
];

export default function BookmarksPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const filteredEvents = bookmarkedEvents.filter((event) =>
    event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    event.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getDaysUntil = (dateStr: string) => {
    const eventDate = new Date(dateStr);
    const today = new Date();
    const diff = eventDate.getTime() - today.getTime();
    const days = Math.ceil(diff / (1000 * 60 * 60 * 24));
    if (days < 0) return "Past";
    if (days === 0) return "Today";
    if (days === 1) return "Tomorrow";
    return `${days} days`;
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
            className="mb-6"
          >
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-serif font-bold text-ghost-white mb-2 flex items-center gap-3">
                  <Bookmark className="w-8 h-8 text-supernova-gold" />
                  Bookmarked Events
                </h1>
                <p className="text-ghost-white/60">
                  Astronomical events you&apos;re tracking
                </p>
              </div>
              <div className="flex items-center gap-2">
                <Button variant="outline">
                  <Bell className="w-4 h-4 mr-2" />
                  Manage Reminders
                </Button>
              </div>
            </div>
          </motion.div>

          {/* Search */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mb-6"
          >
            <div className="relative max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-ghost-white/40" />
              <Input
                placeholder="Search bookmarks..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
          </motion.div>

          {/* Bookmarked Events */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            {filteredEvents.length === 0 ? (
              <Card>
                <CardContent className="py-12 text-center">
                  <Bookmark className="w-12 h-12 mx-auto mb-4 text-ghost-white/20" />
                  <p className="text-ghost-white/60">No bookmarked events</p>
                  <p className="text-sm text-ghost-white/40 mt-1">
                    Bookmark events from the Eclipse Predictor or Upcoming Events page
                  </p>
                </CardContent>
              </Card>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filteredEvents.map((event) => {
                  const Icon = event.icon;
                  const daysUntil = getDaysUntil(event.date);
                  const isPast = daysUntil === "Past";

                  return (
                    <Card
                      key={event.id}
                      className={`transition-all hover:border-cosmic-purple/50 ${
                        isPast ? "opacity-60" : ""
                      }`}
                    >
                      <CardContent className="p-4">
                        <div className="flex items-start gap-4">
                          <div className={`w-12 h-12 rounded-lg ${event.bgColor} flex items-center justify-center`}>
                            <Icon className={`w-6 h-6 ${event.color}`} />
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center justify-between mb-1">
                              <h3 className="font-medium text-ghost-white">{event.title}</h3>
                              {event.reminder && !isPast && (
                                <Bell className="w-4 h-4 text-supernova-gold" />
                              )}
                            </div>
                            <p className="text-sm text-ghost-white/60 mb-3">
                              {event.description}
                            </p>
                            <div className="flex items-center gap-4 text-xs text-ghost-white/50">
                              <span className="flex items-center gap-1">
                                <Calendar className="w-3 h-3" />
                                {event.date}
                              </span>
                              <span className="flex items-center gap-1">
                                <Clock className="w-3 h-3" />
                                {event.time}
                              </span>
                              <span className="flex items-center gap-1">
                                <MapPin className="w-3 h-3" />
                                {event.location}
                              </span>
                            </div>
                            <div className="flex items-center justify-between mt-3 pt-3 border-t border-white/10">
                              <span className={`text-sm font-medium ${
                                isPast ? "text-ghost-white/40" :
                                daysUntil === "Today" || daysUntil === "Tomorrow" ? "text-supernova-gold" :
                                "text-stellar-blue"
                              }`}>
                                {daysUntil}
                              </span>
                              <div className="flex items-center gap-2">
                                <Button variant="ghost" size="sm">
                                  <ExternalLink className="w-4 h-4 mr-1" />
                                  View
                                </Button>
                                <Button variant="ghost" size="sm" className="text-red-400 hover:text-red-300">
                                  <Trash2 className="w-4 h-4" />
                                </Button>
                              </div>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            )}
          </motion.div>
        </div>
      </main>
    </div>
  );
}
