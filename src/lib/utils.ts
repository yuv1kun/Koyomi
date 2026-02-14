import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Format a number with specified decimal places
 */
export function formatNumber(value: number, decimals: number = 2): string {
  return value.toFixed(decimals);
}

/**
 * Convert degrees to radians
 */
export function degreesToRadians(degrees: number): number {
  return degrees * (Math.PI / 180);
}

/**
 * Convert radians to degrees
 */
export function radiansToDegrees(radians: number): number {
  return radians * (180 / Math.PI);
}

/**
 * Format celestial coordinates (Right Ascension)
 */
export function formatRA(hours: number): string {
  const h = Math.floor(hours);
  const m = Math.floor((hours - h) * 60);
  const s = ((hours - h) * 60 - m) * 60;
  return `${h}h ${m}m ${s.toFixed(1)}s`;
}

/**
 * Format celestial coordinates (Declination)
 */
export function formatDec(degrees: number): string {
  const sign = degrees >= 0 ? "+" : "-";
  const absDeg = Math.abs(degrees);
  const d = Math.floor(absDeg);
  const m = Math.floor((absDeg - d) * 60);
  const s = ((absDeg - d) * 60 - m) * 60;
  return `${sign}${d}° ${m}' ${s.toFixed(1)}"`;
}

/**
 * Convert Julian Day to Date
 */
export function julianDayToDate(jd: number): Date {
  const z = Math.floor(jd + 0.5);
  const f = jd + 0.5 - z;
  let a = z;
  
  if (z >= 2299161) {
    const alpha = Math.floor((z - 1867216.25) / 36524.25);
    a = z + 1 + alpha - Math.floor(alpha / 4);
  }
  
  const b = a + 1524;
  const c = Math.floor((b - 122.1) / 365.25);
  const d = Math.floor(365.25 * c);
  const e = Math.floor((b - d) / 30.6001);
  
  const day = b - d - Math.floor(30.6001 * e) + f;
  const month = e < 14 ? e - 1 : e - 13;
  const year = month > 2 ? c - 4716 : c - 4715;
  
  return new Date(year, month - 1, day);
}

/**
 * Convert Date to Julian Day
 */
export function dateToJulianDay(date: Date): number {
  const year = date.getFullYear();
  const month = date.getMonth() + 1;
  const day = date.getDate() + date.getHours() / 24 + date.getMinutes() / 1440;
  
  let y = year;
  let m = month;
  
  if (m <= 2) {
    y -= 1;
    m += 12;
  }
  
  const a = Math.floor(y / 100);
  const b = 2 - a + Math.floor(a / 4);
  
  return Math.floor(365.25 * (y + 4716)) + Math.floor(30.6001 * (m + 1)) + day + b - 1524.5;
}

/**
 * Format time in traditional Indian Ghati/Pala
 * 1 day = 60 Ghati, 1 Ghati = 60 Pala
 */
export function formatGhati(date: Date): string {
  const hours = date.getHours() + date.getMinutes() / 60 + date.getSeconds() / 3600;
  const ghati = (hours / 24) * 60;
  const g = Math.floor(ghati);
  const pala = (ghati - g) * 60;
  return `${g} घटी ${Math.floor(pala)} पल`;
}

/**
 * Get current Tithi (lunar day)
 */
export function getTithi(sunLongitude: number, moonLongitude: number): number {
  let diff = moonLongitude - sunLongitude;
  if (diff < 0) diff += 360;
  return Math.floor(diff / 12) + 1;
}

/**
 * Tithi names in Sanskrit
 */
export const TITHI_NAMES = [
  "प्रतिपदा", "द्वितीया", "तृतीया", "चतुर्थी", "पञ्चमी",
  "षष्ठी", "सप्तमी", "अष्टमी", "नवमी", "दशमी",
  "एकादशी", "द्वादशी", "त्रयोदशी", "चतुर्दशी", "पूर्णिमा/अमावस्या"
];

/**
 * 27 Nakshatra names in Sanskrit and English
 */
