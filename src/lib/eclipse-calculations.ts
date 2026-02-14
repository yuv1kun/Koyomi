/**
 * Eclipse calculation algorithms based on ancient Indian astronomical methods
 * Implements Aryabhata's and Bhaskara's eclipse prediction algorithms
 */

export interface EclipseData {
  date: Date;
  type: "solar" | "lunar";
  algorithm: "aryabhata" | "bhaskara" | "modern";
  magnitude: number;
  duration: number; // in minutes
  sthityardha?: number; // half-duration in nadika (Aryabhata)
  vimardardha?: number; // half-duration of totality in nadika
  grasa?: number; // obscuration amount
  visibility: string[];
  accuracy?: number; // deviation from modern calculation in minutes
}

export interface MoonPosition {
  longitude: number;
  latitude: number;
  distance: number;
  node: number; // Rahu position
}

export interface SunPosition {
  longitude: number;
  distance: number;
}

/**
 * Calculate mean lunar longitude using Aryabhata's method
 * Based on Aryabhatiya (499 CE)
 */
export function aryabhataMoonLongitude(julianDay: number): number {
  // Aryabhata's parameters
  const epoch = 499; // Kali Yuga epoch adjustment
  const meanMotion = 13.17635; // degrees per day
  const anomalyMotion = 13.06499; // degrees per day
  
  const daysSinceEpoch = julianDay - 1721424.5; // Approximate Julian Day for epoch
  
  let longitude = (meanMotion * daysSinceEpoch) % 360;
  
  // Apply equation of center (simplified)
  const anomaly = (anomalyMotion * daysSinceEpoch) % 360;
  const anomalyRad = (anomaly * Math.PI) / 180;
  const equation = 5.0 * Math.sin(anomalyRad); // Simplified equation
  
  longitude = (longitude + equation + 360) % 360;
  return longitude;
}

/**
 * Calculate mean solar longitude using Aryabhata's method
 */
export function aryabhataSunLongitude(julianDay: number): number {
  const meanMotion = 0.9856; // degrees per day
  const daysSinceEpoch = julianDay - 1721424.5;
  
  let longitude = (meanMotion * daysSinceEpoch) % 360;
  
  // Apply equation of center
  const anomaly = (0.9856 * daysSinceEpoch) % 360;
  const anomalyRad = (anomaly * Math.PI) / 180;
  const equation = 2.0 * Math.sin(anomalyRad);
  
  longitude = (longitude + equation + 360) % 360;
  return longitude;
}

/**
 * Calculate lunar node (Rahu) position using Aryabhata's method
 */
export function aryabhataNodeLongitude(julianDay: number): number {
  const nodeMotion = -0.05295; // degrees per day (retrograde)
  const daysSinceEpoch = julianDay - 1721424.5;
  
  return ((nodeMotion * daysSinceEpoch) % 360 + 360) % 360;
}

/**
 * Calculate lunar latitude using Aryabhata's method
 * Viksepa (lunar latitude) calculation
 */
export function aryabhataMoonLatitude(moonLong: number, nodeLong: number): number {
  const maxLatitude = 5.0; // degrees (approximately)
  const argument = moonLong - nodeLong;
  const argumentRad = (argument * Math.PI) / 180;
  
  return maxLatitude * Math.sin(argumentRad);
}

/**
 * Calculate eclipse possibility using Aryabhata's method
 * Eclipse occurs when Moon is near the node at new/full moon
 */
