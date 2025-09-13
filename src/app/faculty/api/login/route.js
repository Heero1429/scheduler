// src/app/faculty/api/login/route.js
import { NextResponse } from "next/server";
import mysql from "mysql2/promise";
import bcrypt from "bcryptjs";

// 🔹 Create MySQL connection pool
const pool = mysql.createPool({
  host: "localhost",
  user: "root",
  password: "",
  database: "scheduler_db",
});

export async function POST(request) {
  try {
    const { email, password } = await request.json();

    if (!email || !password) {
      return NextResponse.json(
        { error: "Email and password required" },
        { status: 400 }
      );
    }

    // Fetch faculty by email
    const [rows] = await pool.query("SELECT * FROM faculty WHERE email = ?", [
      email,
    ]);

    if (rows.length === 0) {
      return NextResponse.json(
        { error: "Faculty not found" },
        { status: 404 }
      );
    }

    const faculty = rows[0];

    // Compare hashed password
    const isMatch = await bcrypt.compare(password, faculty.password);
    if (!isMatch) {
      return NextResponse.json(
        { error: "Incorrect password" },
        { status: 401 }
      );
    }

    // Success: return faculty info without password
    return NextResponse.json({
      id: faculty.id,
      name: faculty.name,
      email: faculty.email,
    });
  } catch (error) {
    console.error("Login error:", error);
    return NextResponse.json(
      { error: "Login failed" },
      { status: 500 }
    );
  }
}
