/**
 * Planetary position calculations based on ancient Indian astronomical methods
 * Implements Surya Siddhanta, Aryabhatiya, and Bhaskara's methods
 */

export interface PlanetPosition {
  longitude: number; // degrees
  latitude: number; // degrees
  distance: number; // AU or yojana
  retrograde: boolean;
  nakshatra: number; // 0-26
  rashi: number; // 0-11 (zodiac sign)
}

export interface PlanetData {
  id: string;
  name: string;
  sanskrit: string;
  symbol: string;
  color: string;
  meanMotion: number; // degrees per day
  orbitalPeriod: number; // days
  eccentricity: number;
  aphelionLongitude: number; // degrees
}

// Planet definitions with Surya Siddhanta parameters
export const PLANETS: PlanetData[] = [
  {
    id: "sun",
    name: "Sun",
    sanskrit: "सूर्य",
    symbol: "☉",
    color: "#FFD700",
    meanMotion: 0.9856,
    orbitalPeriod: 365.25,
    eccentricity: 0.0167,
    aphelionLongitude: 77,
  },
  {
    id: "moon",
    name: "Moon",
    sanskrit: "चन्द्र",
    symbol: "☽",
    color: "#C0C0C0",
    meanMotion: 13.1764,
    orbitalPeriod: 27.32,
    eccentricity: 0.0549,
    aphelionLongitude: 0,
  },
  {
    id: "mercury",
    name: "Mercury",
    sanskrit: "बुध",
    symbol: "☿",
    color: "#B5B5B5",
    meanMotion: 4.0923,
    orbitalPeriod: 87.97,
    eccentricity: 0.2056,
    aphelionLongitude: 77,
  },
  {
    id: "venus",
    name: "Venus",
    sanskrit: "शुक्र",
    symbol: "♀",
    color: "#FFC649",
    meanMotion: 1.6021,
    orbitalPeriod: 224.7,
    eccentricity: 0.0068,
    aphelionLongitude: 131,
  },
  {
    id: "mars",
    name: "Mars",
    sanskrit: "मंगल",
    symbol: "♂",
    color: "#FF6B6B",
    meanMotion: 0.5240,
    orbitalPeriod: 686.98,
    eccentricity: 0.0934,
    aphelionLongitude: 336,
  },
  {
    id: "jupiter",
    name: "Jupiter",
    sanskrit: "बृहस्पति",
    symbol: "♃",
    color: "#D4A574",
    meanMotion: 0.0831,
    orbitalPeriod: 4332.59,
    eccentricity: 0.0489,
    aphelionLongitude: 14,
  },
  {
    id: "saturn",
    name: "Saturn",
    sanskrit: "शनि",
    symbol: "♄",
    color: "#C9B896",
    meanMotion: 0.0335,
    orbitalPeriod: 10759.22,
    eccentricity: 0.0565,
    aphelionLongitude: 93,
  },
  {
    id: "rahu",
    name: "Rahu",
    sanskrit: "राहु",
    symbol: "☊",
    color: "#4169E1",
    meanMotion: -0.0529,
    orbitalPeriod: 6793.5,
    eccentricity: 0,
    aphelionLongitude: 0,
  },
  {
    id: "ketu",
    name: "Ketu",
    sanskrit: "केतु",
    symbol: "☋",
    color: "#8B4513",
    meanMotion: -0.0529,
    orbitalPeriod: 6793.5,
    eccentricity: 0,
    aphelionLongitude: 180,
  },
];

// Rashi (Zodiac) names
export const RASHIS = [
  { sanskrit: "मेष", english: "Aries", symbol: "♈" },
  { sanskrit: "वृषभ", english: "Taurus", symbol: "♉" },
  { sanskrit: "मिथुन", english: "Gemini", symbol: "♊" },
  { sanskrit: "कर्क", english: "Cancer", symbol: "♋" },
  { sanskrit: "सिंह", english: "Leo", symbol: "♌" },
  { sanskrit: "कन्या", english: "Virgo", symbol: "♍" },
  { sanskrit: "तुला", english: "Libra", symbol: "♎" },
  { sanskrit: "वृश्चिक", english: "Scorpio", symbol: "♏" },
  { sanskrit: "धनु", english: "Sagittarius", symbol: "♐" },
  { sanskrit: "मकर", english: "Capricorn", symbol: "♑" },
  { sanskrit: "कुम्भ", english: "Aquarius", symbol: "♒" },
  { sanskrit: "मीन", english: "Pisces", symbol: "♓" },
];

/**
 * Calculate planetary position using Surya Siddhanta method
 * Based on the ancient Sanskrit astronomical treatise
 */