export const NAKSHATRAS = [
  { sanskrit: "अश्विनी", english: "Ashwini", deity: "Ashwini Kumaras" },
  { sanskrit: "भरणी", english: "Bharani", deity: "Yama" },
  { sanskrit: "कृत्तिका", english: "Krittika", deity: "Agni" },
  { sanskrit: "रोहिणी", english: "Rohini", deity: "Brahma" },
  { sanskrit: "मृगशिरा", english: "Mrigashira", deity: "Soma" },
  { sanskrit: "आर्द्रा", english: "Ardra", deity: "Rudra" },
  { sanskrit: "पुनर्वसु", english: "Punarvasu", deity: "Aditi" },
  { sanskrit: "पुष्य", english: "Pushya", deity: "Brihaspati" },
  { sanskrit: "आश्लेषा", english: "Ashlesha", deity: "Sarpa" },
  { sanskrit: "मघा", english: "Magha", deity: "Pitris" },
  { sanskrit: "पूर्वा फाल्गुनी", english: "Purva Phalguni", deity: "Bhaga" },
  { sanskrit: "उत्तरा फाल्गुनी", english: "Uttara Phalguni", deity: "Aryaman" },
  { sanskrit: "हस्त", english: "Hasta", deity: "Savitar" },
  { sanskrit: "चित्रा", english: "Chitra", deity: "Tvashtar" },
  { sanskrit: "स्वाति", english: "Swati", deity: "Vayu" },
  { sanskrit: "विशाखा", english: "Vishakha", deity: "Indra-Agni" },
  { sanskrit: "अनुराधा", english: "Anuradha", deity: "Mitra" },
  { sanskrit: "ज्येष्ठा", english: "Jyeshtha", deity: "Indra" },
  { sanskrit: "मूल", english: "Mula", deity: "Nirriti" },
  { sanskrit: "पूर्वाषाढा", english: "Purva Ashadha", deity: "Apas" },
  { sanskrit: "उत्तराषाढा", english: "Uttara Ashadha", deity: "Vishvadevas" },
  { sanskrit: "श्रवण", english: "Shravana", deity: "Vishnu" },
  { sanskrit: "धनिष्ठा", english: "Dhanishta", deity: "Vasus" },
  { sanskrit: "शतभिषा", english: "Shatabhisha", deity: "Varuna" },
  { sanskrit: "पूर्वा भाद्रपदा", english: "Purva Bhadrapada", deity: "Aja Ekapada" },
  { sanskrit: "उत्तरा भाद्रपदा", english: "Uttara Bhadrapada", deity: "Ahir Budhnya" },
  { sanskrit: "रेवती", english: "Revati", deity: "Pushan" },
];

/**
 * Get Nakshatra from Moon longitude
 */
export function getNakshatra(moonLongitude: number): typeof NAKSHATRAS[0] {
  const index = Math.floor(moonLongitude / (360 / 27));
  return NAKSHATRAS[index];
}

/**
 * Planet data
 */
export const PLANETS = [
  { id: "sun", name: "Sun", sanskrit: "सूर्य", symbol: "☉", color: "#FFD700" },
  { id: "moon", name: "Moon", sanskrit: "चन्द्र", symbol: "☽", color: "#C0C0C0" },
  { id: "mercury", name: "Mercury", sanskrit: "बुध", symbol: "☿", color: "#B5B5B5" },
  { id: "venus", name: "Venus", sanskrit: "शुक्र", symbol: "♀", color: "#FFC649" },
  { id: "mars", name: "Mars", sanskrit: "मंगल", symbol: "♂", color: "#FF6B6B" },
  { id: "jupiter", name: "Jupiter", sanskrit: "बृहस्पति", symbol: "♃", color: "#D4A574" },
  { id: "saturn", name: "Saturn", sanskrit: "शनि", symbol: "♄", color: "#C9B896" },
  { id: "rahu", name: "Rahu", sanskrit: "राहु", symbol: "☊", color: "#4169E1" },
  { id: "ketu", name: "Ketu", sanskrit: "केतु", symbol: "☋", color: "#8B4513" },
];
