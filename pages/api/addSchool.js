// pages/api/addSchool.js
import { getConnection } from "@/lib/db";

export default async function handler(req, res) {
  if (req.method === "POST") {
    try {
      const { name, address, city, state, contact, email_id, image } = req.body;

      const conn = await getConnection();
      await conn.execute(
        "INSERT INTO schools (name, address, city, state, contact, email_id, image) VALUES (?, ?, ?, ?, ?, ?, ?)",
        [name, address, city, state, contact, email_id, image]
      );

      res.status(200).json({ message: "School added successfully" });
    } catch (err) {
      console.error("DB Error:", err);
      res.status(500).json({ error: "Database error" });
    }
  } else {
    res.setHeader("Allow", ["POST"]);
    res.status(405).end(`Method ${req.method} Not Allowed`);
  }
}
