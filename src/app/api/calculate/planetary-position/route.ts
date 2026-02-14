import { NextRequest, NextResponse } from "next/server";
import {
  calculateAllPlanets,
  comparePlanetaryPositions,
  PLANETS,
  RASHIS,
} from "@/lib/planetary-calculations";
import { NAKSHATRA_DATA } from "@/lib/star-data";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { date, method, planetId } = body;

    if (!date) {
      return NextResponse.json(
        { error: "Date is required" },
        { status: 400 }
      );
    }

    const targetDate = new Date(date);

    if (isNaN(targetDate.getTime())) {
      return NextResponse.json(
        { error: "Invalid date format" },
        { status: 400 }
      );
    }

    // If specific planet requested, return comparison
    if (planetId) {
      const planet = PLANETS.find((p) => p.id === planetId);
      if (!planet) {
        return NextResponse.json(
          { error: "Invalid planet ID" },
          { status: 400 }
        );
      }

      const comparison = comparePlanetaryPositions(targetDate, planetId);

      return NextResponse.json({
        success: true,
        planet: {
          id: planet.id,
          name: planet.name,
          sanskrit: planet.sanskrit,
          symbol: planet.symbol,
        },
        positions: {
          surya: {
            ...comparison.surya,
            rashi: RASHIS[comparison.surya.rashi],
            nakshatra: NAKSHATRA_DATA[comparison.surya.nakshatra],
          },
          aryabhata: {
            ...comparison.aryabhata,
            rashi: RASHIS[comparison.aryabhata.rashi],
            nakshatra: NAKSHATRA_DATA[comparison.aryabhata.nakshatra],
          },
          bhaskara: {
            ...comparison.bhaskara,
            rashi: RASHIS[comparison.bhaskara.rashi],
            nakshatra: NAKSHATRA_DATA[comparison.bhaskara.nakshatra],
          },
          modern: {
            ...comparison.modern,
            rashi: RASHIS[comparison.modern.rashi],
            nakshatra: NAKSHATRA_DATA[comparison.modern.nakshatra],
          },
        },
        deviations: comparison.deviations,
      });
    }

    // Return all planets for specified method
    const validMethod = method || "modern";
    const positions = calculateAllPlanets(
      targetDate,
      validMethod as "surya" | "aryabhata" | "bhaskara" | "modern"
    );

    const result: Record<string, unknown> = {};
    positions.forEach((pos, planetId) => {
      const planet = PLANETS.find((p) => p.id === planetId);
      if (planet) {
        result[planetId] = {
          planet: {
            id: planet.id,
            name: planet.name,
            sanskrit: planet.sanskrit,
            symbol: planet.symbol,
            color: planet.color,
          },
          position: {
            ...pos,
            rashi: RASHIS[pos.rashi],
            nakshatra: NAKSHATRA_DATA[pos.nakshatra],
          },
        };
      }
    });

    return NextResponse.json({
      success: true,
      date: targetDate.toISOString(),
      method: validMethod,
      planets: result,
    });
  } catch (error) {
    console.error("Planetary calculation error:", error);
    return NextResponse.json(
      { error: "Failed to calculate planetary positions" },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const date = searchParams.get("date") || new Date().toISOString();
  const method = searchParams.get("method") || "modern";
  const planetId = searchParams.get("planet");

  const targetDate = new Date(date);

  if (isNaN(targetDate.getTime())) {
    return NextResponse.json(
      { error: "Invalid date format" },
      { status: 400 }
    );
  }

  if (planetId) {
    const planet = PLANETS.find((p) => p.id === planetId);
    if (!planet) {
      return NextResponse.json(
        { error: "Invalid planet ID" },
        { status: 400 }
      );
    }

    const comparison = comparePlanetaryPositions(targetDate, planetId);

    return NextResponse.json({
      success: true,
      planet: {
        id: planet.id,
        name: planet.name,
        sanskrit: planet.sanskrit,
      },
      positions: comparison,
    });
  }

  const positions = calculateAllPlanets(
    targetDate,
    method as "surya" | "aryabhata" | "bhaskara" | "modern"
  );

  const result: Record<string, unknown> = {};
  positions.forEach((pos, id) => {
    const planet = PLANETS.find((p) => p.id === id);
    if (planet) {
      result[id] = {
        name: planet.name,
        sanskrit: planet.sanskrit,
        longitude: pos.longitude,
        rashi: RASHIS[pos.rashi].english,
        nakshatra: NAKSHATRA_DATA[pos.nakshatra].english,
        retrograde: pos.retrograde,
      };
    }
  });

  return NextResponse.json({
    success: true,
    date: targetDate.toISOString(),
    method,
    planets: result,
  });
}
