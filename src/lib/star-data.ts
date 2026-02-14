/**
 * Star catalog data for the Koyomi star chart
 * Contains major stars visible from India with their coordinates and nakshatra associations
 */

export interface Star {
  id: string;
  name: string;
  sanskrit: string;
  constellation: string;
  ra: number; // Right Ascension in hours
  dec: number; // Declination in degrees
  magnitude: number;
  spectralType: string;
  nakshatra?: string;
  nakshatraIndex?: number;
}

export interface Nakshatra {
  index: number;
  sanskrit: string;
  english: string;
  deity: string;
  startDegree: number;
  endDegree: number;
  rulingPlanet: string;
  symbol: string;
  primaryStar: string;
}

// 27 Nakshatras with their details
export const NAKSHATRA_DATA: Nakshatra[] = [
  { index: 0, sanskrit: "अश्विनी", english: "Ashwini", deity: "Ashwini Kumaras", startDegree: 0, endDegree: 13.333, rulingPlanet: "Ketu", symbol: "Horse head", primaryStar: "β Arietis" },
  { index: 1, sanskrit: "भरणी", english: "Bharani", deity: "Yama", startDegree: 13.333, endDegree: 26.667, rulingPlanet: "Venus", symbol: "Yoni", primaryStar: "35 Arietis" },
  { index: 2, sanskrit: "कृत्तिका", english: "Krittika", deity: "Agni", startDegree: 26.667, endDegree: 40, rulingPlanet: "Sun", symbol: "Razor/Flame", primaryStar: "Alcyone" },
  { index: 3, sanskrit: "रोहिणी", english: "Rohini", deity: "Brahma", startDegree: 40, endDegree: 53.333, rulingPlanet: "Moon", symbol: "Chariot", primaryStar: "Aldebaran" },
  { index: 4, sanskrit: "मृगशिरा", english: "Mrigashira", deity: "Soma", startDegree: 53.333, endDegree: 66.667, rulingPlanet: "Mars", symbol: "Deer head", primaryStar: "λ Orionis" },
  { index: 5, sanskrit: "आर्द्रा", english: "Ardra", deity: "Rudra", startDegree: 66.667, endDegree: 80, rulingPlanet: "Rahu", symbol: "Teardrop", primaryStar: "Betelgeuse" },
  { index: 6, sanskrit: "पुनर्वसु", english: "Punarvasu", deity: "Aditi", startDegree: 80, endDegree: 93.333, rulingPlanet: "Jupiter", symbol: "Bow", primaryStar: "Pollux" },
  { index: 7, sanskrit: "पुष्य", english: "Pushya", deity: "Brihaspati", startDegree: 93.333, endDegree: 106.667, rulingPlanet: "Saturn", symbol: "Flower", primaryStar: "δ Cancri" },
  { index: 8, sanskrit: "आश्लेषा", english: "Ashlesha", deity: "Sarpa", startDegree: 106.667, endDegree: 120, rulingPlanet: "Mercury", symbol: "Serpent", primaryStar: "ε Hydrae" },
  { index: 9, sanskrit: "मघा", english: "Magha", deity: "Pitris", startDegree: 120, endDegree: 133.333, rulingPlanet: "Ketu", symbol: "Throne", primaryStar: "Regulus" },
  { index: 10, sanskrit: "पूर्वा फाल्गुनी", english: "Purva Phalguni", deity: "Bhaga", startDegree: 133.333, endDegree: 146.667, rulingPlanet: "Venus", symbol: "Hammock", primaryStar: "δ Leonis" },
  { index: 11, sanskrit: "उत्तरा फाल्गुनी", english: "Uttara Phalguni", deity: "Aryaman", startDegree: 146.667, endDegree: 160, rulingPlanet: "Sun", symbol: "Bed", primaryStar: "Denebola" },
  { index: 12, sanskrit: "हस्त", english: "Hasta", deity: "Savitar", startDegree: 160, endDegree: 173.333, rulingPlanet: "Moon", symbol: "Hand", primaryStar: "δ Corvi" },
  { index: 13, sanskrit: "चित्रा", english: "Chitra", deity: "Tvashtar", startDegree: 173.333, endDegree: 186.667, rulingPlanet: "Mars", symbol: "Pearl", primaryStar: "Spica" },
  { index: 14, sanskrit: "स्वाति", english: "Swati", deity: "Vayu", startDegree: 186.667, endDegree: 200, rulingPlanet: "Rahu", symbol: "Coral", primaryStar: "Arcturus" },
  { index: 15, sanskrit: "विशाखा", english: "Vishakha", deity: "Indra-Agni", startDegree: 200, endDegree: 213.333, rulingPlanet: "Jupiter", symbol: "Archway", primaryStar: "α Librae" },
  { index: 16, sanskrit: "अनुराधा", english: "Anuradha", deity: "Mitra", startDegree: 213.333, endDegree: 226.667, rulingPlanet: "Saturn", symbol: "Lotus", primaryStar: "δ Scorpii" },
  { index: 17, sanskrit: "ज्येष्ठा", english: "Jyeshtha", deity: "Indra", startDegree: 226.667, endDegree: 240, rulingPlanet: "Mercury", symbol: "Earring", primaryStar: "Antares" },
  { index: 18, sanskrit: "मूल", english: "Mula", deity: "Nirriti", startDegree: 240, endDegree: 253.333, rulingPlanet: "Ketu", symbol: "Root", primaryStar: "λ Scorpii" },
  { index: 19, sanskrit: "पूर्वाषाढा", english: "Purva Ashadha", deity: "Apas", startDegree: 253.333, endDegree: 266.667, rulingPlanet: "Venus", symbol: "Fan", primaryStar: "δ Sagittarii" },
  { index: 20, sanskrit: "उत्तराषाढा", english: "Uttara Ashadha", deity: "Vishvadevas", startDegree: 266.667, endDegree: 280, rulingPlanet: "Sun", symbol: "Tusk", primaryStar: "σ Sagittarii" },
  { index: 21, sanskrit: "श्रवण", english: "Shravana", deity: "Vishnu", startDegree: 280, endDegree: 293.333, rulingPlanet: "Moon", symbol: "Ear", primaryStar: "Altair" },
  { index: 22, sanskrit: "धनिष्ठा", english: "Dhanishta", deity: "Vasus", startDegree: 293.333, endDegree: 306.667, rulingPlanet: "Mars", symbol: "Drum", primaryStar: "β Delphini" },
  { index: 23, sanskrit: "शतभिषा", english: "Shatabhisha", deity: "Varuna", startDegree: 306.667, endDegree: 320, rulingPlanet: "Rahu", symbol: "Circle", primaryStar: "λ Aquarii" },
  { index: 24, sanskrit: "पूर्वा भाद्रपदा", english: "Purva Bhadrapada", deity: "Aja Ekapada", startDegree: 320, endDegree: 333.333, rulingPlanet: "Jupiter", symbol: "Sword", primaryStar: "α Pegasi" },
  { index: 25, sanskrit: "उत्तरा भाद्रपदा", english: "Uttara Bhadrapada", deity: "Ahir Budhnya", startDegree: 333.333, endDegree: 346.667, rulingPlanet: "Saturn", symbol: "Twins", primaryStar: "γ Pegasi" },
  { index: 26, sanskrit: "रेवती", english: "Revati", deity: "Pushan", startDegree: 346.667, endDegree: 360, rulingPlanet: "Mercury", symbol: "Fish", primaryStar: "ζ Piscium" },
];

