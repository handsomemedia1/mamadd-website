import { getWeek } from "@/lib/timetable";
import { NextRequest, NextResponse } from "next/server";

// GET /api/timetable?weekStart=2026-03-03  (public: only published days)
export async function GET(request: NextRequest) {
    return NextResponse.json(await getWeek(request.nextUrl.searchParams.get("weekStart")));
}
