// pages/api/admin/upload-classes.js
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export default async function handler(req, res) {
  try {
    if (req.method !== "POST") {
      return res.status(405).json({ error: "Only POST allowed" });
    }

    const { classes } = req.body; // expect array of class objects

    if (!Array.isArray(classes)) {
      return res.status(400).json({ error: "classes must be an array" });
    }

    const results = [];
    for (const c of classes) {
      // basic validation & trimming
      const classCode = (c["Class Code"] || c.classCode || "").trim();
      const courseCode = (c["Course Code"] || c.courseCode || "").trim();
      const courseDesc = (c["Course Description"] || c.courseDesc || "").trim();
      const lecUnits = parseFloat(c["Lec Units"] ?? c.lecUnits ?? null) || null;
      const labUnits = parseFloat(c["Lab Units"] ?? c.labUnits ?? null) || null;
      const rleUnits = parseFloat(c["RLE Units"] ?? c.rleUnits ?? null) || null;
      const day = (c["Day"] || c.day || "").trim();
      const time = (c["Time"] || c.time || "").trim();
      const block = (c["Block"] || c.block || "").trim();
      const roomName = (c["Room"] || c.room || "").trim();
      const facultyName = (c["Faculty"] || c.faculty || "").trim();
      const facultyEmail = (c["Faculty eMail"] || c.facultyEmail || c.facultyEmail || "").trim();

      if (!classCode || !courseCode) {
        results.push({ classCode, status: "skipped", reason: "missing classCode or courseCode" });
        continue;
      }

      // upsert faculty
      let faculty = null;
      if (facultyEmail) {
        faculty = await prisma.faculty.upsert({
          where: { email: facultyEmail },
          update: { name: facultyName || undefined },
          create: { name: facultyName || facultyEmail, email: facultyEmail },
        });
      } else if (facultyName) {
        // fallback: try to find by name (non-unique)
        faculty = await prisma.faculty.findFirst({ where: { name: facultyName } });
        if (!faculty) {
          faculty = await prisma.faculty.create({ data: { name: facultyName, email: `${facultyName.replace(/\s+/g,"").toLowerCase()}@example.com` } });
        }
      }

      // upsert room
      let room = null;
      if (roomName) {
        room = await prisma.room.upsert({
          where: { name: roomName },
          update: {},
          create: { name: roomName },
        });
      }

      // create class record (avoid duplicate classCode + block)
      const existing = await prisma.class.findFirst({
        where: { classCode, block: block || undefined },
      });

      if (existing) {
        // update existing
        const updated = await prisma.class.update({
          where: { id: existing.id },
          data: {
            courseCode,
            courseDesc,
            lecUnits,
            labUnits,
            rleUnits,
            day,
            time,
            block,
            roomId: room?.id ?? null,
            facultyId: faculty?.id ?? null,
            facultyEmail: facultyEmail || faculty?.email || null,
          },
        });
        results.push({ classCode, status: "updated", id: updated.id });
      } else {
        const created = await prisma.class.create({
          data: {
            classCode,
            courseCode,
            courseDesc,
            lecUnits,
            labUnits,
            rleUnits,
            day,
            time,
            block,
            room: room ? { connect: { id: room.id } } : undefined,
            faculty: faculty ? { connect: { id: faculty.id } } : undefined,
            facultyEmail: facultyEmail || faculty?.email || null,
          },
        });
        results.push({ classCode, status: "created", id: created.id });
      }
    }

    return res.status(200).json({ ok: true, results });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Server error", detail: err.message });
  } finally {
    // Prisma will auto-handle connection in serverless, but it's okay to disconnect if you want.
    // await prisma.$disconnect();
  }
}
