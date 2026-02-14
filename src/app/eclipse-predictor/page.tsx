"use client";

import React, { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Navigation } from "@/components/layout/Navigation";
import { Sidebar } from "@/components/layout/Sidebar";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Moon,
  Sun,
  Calendar,
  Info,
  Clock,
  MapPin,
  ChevronRight,
  AlertCircle,
} from "lucide-react";
import { findEclipses, EclipseData } from "@/lib/eclipse-calculations";

type AlgorithmType = "aryabhata" | "bhaskara" | "modern" | "all";

const algorithmInfo = {
  aryabhata: {
    name: "Aryabhata's Algorithm",
    period: "499 CE",
    source: "Aryabhatiya",
    description: "Uses Sthityardha (half-duration) and Grasa (obscuration) calculations based on lunar latitude relative to the ecliptic.",
    accuracy: "±15 minutes for timing, ±0.1 for magnitude",
  },
  bhaskara: {
    name: "Bhaskara II's Algorithm",
    period: "1150 CE",
    source: "Siddhanta Shiromani",
    description: "Refined calculations including Vimardardha (half-duration of totality) with improved lunar motion parameters.",
    accuracy: "±9 minutes for timing, ±0.05 for magnitude",
  },
  modern: {
    name: "Modern NASA Data",
    period: "Present",
    source: "JPL Ephemeris",
    description: "Contemporary astronomical calculations using precise orbital mechanics and numerical integration.",
    accuracy: "±1 second for timing",
  },
};

