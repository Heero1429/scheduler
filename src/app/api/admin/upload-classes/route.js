import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";
import Papa from "papaparse";

const prisma = new PrismaClient();

export async function POST(req) {
  try {
    const formData = await req.formData();
    const file = formData.get("file");

    if (!file) {
      return NextResponse.json({ error: "No file uploaded" }, { status: 400 });
    }

    const text = await file.text();
    const { data } = Papa.parse(text, { header: true });

    // Loop through each row in CSV
    for (const row of data) {
      if (!row["Class Code"] || !row["Course Code"]) {
        continue; // skip invalid rows
      }

      // Ensure faculty exists (or create)
      let faculty = null;
      if (row.Faculty && row["Faculty eMail"]) {
        faculty = await prisma.faculty.upsert({
          where: { email: row["Faculty eMail"] },
          update: { name: row.Faculty },
          create: {
            name: row.Faculty,
            email: row["Faculty eMail"],
          },
        });
      }

      // Ensure room exists (or create)
      let room = null;
      if (row.Room) {
        room = await prisma.room.upsert({
          where: { name: row.Room },
          update: {},
          create: {
            name: row.Room,
          },
        });
      }

      // Insert class
      await prisma.class.create({
        data: {
          classCode: row["Class Code"],
          courseCode: row["Course Code"],
          courseDesc: row["Course Description"] ?? "",
          lecUnits: row["Lec Units"] ? parseFloat(row["Lec Units"]) : null,
          labUnits: row["Lab Units"] ? parseFloat(row["Lab Units"]) : null,
          rleUnits: row["RLE Units"] ? parseFloat(row["RLE Units"]) : null,
          day: row.Day ?? null,
          time: row.Time ?? null,
          block: row.Block ?? null,
          facultyId: faculty?.id ?? null,
          facultyEmail: row["Faculty eMail"] ?? null,
          roomId: room?.id ?? null,
        },
      });
    }

    return NextResponse.json({ message: "✅ Classes uploaded successfully" });
  } catch (error) {
    console.error("Upload error:", error);
    return NextResponse.json({ error: "Failed to process file" }, { status: 500 });
  }
}
