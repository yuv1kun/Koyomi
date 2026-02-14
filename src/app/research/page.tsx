"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Navigation } from "@/components/layout/Navigation";
import { Sidebar } from "@/components/layout/Sidebar";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  BookOpen,
  Search,
  FileText,
  Download,
  ExternalLink,
  Calculator,
  ScrollText,
  GraduationCap,
} from "lucide-react";

// Research manuscripts data
const manuscripts = [
  {
    id: 1,
    title: "Surya Siddhanta",
    sanskrit: "सूर्य सिद्धान्त",
    period: "~400 CE",
    author: "Unknown (attributed to Surya)",
    topics: ["Planetary motion", "Eclipse calculation", "Time measurement"],
    description: "One of the most important astronomical texts of ancient India, containing detailed methods for calculating planetary positions.",
    excerpt: "भूमेर्योजनकर्णस्य योजनानि सहस्रशः। पञ्चाशत् षट् च लक्षाणि योजनानि भवन्ति हि॥",
    translation: "The diameter of the Earth is 1,600 yojanas, and its circumference is 5,026.5 yojanas.",
  },
  {
    id: 2,
    title: "Aryabhatiya",
    sanskrit: "आर्यभटीय",
    period: "499 CE",
    author: "Aryabhata",
    topics: ["Mathematics", "Planetary positions", "Earth rotation"],
    description: "Revolutionary work that proposed Earth's rotation and provided accurate astronomical calculations.",
    excerpt: "अनुलोमगतिर्नौस्थः पश्यत्यचलं विलोमगं यद्वत्। अचलानि भानि तद्वत् समपश्चिमगानि लङ्कायाम्॥",
    translation: "Just as a man in a boat moving forward sees the stationary objects moving backward, so are the stationary stars seen by people at Lanka as moving exactly towards the west.",
  },
  {
    id: 3,
    title: "Siddhanta Shiromani",
    sanskrit: "सिद्धान्त शिरोमणि",
    period: "1150 CE",
    author: "Bhaskara II",
    topics: ["Algebra", "Calculus concepts", "Astronomy"],
    description: "Comprehensive treatise covering mathematics and astronomy with improved calculation methods.",
    excerpt: "ग्रहगणितमध्यायः। मध्यमग्रहाणां स्फुटीकरणम्।",
    translation: "Chapter on planetary calculations. Making the mean planets precise.",
  },
  {
    id: 4,
    title: "Pancha Siddhantika",
    sanskrit: "पञ्च सिद्धान्तिका",
    period: "575 CE",
    author: "Varahamihira",
    topics: ["Five astronomical systems", "Comparative astronomy"],
    description: "A compendium summarizing five earlier astronomical systems.",
    excerpt: "पैतामहं वासिष्ठं च रोमकं पौलिशं तथा। सौरं च पञ्चसिद्धान्तान् प्राहुराचार्यसत्तमाः॥",
    translation: "The great teachers speak of five siddhantas: Paitamaha, Vasistha, Romaka, Paulisha, and Saura.",
  },
];

// Mathematical formulas
const formulas = [
  {
    id: 1,
    name: "Mean Longitude",
    sanskrit: "मध्यम ग्रह",
    formula: "λ = λ₀ + n × t",
    description: "Calculate mean planetary longitude from epoch",
    variables: [
      { symbol: "λ₀", meaning: "Longitude at epoch" },
      { symbol: "n", meaning: "Mean daily motion" },
      { symbol: "t", meaning: "Days since epoch" },
    ],
  },
  {
    id: 2,
    name: "Equation of Center (Manda)",
    sanskrit: "मन्द फल",
    formula: "q = 2e × sin(M) + (5e²/4) × sin(2M)",
    description: "Correction for elliptical orbit",
    variables: [
      { symbol: "e", meaning: "Eccentricity" },
      { symbol: "M", meaning: "Mean anomaly" },
    ],
  },
  {
    id: 3,
    name: "Sthityardha (Eclipse Half-Duration)",
    sanskrit: "स्थित्यर्ध",
    formula: "S = √(R² - β²)",
    description: "Half-duration of eclipse in nadika",
    variables: [
      { symbol: "R", meaning: "Sum of angular radii" },
      { symbol: "β", meaning: "Lunar latitude" },
    ],
  },
  {
    id: 4,
    name: "Grasa (Eclipse Magnitude)",
    sanskrit: "ग्रास",
    formula: "G = (R₁ + R₂ - d) / (2 × R₂)",
    description: "Obscuration amount during eclipse",
    variables: [
      { symbol: "R₁", meaning: "Shadow/Sun radius" },
      { symbol: "R₂", meaning: "Moon radius" },
      { symbol: "d", meaning: "Angular separation" },
    ],
  },
];

