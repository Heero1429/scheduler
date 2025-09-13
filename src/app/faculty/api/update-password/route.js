import { NextResponse } from "next/server";
import mysql from "mysql2/promise";
import bcrypt from "bcryptjs";

const pool = mysql.createPool({
  host: "localhost",
  user: "root",
  password: "",
  database: "scheduler_db",
});

export async function PUT(request) {
  try {
    const { id, oldPassword, newPassword } = await request.json();

    if (!id || !oldPassword || !newPassword) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const [rows] = await pool.query("SELECT * FROM faculty WHERE id = ?", [id]);
    if (rows.length === 0) return NextResponse.json({ error: "Faculty not found" }, { status: 404 });

    const faculty = rows[0];
    const isMatch = await bcrypt.compare(oldPassword, faculty.password);
    if (!isMatch) return NextResponse.json({ error: "Incorrect current password" }, { status: 401 });

    const hashedPassword = await bcrypt.hash(newPassword, 10);
    await pool.query("UPDATE faculty SET password = ? WHERE id = ?", [hashedPassword, id]);

    return NextResponse.json({ message: "✅ Password updated successfully!" });
  } catch (error) {
    console.error("Update password error:", error);
    return NextResponse.json({ error: "Failed to update password" }, { status: 500 });
  }
}