export function suryaSiddhantaPosition(
  planet: PlanetData,
  julianDay: number
): PlanetPosition {
  // Epoch: Kali Yuga beginning (3102 BCE Feb 18)
  const kaliEpoch = 588465.5;
  const daysSinceEpoch = julianDay - kaliEpoch;
  
  // Mean longitude
  let meanLongitude = (planet.meanMotion * daysSinceEpoch) % 360;
  meanLongitude = ((meanLongitude % 360) + 360) % 360;
  
  // Mean anomaly
  const meanAnomaly = (meanLongitude - planet.aphelionLongitude + 360) % 360;
  const anomalyRad = (meanAnomaly * Math.PI) / 180;
  
  // Equation of center (Manda correction)
  const e = planet.eccentricity;
  const equationOfCenter = 
    (2 * e - e * e * e / 4) * Math.sin(anomalyRad) +
    (5 * e * e / 4) * Math.sin(2 * anomalyRad) +
    (13 * e * e * e / 12) * Math.sin(3 * anomalyRad);
  
  const trueLongitude = ((meanLongitude + equationOfCenter * (180 / Math.PI)) % 360 + 360) % 360;
  
  // Calculate nakshatra (27 divisions of ecliptic)
  const nakshatra = Math.floor(trueLongitude / (360 / 27));
  
  // Calculate rashi (12 zodiac signs)
  const rashi = Math.floor(trueLongitude / 30);
  
  // Simplified latitude (0 for most planets in basic calculation)
  const latitude = planet.id === "moon" ? 5 * Math.sin(anomalyRad) : 0;
  
  // Distance in yojana (ancient Indian unit, ~13 km)
  const distance = 1 - e * Math.cos(anomalyRad);
  
  // Check for retrograde motion (simplified)
  const retrograde = planet.id !== "sun" && planet.id !== "moon" && 
    Math.sin(anomalyRad) < 0 && e > 0.05;
  
  return {
    longitude: trueLongitude,
    latitude,
    distance,
    retrograde,
    nakshatra,
    rashi,
  };
}

/**
 * Calculate planetary position using Aryabhata's method
 * From Aryabhatiya (499 CE)
 */
export function aryabhataPosition(
  planet: PlanetData,
  julianDay: number
): PlanetPosition {
  // Aryabhata's epoch: 499 CE March 21 sunrise at Ujjain
  const aryabhataEpoch = 1903396.5;
  const daysSinceEpoch = julianDay - aryabhataEpoch;
  
  // Aryabhata's refined mean motion values
  const motionCorrection = 1.0001; // Slight correction factor
  let meanLongitude = (planet.meanMotion * motionCorrection * daysSinceEpoch) % 360;
  meanLongitude = ((meanLongitude % 360) + 360) % 360;
  
  // Aryabhata's equation of center
  const meanAnomaly = (meanLongitude - planet.aphelionLongitude + 360) % 360;
  const anomalyRad = (meanAnomaly * Math.PI) / 180;
  
  // Aryabhata used a slightly different formula
  const maxEquation = planet.eccentricity * 2 * (180 / Math.PI);
  const equationOfCenter = maxEquation * Math.sin(anomalyRad);
  
  const trueLongitude = ((meanLongitude + equationOfCenter) % 360 + 360) % 360;
  
  const nakshatra = Math.floor(trueLongitude / (360 / 27));
  const rashi = Math.floor(trueLongitude / 30);
  
  const latitude = planet.id === "moon" ? 4.5 * Math.sin(anomalyRad) : 0;
  const distance = 1 - planet.eccentricity * Math.cos(anomalyRad);
  const retrograde = planet.id !== "sun" && planet.id !== "moon" && 
    Math.sin(anomalyRad) < 0 && planet.eccentricity > 0.05;
  
  return {
    longitude: trueLongitude,
    latitude,
    distance,
    retrograde,
    nakshatra,
    rashi,
  };
}

/**
 * Calculate planetary position using Bhaskara II's method
 * From Siddhanta Shiromani (1150 CE)
 */
export function bhaskaraPosition(
  planet: PlanetData,
  julianDay: number
): PlanetPosition {
  // Bhaskara's epoch
  const bhaskaraEpoch = 2121701.5;
  const daysSinceEpoch = julianDay - bhaskaraEpoch;
  
  // Bhaskara's more accurate mean motion
  let meanLongitude = (planet.meanMotion * daysSinceEpoch) % 360;
  meanLongitude = ((meanLongitude % 360) + 360) % 360;
  
  const meanAnomaly = (meanLongitude - planet.aphelionLongitude + 360) % 360;
  const anomalyRad = (meanAnomaly * Math.PI) / 180;
  
  // Bhaskara's improved equation with second-order terms
  const e = planet.eccentricity;
  const equationOfCenter = 
    (2 * e) * Math.sin(anomalyRad) * (180 / Math.PI) +
    (1.25 * e * e) * Math.sin(2 * anomalyRad) * (180 / Math.PI);
  
  const trueLongitude = ((meanLongitude + equationOfCenter) % 360 + 360) % 360;
  
  const nakshatra = Math.floor(trueLongitude / (360 / 27));
  const rashi = Math.floor(trueLongitude / 30);
  
  // Bhaskara's latitude calculation
  const latitude = planet.id === "moon" ? 5.1 * Math.sin(anomalyRad) : 0;
  const distance = 1 - e * Math.cos(anomalyRad);
  const retrograde = planet.id !== "sun" && planet.id !== "moon" && 
    Math.sin(anomalyRad) < 0 && e > 0.05;
  
  return {
    longitude: trueLongitude,
    latitude,
    distance,
    retrograde,
    nakshatra,
    rashi,
  };
}

