"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Navigation } from "@/components/layout/Navigation";
import { Sidebar } from "@/components/layout/Sidebar";
import { StarChartCanvas } from "@/components/star-chart/StarChartCanvas";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  ZoomIn,
  ZoomOut,
  RotateCcw,
  Download,
  Calendar,
  MapPin,
  Eye,
  EyeOff,
  Settings2,
} from "lucide-react";
import { NAKSHATRA_DATA } from "@/lib/star-data";

const projectionTypes = [
  { value: "stereographic", label: "Stereographic" },
  { value: "orthographic", label: "Orthographic" },
  { value: "equidistant", label: "Equidistant" },
];

const indianCities = [
  { name: "New Delhi", lat: 28.6139, lon: 77.209 },
  { name: "Mumbai", lat: 19.076, lon: 72.8777 },
  { name: "Kolkata", lat: 22.5726, lon: 88.3639 },
  { name: "Chennai", lat: 13.0827, lon: 80.2707 },
  { name: "Bangalore", lat: 12.9716, lon: 77.5946 },
  { name: "Hyderabad", lat: 17.385, lon: 78.4867 },
  { name: "Varanasi", lat: 25.3176, lon: 82.9739 },
  { name: "Ujjain", lat: 23.1765, lon: 75.7885 },
];