// Major stars visible from India
export const STAR_CATALOG: Star[] = [
  // Aries
  { id: "hamal", name: "Hamal", sanskrit: "मेषाधिप", constellation: "Aries", ra: 2.12, dec: 23.46, magnitude: 2.0, spectralType: "K2III", nakshatra: "Ashwini", nakshatraIndex: 0 },
  { id: "sheratan", name: "Sheratan", sanskrit: "शेरतन", constellation: "Aries", ra: 1.91, dec: 20.81, magnitude: 2.64, spectralType: "A5V", nakshatra: "Ashwini", nakshatraIndex: 0 },
  
  // Taurus
  { id: "aldebaran", name: "Aldebaran", sanskrit: "रोहिणी", constellation: "Taurus", ra: 4.60, dec: 16.51, magnitude: 0.85, spectralType: "K5III", nakshatra: "Rohini", nakshatraIndex: 3 },
  { id: "alcyone", name: "Alcyone", sanskrit: "कृत्तिका", constellation: "Taurus", ra: 3.79, dec: 24.11, magnitude: 2.87, spectralType: "B7IIIe", nakshatra: "Krittika", nakshatraIndex: 2 },
  
  // Orion
  { id: "betelgeuse", name: "Betelgeuse", sanskrit: "आर्द्रा", constellation: "Orion", ra: 5.92, dec: 7.41, magnitude: 0.42, spectralType: "M1Ia", nakshatra: "Ardra", nakshatraIndex: 5 },
  { id: "rigel", name: "Rigel", sanskrit: "राजन्य", constellation: "Orion", ra: 5.24, dec: -8.20, magnitude: 0.12, spectralType: "B8Ia", nakshatra: "Mrigashira", nakshatraIndex: 4 },
  { id: "bellatrix", name: "Bellatrix", sanskrit: "बेलात्रिक्स", constellation: "Orion", ra: 5.42, dec: 6.35, magnitude: 1.64, spectralType: "B2III", nakshatra: "Mrigashira", nakshatraIndex: 4 },
  
  // Gemini
  { id: "pollux", name: "Pollux", sanskrit: "पुनर्वसु", constellation: "Gemini", ra: 7.76, dec: 28.03, magnitude: 1.14, spectralType: "K0III", nakshatra: "Punarvasu", nakshatraIndex: 6 },
  { id: "castor", name: "Castor", sanskrit: "कास्टर", constellation: "Gemini", ra: 7.58, dec: 31.89, magnitude: 1.58, spectralType: "A1V", nakshatra: "Punarvasu", nakshatraIndex: 6 },
  
  // Cancer
  { id: "acubens", name: "Acubens", sanskrit: "पुष्य", constellation: "Cancer", ra: 8.97, dec: 11.86, magnitude: 4.25, spectralType: "A5m", nakshatra: "Pushya", nakshatraIndex: 7 },
  
  // Leo
  { id: "regulus", name: "Regulus", sanskrit: "मघा", constellation: "Leo", ra: 10.14, dec: 11.97, magnitude: 1.35, spectralType: "B7V", nakshatra: "Magha", nakshatraIndex: 9 },
  { id: "denebola", name: "Denebola", sanskrit: "उत्तरा फाल्गुनी", constellation: "Leo", ra: 11.82, dec: 14.57, magnitude: 2.14, spectralType: "A3V", nakshatra: "Uttara Phalguni", nakshatraIndex: 11 },
  
  // Virgo
  { id: "spica", name: "Spica", sanskrit: "चित्रा", constellation: "Virgo", ra: 13.42, dec: -11.16, magnitude: 0.97, spectralType: "B1V", nakshatra: "Chitra", nakshatraIndex: 13 },
  
  // Boötes
  { id: "arcturus", name: "Arcturus", sanskrit: "स्वाति", constellation: "Boötes", ra: 14.26, dec: 19.18, magnitude: -0.05, spectralType: "K1.5III", nakshatra: "Swati", nakshatraIndex: 14 },
  
  // Libra
  { id: "zubenelgenubi", name: "Zubenelgenubi", sanskrit: "विशाखा", constellation: "Libra", ra: 14.85, dec: -16.04, magnitude: 2.75, spectralType: "A3IV", nakshatra: "Vishakha", nakshatraIndex: 15 },
  
  // Scorpius
  { id: "antares", name: "Antares", sanskrit: "ज्येष्ठा", constellation: "Scorpius", ra: 16.49, dec: -26.43, magnitude: 0.96, spectralType: "M1Ib", nakshatra: "Jyeshtha", nakshatraIndex: 17 },
  { id: "shaula", name: "Shaula", sanskrit: "मूल", constellation: "Scorpius", ra: 17.56, dec: -37.10, magnitude: 1.63, spectralType: "B2IV", nakshatra: "Mula", nakshatraIndex: 18 },
  
  // Sagittarius
  { id: "kausBottom", name: "Kaus Australis", sanskrit: "पूर्वाषाढा", constellation: "Sagittarius", ra: 18.40, dec: -34.38, magnitude: 1.85, spectralType: "B9.5III", nakshatra: "Purva Ashadha", nakshatraIndex: 19 },
  { id: "nunki", name: "Nunki", sanskrit: "उत्तराषाढा", constellation: "Sagittarius", ra: 18.92, dec: -26.30, magnitude: 2.02, spectralType: "B2.5V", nakshatra: "Uttara Ashadha", nakshatraIndex: 20 },
  
  // Aquila
  { id: "altair", name: "Altair", sanskrit: "श्रवण", constellation: "Aquila", ra: 19.85, dec: 8.87, magnitude: 0.77, spectralType: "A7V", nakshatra: "Shravana", nakshatraIndex: 21 },
  
  // Delphinus
  { id: "sualocin", name: "Sualocin", sanskrit: "धनिष्ठा", constellation: "Delphinus", ra: 20.66, dec: 15.91, magnitude: 3.77, spectralType: "B9V", nakshatra: "Dhanishta", nakshatraIndex: 22 },
  
  // Aquarius
  { id: "sadalsuud", name: "Sadalsuud", sanskrit: "शतभिषा", constellation: "Aquarius", ra: 21.53, dec: -5.57, magnitude: 2.91, spectralType: "G0Ib", nakshatra: "Shatabhisha", nakshatraIndex: 23 },
  
  // Pegasus
  { id: "markab", name: "Markab", sanskrit: "पूर्वा भाद्रपदा", constellation: "Pegasus", ra: 23.08, dec: 15.21, magnitude: 2.49, spectralType: "B9III", nakshatra: "Purva Bhadrapada", nakshatraIndex: 24 },
  { id: "scheat", name: "Scheat", sanskrit: "उत्तरा भाद्रपदा", constellation: "Pegasus", ra: 23.06, dec: 28.08, magnitude: 2.42, spectralType: "M2III", nakshatra: "Uttara Bhadrapada", nakshatraIndex: 25 },
  
  // Pisces
  { id: "alrescha", name: "Alrescha", sanskrit: "रेवती", constellation: "Pisces", ra: 2.03, dec: 2.76, magnitude: 3.82, spectralType: "A0p", nakshatra: "Revati", nakshatraIndex: 26 },
  
  // Additional bright stars
  { id: "sirius", name: "Sirius", sanskrit: "व्याध", constellation: "Canis Major", ra: 6.75, dec: -16.72, magnitude: -1.46, spectralType: "A1V" },
  { id: "canopus", name: "Canopus", sanskrit: "अगस्त्य", constellation: "Carina", ra: 6.40, dec: -52.70, magnitude: -0.74, spectralType: "A9II" },
  { id: "vega", name: "Vega", sanskrit: "अभिजित", constellation: "Lyra", ra: 18.62, dec: 38.78, magnitude: 0.03, spectralType: "A0V" },
  { id: "capella", name: "Capella", sanskrit: "ब्रह्महृदय", constellation: "Auriga", ra: 5.28, dec: 46.00, magnitude: 0.08, spectralType: "G5III" },
  { id: "procyon", name: "Procyon", sanskrit: "प्रोच्यन", constellation: "Canis Minor", ra: 7.66, dec: 5.22, magnitude: 0.34, spectralType: "F5IV" },
  { id: "fomalhaut", name: "Fomalhaut", sanskrit: "फोमलहौत", constellation: "Piscis Austrinus", ra: 22.96, dec: -29.62, magnitude: 1.16, spectralType: "A3V" },
  
  // Ursa Major
  { id: "dubhe", name: "Dubhe", sanskrit: "क्रतु", constellation: "Ursa Major", ra: 11.06, dec: 61.75, magnitude: 1.79, spectralType: "K0III" },
  { id: "merak", name: "Merak", sanskrit: "पुलह", constellation: "Ursa Major", ra: 11.03, dec: 56.38, magnitude: 2.37, spectralType: "A1V" },
  { id: "phecda", name: "Phecda", sanskrit: "पुलस्त्य", constellation: "Ursa Major", ra: 11.90, dec: 53.69, magnitude: 2.44, spectralType: "A0V" },
  { id: "megrez", name: "Megrez", sanskrit: "अत्रि", constellation: "Ursa Major", ra: 12.26, dec: 57.03, magnitude: 3.31, spectralType: "A3V" },
  { id: "alioth", name: "Alioth", sanskrit: "अंगिरस", constellation: "Ursa Major", ra: 12.90, dec: 55.96, magnitude: 1.77, spectralType: "A0p" },
  { id: "mizar", name: "Mizar", sanskrit: "वसिष्ठ", constellation: "Ursa Major", ra: 13.40, dec: 54.93, magnitude: 2.27, spectralType: "A2V" },
  { id: "alkaid", name: "Alkaid", sanskrit: "मरीचि", constellation: "Ursa Major", ra: 13.79, dec: 49.31, magnitude: 1.86, spectralType: "B3V" },
  
  // Polaris
  { id: "polaris", name: "Polaris", sanskrit: "ध्रुव", constellation: "Ursa Minor", ra: 2.53, dec: 89.26, magnitude: 2.02, spectralType: "F7Ib" },
];