// Glossary terms
const glossary = [
  { term: "Nakshatra", sanskrit: "नक्षत्र", meaning: "Lunar mansion, one of 27 divisions of the ecliptic" },
  { term: "Tithi", sanskrit: "तिथि", meaning: "Lunar day, 1/30th of a synodic month" },
  { term: "Rashi", sanskrit: "राशि", meaning: "Zodiac sign, 30° division of the ecliptic" },
  { term: "Graha", sanskrit: "ग्रह", meaning: "Planet, celestial body that moves against the stars" },
  { term: "Yojana", sanskrit: "योजन", meaning: "Ancient unit of distance, approximately 13 km" },
  { term: "Nadika", sanskrit: "नाडिका", meaning: "Time unit, 24 minutes (1/60th of a day)" },
  { term: "Ghati", sanskrit: "घटी", meaning: "Same as Nadika, 24 minutes" },
  { term: "Ayanamsha", sanskrit: "अयनांश", meaning: "Precession correction between tropical and sidereal zodiacs" },
  { term: "Viksepa", sanskrit: "विक्षेप", meaning: "Celestial latitude" },
  { term: "Sphuta", sanskrit: "स्फुट", meaning: "True/corrected planetary position" },
  { term: "Madhya", sanskrit: "मध्य", meaning: "Mean planetary position" },
  { term: "Kendra", sanskrit: "केन्द्र", meaning: "Anomaly, angular distance from apogee" },
];

