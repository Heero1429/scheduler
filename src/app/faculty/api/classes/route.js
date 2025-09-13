import { NextResponse } from "next/server";
import mysql from "mysql2/promise";

const pool = mysql.createPool({
  host: "localhost",
  user: "root",
  password: "",
  database: "scheduler_db",
});

export async function GET(request) {
  try {
    // Get faculty email from query string
    const { searchParams } = new URL(request.url);
    const facultyEmail = searchParams.get("email");

    if (!facultyEmail) {
      return NextResponse.json({ error: "Faculty email required" }, { status: 400 });
    }

    // Fetch only classes assigned to this faculty
    const [rows] = await pool.query(
      "SELECT * FROM classes WHERE facultyEmail = ?",
      [facultyEmail]
    );

    return NextResponse.json(rows);
  } catch (error) {
    console.error("Fetch classes error:", error);
    return NextResponse.json({ error: "Failed to fetch classes" }, { status: 500 });
  }
}