export default function StarChartsPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  
  // Chart settings
  const [date, setDate] = useState(new Date());
  const [latitude, setLatitude] = useState(28.6139);
  const [longitude, setLongitude] = useState(77.209);
  const [selectedCity, setSelectedCity] = useState("New Delhi");
  
  // Display options
  const [showNakshatras, setShowNakshatras] = useState(true);
  const [showEcliptic, setShowEcliptic] = useState(true);
  const [showConstellationLines, setShowConstellationLines] = useState(true);
  const [showSanskritNames, setShowSanskritNames] = useState(true);
  const [projectionType, setProjectionType] = useState<"stereographic" | "orthographic" | "equidistant">("stereographic");
  
  // View controls
  const [zoom, setZoom] = useState(1);
  const [rotation, setRotation] = useState({ x: 0, y: 0 });

  const handleCityChange = (cityName: string) => {
    const city = indianCities.find(c => c.name === cityName);
    if (city) {
      setSelectedCity(cityName);
      setLatitude(city.lat);
      setLongitude(city.lon);
    }
  };

  const handleZoomIn = () => setZoom(prev => Math.min(prev * 1.2, 3));
  const handleZoomOut = () => setZoom(prev => Math.max(prev / 1.2, 0.5));
  const handleReset = () => {
    setZoom(1);
    setRotation({ x: 0, y: 0 });
  };

  const handleExport = (format: string) => {
    const canvas = document.querySelector("canvas");
    if (!canvas) return;
    
    const link = document.createElement("a");
    link.download = `koyomi-star-chart-${date.toISOString().split("T")[0]}.${format}`;
    link.href = canvas.toDataURL(`image/${format}`);
    link.click();
  };

  // Convert date to Ghati time
  const getGhatiTime = (d: Date) => {
    const hours = d.getHours() + d.getMinutes() / 60;
    const ghati = (hours / 24) * 60;
    const g = Math.floor(ghati);
    const pala = Math.floor((ghati - g) * 60);
    return `${g} घटी ${pala} पल`;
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
            <h1 className="text-3xl font-serif font-bold text-ghost-white mb-2">
              Star Chart Generator
            </h1>
            <p className="text-ghost-white/60">
              Interactive sky maps with 27 Nakshatras and traditional Sanskrit star names
            </p>
          </motion.div>

          <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
            {/* Control Panel */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              className="xl:col-span-1 space-y-4"
            >
              {/* Date & Time */}
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-cosmic-purple" />
                    Date & Time
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div>
                    <label className="text-xs text-ghost-white/50 mb-1 block">Date</label>
                    <Input
                      type="date"
                      value={date.toISOString().split("T")[0]}
                      onChange={(e) => setDate(new Date(e.target.value + "T" + date.toTimeString().slice(0, 5)))}
                      className="text-sm"
                    />
                  </div>
                  <div>
                    <label className="text-xs text-ghost-white/50 mb-1 block">Time</label>
                    <Input
                      type="time"
                      value={date.toTimeString().slice(0, 5)}
                      onChange={(e) => setDate(new Date(date.toISOString().split("T")[0] + "T" + e.target.value))}
                      className="text-sm"
                    />
                  </div>
                  <div className="pt-2 border-t border-white/10">
                    <p className="text-xs text-ghost-white/50">Traditional Time</p>
                    <p className="text-sm font-devanagari text-supernova-gold">
                      {getGhatiTime(date)}
                    </p>
                  </div>
                </CardContent>
              </Card>

              {/* Location */}
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-stellar-blue" />
                    Location
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div>
                    <label className="text-xs text-ghost-white/50 mb-1 block">City</label>
                    <select
                      value={selectedCity}
                      onChange={(e) => handleCityChange(e.target.value)}
                      className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-sm text-ghost-white focus:outline-none focus:border-cosmic-purple/50"
                    >
                      {indianCities.map((city) => (
                        <option key={city.name} value={city.name} className="bg-background-charcoal">
                          {city.name}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="text-xs text-ghost-white/50 mb-1 block">Latitude</label>
                      <Input
                        type="number"
                        value={latitude}
                        onChange={(e) => setLatitude(parseFloat(e.target.value))}
                        step="0.01"
                        className="text-sm"
                      />
                    </div>
                    <div>
                      <label className="text-xs text-ghost-white/50 mb-1 block">Longitude</label>
                      <Input
                        type="number"
                        value={longitude}
                        onChange={(e) => setLongitude(parseFloat(e.target.value))}
                        step="0.01"
                        className="text-sm"
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Projection */}
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm flex items-center gap-2">
                    <Settings2 className="w-4 h-4 text-nebula-blue" />
                    Projection
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {projectionTypes.map((proj) => (
                      <label
                        key={proj.value}
                        className="flex items-center gap-2 cursor-pointer"
                      >
                        <input
                          type="radio"
                          name="projection"
                          value={proj.value}
                          checked={projectionType === proj.value}
                          onChange={(e) => setProjectionType(e.target.value as typeof projectionType)}
                          className="w-4 h-4 text-cosmic-purple bg-white/5 border-white/20 focus:ring-cosmic-purple"
                        />
                        <span className="text-sm text-ghost-white/80">{proj.label}</span>
                      </label>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Display Options */}
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm flex items-center gap-2">
                    <Eye className="w-4 h-4 text-supernova-gold" />
                    Display Options
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {[
                    { label: "Show 27 Nakshatras", value: showNakshatras, setter: setShowNakshatras },
                    { label: "Show Ecliptic Path", value: showEcliptic, setter: setShowEcliptic },
                    { label: "Show Constellation Lines", value: showConstellationLines, setter: setShowConstellationLines },
                    { label: "Sanskrit Star Names", value: showSanskritNames, setter: setShowSanskritNames },
                  ].map((option) => (
                    <label
                      key={option.label}
                      className="flex items-center justify-between cursor-pointer group"
                    >
                      <span className="text-sm text-ghost-white/80 group-hover:text-ghost-white">
                        {option.label}
                      </span>
                      <button
                        onClick={() => option.setter(!option.value)}
                        className={`w-10 h-5 rounded-full transition-colors ${
                          option.value ? "bg-cosmic-purple" : "bg-white/20"
                        }`}
                      >
                        <div
                          className={`w-4 h-4 rounded-full bg-white transition-transform ${
                            option.value ? "translate-x-5" : "translate-x-0.5"
                          }`}
                        />
                      </button>
                    </label>
                  ))}
                </CardContent>
              </Card>
            </motion.div>

            {/* Chart Display */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="xl:col-span-3"
            >
              <Card className="overflow-hidden">
                <CardHeader className="pb-3 flex flex-row items-center justify-between">
                  <CardTitle className="text-lg">Sky View</CardTitle>
                  <div className="flex items-center gap-2">
                    {/* Zoom Controls */}
                    <Button variant="ghost" size="icon" onClick={handleZoomOut}>
                      <ZoomOut className="w-4 h-4" />
                    </Button>
                    <span className="text-sm text-ghost-white/60 w-12 text-center">
                      {Math.round(zoom * 100)}%
                    </span>
                    <Button variant="ghost" size="icon" onClick={handleZoomIn}>
                      <ZoomIn className="w-4 h-4" />
                    </Button>
                    <Button variant="ghost" size="icon" onClick={handleReset}>
                      <RotateCcw className="w-4 h-4" />
                    </Button>
                    <div className="w-px h-6 bg-white/20 mx-2" />
                    {/* Export */}
                    <Button variant="outline" size="sm" onClick={() => handleExport("png")}>
                      <Download className="w-4 h-4 mr-2" />
                      Export PNG
                    </Button>
                  </div>
                </CardHeader>
                <CardContent className="p-0">
                  <StarChartCanvas
                    date={date}
                    latitude={latitude}
                    longitude={longitude}
                    showNakshatras={showNakshatras}
                    showEcliptic={showEcliptic}
                    showConstellationLines={showConstellationLines}
                    showSanskritNames={showSanskritNames}
                    projectionType={projectionType}
                    zoom={zoom}
                    rotation={rotation}
                  />
                </CardContent>
              </Card>

              {/* Nakshatra Legend */}
              <Card className="mt-4">
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm">27 Nakshatras Reference</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-3 md:grid-cols-5 lg:grid-cols-9 gap-2">
                    {NAKSHATRA_DATA.slice(0, 9).map((nakshatra) => (
                      <div
                        key={nakshatra.index}
                        className="p-2 rounded-lg bg-white/5 hover:bg-cosmic-purple/20 transition-colors cursor-pointer"
                      >
                        <p className="text-xs font-devanagari text-supernova-gold truncate">
                          {nakshatra.sanskrit}
                        </p>
                        <p className="text-[10px] text-ghost-white/50 truncate">
                          {nakshatra.english}
                        </p>
                      </div>
                    ))}
                  </div>
                  <div className="grid grid-cols-3 md:grid-cols-5 lg:grid-cols-9 gap-2 mt-2">
                    {NAKSHATRA_DATA.slice(9, 18).map((nakshatra) => (
                      <div
                        key={nakshatra.index}
                        className="p-2 rounded-lg bg-white/5 hover:bg-cosmic-purple/20 transition-colors cursor-pointer"
                      >
                        <p className="text-xs font-devanagari text-supernova-gold truncate">
                          {nakshatra.sanskrit}
                        </p>
                        <p className="text-[10px] text-ghost-white/50 truncate">
                          {nakshatra.english}
                        </p>
                      </div>
                    ))}
                  </div>
                  <div className="grid grid-cols-3 md:grid-cols-5 lg:grid-cols-9 gap-2 mt-2">
                    {NAKSHATRA_DATA.slice(18, 27).map((nakshatra) => (
                      <div
                        key={nakshatra.index}
                        className="p-2 rounded-lg bg-white/5 hover:bg-cosmic-purple/20 transition-colors cursor-pointer"
                      >
                        <p className="text-xs font-devanagari text-supernova-gold truncate">
                          {nakshatra.sanskrit}
                        </p>
                        <p className="text-[10px] text-ghost-white/50 truncate">
                          {nakshatra.english}
                        </p>
                      </div>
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