/**
 * Get nakshatra for a given ecliptic longitude
 */
export function getNakshatraForLongitude(longitude: number): Nakshatra {
  const normalizedLong = ((longitude % 360) + 360) % 360;
  const index = Math.floor(normalizedLong / (360 / 27));
  return NAKSHATRA_DATA[index];
}

/**
 * Convert equatorial coordinates (RA/Dec) to horizontal coordinates (Alt/Az)
 */
export function equatorialToHorizontal(
  ra: number, // hours
  dec: number, // degrees
  latitude: number, // observer latitude in degrees
  lst: number // local sidereal time in hours
): { altitude: number; azimuth: number } {
  const raRad = (ra * 15 * Math.PI) / 180;
  const decRad = (dec * Math.PI) / 180;
  const latRad = (latitude * Math.PI) / 180;
  const lstRad = (lst * 15 * Math.PI) / 180;
  
  const ha = lstRad - raRad; // hour angle
  
  const sinAlt = Math.sin(decRad) * Math.sin(latRad) + 
                 Math.cos(decRad) * Math.cos(latRad) * Math.cos(ha);
  const altitude = Math.asin(sinAlt) * (180 / Math.PI);
  
  const cosAz = (Math.sin(decRad) - Math.sin(latRad) * sinAlt) / 
                (Math.cos(latRad) * Math.cos(Math.asin(sinAlt)));
  let azimuth = Math.acos(Math.max(-1, Math.min(1, cosAz))) * (180 / Math.PI);
  
  if (Math.sin(ha) > 0) {
    azimuth = 360 - azimuth;
  }
  
  return { altitude, azimuth };
}

/**
 * Calculate Local Sidereal Time
 */
export function calculateLST(date: Date, longitude: number): number {
  const jd = dateToJD(date);
  const t = (jd - 2451545.0) / 36525;
  
  let gmst = 280.46061837 + 360.98564736629 * (jd - 2451545.0) +
             0.000387933 * t * t - t * t * t / 38710000;
  
  gmst = ((gmst % 360) + 360) % 360;
  let lst = gmst + longitude;
  lst = ((lst % 360) + 360) % 360;
  
  return lst / 15; // convert to hours
}

/**
 * Convert Date to Julian Day
 */
export function dateToJD(date: Date): number {
  const year = date.getUTCFullYear();
  const month = date.getUTCMonth() + 1;
  const day = date.getUTCDate() + 
              date.getUTCHours() / 24 + 
              date.getUTCMinutes() / 1440 + 
              date.getUTCSeconds() / 86400;
  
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