export default function ResearchPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedManuscript, setSelectedManuscript] = useState(manuscripts[0]);

  const filteredGlossary = glossary.filter(
    (item) =>
      item.term.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.meaning.toLowerCase().includes(searchQuery.toLowerCase())
  );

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
              Research Documentation
            </h1>
            <p className="text-ghost-white/60">
              Explore ancient astronomical manuscripts, mathematical derivations, and historical references
            </p>
          </motion.div>

          <Tabs defaultValue="manuscripts" className="space-y-6">
            <TabsList className="bg-white/5">
              <TabsTrigger value="manuscripts" className="flex items-center gap-2">
                <ScrollText className="w-4 h-4" />
                Manuscripts
              </TabsTrigger>
              <TabsTrigger value="formulas" className="flex items-center gap-2">
                <Calculator className="w-4 h-4" />
                Formulas
              </TabsTrigger>
              <TabsTrigger value="glossary" className="flex items-center gap-2">
                <BookOpen className="w-4 h-4" />
                Glossary
              </TabsTrigger>
              <TabsTrigger value="resources" className="flex items-center gap-2">
                <GraduationCap className="w-4 h-4" />
                Resources
              </TabsTrigger>
            </TabsList>

            {/* Manuscripts Tab */}
            <TabsContent value="manuscripts">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Manuscript List */}
                <div className="space-y-3">
                  {manuscripts.map((manuscript) => (
                    <Card
                      key={manuscript.id}
                      className={`cursor-pointer transition-all ${
                        selectedManuscript.id === manuscript.id
                          ? "border-cosmic-purple bg-cosmic-purple/10"
                          : "hover:bg-white/5"
                      }`}
                      onClick={() => setSelectedManuscript(manuscript)}
                    >
                      <CardHeader className="pb-2">
                        <CardTitle className="text-base">{manuscript.title}</CardTitle>
                        <CardDescription className="font-devanagari">
                          {manuscript.sanskrit}
                        </CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="flex items-center justify-between text-xs text-ghost-white/50">
                          <span>{manuscript.author}</span>
                          <span>{manuscript.period}</span>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>

                {/* Manuscript Detail */}
                <div className="lg:col-span-2">
                  <Card>
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div>
                          <CardTitle className="text-2xl">{selectedManuscript.title}</CardTitle>
                          <CardDescription className="text-lg font-devanagari mt-1">
                            {selectedManuscript.sanskrit}
                          </CardDescription>
                        </div>
                        <Button variant="outline" size="sm">
                          <Download className="w-4 h-4 mr-2" />
                          PDF
                        </Button>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <p className="text-xs text-ghost-white/50 mb-1">Author</p>
                          <p className="text-ghost-white">{selectedManuscript.author}</p>
                        </div>
                        <div>
                          <p className="text-xs text-ghost-white/50 mb-1">Period</p>
                          <p className="text-ghost-white">{selectedManuscript.period}</p>
                        </div>
                      </div>

                      <div>
                        <p className="text-xs text-ghost-white/50 mb-2">Topics Covered</p>
                        <div className="flex flex-wrap gap-2">
                          {selectedManuscript.topics.map((topic) => (
                            <span
                              key={topic}
                              className="px-3 py-1 rounded-full bg-cosmic-purple/20 text-cosmic-purple text-sm"
                            >
                              {topic}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div>
                        <p className="text-xs text-ghost-white/50 mb-2">Description</p>
                        <p className="text-ghost-white/80">{selectedManuscript.description}</p>
                      </div>

                      <div className="p-4 rounded-lg bg-white/5 border border-white/10">
                        <p className="text-xs text-ghost-white/50 mb-2">Sample Verse (Sanskrit)</p>
                        <p className="text-lg font-devanagari text-supernova-gold mb-3">
                          {selectedManuscript.excerpt}
                        </p>
                        <p className="text-xs text-ghost-white/50 mb-1">Translation</p>
                        <p className="text-sm text-ghost-white/70 italic">
                          &ldquo;{selectedManuscript.translation}&rdquo;
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </TabsContent>

            {/* Formulas Tab */}
            <TabsContent value="formulas">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {formulas.map((formula) => (
                  <Card key={formula.id}>
                    <CardHeader>
                      <CardTitle className="flex items-center justify-between">
                        <span>{formula.name}</span>
                        <span className="text-sm font-devanagari text-supernova-gold">
                          {formula.sanskrit}
                        </span>
                      </CardTitle>
                      <CardDescription>{formula.description}</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      {/* Formula display */}
                      <div className="p-4 rounded-lg bg-white/5 border border-white/10">
                        <p className="text-xl font-mono text-stellar-blue text-center">
                          {formula.formula}
                        </p>
                      </div>

                      {/* Variables */}
                      <div>
                        <p className="text-xs text-ghost-white/50 mb-2">Variables</p>
                        <div className="space-y-1">
                          {formula.variables.map((v) => (
                            <div key={v.symbol} className="flex items-center gap-2 text-sm">
                              <span className="font-mono text-cosmic-purple w-8">{v.symbol}</span>
                              <span className="text-ghost-white/70">= {v.meaning}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            {/* Glossary Tab */}
            <TabsContent value="glossary">
              <Card>
                <CardHeader>
                  <div className="flex items-center gap-4">
                    <div className="relative flex-1 max-w-md">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-ghost-white/40" />
                      <Input
                        placeholder="Search terms..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="pl-10"
                      />
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {filteredGlossary.map((item) => (
                      <div
                        key={item.term}
                        className="p-4 rounded-lg bg-white/5 hover:bg-white/10 transition-colors"
                      >
                        <div className="flex items-center gap-2 mb-2">
                          <span className="font-medium text-ghost-white">{item.term}</span>
                          <span className="font-devanagari text-supernova-gold">
                            ({item.sanskrit})
                          </span>
                        </div>
                        <p className="text-sm text-ghost-white/60">{item.meaning}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Resources Tab */}
            <TabsContent value="resources">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <FileText className="w-5 h-5 text-cosmic-purple" />
                      Academic Papers
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {[
                      "The Accuracy of Ancient Indian Astronomical Calculations",
                      "Eclipse Prediction Methods in Surya Siddhanta",
                      "Aryabhata's Contribution to Planetary Theory",
                      "Mathematical Techniques in Medieval Indian Astronomy",
                    ].map((paper, i) => (
                      <div
                        key={i}
                        className="flex items-center justify-between p-3 rounded-lg bg-white/5 hover:bg-white/10 transition-colors cursor-pointer"
                      >
                        <span className="text-sm text-ghost-white/80">{paper}</span>
                        <ExternalLink className="w-4 h-4 text-ghost-white/40" />
                      </div>
                    ))}
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <BookOpen className="w-5 h-5 text-stellar-blue" />
                      Recommended Books
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {[
                      { title: "History of Hindu Mathematics", author: "B.B. Datta & A.N. Singh" },
                      { title: "Indian Astronomy: A Source Book", author: "B.V. Subbarayappa" },
                      { title: "The Astronomical Code of the Rigveda", author: "Subhash Kak" },
                      { title: "Ancient Indian Astronomy", author: "S. Balachandra Rao" },
                    ].map((book, i) => (
                      <div
                        key={i}
                        className="p-3 rounded-lg bg-white/5 hover:bg-white/10 transition-colors cursor-pointer"
                      >
                        <p className="text-sm text-ghost-white">{book.title}</p>
                        <p className="text-xs text-ghost-white/50">{book.author}</p>
                      </div>
                    ))}
                  </CardContent>
                </Card>

                <Card className="md:col-span-2">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <GraduationCap className="w-5 h-5 text-supernova-gold" />
                      Video Tutorials
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {[
                        { title: "Introduction to Vedic Astronomy", duration: "45 min" },
                        { title: "Understanding Nakshatra System", duration: "30 min" },
                        { title: "Eclipse Calculation Methods", duration: "60 min" },
                      ].map((video, i) => (
                        <div
                          key={i}
                          className="p-4 rounded-lg bg-white/5 hover:bg-white/10 transition-colors cursor-pointer"
                        >
                          <div className="aspect-video bg-white/10 rounded-lg mb-3 flex items-center justify-center">
                            <div className="w-12 h-12 rounded-full bg-cosmic-purple/50 flex items-center justify-center">
                              <div className="w-0 h-0 border-l-[12px] border-l-white border-y-[8px] border-y-transparent ml-1" />
                            </div>
                          </div>
                          <p className="text-sm text-ghost-white">{video.title}</p>
                          <p className="text-xs text-ghost-white/50">{video.duration}</p>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </main>
    </div>
  );
}
