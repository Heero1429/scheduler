// pages/api/admin/classes.js
import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

export default async function handler(req, res) {
  try {
    if (req.method === "GET") {
      const classes = await prisma.class.findMany({
        include: { faculty: true, room: true },
        orderBy: { createdAt: "desc" }
      });
      return res.status(200).json({ ok: true, classes });
    }
    res.status(405).json({ error: "Method not allowed" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error", detail: err.message });
  }
}