export function aryabhataEclipsePossible(
  sunLong: number,
  moonLong: number,
  nodeLong: number,
  moonLat: number
): { possible: boolean; type: "solar" | "lunar" | null; proximity: number } {
  // Check for new moon (solar eclipse) or full moon (lunar eclipse)
  const sunMoonDiff = Math.abs(moonLong - sunLong);
  const isNewMoon = sunMoonDiff < 15 || sunMoonDiff > 345;
  const isFullMoon = Math.abs(sunMoonDiff - 180) < 15;
  
  // Check proximity to node
  const nodeProximity = Math.min(
    Math.abs(moonLong - nodeLong),
    Math.abs(moonLong - ((nodeLong + 180) % 360))
  );
  
  // Eclipse limit based on lunar latitude
  const eclipseLimit = 12; // degrees from node
  
  if (nodeProximity < eclipseLimit && Math.abs(moonLat) < 1.5) {
    if (isNewMoon) {
      return { possible: true, type: "solar", proximity: nodeProximity };
    } else if (isFullMoon) {
      return { possible: true, type: "lunar", proximity: nodeProximity };
    }
  }
  
  return { possible: false, type: null, proximity: nodeProximity };
}

/**
 * Calculate Sthityardha (half-duration) using Aryabhata's method
 * From Aryabhatiya, Gola chapter
 */
export function aryabhataSthityardha(
  moonLat: number,
  eclipseType: "solar" | "lunar"
): number {
  // Angular radii (in arc-minutes)
  const sunRadius = 16; // arc-minutes
  const moonRadius = 15; // arc-minutes
  const shadowRadius = eclipseType === "lunar" ? 41 : 0; // Earth's shadow
  
  const sumRadii = eclipseType === "solar" 
    ? sunRadius + moonRadius 
    : shadowRadius + moonRadius;
  
  const latInArcMin = Math.abs(moonLat) * 60;
  
  if (latInArcMin >= sumRadii) return 0;
  
  // Sthityardha formula from Aryabhatiya
  const sthityardha = Math.sqrt(sumRadii * sumRadii - latInArcMin * latInArcMin);
  
  // Convert to nadika (1 nadika = 24 minutes)
  return sthityardha / 15; // Simplified conversion
}

/**
 * Calculate Grasa (obscuration) using Aryabhata's method
 */
export function aryabhataGrasa(
  moonLat: number,
  eclipseType: "solar" | "lunar"
): number {
  const sunRadius = 16;
  const moonRadius = 15;
  const shadowRadius = eclipseType === "lunar" ? 41 : 0;
  
  const sumRadii = eclipseType === "solar" 
    ? sunRadius + moonRadius 
    : shadowRadius + moonRadius;
  
  const latInArcMin = Math.abs(moonLat) * 60;
  
  // Grasa = sum of radii - latitude
  const grasa = sumRadii - latInArcMin;
  
  // Normalize to 0-1 range (magnitude)
  const maxGrasa = eclipseType === "solar" ? moonRadius * 2 : shadowRadius * 2;
  return Math.max(0, Math.min(1, grasa / maxGrasa));
}

/**
 * Bhaskara II's improved eclipse calculation
 * From Siddhanta Shiromani (1150 CE)
 */
export function bhaskaraMoonLongitude(julianDay: number): number {
  // Bhaskara's refined parameters
  const meanMotion = 13.17639; // slightly more accurate
  const anomalyMotion = 13.06500;
  
  const daysSinceEpoch = julianDay - 1721424.5;
  
  let longitude = (meanMotion * daysSinceEpoch) % 360;
  
  // Bhaskara's improved equation of center with second-order term
  const anomaly = (anomalyMotion * daysSinceEpoch) % 360;
  const anomalyRad = (anomaly * Math.PI) / 180;
  const equation = 5.02 * Math.sin(anomalyRad) + 0.21 * Math.sin(2 * anomalyRad);
  
  longitude = (longitude + equation + 360) % 360;
  return longitude;
}

/**
 * Bhaskara's Vimardardha calculation (half-duration of totality)
 */
export function bhaskaraVimardardha(
  moonLat: number,
  eclipseType: "solar" | "lunar"
): number {
  const moonRadius = 15;
  const shadowRadius = eclipseType === "lunar" ? 41 : 16;
  
  const diffRadii = Math.abs(shadowRadius - moonRadius);
  const latInArcMin = Math.abs(moonLat) * 60;
  
  if (latInArcMin >= diffRadii) return 0;
  
  const vimardardha = Math.sqrt(diffRadii * diffRadii - latInArcMin * latInArcMin);
  return vimardardha / 15;
}

