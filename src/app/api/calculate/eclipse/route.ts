import { NextRequest, NextResponse } from "next/server";
import { findEclipses } from "@/lib/eclipse-calculations";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { startDate, endDate, algorithm, eclipseType } = body;

    if (!startDate || !endDate) {
      return NextResponse.json(
        { error: "Start date and end date are required" },
        { status: 400 }
      );
    }

    const start = new Date(startDate);
    const end = new Date(endDate);

    if (isNaN(start.getTime()) || isNaN(end.getTime())) {
      return NextResponse.json(
        { error: "Invalid date format" },
        { status: 400 }
      );
    }

    const eclipses = findEclipses(start, end, algorithm || "all");
    
    // Filter by eclipse type if specified
    const filteredEclipses = eclipseType
      ? eclipses.filter((e) => e.type === eclipseType)
      : eclipses;

    return NextResponse.json({
      success: true,
      count: filteredEclipses.length,
      eclipses: filteredEclipses,
    });
  } catch (error) {
    console.error("Eclipse calculation error:", error);
    return NextResponse.json(
      { error: "Failed to calculate eclipses" },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const startDate = searchParams.get("startDate");
  const endDate = searchParams.get("endDate");
  const algorithm = searchParams.get("algorithm") || "all";
  const eclipseType = searchParams.get("type");

  if (!startDate || !endDate) {
    return NextResponse.json(
      { error: "Start date and end date are required" },
      { status: 400 }
    );
  }

  const start = new Date(startDate);
  const end = new Date(endDate);

  if (isNaN(start.getTime()) || isNaN(end.getTime())) {
    return NextResponse.json(
      { error: "Invalid date format" },
      { status: 400 }
    );
  }

  const eclipses = findEclipses(
    start,
    end,
    algorithm as "aryabhata" | "bhaskara" | "modern" | "all"
  );

  const filteredEclipses = eclipseType
    ? eclipses.filter((e) => e.type === eclipseType)
    : eclipses;

  return NextResponse.json({
    success: true,
    count: filteredEclipses.length,
    eclipses: filteredEclipses,
  });
}
