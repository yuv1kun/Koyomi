import { NextRequest, NextResponse } from "next/server";
import { STAR_CATALOG, NAKSHATRA_DATA, calculateLST, equatorialToHorizontal } from "@/lib/star-data";

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const latitude = parseFloat(searchParams.get("lat") || "28.6139");
  const longitude = parseFloat(searchParams.get("lon") || "77.209");
  const dateStr = searchParams.get("date");
  const minMagnitude = parseFloat(searchParams.get("minMag") || "6");
  const nakshatra = searchParams.get("nakshatra");

  const date = dateStr ? new Date(dateStr) : new Date();

  if (isNaN(date.getTime())) {
    return NextResponse.json(
      { error: "Invalid date format" },
      { status: 400 }
    );
  }

  // Calculate Local Sidereal Time
  const lst = calculateLST(date, longitude);

  // Filter and transform stars
  let stars = STAR_CATALOG.filter((star) => star.magnitude <= minMagnitude);

  // Filter by nakshatra if specified
  if (nakshatra) {
    const nakshatraIndex = NAKSHATRA_DATA.findIndex(
      (n) => n.english.toLowerCase() === nakshatra.toLowerCase()
    );
    if (nakshatraIndex >= 0) {
      stars = stars.filter((star) => star.nakshatraIndex === nakshatraIndex);
    }
  }

  // Calculate horizontal coordinates for each star
  const starsWithPosition = stars.map((star) => {
    const { altitude, azimuth } = equatorialToHorizontal(
      star.ra,
      star.dec,
      latitude,
      lst
    );

    return {
      id: star.id,
      name: star.name,
      sanskrit: star.sanskrit,
      constellation: star.constellation,
      coordinates: {
        ra: star.ra,
        dec: star.dec,
        altitude,
        azimuth,
      },
      magnitude: star.magnitude,
      spectralType: star.spectralType,
      nakshatra: star.nakshatra
        ? {
            name: star.nakshatra,
            index: star.nakshatraIndex,
            data: NAKSHATRA_DATA[star.nakshatraIndex!],
          }
        : null,
      visible: altitude > 0,
    };
  });

  // Sort by magnitude (brightest first)
  starsWithPosition.sort((a, b) => a.magnitude - b.magnitude);

  return NextResponse.json({
    success: true,
    observer: {
      latitude,
      longitude,
      date: date.toISOString(),
      localSiderealTime: lst,
    },
    count: starsWithPosition.length,
    visibleCount: starsWithPosition.filter((s) => s.visible).length,
    stars: starsWithPosition,
  });
}

// Get nakshatra data
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { type } = body;

    if (type === "nakshatras") {
      return NextResponse.json({
        success: true,
        count: NAKSHATRA_DATA.length,
        nakshatras: NAKSHATRA_DATA.map((n, idx) => ({
          arrayIndex: idx,
          ...n,
          stars: STAR_CATALOG.filter((s) => s.nakshatraIndex === idx).map(
            (s) => ({
              id: s.id,
              name: s.name,
              sanskrit: s.sanskrit,
              magnitude: s.magnitude,
            })
          ),
        })),
      });
    }

    if (type === "catalog") {
      return NextResponse.json({
        success: true,
        count: STAR_CATALOG.length,
        stars: STAR_CATALOG,
      });
    }

    return NextResponse.json(
      { error: "Invalid type. Use 'nakshatras' or 'catalog'" },
      { status: 400 }
    );
  } catch (error) {
    console.error("Star data error:", error);
    return NextResponse.json(
      { error: "Failed to fetch star data" },
      { status: 500 }
    );
  }
}
