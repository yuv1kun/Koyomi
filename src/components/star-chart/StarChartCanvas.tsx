"use client";

import React, { useRef, useEffect, useState, useCallback } from "react";
import { STAR_CATALOG, NAKSHATRA_DATA, Star, equatorialToHorizontal, calculateLST } from "@/lib/star-data";

interface StarChartCanvasProps {
  date: Date;
  latitude: number;
  longitude: number;
  showNakshatras: boolean;
  showEcliptic: boolean;
  showConstellationLines: boolean;
  showSanskritNames: boolean;
  projectionType: "stereographic" | "orthographic" | "equidistant";
  zoom: number;
  rotation: { x: number; y: number };
}

export function StarChartCanvas({
  date,
  latitude,
  longitude,
  showNakshatras,
  showEcliptic,
  showConstellationLines,
  showSanskritNames,
  projectionType,
  zoom,
  rotation,
}: StarChartCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [hoveredStar, setHoveredStar] = useState<Star | null>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  // Project celestial coordinates to canvas coordinates
  const projectStar = useCallback(
    (ra: number, dec: number, width: number, height: number) => {
      const lst = calculateLST(date, longitude);
      const { altitude, azimuth } = equatorialToHorizontal(ra, dec, latitude, lst);

      // Apply rotation
      let az = azimuth + rotation.y;
      let alt = altitude + rotation.x;

      // Only show stars above horizon (or slightly below for context)
      if (alt < -10) return null;

      const centerX = width / 2;
      const centerY = height / 2;
      const radius = Math.min(width, height) / 2 - 40;

      let r: number;
      switch (projectionType) {
        case "stereographic":
          r = radius * Math.tan((Math.PI / 4) - (alt * Math.PI) / 360) * zoom;
          break;
        case "orthographic":
          r = radius * Math.cos((alt * Math.PI) / 180) * zoom;
          break;
        case "equidistant":
        default:
          r = radius * ((90 - alt) / 90) * zoom;
          break;
      }

      const azRad = (az * Math.PI) / 180;
      const x = centerX + r * Math.sin(azRad);
      const y = centerY - r * Math.cos(azRad);

      return { x, y, altitude, azimuth: az };
    },
    [date, latitude, longitude, projectionType, zoom, rotation]
  );

  // Draw the star chart
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const width = canvas.width;
    const height = canvas.height;
    const centerX = width / 2;
    const centerY = height / 2;
    const radius = Math.min(width, height) / 2 - 40;

    // Clear canvas
    ctx.fillStyle = "#000000";
    ctx.fillRect(0, 0, width, height);

    // Draw horizon circle
    ctx.strokeStyle = "#1F2833";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(centerX, centerY, radius * zoom, 0, Math.PI * 2);
    ctx.stroke();

    // Draw altitude circles
    ctx.strokeStyle = "#1F283350";
    ctx.lineWidth = 1;
    for (let alt = 30; alt < 90; alt += 30) {
      const r = radius * ((90 - alt) / 90) * zoom;
      ctx.beginPath();
      ctx.arc(centerX, centerY, r, 0, Math.PI * 2);
      ctx.stroke();
    }

    // Draw azimuth lines
    for (let az = 0; az < 360; az += 30) {
      const azRad = (az * Math.PI) / 180;
      ctx.beginPath();
      ctx.moveTo(centerX, centerY);
      ctx.lineTo(
        centerX + radius * zoom * Math.sin(azRad),
        centerY - radius * zoom * Math.cos(azRad)
      );
      ctx.stroke();
    }

    // Draw cardinal directions
    ctx.fillStyle = "#F8F8FF80";
    ctx.font = "14px Inter";
    ctx.textAlign = "center";
    const dirOffset = radius * zoom + 20;
    ctx.fillText("N", centerX, centerY - dirOffset);
    ctx.fillText("S", centerX, centerY + dirOffset + 10);
    ctx.fillText("E", centerX + dirOffset + 5, centerY + 5);
    ctx.fillText("W", centerX - dirOffset - 5, centerY + 5);

    // Draw ecliptic if enabled
    if (showEcliptic) {
      ctx.strokeStyle = "#FFD70050";
      ctx.lineWidth = 2;
      ctx.setLineDash([5, 5]);
      ctx.beginPath();
      
      const eclipticObliquity = 23.44; // degrees
      for (let lon = 0; lon <= 360; lon += 5) {
        // Convert ecliptic to equatorial
        const lonRad = (lon * Math.PI) / 180;
        const oblRad = (eclipticObliquity * Math.PI) / 180;
        
        const dec = Math.asin(Math.sin(oblRad) * Math.sin(lonRad)) * (180 / Math.PI);
        const ra = Math.atan2(
          Math.sin(lonRad) * Math.cos(oblRad),
          Math.cos(lonRad)
        ) * (12 / Math.PI);
        
        const pos = projectStar((ra + 24) % 24, dec, width, height);
        if (pos) {
          if (lon === 0) {
            ctx.moveTo(pos.x, pos.y);
          } else {
            ctx.lineTo(pos.x, pos.y);
          }
        }
      }
      ctx.stroke();
      ctx.setLineDash([]);
    }

    // Draw nakshatra boundaries if enabled
    if (showNakshatras) {
      ctx.strokeStyle = "#6A0DAD30";
      ctx.lineWidth = 1;
      
      NAKSHATRA_DATA.forEach((nakshatra, index) => {
        // Draw radial line at nakshatra boundary
        const boundaryLon = nakshatra.startDegree;
        const lonRad = (boundaryLon * Math.PI) / 180;
        const oblRad = (23.44 * Math.PI) / 180;
        
        const dec = Math.asin(Math.sin(oblRad) * Math.sin(lonRad)) * (180 / Math.PI);
        const ra = Math.atan2(
          Math.sin(lonRad) * Math.cos(oblRad),
          Math.cos(lonRad)
        ) * (12 / Math.PI);
        
        const pos = projectStar((ra + 24) % 24, dec, width, height);
        if (pos && pos.altitude > 0) {
          // Draw nakshatra label
          ctx.fillStyle = "#6A0DAD80";
          ctx.font = "10px Noto Sans Devanagari";
          ctx.fillText(nakshatra.sanskrit, pos.x + 10, pos.y);
        }
      });
    }

    // Draw constellation lines if enabled
    if (showConstellationLines) {
      ctx.strokeStyle = "#4169E130";
      ctx.lineWidth = 1;
      
      // Simplified constellation connections
      const constellationLines: [string, string][] = [
        ["dubhe", "merak"],
        ["merak", "phecda"],
        ["phecda", "megrez"],
        ["megrez", "alioth"],
        ["alioth", "mizar"],
        ["mizar", "alkaid"],
        ["castor", "pollux"],
        ["betelgeuse", "rigel"],
        ["betelgeuse", "bellatrix"],
      ];
      
      constellationLines.forEach(([star1Id, star2Id]) => {
        const star1 = STAR_CATALOG.find(s => s.id === star1Id);
        const star2 = STAR_CATALOG.find(s => s.id === star2Id);
        
        if (star1 && star2) {
          const pos1 = projectStar(star1.ra, star1.dec, width, height);
          const pos2 = projectStar(star2.ra, star2.dec, width, height);
          
          if (pos1 && pos2) {
            ctx.beginPath();
            ctx.moveTo(pos1.x, pos1.y);
            ctx.lineTo(pos2.x, pos2.y);
            ctx.stroke();
          }
        }
      });
    }

    // Draw stars
    STAR_CATALOG.forEach((star) => {
      const pos = projectStar(star.ra, star.dec, width, height);
      if (!pos) return;

      // Calculate star size based on magnitude
      const size = Math.max(1, 6 - star.magnitude);

      // Star color based on spectral type
      let color = "#F8F8FF";
      if (star.spectralType.startsWith("O") || star.spectralType.startsWith("B")) {
        color = "#AABFFF"; // Blue
      } else if (star.spectralType.startsWith("A")) {
        color = "#F8F8FF"; // White
      } else if (star.spectralType.startsWith("F")) {
        color = "#FFFFD4"; // Yellow-white
      } else if (star.spectralType.startsWith("G")) {
        color = "#FFD700"; // Yellow
      } else if (star.spectralType.startsWith("K")) {
        color = "#FFB347"; // Orange
      } else if (star.spectralType.startsWith("M")) {
        color = "#FF6B6B"; // Red
      }

      // Draw star glow
      const gradient = ctx.createRadialGradient(pos.x, pos.y, 0, pos.x, pos.y, size * 3);
      gradient.addColorStop(0, color);
      gradient.addColorStop(0.5, color + "40");
      gradient.addColorStop(1, "transparent");
      
      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.arc(pos.x, pos.y, size * 3, 0, Math.PI * 2);
      ctx.fill();

      // Draw star core
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(pos.x, pos.y, size, 0, Math.PI * 2);
      ctx.fill();

      // Draw star name for bright stars
      if (star.magnitude < 2) {
        ctx.fillStyle = "#F8F8FF80";
        ctx.font = "11px Inter";
        ctx.textAlign = "left";
        const label = showSanskritNames && star.sanskrit ? star.sanskrit : star.name;
        ctx.fillText(label, pos.x + size + 5, pos.y + 4);
      }
    });

    // Draw timestamp
    ctx.fillStyle = "#F8F8FF40";
    ctx.font = "12px JetBrains Mono";
    ctx.textAlign = "right";
    ctx.fillText(
      date.toLocaleString("en-IN", {
        dateStyle: "medium",
        timeStyle: "short",
      }),
      width - 20,
      height - 20
    );

    // Draw location
    ctx.textAlign = "left";
    ctx.fillText(
      `${latitude.toFixed(2)}°N, ${longitude.toFixed(2)}°E`,
      20,
      height - 20
    );

  }, [date, latitude, longitude, showNakshatras, showEcliptic, showConstellationLines, showSanskritNames, projectionType, zoom, rotation, projectStar]);

  // Handle mouse move for star hover
  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const x = (e.clientX - rect.left) * (canvas.width / rect.width);
    const y = (e.clientY - rect.top) * (canvas.height / rect.height);
    
    setMousePos({ x: e.clientX - rect.left, y: e.clientY - rect.top });

    // Find closest star
    let closestStar: Star | null = null;
    let closestDist = 20;

    STAR_CATALOG.forEach((star) => {
      const pos = projectStar(star.ra, star.dec, canvas.width, canvas.height);
      if (!pos) return;

      const dist = Math.sqrt((pos.x - x) ** 2 + (pos.y - y) ** 2);
      if (dist < closestDist) {
        closestDist = dist;
        closestStar = star;
      }
    });

    setHoveredStar(closestStar);
  };

  return (
    <div className="relative w-full aspect-video">
      <canvas
        ref={canvasRef}
        width={1400}
        height={800}
        className="w-full h-full rounded-lg border border-white/10"
        onMouseMove={handleMouseMove}
        onMouseLeave={() => setHoveredStar(null)}
      />
      
      {/* Star tooltip */}
      {hoveredStar && (
        <div
          className="absolute z-50 p-3 rounded-lg glass border border-white/20 pointer-events-none"
          style={{
            left: mousePos.x + 15,
            top: mousePos.y + 15,
            maxWidth: 280,
          }}
        >
          <div className="flex items-center gap-2 mb-2">
            <span className="text-lg font-serif text-ghost-white">{hoveredStar.name}</span>
            {hoveredStar.sanskrit && (
              <span className="text-sm font-devanagari text-supernova-gold">
                {hoveredStar.sanskrit}
              </span>
            )}
          </div>
          <div className="space-y-1 text-xs text-ghost-white/70 font-mono">
            <p>Constellation: {hoveredStar.constellation}</p>
            <p>RA: {hoveredStar.ra.toFixed(2)}h | Dec: {hoveredStar.dec.toFixed(2)}°</p>
            <p>Magnitude: {hoveredStar.magnitude.toFixed(2)}</p>
            <p>Spectral Type: {hoveredStar.spectralType}</p>
            {hoveredStar.nakshatra && (
              <p className="text-cosmic-purple">
                Nakshatra: {hoveredStar.nakshatra} ({NAKSHATRA_DATA[hoveredStar.nakshatraIndex!]?.sanskrit})
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
