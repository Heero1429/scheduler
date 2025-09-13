// src/app/admin/api/upload-classes/route.js
import { NextResponse } from "next/server";
import mysql from "mysql2/promise";

// 🔹 Create a connection pool (better than opening/closing every request)
const pool = mysql.createPool({
  host: "localhost",        // change if needed
  user: "root",             // your MySQL username
  password: "",             // your MySQL password
  database: "scheduler_db", // your database name
});

// 🔹 GET: Fetch all classes
export async function GET() {
  try {
    const [rows] = await pool.query(
      "SELECT * FROM classes ORDER BY createdAt DESC"
    );
    return NextResponse.json(rows);
  } catch (error) {
    console.error("Error fetching classes:", error);
    return NextResponse.json(
      { error: "Failed to fetch classes" },
      { status: 500 }
    );
  }
}

// 🔹 POST: Upload new class
export async function POST(request) {
  try {
    const body = await request.json();
    const {
      classCode,
      courseCode,
      courseDescription,
      lecUnits,
      labUnits,
      rleUnits,
      day,
      time,
      block,
      room,
      faculty,
      facultyEmail,
    } = body;

    // Validate required fields
    if (
      !classCode ||
      !courseCode ||
      !courseDescription ||
      !day ||
      !time ||
      !block ||
      !room ||
      !faculty ||
      !facultyEmail
    ) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    const [result] = await pool.query(
      `INSERT INTO classes 
        (classCode, courseCode, courseDescription, lecUnits, labUnits, rleUnits, day, time, block, room, faculty, facultyEmail)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        classCode,
        courseCode,
        courseDescription,
        lecUnits || 0,
        labUnits || 0,
        rleUnits || 0,
        day,
        time,
        block,
        room,
        faculty,
        facultyEmail,
      ]
    );

    return NextResponse.json({
      id: result.insertId,
      classCode,
      courseCode,
      courseDescription,
      lecUnits,
      labUnits,
      rleUnits,
      day,
      time,
      block,
      room,
      faculty,
      facultyEmail,
    });
  } catch (error) {
    console.error("Error inserting class:", error);
    return NextResponse.json(
      { error: "Failed to insert class" },
      { status: 500 }
    );
  }
}

// 🔹 PUT: Update existing class
export async function PUT(request) {
  try {
    const body = await request.json();
    const {
      id,
      classCode,
      courseCode,
      courseDescription,
      lecUnits,
      labUnits,
      rleUnits,
      day,
      time,
      block,
      room,
      faculty,
      facultyEmail,
    } = body;

    if (!id) {
      return NextResponse.json(
        { error: "Class ID is required for update" },
        { status: 400 }
      );
    }

    await pool.query(
      `UPDATE classes SET 
        classCode=?, courseCode=?, courseDescription=?, lecUnits=?, labUnits=?, rleUnits=?, 
        day=?, time=?, block=?, room=?, faculty=?, facultyEmail=? 
       WHERE id=?`,
      [
        classCode,
        courseCode,
        courseDescription,
        lecUnits || 0,
        labUnits || 0,
        rleUnits || 0,
        day,
        time,
        block,
        room,
        faculty,
        facultyEmail,
        id,
      ]
    );

    return NextResponse.json({ message: "Class updated successfully" });
  } catch (error) {
    console.error("Error updating class:", error);
    return NextResponse.json(
      { error: "Failed to update class" },
      { status: 500 }
    );
  }
}

// 🔹 DELETE: Remove class
export async function DELETE(request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json(
        { error: "Class ID is required for deletion" },
        { status: 400 }
      );
    }

    await pool.query("DELETE FROM classes WHERE id = ?", [id]);

    return NextResponse.json({ message: "Class deleted successfully" });
  } catch (error) {
    console.error("Error deleting class:", error);
    return NextResponse.json(
      { error: "Failed to delete class" },
      { status: 500 }
    );
  }
}
