import { NextResponse } from "next/server";
import mysql from "mysql2/promise";
import bcrypt from "bcryptjs"; // for password hashing, optional but recommended

// 🔹 Create a connection pool
const pool = mysql.createPool({
  host: "localhost",
  user: "root",        // your MySQL username
  password: "",        // your MySQL password
  database: "scheduler_db", // your database name
});

// 🔹 POST: Admin login
export async function POST(request) {
  try {
    const { email, password } = await request.json();

    if (!email || !password) {
      return NextResponse.json({ error: "Email and password are required" }, { status: 400 });
    }

    // Fetch admin by email
    const [rows] = await pool.query("SELECT * FROM admins WHERE email = ?", [email]);

    if (rows.length === 0) {
      return NextResponse.json({ error: "Invalid email or password" }, { status: 401 });
    }

    const admin = rows[0];

    // If you hashed the password:
    // const isValid = await bcrypt.compare(password, admin.password);
    // For plain text password (not recommended):
    const isValid = password === admin.password;

    if (!isValid) {
      return NextResponse.json({ error: "Invalid email or password" }, { status: 401 });
    }

    // ✅ Login successful
    // You can later generate a JWT or set a cookie for session management
    return NextResponse.json({
      message: "Login successful",
      admin: { id: admin.id, name: admin.name, email: admin.email },
    });
  } catch (error) {
    console.error("Login error:", error);
    return NextResponse.json({ error: "Failed to login" }, { status: 500 });
  }
}