/**
 * Modern eclipse calculation for comparison
 * Simplified Meeus algorithm
 */
export function modernEclipseCalculation(julianDay: number): {
  sunLong: number;
  moonLong: number;
  moonLat: number;
  nodeLong: number;
} {
  const T = (julianDay - 2451545.0) / 36525;
  
  // Mean elements
  const sunMeanLong = (280.4664567 + 360007.6982779 * T) % 360;
  const moonMeanLong = (218.3164477 + 481267.88123421 * T) % 360;
  const moonMeanAnomaly = (134.9633964 + 477198.8675055 * T) % 360;
  const sunMeanAnomaly = (357.5291092 + 35999.0502909 * T) % 360;
  const moonArgLat = (93.272095 + 483202.0175233 * T) % 360;
  const moonNode = (125.0445479 - 1934.1362891 * T) % 360;
  
  // Simplified corrections
  const moonAnomalyRad = (moonMeanAnomaly * Math.PI) / 180;
  const sunAnomalyRad = (sunMeanAnomaly * Math.PI) / 180;
  const argLatRad = (moonArgLat * Math.PI) / 180;
  
  const moonLong = moonMeanLong + 
    6.289 * Math.sin(moonAnomalyRad) +
    1.274 * Math.sin(2 * argLatRad - moonAnomalyRad);
  
  const sunLong = sunMeanLong + 
    1.915 * Math.sin(sunAnomalyRad) +
    0.020 * Math.sin(2 * sunAnomalyRad);
  
  const moonLat = 5.128 * Math.sin(argLatRad);
  
  return {
    sunLong: ((sunLong % 360) + 360) % 360,
    moonLong: ((moonLong % 360) + 360) % 360,
    moonLat,
    nodeLong: ((moonNode % 360) + 360) % 360,
  };
}

/**
 * Find eclipses in a date range
 */
