"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Navigation } from "@/components/layout/Navigation";
import { Sidebar } from "@/components/layout/Sidebar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  History,
  Search,
  Trash2,
  RefreshCw,
  Calendar,
  Clock,
  Moon,
  Sun,
  Globe,
  Star,
  Filter,
} from "lucide-react";

// Sample history data
const historyItems = [
  {
    id: 1,
    type: "eclipse",
    title: "Lunar Eclipse Prediction",
    description: "Calculated eclipse for March 2025 using Aryabhata's method",
    timestamp: "2024-12-02T14:30:00",
    icon: Moon,
    params: { date: "2025-03-14", method: "aryabhata" },
  },
  {
    id: 2,
    type: "planetary",
    title: "Jupiter Position",
    description: "Calculated Jupiter longitude using Surya Siddhanta",
    timestamp: "2024-12-02T13:15:00",
    icon: Globe,
    params: { planet: "jupiter", method: "surya" },
  },
  {
    id: 3,
    type: "star-chart",
    title: "Star Chart - Varanasi",
    description: "Generated nakshatra chart for current date",
    timestamp: "2024-12-02T11:00:00",
    icon: Star,
    params: { location: "Varanasi", date: "2024-12-02" },
  },
  {
    id: 4,
    type: "eclipse",
    title: "Solar Eclipse Analysis",
    description: "Compared eclipse predictions across all methods",
    timestamp: "2024-12-01T16:45:00",
    icon: Sun,
    params: { date: "2025-10-02", method: "all" },
  },
  {
    id: 5,
    type: "planetary",
    title: "Mars Retrograde Check",
    description: "Verified Mars retrograde period using Bhaskara's method",
    timestamp: "2024-12-01T10:20:00",
    icon: Globe,
    params: { planet: "mars", method: "bhaskara" },
  },
  {
    id: 6,
    type: "star-chart",
    title: "Nakshatra Lookup",
    description: "Found current nakshatra for New Delhi",
    timestamp: "2024-11-30T22:00:00",
    icon: Star,
    params: { location: "New Delhi", date: "2024-11-30" },
  },
];

const typeFilters = [
  { value: "all", label: "All" },
  { value: "eclipse", label: "Eclipse" },
  { value: "planetary", label: "Planetary" },
  { value: "star-chart", label: "Star Chart" },
];

export default function HistoryPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");

  const filteredHistory = historyItems.filter((item) => {
    const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = typeFilter === "all" || item.type === typeFilter;
    return matchesSearch && matchesType;
  });

  const formatTimestamp = (timestamp: string) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const days = Math.floor(hours / 24);

    if (hours < 1) return "Just now";
    if (hours < 24) return `${hours} hours ago`;
    if (days === 1) return "Yesterday";
    return date.toLocaleDateString("en-IN", { month: "short", day: "numeric" });
  };

  const groupByDate = (items: typeof historyItems) => {
    const groups: { [key: string]: typeof historyItems } = {};
    items.forEach((item) => {
      const date = new Date(item.timestamp).toDateString();
      if (!groups[date]) groups[date] = [];
      groups[date].push(item);
    });
    return groups;
  };

  const groupedHistory = groupByDate(filteredHistory);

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
                  <History className="w-8 h-8 text-stellar-blue" />
                  Calculation History
                </h1>
                <p className="text-ghost-white/60">
                  View and revisit your past astronomical calculations
                </p>
              </div>
              <Button variant="outline" className="text-red-400 hover:text-red-300">
                <Trash2 className="w-4 h-4 mr-2" />
                Clear History
              </Button>
            </div>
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
                  <div className="relative flex-1 max-w-md">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-ghost-white/40" />
                    <Input
                      placeholder="Search history..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                  <div className="flex items-center gap-2">
                    <Filter className="w-4 h-4 text-ghost-white/40" />
                    {typeFilters.map((filter) => (
                      <Button
                        key={filter.value}
                        variant={typeFilter === filter.value ? "default" : "ghost"}
                        size="sm"
                        onClick={() => setTypeFilter(filter.value)}
                      >
                        {filter.label}
                      </Button>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* History List */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="space-y-6"
          >
            {Object.keys(groupedHistory).length === 0 ? (
              <Card>
                <CardContent className="py-12 text-center">
                  <History className="w-12 h-12 mx-auto mb-4 text-ghost-white/20" />
                  <p className="text-ghost-white/60">No history found</p>
                  <p className="text-sm text-ghost-white/40 mt-1">
                    Your calculation history will appear here
                  </p>
                </CardContent>
              </Card>
            ) : (
              Object.entries(groupedHistory).map(([date, items]) => (
                <div key={date}>
                  <h3 className="text-sm font-medium text-ghost-white/50 mb-3 flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    {new Date(date).toLocaleDateString("en-IN", {
                      weekday: "long",
                      month: "long",
                      day: "numeric",
                    })}
                  </h3>
                  <Card>
                    <CardContent className="p-0 divide-y divide-white/10">
                      {items.map((item) => {
                        const Icon = item.icon;
                        return (
                          <div
                            key={item.id}
                            className="p-4 hover:bg-white/5 transition-colors cursor-pointer"
                          >
                            <div className="flex items-start gap-4">
                              <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center">
                                <Icon className="w-5 h-5 text-cosmic-purple" />
                              </div>
                              <div className="flex-1">
                                <div className="flex items-center justify-between mb-1">
                                  <h4 className="font-medium text-ghost-white">{item.title}</h4>
                                  <span className="text-xs text-ghost-white/40 flex items-center gap-1">
                                    <Clock className="w-3 h-3" />
                                    {formatTimestamp(item.timestamp)}
                                  </span>
                                </div>
                                <p className="text-sm text-ghost-white/60 mb-2">
                                  {item.description}
                                </p>
                                <div className="flex items-center gap-2">
                                  {Object.entries(item.params).map(([key, value]) => (
                                    <span
                                      key={key}
                                      className="px-2 py-0.5 rounded bg-white/5 text-xs text-ghost-white/50"
                                    >
                                      {key}: {value}
                                    </span>
                                  ))}
                                </div>
                              </div>
                              <Button variant="ghost" size="sm">
                                <RefreshCw className="w-4 h-4 mr-2" />
                                Recalculate
                              </Button>
                            </div>
                          </div>
                        );
                      })}
                    </CardContent>
                  </Card>
                </div>
              ))
            )}
          </motion.div>
        </div>
      </main>
    </div>
  );
}
