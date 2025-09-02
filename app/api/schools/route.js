// app/api/schools/route.js
import { NextResponse } from "next/server";
import { getConnection } from "@/lib/db";

export async function GET() {
  try {
    const conn = await getConnection();
    const [rows] = await conn.execute("SELECT * FROM schools");

    // Ensure it always returns an array
    const safeRows = Array.isArray(rows) ? rows : [];

    return NextResponse.json(safeRows, { status: 200 });
  } catch (err) {
    console.error("DB Fetch Error:", err);
    return NextResponse.json({ error: "Database error" }, { status: 500 });
  }
}
