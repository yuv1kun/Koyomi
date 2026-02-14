"use client";

import React, { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Navigation } from "@/components/layout/Navigation";
import { Sidebar } from "@/components/layout/Sidebar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Calendar,
  MapPin,
  RotateCcw,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import {
  PLANETS,
  RASHIS,
  calculateAllPlanets,
  comparePlanetaryPositions,
  longitudeToDMS,
  PlanetPosition,
} from "@/lib/planetary-calculations";
import { NAKSHATRA_DATA } from "@/lib/star-data";

type CalculationMethod = "surya" | "aryabhata" | "bhaskara" | "modern";

const methodInfo = {
  surya: { name: "Surya Siddhanta", period: "~400 CE", color: "text-supernova-gold" },
  aryabhata: { name: "Aryabhatiya", period: "499 CE", color: "text-cosmic-purple" },
  bhaskara: { name: "Siddhanta Shiromani", period: "1150 CE", color: "text-stellar-blue" },
  modern: { name: "Modern Ephemeris", period: "Present", color: "text-nebula-green" },
};

export default function PlanetaryCalculatorPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [selectedPlanet, setSelectedPlanet] = useState("sun");
  const [method, setMethod] = useState<CalculationMethod>("surya");
  const [showComparison, setShowComparison] = useState(false);

  // Calculate positions
  const positions = useMemo(() => {
    return calculateAllPlanets(selectedDate, method);
  }, [selectedDate, method]);

  // Get comparison data for selected planet
  const comparison = useMemo(() => {
    return comparePlanetaryPositions(selectedDate, selectedPlanet);
  }, [selectedDate, selectedPlanet]);

  const selectedPlanetData = PLANETS.find(p => p.id === selectedPlanet)!;
  const selectedPosition = positions.get(selectedPlanet);

  const handleDateChange = (days: number) => {
    const newDate = new Date(selectedDate);
    newDate.setDate(newDate.getDate() + days);
    setSelectedDate(newDate);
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
              Planetary Position Calculator
            </h1>
            <p className="text-ghost-white/60">
              Calculate planetary coordinates using ancient Indian astronomical methods
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            {/* Left Panel - Controls */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              className="space-y-4"
            >
              {/* Date Selection */}
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-cosmic-purple" />
                    Date & Time
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Input
                    type="date"
                    value={selectedDate.toISOString().split("T")[0]}
                    onChange={(e) => setSelectedDate(new Date(e.target.value))}
                  />
                  <div className="flex items-center justify-between">
                    <Button variant="ghost" size="sm" onClick={() => handleDateChange(-1)}>
                      <ChevronLeft className="w-4 h-4" />
                    </Button>
                    <Button variant="ghost" size="sm" onClick={() => setSelectedDate(new Date())}>
                      Today
                    </Button>
                    <Button variant="ghost" size="sm" onClick={() => handleDateChange(1)}>
                      <ChevronRight className="w-4 h-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Planet Selection */}
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm">Select Planet</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-3 gap-2">
                    {PLANETS.map((planet) => (
                      <button
                        key={planet.id}
                        onClick={() => setSelectedPlanet(planet.id)}
                        className={`p-2 rounded-lg text-center transition-all ${
                          selectedPlanet === planet.id
                            ? "bg-cosmic-purple/30 border border-cosmic-purple"
                            : "bg-white/5 hover:bg-white/10 border border-transparent"
                        }`}
                      >
                        <span className="text-2xl" style={{ color: planet.color }}>
                          {planet.symbol}
                        </span>
                        <p className="text-xs text-ghost-white/70 mt-1">{planet.name}</p>
                      </button>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Calculation Method */}
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm">Calculation Method</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  {(Object.keys(methodInfo) as CalculationMethod[]).map((m) => (
                    <label
                      key={m}
                      className={`flex items-center gap-3 p-3 rounded-lg cursor-pointer transition-colors ${
                        method === m ? "bg-white/10 border border-white/20" : "hover:bg-white/5"
                      }`}
                    >
                      <input
                        type="radio"
                        name="method"
                        value={m}
                        checked={method === m}
                        onChange={(e) => setMethod(e.target.value as CalculationMethod)}
                        className="w-4 h-4 text-cosmic-purple"
                      />
                      <div className="flex-1">
                        <p className={`text-sm ${methodInfo[m].color}`}>
                          {methodInfo[m].name}
                        </p>
                        <p className="text-xs text-ghost-white/50">
                          {methodInfo[m].period}
                        </p>
                      </div>
                    </label>
                  ))}
                </CardContent>
              </Card>

              {/* Toggle Comparison */}
              <Button
                variant={showComparison ? "default" : "outline"}
                className="w-full"
                onClick={() => setShowComparison(!showComparison)}
              >
                {showComparison ? "Hide" : "Show"} Method Comparison
              </Button>
            </motion.div>

            {/* Main Content */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="lg:col-span-3 space-y-4"
            >
              {/* Orbital Visualization */}
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="flex items-center gap-3">
                    <span className="text-3xl" style={{ color: selectedPlanetData.color }}>
                      {selectedPlanetData.symbol}
                    </span>
                    <div>
                      <span className="text-xl">{selectedPlanetData.name}</span>
                      <span className="text-lg font-devanagari text-ghost-white/60 ml-2">
                        {selectedPlanetData.sanskrit}
                      </span>
                    </div>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {/* Simple orbital visualization */}
                  <div className="relative w-full aspect-square max-w-md mx-auto mb-6">
                    <svg viewBox="0 0 400 400" className="w-full h-full">
                      {/* Background */}
                      <circle cx="200" cy="200" r="195" fill="#0D0D0D" stroke="#1F2833" strokeWidth="1" />
                      
                      {/* Zodiac wheel */}
                      {RASHIS.map((rashi, i) => {
                        const angle = (i * 30 - 90) * (Math.PI / 180);
                        const x = 200 + 170 * Math.cos(angle);
                        const y = 200 + 170 * Math.sin(angle);
                        return (
                          <g key={i}>
                            <line
                              x1="200"
                              y1="200"
                              x2={200 + 180 * Math.cos(angle)}
                              y2={200 + 180 * Math.sin(angle)}
                              stroke="#1F283350"
                              strokeWidth="1"
                            />
                            <text
                              x={x}
                              y={y}
                              fill="#F8F8FF40"
                              fontSize="12"
                              textAnchor="middle"
                              dominantBaseline="middle"
                            >
                              {rashi.symbol}
                            </text>
                          </g>
                        );
                      })}
                      
                      {/* Orbit circles */}
                      <circle cx="200" cy="200" r="60" fill="none" stroke="#1F283330" strokeWidth="1" />
                      <circle cx="200" cy="200" r="100" fill="none" stroke="#1F283330" strokeWidth="1" />
                      <circle cx="200" cy="200" r="140" fill="none" stroke="#1F283330" strokeWidth="1" />
                      
                      {/* Sun at center */}
                      <circle cx="200" cy="200" r="15" fill="#FFD700" />
                      <circle cx="200" cy="200" r="20" fill="none" stroke="#FFD70040" strokeWidth="2" />
                      
                      {/* Selected planet position */}
                      {selectedPosition && (
                        <>
                          {/* Planet position marker */}
                          <g>
                            {(() => {
                              const angle = ((selectedPosition.longitude - 90) * Math.PI) / 180;
                              const r = selectedPlanet === "moon" ? 60 : 
                                       selectedPlanet === "mercury" || selectedPlanet === "venus" ? 80 :
                                       selectedPlanet === "mars" ? 100 :
                                       selectedPlanet === "jupiter" ? 120 : 140;
                              const x = 200 + r * Math.cos(angle);
                              const y = 200 + r * Math.sin(angle);
                              return (
                                <>
                                  <line
                                    x1="200"
                                    y1="200"
                                    x2={x}
                                    y2={y}
                                    stroke={selectedPlanetData.color}
                                    strokeWidth="1"
                                    strokeDasharray="4,4"
                                    opacity="0.5"
                                  />
                                  <circle
                                    cx={x}
                                    cy={y}
                                    r="12"
                                    fill={selectedPlanetData.color}
                                  />
                                  <text
                                    x={x}
                                    y={y + 1}
                                    fill="#000"
                                    fontSize="14"
                                    textAnchor="middle"
                                    dominantBaseline="middle"
                                  >
                                    {selectedPlanetData.symbol}
                                  </text>
                                </>
                              );
                            })()}
                          </g>
                        </>
                      )}
                    </svg>
                  </div>

                  {/* Position Data */}
                  {selectedPosition && (
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      <div className="p-4 rounded-lg bg-white/5">
                        <p className="text-xs text-ghost-white/50 mb-1">Longitude</p>
                        <p className="text-xl font-mono text-ghost-white">
                          {longitudeToDMS(selectedPosition.longitude)}
                        </p>
                      </div>
                      <div className="p-4 rounded-lg bg-white/5">
                        <p className="text-xs text-ghost-white/50 mb-1">Rashi (राशि)</p>
                        <p className="text-xl font-devanagari text-supernova-gold">
                          {RASHIS[selectedPosition.rashi].sanskrit}
                        </p>
                        <p className="text-xs text-ghost-white/50">
                          {RASHIS[selectedPosition.rashi].english}
                        </p>
                      </div>
                      <div className="p-4 rounded-lg bg-white/5">
                        <p className="text-xs text-ghost-white/50 mb-1">Nakshatra (नक्षत्र)</p>
                        <p className="text-xl font-devanagari text-stellar-blue">
                          {NAKSHATRA_DATA[selectedPosition.nakshatra].sanskrit}
                        </p>
                        <p className="text-xs text-ghost-white/50">
                          {NAKSHATRA_DATA[selectedPosition.nakshatra].english}
                        </p>
                      </div>
                      <div className="p-4 rounded-lg bg-white/5">
                        <p className="text-xs text-ghost-white/50 mb-1">Motion</p>
                        <p className={`text-xl ${selectedPosition.retrograde ? "text-red-400" : "text-green-400"}`}>
                          {selectedPosition.retrograde ? "Retrograde" : "Direct"}
                        </p>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Method Comparison */}
              {showComparison && (
                <Card>
                  <CardHeader>
                    <CardTitle>Method Comparison</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="overflow-x-auto">
                      <table className="data-table w-full">
                        <thead>
                          <tr>
                            <th>Parameter</th>
                            <th className="text-supernova-gold">Surya Siddhanta</th>
                            <th className="text-cosmic-purple">Aryabhata</th>
                            <th className="text-stellar-blue">Bhaskara</th>
                            <th className="text-nebula-green">Modern</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td>Longitude</td>
                            <td>{comparison.surya.longitude.toFixed(2)}°</td>
                            <td>{comparison.aryabhata.longitude.toFixed(2)}°</td>
                            <td>{comparison.bhaskara.longitude.toFixed(2)}°</td>
                            <td>{comparison.modern.longitude.toFixed(2)}°</td>
                          </tr>
                          <tr>
                            <td>Rashi</td>
                            <td>{RASHIS[comparison.surya.rashi].english}</td>
                            <td>{RASHIS[comparison.aryabhata.rashi].english}</td>
                            <td>{RASHIS[comparison.bhaskara.rashi].english}</td>
                            <td>{RASHIS[comparison.modern.rashi].english}</td>
                          </tr>
                          <tr>
                            <td>Nakshatra</td>
                            <td>{NAKSHATRA_DATA[comparison.surya.nakshatra].english}</td>
                            <td>{NAKSHATRA_DATA[comparison.aryabhata.nakshatra].english}</td>
                            <td>{NAKSHATRA_DATA[comparison.bhaskara.nakshatra].english}</td>
                            <td>{NAKSHATRA_DATA[comparison.modern.nakshatra].english}</td>
                          </tr>
                          <tr>
                            <td>Deviation from Modern</td>
                            <td className={comparison.deviations.surya < 1 ? "text-green-400" : comparison.deviations.surya < 5 ? "text-yellow-400" : "text-red-400"}>
                              {comparison.deviations.surya.toFixed(2)}°
                            </td>
                            <td className={comparison.deviations.aryabhata < 1 ? "text-green-400" : comparison.deviations.aryabhata < 5 ? "text-yellow-400" : "text-red-400"}>
                              {comparison.deviations.aryabhata.toFixed(2)}°
                            </td>
                            <td className={comparison.deviations.bhaskara < 1 ? "text-green-400" : comparison.deviations.bhaskara < 5 ? "text-yellow-400" : "text-red-400"}>
                              {comparison.deviations.bhaskara.toFixed(2)}°
                            </td>
                            <td className="text-green-400">Reference</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>

                    {/* Accuracy Legend */}
                    <div className="flex items-center gap-6 mt-4 text-xs text-ghost-white/60">
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full bg-green-400" />
                        <span>&lt; 1° deviation</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full bg-yellow-400" />
                        <span>1-5° deviation</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full bg-red-400" />
                        <span>&gt; 5° deviation</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* All Planets Overview */}
              <Card>
                <CardHeader>
                  <CardTitle>All Planetary Positions ({methodInfo[method].name})</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    {PLANETS.map((planet) => {
                      const pos = positions.get(planet.id);
                      if (!pos) return null;
                      
                      return (
                        <div
                          key={planet.id}
                          onClick={() => setSelectedPlanet(planet.id)}
                          className={`p-3 rounded-lg cursor-pointer transition-all ${
                            selectedPlanet === planet.id
                              ? "bg-cosmic-purple/20 border border-cosmic-purple"
                              : "bg-white/5 hover:bg-white/10 border border-transparent"
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <span className="text-2xl" style={{ color: planet.color }}>
                              {planet.symbol}
                            </span>
                            <div className="flex-1">
                              <p className="text-sm text-ghost-white">{planet.name}</p>
                              <p className="text-xs text-ghost-white/50">
                                {RASHIS[pos.rashi].english} • {pos.longitude.toFixed(1)}°
                              </p>
                            </div>
                            {pos.retrograde && (
                              <RotateCcw className="w-4 h-4 text-red-400" />
                            )}
                          </div>
                        </div>
                      );
                    })}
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