export function findEclipses(
  startDate: Date,
  endDate: Date,
  algorithm: "aryabhata" | "bhaskara" | "modern" | "all"
): EclipseData[] {
  const eclipses: EclipseData[] = [];
  const msPerDay = 86400000;
  
  let currentDate = new Date(startDate);
  
  while (currentDate <= endDate) {
    const jd = dateToJD(currentDate);
    
    // Calculate positions
    const modern = modernEclipseCalculation(jd);
    
    // Check for eclipse possibility
    const sunMoonDiff = Math.abs(modern.moonLong - modern.sunLong);
    const isNewMoon = sunMoonDiff < 12 || sunMoonDiff > 348;
    const isFullMoon = Math.abs(sunMoonDiff - 180) < 12;
    
    if (isNewMoon || isFullMoon) {
      const nodeProximity = Math.min(
        Math.abs(modern.moonLong - modern.nodeLong),
        Math.abs(modern.moonLong - ((modern.nodeLong + 180) % 360))
      );
      
      if (nodeProximity < 18) {
        const eclipseType = isNewMoon ? "solar" : "lunar";
        
        if (algorithm === "aryabhata" || algorithm === "all") {
          const moonLat = aryabhataMoonLatitude(modern.moonLong, modern.nodeLong);
          const sthityardha = aryabhataSthityardha(moonLat, eclipseType);
          const grasa = aryabhataGrasa(moonLat, eclipseType);
          
          if (grasa > 0) {
            eclipses.push({
              date: new Date(currentDate),
              type: eclipseType,
              algorithm: "aryabhata",
              magnitude: grasa,
              duration: sthityardha * 48, // Convert nadika to minutes
              sthityardha,
              grasa,
              visibility: getVisibilityRegions(currentDate, eclipseType),
            });
          }
        }
        
        if (algorithm === "bhaskara" || algorithm === "all") {
          const moonLat = aryabhataMoonLatitude(modern.moonLong, modern.nodeLong);
          const sthityardha = aryabhataSthityardha(moonLat, eclipseType);
          const vimardardha = bhaskaraVimardardha(moonLat, eclipseType);
          const grasa = aryabhataGrasa(moonLat, eclipseType);
          
          if (grasa > 0) {
            eclipses.push({
              date: new Date(currentDate),
              type: eclipseType,
              algorithm: "bhaskara",
              magnitude: grasa,
              duration: sthityardha * 48,
              sthityardha,
              vimardardha,
              grasa,
              visibility: getVisibilityRegions(currentDate, eclipseType),
            });
          }
        }
        
        if (algorithm === "modern" || algorithm === "all") {
          const moonLat = modern.moonLat;
          const magnitude = 1 - Math.abs(moonLat) / 1.5;
          
          if (magnitude > 0) {
            eclipses.push({
              date: new Date(currentDate),
              type: eclipseType,
              algorithm: "modern",
              magnitude: Math.max(0, magnitude),
              duration: Math.max(0, (1 - Math.abs(moonLat) / 1.5) * 200),
              visibility: getVisibilityRegions(currentDate, eclipseType),
            });
          }
        }
      }
    }
    
    currentDate = new Date(currentDate.getTime() + msPerDay);
  }
  
  // Remove duplicates and sort
  const uniqueEclipses = eclipses.filter((eclipse, index, self) => {
    const dateStr = eclipse.date.toDateString();
    return index === self.findIndex(e => 
      e.date.toDateString() === dateStr && 
      e.type === eclipse.type && 
      e.algorithm === eclipse.algorithm
    );
  });
  
  return uniqueEclipses.sort((a, b) => a.date.getTime() - b.date.getTime());
}

/**
 * Get visibility regions for an eclipse
 */
function getVisibilityRegions(date: Date, type: "solar" | "lunar"): string[] {
  // Simplified visibility based on time of day
  const hour = date.getUTCHours();
  
  if (type === "lunar") {
    // Lunar eclipses visible from night side
    if (hour >= 12 && hour < 24) {
      return ["India", "Asia", "Europe", "Africa"];
    } else {
      return ["Americas", "Pacific"];
    }
  } else {
    // Solar eclipses have narrow paths
    return ["Partial visibility in Asia"];
  }
}

/**
 * Convert Date to Julian Day
 */
function dateToJD(date: Date): number {
  const year = date.getUTCFullYear();
  const month = date.getUTCMonth() + 1;
  const day = date.getUTCDate() + 
              date.getUTCHours() / 24 + 
              date.getUTCMinutes() / 1440;
  
  let y = year;
  let m = month;
  
  if (m <= 2) {
    y -= 1;
    m += 12;
  }
  
  const a = Math.floor(y / 100);
  const b = 2 - a + Math.floor(a / 4);
  
  return Math.floor(365.25 * (y + 4716)) + 
         Math.floor(30.6001 * (m + 1)) + 
         day + b - 1524.5;
}

/**
 * Compare eclipse predictions between algorithms
 */
export function compareEclipsePredictions(
  date: Date
): { aryabhata: EclipseData | null; bhaskara: EclipseData | null; modern: EclipseData | null } {
  const startDate = new Date(date);
  startDate.setDate(startDate.getDate() - 1);
  const endDate = new Date(date);
  endDate.setDate(endDate.getDate() + 1);
  
  const allEclipses = findEclipses(startDate, endDate, "all");
  
  return {
    aryabhata: allEclipses.find(e => e.algorithm === "aryabhata") || null,
    bhaskara: allEclipses.find(e => e.algorithm === "bhaskara") || null,
    modern: allEclipses.find(e => e.algorithm === "modern") || null,
  };
}
