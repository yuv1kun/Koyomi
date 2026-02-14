"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Navigation } from "@/components/layout/Navigation";
import { Sidebar } from "@/components/layout/Sidebar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Star,
  Search,
  Grid,
  List,
  Trash2,
  Download,
  Calendar,
  MapPin,
  MoreVertical,
  FolderPlus,
} from "lucide-react";

// Sample saved charts data
const savedCharts = [
  {
    id: 1,
    name: "Lunar Eclipse - Dec 2024",
    type: "eclipse",
    date: "2024-12-15",
    location: "New Delhi",
    thumbnail: "🌑",
    createdAt: "2024-12-01",
  },
  {
    id: 2,
    name: "Nakshatra Chart - Rohini",
    type: "star-chart",
    date: "2024-11-28",
    location: "Varanasi",
    thumbnail: "⭐",
    createdAt: "2024-11-28",
  },
  {
    id: 3,
    name: "Jupiter Transit Analysis",
    type: "planetary",
    date: "2024-11-20",
    location: "Mumbai",
    thumbnail: "♃",
    createdAt: "2024-11-20",
  },
  {
    id: 4,
    name: "Solar Eclipse Path - 2025",
    type: "eclipse",
    date: "2025-03-29",
    location: "Chennai",
    thumbnail: "☀️",
    createdAt: "2024-11-15",
  },
  {
    id: 5,
    name: "Mars Retrograde Chart",
    type: "planetary",
    date: "2024-12-06",
    location: "Bangalore",
    thumbnail: "♂",
    createdAt: "2024-11-10",
  },
  {
    id: 6,
    name: "Pushya Nakshatra Analysis",
    type: "star-chart",
    date: "2024-11-05",
    location: "Ujjain",
    thumbnail: "✨",
    createdAt: "2024-11-05",
  },
];

const chartTypeColors: Record<string, string> = {
  eclipse: "bg-supernova-gold/20 text-supernova-gold",
  "star-chart": "bg-stellar-blue/20 text-stellar-blue",
  planetary: "bg-cosmic-purple/20 text-cosmic-purple",
};

export default function SavedChartsPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCharts, setSelectedCharts] = useState<number[]>([]);

  const filteredCharts = savedCharts.filter((chart) =>
    chart.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const toggleSelect = (id: number) => {
    setSelectedCharts((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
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
                  <Star className="w-8 h-8 text-supernova-gold" />
                  Saved Charts
                </h1>
                <p className="text-ghost-white/60">
                  Your collection of astronomical charts and calculations
                </p>
              </div>
              <Button variant="default">
                <FolderPlus className="w-4 h-4 mr-2" />
                New Folder
              </Button>
            </div>
          </motion.div>

          {/* Toolbar */}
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
                      placeholder="Search saved charts..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                  <div className="flex items-center gap-2 border-l border-white/10 pl-4">
                    <Button
                      variant={viewMode === "grid" ? "default" : "ghost"}
                      size="icon"
                      onClick={() => setViewMode("grid")}
                    >
                      <Grid className="w-4 h-4" />
                    </Button>
                    <Button
                      variant={viewMode === "list" ? "default" : "ghost"}
                      size="icon"
                      onClick={() => setViewMode("list")}
                    >
                      <List className="w-4 h-4" />
                    </Button>
                  </div>
                  {selectedCharts.length > 0 && (
                    <div className="flex items-center gap-2 border-l border-white/10 pl-4">
                      <span className="text-sm text-ghost-white/60">
                        {selectedCharts.length} selected
                      </span>
                      <Button variant="ghost" size="sm">
                        <Download className="w-4 h-4 mr-2" />
                        Export
                      </Button>
                      <Button variant="ghost" size="sm" className="text-red-400 hover:text-red-300">
                        <Trash2 className="w-4 h-4 mr-2" />
                        Delete
                      </Button>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Charts Grid/List */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            {filteredCharts.length === 0 ? (
              <Card>
                <CardContent className="py-12 text-center">
                  <Star className="w-12 h-12 mx-auto mb-4 text-ghost-white/20" />
                  <p className="text-ghost-white/60">No saved charts found</p>
                  <p className="text-sm text-ghost-white/40 mt-1">
                    Create a chart from any calculator to save it here
                  </p>
                </CardContent>
              </Card>
            ) : viewMode === "grid" ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredCharts.map((chart) => (
                  <Card
                    key={chart.id}
                    className={`cursor-pointer transition-all hover:border-cosmic-purple/50 ${
                      selectedCharts.includes(chart.id) ? "border-cosmic-purple bg-cosmic-purple/10" : ""
                    }`}
                    onClick={() => toggleSelect(chart.id)}
                  >
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between mb-3">
                        <div className="w-12 h-12 rounded-lg bg-white/5 flex items-center justify-center text-2xl">
                          {chart.thumbnail}
                        </div>
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <MoreVertical className="w-4 h-4" />
                        </Button>
                      </div>
                      <h3 className="font-medium text-ghost-white mb-2">{chart.name}</h3>
                      <div className="flex items-center gap-2 mb-3">
                        <span className={`px-2 py-0.5 rounded text-xs ${chartTypeColors[chart.type]}`}>
                          {chart.type}
                        </span>
                      </div>
                      <div className="flex items-center gap-4 text-xs text-ghost-white/50">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          {chart.date}
                        </span>
                        <span className="flex items-center gap-1">
                          <MapPin className="w-3 h-3" />
                          {chart.location}
                        </span>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : (
              <Card>
                <CardContent className="p-0">
                  <table className="data-table w-full">
                    <thead>
                      <tr>
                        <th className="w-8"></th>
                        <th>Name</th>
                        <th>Type</th>
                        <th>Date</th>
                        <th>Location</th>
                        <th>Created</th>
                        <th className="w-12"></th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredCharts.map((chart) => (
                        <tr
                          key={chart.id}
                          className={selectedCharts.includes(chart.id) ? "bg-cosmic-purple/10" : ""}
                          onClick={() => toggleSelect(chart.id)}
                        >
                          <td>
                            <input
                              type="checkbox"
                              checked={selectedCharts.includes(chart.id)}
                              onChange={() => toggleSelect(chart.id)}
                              className="w-4 h-4"
                            />
                          </td>
                          <td>
                            <div className="flex items-center gap-3">
                              <span className="text-xl">{chart.thumbnail}</span>
                              <span>{chart.name}</span>
                            </div>
                          </td>
                          <td>
                            <span className={`px-2 py-0.5 rounded text-xs ${chartTypeColors[chart.type]}`}>
                              {chart.type}
                            </span>
                          </td>
                          <td>{chart.date}</td>
                          <td>{chart.location}</td>
                          <td>{chart.createdAt}</td>
                          <td>
                            <Button variant="ghost" size="icon" className="h-8 w-8">
                              <MoreVertical className="w-4 h-4" />
                            </Button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </CardContent>
              </Card>
            )}
          </motion.div>
        </div>
      </main>
    </div>
  );
}
