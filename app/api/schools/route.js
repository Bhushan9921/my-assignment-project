// app/api/schools/route.js
import { getConnection } from "@/lib/db";

export async function GET() {
  try {
    const conn = await getConnection();
    const [rows] = await conn.execute("SELECT * FROM schools");
    return Response.json(rows, { status: 200 });
  } catch (err) {
    console.error("DB Fetch Error:", err);
    return Response.json({ error: "Database error" }, { status: 500 });
  }
}
