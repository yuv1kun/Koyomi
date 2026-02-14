"use client";

import React, { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Navigation } from "@/components/layout/Navigation";
import { Sidebar } from "@/components/layout/Sidebar";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  BarChart3,
  TrendingUp,
  Calendar,
  Layers,
  Download,
} from "lucide-react";
import { PLANETS, calculateAllPlanets, comparePlanetaryPositions, RASHIS } from "@/lib/planetary-calculations";
import { NAKSHATRA_DATA } from "@/lib/star-data";

export default function ComparativeAnalysisPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [selectedDate, setSelectedDate] = useState(new Date());

  // Calculate positions for all methods
  const allPositions = useMemo(() => {
    return {
      surya: calculateAllPlanets(selectedDate, "surya"),
      aryabhata: calculateAllPlanets(selectedDate, "aryabhata"),
      bhaskara: calculateAllPlanets(selectedDate, "bhaskara"),
      modern: calculateAllPlanets(selectedDate, "modern"),
    };
  }, [selectedDate]);

  // Calculate accuracy statistics
  const accuracyStats = useMemo(() => {
    const stats = {
      surya: { totalDeviation: 0, maxDeviation: 0, avgDeviation: 0 },
      aryabhata: { totalDeviation: 0, maxDeviation: 0, avgDeviation: 0 },
      bhaskara: { totalDeviation: 0, maxDeviation: 0, avgDeviation: 0 },
    };

    PLANETS.forEach((planet) => {
      const comparison = comparePlanetaryPositions(selectedDate, planet.id);
      
      stats.surya.totalDeviation += comparison.deviations.surya;
      stats.surya.maxDeviation = Math.max(stats.surya.maxDeviation, comparison.deviations.surya);
      
      stats.aryabhata.totalDeviation += comparison.deviations.aryabhata;
      stats.aryabhata.maxDeviation = Math.max(stats.aryabhata.maxDeviation, comparison.deviations.aryabhata);
      
      stats.bhaskara.totalDeviation += comparison.deviations.bhaskara;
      stats.bhaskara.maxDeviation = Math.max(stats.bhaskara.maxDeviation, comparison.deviations.bhaskara);
    });

    const planetCount = PLANETS.length;
    stats.surya.avgDeviation = stats.surya.totalDeviation / planetCount;
    stats.aryabhata.avgDeviation = stats.aryabhata.totalDeviation / planetCount;
    stats.bhaskara.avgDeviation = stats.bhaskara.totalDeviation / planetCount;

    return stats;
  }, [selectedDate]);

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
              Comparative Analysis
            </h1>
            <p className="text-ghost-white/60">
              Compare ancient and modern astronomical calculations with accuracy metrics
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
                <div className="flex items-center gap-4">
                  <Calendar className="w-5 h-5 text-cosmic-purple" />
                  <input
                    type="date"
                    value={selectedDate.toISOString().split("T")[0]}
                    onChange={(e) => setSelectedDate(new Date(e.target.value))}
                    className="px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-ghost-white focus:outline-none focus:border-cosmic-purple/50"
                  />
                  <Button variant="outline" onClick={() => setSelectedDate(new Date())}>
                    Today
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Accuracy Overview */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6"
          >
            {[
              { key: "surya", name: "Surya Siddhanta", color: "supernova-gold", period: "~400 CE" },
              { key: "aryabhata", name: "Aryabhatiya", color: "cosmic-purple", period: "499 CE" },
              { key: "bhaskara", name: "Siddhanta Shiromani", color: "stellar-blue", period: "1150 CE" },
            ].map((method) => (
              <Card key={method.key} className={`border-${method.color}/30`}>
                <CardHeader className="pb-2">
                  <CardTitle className={`text-${method.color} text-lg`}>
                    {method.name}
                  </CardTitle>
                  <CardDescription>{method.period}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-ghost-white/60">Avg Deviation</span>
                      <span className="text-xl font-mono text-ghost-white">
                        {accuracyStats[method.key as keyof typeof accuracyStats].avgDeviation.toFixed(2)}°
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-ghost-white/60">Max Deviation</span>
                      <span className="text-lg font-mono text-ghost-white/70">
                        {accuracyStats[method.key as keyof typeof accuracyStats].maxDeviation.toFixed(2)}°
                      </span>
                    </div>
                    {/* Accuracy bar */}
                    <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                      <div
                        className={`h-full bg-${method.color} transition-all duration-500`}
                        style={{
                          width: `${Math.max(0, 100 - accuracyStats[method.key as keyof typeof accuracyStats].avgDeviation * 10)}%`,
                        }}
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </motion.div>

          {/* Detailed Comparison */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Layers className="w-5 h-5" />
                  Planetary Position Comparison
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Tabs defaultValue="table">
                  <TabsList>
                    <TabsTrigger value="table">Data Table</TabsTrigger>
                    <TabsTrigger value="visual">Visual Comparison</TabsTrigger>
                    <TabsTrigger value="accuracy">Accuracy Chart</TabsTrigger>
                  </TabsList>

                  <TabsContent value="table" className="mt-4">
                    <div className="overflow-x-auto">
                      <table className="data-table w-full">
                        <thead>
                          <tr>
                            <th>Planet</th>
                            <th className="text-supernova-gold">Surya Siddhanta</th>
                            <th className="text-cosmic-purple">Aryabhata</th>
                            <th className="text-stellar-blue">Bhaskara</th>
                            <th className="text-nebula-green">Modern</th>
                            <th>Best Match</th>
                          </tr>
                        </thead>
                        <tbody>
                          {PLANETS.map((planet) => {
                            const comparison = comparePlanetaryPositions(selectedDate, planet.id);
                            const deviations = comparison.deviations;
                            const bestMatch = deviations.surya <= deviations.aryabhata && deviations.surya <= deviations.bhaskara
                              ? "surya"
                              : deviations.aryabhata <= deviations.bhaskara
                              ? "aryabhata"
                              : "bhaskara";
                            
                            return (
                              <tr key={planet.id}>
                                <td>
                                  <div className="flex items-center gap-2">
                                    <span style={{ color: planet.color }}>{planet.symbol}</span>
                                    <span>{planet.name}</span>
                                  </div>
                                </td>
                                <td className={bestMatch === "surya" ? "text-supernova-gold font-bold" : ""}>
                                  {comparison.surya.longitude.toFixed(2)}°
                                  <span className="text-xs text-ghost-white/40 ml-1">
                                    (±{deviations.surya.toFixed(2)}°)
                                  </span>
                                </td>
                                <td className={bestMatch === "aryabhata" ? "text-cosmic-purple font-bold" : ""}>
                                  {comparison.aryabhata.longitude.toFixed(2)}°
                                  <span className="text-xs text-ghost-white/40 ml-1">
                                    (±{deviations.aryabhata.toFixed(2)}°)
                                  </span>
                                </td>
                                <td className={bestMatch === "bhaskara" ? "text-stellar-blue font-bold" : ""}>
                                  {comparison.bhaskara.longitude.toFixed(2)}°
                                  <span className="text-xs text-ghost-white/40 ml-1">
                                    (±{deviations.bhaskara.toFixed(2)}°)
                                  </span>
                                </td>
                                <td className="text-nebula-green">
                                  {comparison.modern.longitude.toFixed(2)}°
                                </td>
                                <td>
                                  <span className={`px-2 py-1 rounded text-xs ${
                                    bestMatch === "surya" ? "bg-supernova-gold/20 text-supernova-gold" :
                                    bestMatch === "aryabhata" ? "bg-cosmic-purple/20 text-cosmic-purple" :
                                    "bg-stellar-blue/20 text-stellar-blue"
                                  }`}>
                                    {bestMatch === "surya" ? "Surya" : bestMatch === "aryabhata" ? "Aryabhata" : "Bhaskara"}
                                  </span>
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                  </TabsContent>

                  <TabsContent value="visual" className="mt-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {PLANETS.slice(0, 7).map((planet) => {
                        const comparison = comparePlanetaryPositions(selectedDate, planet.id);
                        
                        return (
                          <Card key={planet.id} className="bg-white/5">
                            <CardHeader className="pb-2">
                              <CardTitle className="text-sm flex items-center gap-2">
                                <span style={{ color: planet.color }}>{planet.symbol}</span>
                                {planet.name}
                              </CardTitle>
                            </CardHeader>
                            <CardContent>
                              {/* Mini zodiac wheel */}
                              <div className="relative w-full aspect-square max-w-[150px] mx-auto mb-3">
                                <svg viewBox="0 0 100 100" className="w-full h-full">
                                  <circle cx="50" cy="50" r="45" fill="none" stroke="#1F2833" strokeWidth="1" />
                                  
                                  {/* Position markers */}
                                  {[
                                    { pos: comparison.surya, color: "#FFD700", label: "S" },
                                    { pos: comparison.aryabhata, color: "#6A0DAD", label: "A" },
                                    { pos: comparison.bhaskara, color: "#4169E1", label: "B" },
                                    { pos: comparison.modern, color: "#00FF7F", label: "M" },
                                  ].map((item, i) => {
                                    const angle = ((item.pos.longitude - 90) * Math.PI) / 180;
                                    const x = 50 + 35 * Math.cos(angle);
                                    const y = 50 + 35 * Math.sin(angle);
                                    return (
                                      <g key={i}>
                                        <circle cx={x} cy={y} r="6" fill={item.color} />
                                        <text x={x} y={y + 1} fill="#000" fontSize="6" textAnchor="middle" dominantBaseline="middle">
                                          {item.label}
                                        </text>
                                      </g>
                                    );
                                  })}
                                </svg>
                              </div>
                              
                              {/* Legend */}
                              <div className="grid grid-cols-2 gap-1 text-xs">
                                <div className="flex items-center gap-1">
                                  <div className="w-2 h-2 rounded-full bg-supernova-gold" />
                                  <span className="text-ghost-white/60">Surya</span>
                                </div>
                                <div className="flex items-center gap-1">
                                  <div className="w-2 h-2 rounded-full bg-cosmic-purple" />
                                  <span className="text-ghost-white/60">Aryabhata</span>
                                </div>
                                <div className="flex items-center gap-1">
                                  <div className="w-2 h-2 rounded-full bg-stellar-blue" />
                                  <span className="text-ghost-white/60">Bhaskara</span>
                                </div>
                                <div className="flex items-center gap-1">
                                  <div className="w-2 h-2 rounded-full bg-nebula-green" />
                                  <span className="text-ghost-white/60">Modern</span>
                                </div>
                              </div>
                            </CardContent>
                          </Card>
                        );
                      })}
                    </div>
                  </TabsContent>

                  <TabsContent value="accuracy" className="mt-4">
                    <div className="space-y-4">
                      {PLANETS.map((planet) => {
                        const comparison = comparePlanetaryPositions(selectedDate, planet.id);
                        const maxDev = Math.max(
                          comparison.deviations.surya,
                          comparison.deviations.aryabhata,
                          comparison.deviations.bhaskara,
                          10
                        );
                        
                        return (
                          <div key={planet.id} className="p-4 rounded-lg bg-white/5">
                            <div className="flex items-center gap-3 mb-3">
                              <span className="text-2xl" style={{ color: planet.color }}>{planet.symbol}</span>
                              <span className="text-ghost-white">{planet.name}</span>
                            </div>
                            <div className="space-y-2">
                              {[
                                { name: "Surya Siddhanta", dev: comparison.deviations.surya, color: "bg-supernova-gold" },
                                { name: "Aryabhata", dev: comparison.deviations.aryabhata, color: "bg-cosmic-purple" },
                                { name: "Bhaskara", dev: comparison.deviations.bhaskara, color: "bg-stellar-blue" },
                              ].map((method) => (
                                <div key={method.name} className="flex items-center gap-3">
                                  <span className="text-xs text-ghost-white/60 w-32">{method.name}</span>
                                  <div className="flex-1 h-4 bg-white/10 rounded-full overflow-hidden">
                                    <div
                                      className={`h-full ${method.color} transition-all duration-500`}
                                      style={{ width: `${(method.dev / maxDev) * 100}%` }}
                                    />
                                  </div>
                                  <span className="text-xs font-mono text-ghost-white/70 w-16 text-right">
                                    {method.dev.toFixed(2)}°
                                  </span>
                                </div>
                              ))}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>
          </motion.div>

          {/* Historical Context */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="mt-6"
          >
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="w-5 h-5" />
                  Historical Accuracy Insights
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="p-4 rounded-lg bg-supernova-gold/10 border border-supernova-gold/30">
                    <h4 className="font-serif text-supernova-gold mb-2">Surya Siddhanta</h4>
                    <p className="text-sm text-ghost-white/70">
                      One of the oldest surviving astronomical texts. Remarkably accurate for its time,
                      with planetary period calculations within 1% of modern values.
                    </p>
                  </div>
                  <div className="p-4 rounded-lg bg-cosmic-purple/10 border border-cosmic-purple/30">
                    <h4 className="font-serif text-cosmic-purple mb-2">Aryabhatiya</h4>
                    <p className="text-sm text-ghost-white/70">
                      Aryabhata&apos;s revolutionary work introduced the concept of Earth&apos;s rotation
                      and provided highly accurate calculations for planetary positions.
                    </p>
                  </div>
                  <div className="p-4 rounded-lg bg-stellar-blue/10 border border-stellar-blue/30">
                    <h4 className="font-serif text-stellar-blue mb-2">Siddhanta Shiromani</h4>
                    <p className="text-sm text-ghost-white/70">
                      Bhaskara II refined earlier methods with improved mathematical techniques,
                      achieving accuracy comparable to contemporary Islamic astronomers.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </main>
    </div>
  );
}
