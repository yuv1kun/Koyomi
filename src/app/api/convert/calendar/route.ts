import { NextRequest, NextResponse } from "next/server";
import { NAKSHATRA_DATA } from "@/lib/star-data";

// Indian month names
const INDIAN_MONTHS = [
  { sanskrit: "चैत्र", english: "Chaitra" },
  { sanskrit: "वैशाख", english: "Vaishakha" },
  { sanskrit: "ज्येष्ठ", english: "Jyeshtha" },
  { sanskrit: "आषाढ़", english: "Ashadha" },
  { sanskrit: "श्रावण", english: "Shravana" },
  { sanskrit: "भाद्रपद", english: "Bhadrapada" },
  { sanskrit: "आश्विन", english: "Ashvina" },
  { sanskrit: "कार्तिक", english: "Kartika" },
  { sanskrit: "मार्गशीर्ष", english: "Margashirsha" },
  { sanskrit: "पौष", english: "Pausha" },
  { sanskrit: "माघ", english: "Magha" },
  { sanskrit: "फाल्गुन", english: "Phalguna" },
];

// Tithi names
const TITHIS = [
  "प्रतिपदा", "द्वितीया", "तृतीया", "चतुर्थी", "पञ्चमी",
  "षष्ठी", "सप्तमी", "अष्टमी", "नवमी", "दशमी",
  "एकादशी", "द्वादशी", "त्रयोदशी", "चतुर्दशी", "पूर्णिमा",
  "प्रतिपदा", "द्वितीया", "तृतीया", "चतुर्थी", "पञ्चमी",
  "षष्ठी", "सप्तमी", "अष्टमी", "नवमी", "दशमी",
  "एकादशी", "द्वादशी", "त्रयोदशी", "चतुर्दशी", "अमावस्या",
];

// Paksha (lunar fortnight)
const PAKSHA = {
  shukla: { sanskrit: "शुक्ल पक्ष", english: "Shukla Paksha (Waxing)" },
  krishna: { sanskrit: "कृष्ण पक्ष", english: "Krishna Paksha (Waning)" },
};

// Vara (weekday)
const VARA = [
  { sanskrit: "रविवार", english: "Sunday", deity: "Surya" },
  { sanskrit: "सोमवार", english: "Monday", deity: "Chandra" },
  { sanskrit: "मंगलवार", english: "Tuesday", deity: "Mangala" },
  { sanskrit: "बुधवार", english: "Wednesday", deity: "Budha" },
  { sanskrit: "गुरुवार", english: "Thursday", deity: "Brihaspati" },
  { sanskrit: "शुक्रवार", english: "Friday", deity: "Shukra" },
  { sanskrit: "शनिवार", english: "Saturday", deity: "Shani" },
];

/**
 * Calculate approximate Indian calendar date from Gregorian
 * This is a simplified calculation
 */
function gregorianToIndian(date: Date) {
  const year = date.getFullYear();
  const month = date.getMonth();
  const day = date.getDate();
  
  // Approximate Vikram Samvat year (starts ~57 BCE)
  // Actual calculation depends on lunar month
  const vikramYear = year + 57;
  
  // Approximate Shaka year (starts 78 CE)
  const shakaYear = year - 78;
  
  // Approximate Kali Yuga year (starts 3102 BCE)
  const kaliYear = year + 3102;
  
  // Simplified Indian month calculation
  // Indian months start around mid-Gregorian month
  let indianMonthIndex = month;
  if (day < 15) {
    indianMonthIndex = (month + 11) % 12;
  }
  
  // Calculate approximate tithi (simplified)
  // Based on lunar phase
  const jd = dateToJD(date);
  const moonPhase = getMoonPhase(jd);
  const tithiIndex = Math.floor(moonPhase * 30);
  const paksha = tithiIndex < 15 ? "shukla" : "krishna";
  
  // Get nakshatra (simplified)
  const nakshatraIndex = Math.floor((jd % 27.32) / 27.32 * 27);
  
  // Weekday
  const varaIndex = date.getDay();
  
  return {
    gregorian: {
      year,
      month: month + 1,
      day,
      formatted: date.toLocaleDateString("en-IN", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
      }),
    },
    indian: {
      vikramSamvat: vikramYear,
      shakaSamvat: shakaYear,
      kaliYuga: kaliYear,
      month: INDIAN_MONTHS[indianMonthIndex],
      tithi: {
        index: tithiIndex % 15,
        name: TITHIS[tithiIndex],
        paksha: PAKSHA[paksha],
      },
      nakshatra: NAKSHATRA_DATA[nakshatraIndex % 27],
      vara: VARA[varaIndex],
    },
    traditional: {
      ghati: dateToGhati(date),
      pala: dateToPala(date),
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
 * Get moon phase (0-1)
 */
function getMoonPhase(jd: number): number {
  const synodicMonth = 29.53059;
  const knownNewMoon = 2451550.1; // Known new moon JD
  const daysSinceNewMoon = (jd - knownNewMoon) % synodicMonth;
  return daysSinceNewMoon / synodicMonth;
}

/**
 * Convert time to Ghati (1 day = 60 ghati)
 */
function dateToGhati(date: Date): number {
  const hours = date.getHours() + date.getMinutes() / 60 + date.getSeconds() / 3600;
  return (hours / 24) * 60;
}

/**
 * Convert time to Pala (1 ghati = 60 pala)
 */
function dateToPala(date: Date): number {
  const ghati = dateToGhati(date);
  return (ghati % 1) * 60;
}

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const dateStr = searchParams.get("date");
  
  const date = dateStr ? new Date(dateStr) : new Date();
  
  if (isNaN(date.getTime())) {
    return NextResponse.json(
      { error: "Invalid date format" },
      { status: 400 }
    );
  }
  
  const result = gregorianToIndian(date);
  
  return NextResponse.json({
    success: true,
    ...result,
  });
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { date } = body;
    
    const targetDate = date ? new Date(date) : new Date();
    
    if (isNaN(targetDate.getTime())) {
      return NextResponse.json(
        { error: "Invalid date format" },
        { status: 400 }
      );
    }
    
    const result = gregorianToIndian(targetDate);
    
    return NextResponse.json({
      success: true,
      ...result,
    });
  } catch (error) {
    console.error("Calendar conversion error:", error);
    return NextResponse.json(
      { error: "Failed to convert calendar" },
      { status: 500 }
    );
  }
}