/**
 * Calculate planetary position using modern ephemeris (simplified VSOP87)
 */
export function modernPosition(
  planet: PlanetData,
  julianDay: number
): PlanetPosition {
  const T = (julianDay - 2451545.0) / 36525; // Julian centuries from J2000
  
  let longitude: number;
  
  switch (planet.id) {
    case "sun":
      longitude = 280.4664567 + 360007.6982779 * T +
        0.03032028 * T * T;
      // Equation of center
      const M = 357.5291092 + 35999.0502909 * T;
      const Mrad = (M * Math.PI) / 180;
      longitude += 1.9146 * Math.sin(Mrad) + 0.02 * Math.sin(2 * Mrad);
      break;
      
    case "moon":
      const Lm = 218.3164477 + 481267.88123421 * T;
      const Dm = 297.8501921 + 445267.1114034 * T;
      const Mm = 134.9633964 + 477198.8675055 * T;
      const Fm = 93.272095 + 483202.0175233 * T;
      
      const DmRad = (Dm * Math.PI) / 180;
      const MmRad = (Mm * Math.PI) / 180;
      const FmRad = (Fm * Math.PI) / 180;
      
      longitude = Lm +
        6.289 * Math.sin(MmRad) +
        1.274 * Math.sin(2 * DmRad - MmRad) +
        0.658 * Math.sin(2 * DmRad);
      break;
      
    default:
      // Simplified calculation for other planets
      longitude = (planet.meanMotion * (julianDay - 2451545.0)) % 360;
      const anomaly = ((longitude - planet.aphelionLongitude + 360) % 360) * Math.PI / 180;
      longitude += planet.eccentricity * 2 * Math.sin(anomaly) * (180 / Math.PI);
  }
  
  longitude = ((longitude % 360) + 360) % 360;
  
  const nakshatra = Math.floor(longitude / (360 / 27));
  const rashi = Math.floor(longitude / 30);
  
  return {
    longitude,
    latitude: 0,
    distance: 1,
    retrograde: false,
    nakshatra,
    rashi,
  };
}

/**
 * Calculate all planetary positions for a given date
 */
export function calculateAllPlanets(
  date: Date,
  method: "surya" | "aryabhata" | "bhaskara" | "modern"
): Map<string, PlanetPosition> {
  const jd = dateToJD(date);
  const positions = new Map<string, PlanetPosition>();
  
  PLANETS.forEach(planet => {
    let position: PlanetPosition;
    
    switch (method) {
      case "surya":
        position = suryaSiddhantaPosition(planet, jd);
        break;
      case "aryabhata":
        position = aryabhataPosition(planet, jd);
        break;
      case "bhaskara":
        position = bhaskaraPosition(planet, jd);
        break;
      case "modern":
      default:
        position = modernPosition(planet, jd);
    }
    
    positions.set(planet.id, position);
  });
  
  return positions;
}

/**
 * Compare planetary positions across different methods
 */
export function comparePlanetaryPositions(
  date: Date,
  planetId: string
): {
  surya: PlanetPosition;
  aryabhata: PlanetPosition;
  bhaskara: PlanetPosition;
  modern: PlanetPosition;
  deviations: {
    surya: number;
    aryabhata: number;
    bhaskara: number;
  };
} {
  const jd = dateToJD(date);
  const planet = PLANETS.find(p => p.id === planetId)!;
  
  const surya = suryaSiddhantaPosition(planet, jd);
  const aryabhata = aryabhataPosition(planet, jd);
  const bhaskara = bhaskaraPosition(planet, jd);
  const modern = modernPosition(planet, jd);
  
  // Calculate deviations from modern
  const calcDeviation = (ancient: number, modern: number) => {
    let diff = Math.abs(ancient - modern);
    if (diff > 180) diff = 360 - diff;
    return diff;
  };
  
  return {
    surya,
    aryabhata,
    bhaskara,
    modern,
    deviations: {
      surya: calcDeviation(surya.longitude, modern.longitude),
      aryabhata: calcDeviation(aryabhata.longitude, modern.longitude),
      bhaskara: calcDeviation(bhaskara.longitude, modern.longitude),
    },
  };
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
 * Convert longitude to degrees, minutes, seconds format
 */
export function longitudeToDMS(longitude: number): string {
  const deg = Math.floor(longitude);
  const minFloat = (longitude - deg) * 60;
  const min = Math.floor(minFloat);
  const sec = Math.round((minFloat - min) * 60);
  return `${deg}° ${min}' ${sec}"`;
}

/**
 * Convert yojana to kilometers (approximate)
 */
export function yojanaToKm(yojana: number): number {
  // 1 yojana ≈ 13 km (varies by source)
  return yojana * 13;
}