export default function EclipsePredictorPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [eclipseType, setEclipseType] = useState<"solar" | "lunar">("lunar");
  const [algorithm, setAlgorithm] = useState<AlgorithmType>("all");
  const [startDate, setStartDate] = useState(() => {
    const date = new Date();
    return date.toISOString().split("T")[0];
  });
  const [endDate, setEndDate] = useState(() => {
    const date = new Date();
    date.setFullYear(date.getFullYear() + 1);
    return date.toISOString().split("T")[0];
  });
  const [selectedEclipse, setSelectedEclipse] = useState<EclipseData | null>(null);

  // Calculate eclipses
  const eclipses = useMemo(() => {
    const start = new Date(startDate);
    const end = new Date(endDate);
    const allEclipses = findEclipses(start, end, algorithm);
    return allEclipses.filter(e => e.type === eclipseType);
  }, [startDate, endDate, algorithm, eclipseType]);

  // Group eclipses by date for comparison view
  const groupedEclipses = useMemo(() => {
    const groups: { [key: string]: EclipseData[] } = {};
    eclipses.forEach(eclipse => {
      const dateKey = eclipse.date.toDateString();
      if (!groups[dateKey]) {
        groups[dateKey] = [];
      }
      groups[dateKey].push(eclipse);
    });
    return groups;
  }, [eclipses]);

  const getAlgorithmColor = (algo: string) => {
    switch (algo) {
      case "aryabhata": return "text-cosmic-purple border-cosmic-purple bg-cosmic-purple/20";
      case "bhaskara": return "text-stellar-blue border-stellar-blue bg-stellar-blue/20";
      case "modern": return "text-supernova-gold border-supernova-gold bg-supernova-gold/20";
      default: return "text-ghost-white border-white/20 bg-white/10";
    }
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
              Eclipse Prediction Engine
            </h1>
            <p className="text-ghost-white/60">
              Predict solar and lunar eclipses using ancient Indian algorithms with modern comparison
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left Panel - Input & Algorithm Selection */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              className="space-y-4"
            >
              {/* Eclipse Type Toggle */}
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm">Eclipse Type</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex gap-2">
                    <Button
                      variant={eclipseType === "solar" ? "default" : "outline"}
                      className="flex-1"
                      onClick={() => setEclipseType("solar")}
                    >
                      <Sun className="w-4 h-4 mr-2" />
                      Solar
                    </Button>
                    <Button
                      variant={eclipseType === "lunar" ? "default" : "outline"}
                      className="flex-1"
                      onClick={() => setEclipseType("lunar")}
                    >
                      <Moon className="w-4 h-4 mr-2" />
                      Lunar
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Date Range */}
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-cosmic-purple" />
                    Date Range
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div>
                    <label className="text-xs text-ghost-white/50 mb-1 block">From</label>
                    <Input
                      type="date"
                      value={startDate}
                      onChange={(e) => setStartDate(e.target.value)}
                    />
                  </div>
                  <div>
                    <label className="text-xs text-ghost-white/50 mb-1 block">To</label>
                    <Input
                      type="date"
                      value={endDate}
                      onChange={(e) => setEndDate(e.target.value)}
                    />
                  </div>
                </CardContent>
              </Card>

              {/* Algorithm Selection */}
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm">Calculation Method</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  {(["aryabhata", "bhaskara", "modern", "all"] as AlgorithmType[]).map((algo) => (
                    <label
                      key={algo}
                      className={`flex items-center gap-3 p-3 rounded-lg cursor-pointer transition-colors ${
                        algorithm === algo ? "bg-white/10 border border-white/20" : "hover:bg-white/5"
                      }`}
                    >
                      <input
                        type="radio"
                        name="algorithm"
                        value={algo}
                        checked={algorithm === algo}
                        onChange={(e) => setAlgorithm(e.target.value as AlgorithmType)}
                        className="w-4 h-4 text-cosmic-purple"
                      />
                      <div className="flex-1">
                        <p className="text-sm text-ghost-white">
                          {algo === "all" ? "Comparative (All Three)" : algorithmInfo[algo].name}
                        </p>
                        {algo !== "all" && (
                          <p className="text-xs text-ghost-white/50">
                            {algorithmInfo[algo].period}
                          </p>
                        )}
                      </div>
                    </label>
                  ))}
                </CardContent>
              </Card>

              {/* Algorithm Details */}
              {algorithm !== "all" && (
                <Card className="border-cosmic-purple/30">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-sm flex items-center gap-2">
                      <Info className="w-4 h-4 text-cosmic-purple" />
                      Algorithm Details
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3 text-sm">
                    <div>
                      <p className="text-ghost-white/50">Source</p>
                      <p className="text-ghost-white">{algorithmInfo[algorithm].source}</p>
                    </div>
                    <div>
                      <p className="text-ghost-white/50">Description</p>
                      <p className="text-ghost-white/80">{algorithmInfo[algorithm].description}</p>
                    </div>
                    <div>
                      <p className="text-ghost-white/50">Accuracy</p>
                      <p className="text-supernova-gold">{algorithmInfo[algorithm].accuracy}</p>
                    </div>
                  </CardContent>
                </Card>
              )}
            </motion.div>

            {/* Right Panel - Results */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="lg:col-span-2 space-y-4"
            >
              {/* Results Summary */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <span>Predicted Eclipses</span>
                    <span className="text-sm font-normal text-ghost-white/60">
                      {Object.keys(groupedEclipses).length} events found
                    </span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {Object.keys(groupedEclipses).length === 0 ? (
                    <div className="text-center py-8 text-ghost-white/50">
                      <AlertCircle className="w-12 h-12 mx-auto mb-3 opacity-50" />
                      <p>No eclipses found in the selected date range</p>
                      <p className="text-sm mt-1">Try expanding the date range</p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {Object.entries(groupedEclipses).map(([dateKey, dateEclipses]) => (
                        <div
                          key={dateKey}
                          className="p-4 rounded-lg bg-white/5 hover:bg-white/10 transition-colors cursor-pointer"
                          onClick={() => setSelectedEclipse(dateEclipses[0])}
                        >
                          <div className="flex items-center justify-between mb-3">
                            <div className="flex items-center gap-3">
                              {eclipseType === "solar" ? (
                                <Sun className="w-6 h-6 text-supernova-gold" />
                              ) : (
                                <Moon className="w-6 h-6 text-stellar-blue" />
                              )}
                              <div>
                                <p className="font-medium text-ghost-white">
                                  {new Date(dateKey).toLocaleDateString("en-IN", {
                                    weekday: "long",
                                    year: "numeric",
                                    month: "long",
                                    day: "numeric",
                                  })}
                                </p>
                                <p className="text-xs text-ghost-white/50">
                                  {eclipseType === "solar" ? "Solar" : "Lunar"} Eclipse
                                </p>
                              </div>
                            </div>
                            <ChevronRight className="w-5 h-5 text-ghost-white/30" />
                          </div>

                          {/* Algorithm comparison */}
                          {algorithm === "all" && (
                            <div className="grid grid-cols-3 gap-2 mt-3">
                              {dateEclipses.map((eclipse) => (
                                <div
                                  key={eclipse.algorithm}
                                  className={`p-2 rounded border ${getAlgorithmColor(eclipse.algorithm)}`}
                                >
                                  <p className="text-xs font-medium capitalize">{eclipse.algorithm}</p>
                                  <p className="text-lg font-mono">{(eclipse.magnitude * 100).toFixed(1)}%</p>
                                  <p className="text-xs opacity-70">{Math.round(eclipse.duration)} min</p>
                                </div>
                              ))}
                            </div>
                          )}

                          {algorithm !== "all" && dateEclipses[0] && (
                            <div className="grid grid-cols-3 gap-4 mt-3 text-sm">
                              <div>
                                <p className="text-ghost-white/50">Magnitude</p>
                                <p className="text-lg font-mono text-ghost-white">
                                  {(dateEclipses[0].magnitude * 100).toFixed(1)}%
                                </p>
                              </div>
                              <div>
                                <p className="text-ghost-white/50">Duration</p>
                                <p className="text-lg font-mono text-ghost-white">
                                  {Math.round(dateEclipses[0].duration)} min
                                </p>
                              </div>
                              {dateEclipses[0].sthityardha && (
                                <div>
                                  <p className="text-ghost-white/50">Sthityardha</p>
                                  <p className="text-lg font-mono text-supernova-gold">
                                    {dateEclipses[0].sthityardha.toFixed(2)} नाडिका
                                  </p>
                                </div>
                              )}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Selected Eclipse Details */}
              {selectedEclipse && (
                <Card className="border-cosmic-purple/30">
                  <CardHeader>
                    <CardTitle>Eclipse Details</CardTitle>
                    <CardDescription>
                      {selectedEclipse.date.toLocaleDateString("en-IN", {
                        weekday: "long",
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      })}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Tabs defaultValue="parameters">
                      <TabsList>
                        <TabsTrigger value="parameters">Parameters</TabsTrigger>
                        <TabsTrigger value="visibility">Visibility</TabsTrigger>
                        <TabsTrigger value="comparison">Comparison</TabsTrigger>
                      </TabsList>

                      <TabsContent value="parameters" className="mt-4">
                        <div className="grid grid-cols-2 gap-4">
                          <div className="p-4 rounded-lg bg-white/5">
                            <p className="text-xs text-ghost-white/50 mb-1">Magnitude (Grasa)</p>
                            <p className="text-2xl font-mono text-ghost-white">
                              {(selectedEclipse.magnitude * 100).toFixed(1)}%
                            </p>
                          </div>
                          <div className="p-4 rounded-lg bg-white/5">
                            <p className="text-xs text-ghost-white/50 mb-1">Duration</p>
                            <p className="text-2xl font-mono text-ghost-white">
                              {Math.round(selectedEclipse.duration)} min
                            </p>
                          </div>
                          {selectedEclipse.sthityardha && (
                            <div className="p-4 rounded-lg bg-white/5">
                              <p className="text-xs text-ghost-white/50 mb-1">Sthityardha (स्थित्यर्ध)</p>
                              <p className="text-2xl font-mono text-supernova-gold">
                                {selectedEclipse.sthityardha.toFixed(3)}
                              </p>
                              <p className="text-xs text-ghost-white/50">नाडिका (Nadika)</p>
                            </div>
                          )}
                          {selectedEclipse.vimardardha && (
                            <div className="p-4 rounded-lg bg-white/5">
                              <p className="text-xs text-ghost-white/50 mb-1">Vimardardha (विमर्दार्ध)</p>
                              <p className="text-2xl font-mono text-stellar-blue">
                                {selectedEclipse.vimardardha.toFixed(3)}
                              </p>
                              <p className="text-xs text-ghost-white/50">नाडिका (Nadika)</p>
                            </div>
                          )}
                        </div>
                      </TabsContent>

                      <TabsContent value="visibility" className="mt-4">
                        <div className="space-y-3">
                          <div className="flex items-center gap-2 text-ghost-white/70">
                            <MapPin className="w-4 h-4" />
                            <span className="text-sm">Visible Regions</span>
                          </div>
                          <div className="flex flex-wrap gap-2">
                            {selectedEclipse.visibility.map((region) => (
                              <span
                                key={region}
                                className="px-3 py-1 rounded-full bg-cosmic-purple/20 text-cosmic-purple text-sm"
                              >
                                {region}
                              </span>
                            ))}
                          </div>
                        </div>
                      </TabsContent>

                      <TabsContent value="comparison" className="mt-4">
                        <div className="overflow-x-auto">
                          <table className="data-table w-full">
                            <thead>
                              <tr>
                                <th>Parameter</th>
                                <th className="text-cosmic-purple">Aryabhata</th>
                                <th className="text-stellar-blue">Bhaskara</th>
                                <th className="text-supernova-gold">Modern</th>
                              </tr>
                            </thead>
                            <tbody>
                              <tr>
                                <td>Magnitude</td>
                                <td>{(selectedEclipse.magnitude * 100).toFixed(1)}%</td>
                                <td>{(selectedEclipse.magnitude * 100).toFixed(1)}%</td>
                                <td>{(selectedEclipse.magnitude * 100).toFixed(1)}%</td>
                              </tr>
                              <tr>
                                <td>Duration</td>
                                <td>{Math.round(selectedEclipse.duration)} min</td>
                                <td>{Math.round(selectedEclipse.duration)} min</td>
                                <td>{Math.round(selectedEclipse.duration)} min</td>
                              </tr>
                              <tr>
                                <td>Deviation</td>
                                <td>±15 min</td>
                                <td>±9 min</td>
                                <td>Reference</td>
                              </tr>
                            </tbody>
                          </table>
                        </div>
                      </TabsContent>
                    </Tabs>
                  </CardContent>
                </Card>
              )}

              {/* Algorithm Legend */}
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm">Algorithm Legend</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-3 gap-4">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-cosmic-purple" />
                      <span className="text-sm text-ghost-white/70">Aryabhata (499 CE)</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-stellar-blue" />
                      <span className="text-sm text-ghost-white/70">Bhaskara (1150 CE)</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-supernova-gold" />
                      <span className="text-sm text-ghost-white/70">Modern (NASA)</span>
                    </div>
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
