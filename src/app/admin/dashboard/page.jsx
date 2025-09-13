"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

export default function AdminDashboard() {
  const router = useRouter();

  // Protect the dashboard
  useEffect(() => {
    const admin = localStorage.getItem("admin");
    if (!admin) {
      router.push("/admin/login");
    }
  }, []);

  // Logout function
  const handleLogout = () => {
    localStorage.removeItem("admin");
    router.push("/admin/login");
  };

  // Form state
  const [id, setId] = useState(null);
  const [classCode, setClassCode] = useState("");
  const [courseCode, setCourseCode] = useState("");
  const [courseDescription, setCourseDescription] = useState("");
  const [lecUnits, setLecUnits] = useState("");
  const [labUnits, setLabUnits] = useState("");
  const [rleUnits, setRleUnits] = useState("");
  const [day, setDay] = useState("");
  const [time, setTime] = useState("");
  const [block, setBlock] = useState("");
  const [room, setRoom] = useState("");
  const [faculty, setFaculty] = useState("");
  const [facultyEmail, setFacultyEmail] = useState("");
  const [message, setMessage] = useState("");

  const [classes, setClasses] = useState([]);

  // Fetch classes
  const fetchClasses = async () => {
    try {
      const res = await fetch("/admin/api/upload-classes");
      const data = await res.json();
      if (res.ok) setClasses(data);
    } catch (error) {
      console.error("Error fetching classes:", error);
    }
  };

  useEffect(() => {
    fetchClasses();
  }, []);

  // Handle form submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      classCode,
      courseCode,
      courseDescription,
      lecUnits: parseInt(lecUnits) || 0,
      labUnits: parseInt(labUnits) || 0,
      rleUnits: parseInt(rleUnits) || 0,
      day,
      time,
      block,
      room,
      faculty,
      facultyEmail,
    };

    let res, data;

    if (id) {
      payload.id = id;
      res = await fetch("/admin/api/upload-classes", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      data = await res.json();
      if (res.ok) setMessage("✅ Class updated successfully!");
      setId(null);
    } else {
      res = await fetch("/admin/api/upload-classes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      data = await res.json();
      if (res.ok) setMessage("✅ Class uploaded successfully!");
    }

    if (!res.ok) setMessage("❌ Error: " + data.error);

    // Reset form
    setClassCode("");
    setCourseCode("");
    setCourseDescription("");
    setLecUnits("");
    setLabUnits("");
    setRleUnits("");
    setDay("");
    setTime("");
    setBlock("");
    setRoom("");
    setFaculty("");
    setFacultyEmail("");

    fetchClasses();
  };

  // Handle edit click
  const handleEdit = (cls) => {
    setId(cls.id);
    setClassCode(cls.classCode);
    setCourseCode(cls.courseCode);
    setCourseDescription(cls.courseDescription);
    setLecUnits(cls.lecUnits);
    setLabUnits(cls.labUnits);
    setRleUnits(cls.rleUnits);
    setDay(cls.day);
    setTime(cls.time);
    setBlock(cls.block);
    setRoom(cls.room);
    setFaculty(cls.faculty);
    setFacultyEmail(cls.facultyEmail);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Handle delete click
  const handleDelete = async (id) => {
    if (!confirm("Are you sure you want to delete this class?")) return;

    try {
      const res = await fetch(`/admin/api/upload-classes?id=${id}`, {
        method: "DELETE",
      });
      const data = await res.json();
      if (res.ok) {
        setMessage("✅ Class deleted successfully!");
        fetchClasses();
      } else {
        setMessage("❌ Error: " + data.error);
      }
    } catch (error) {
      console.error("Delete error:", error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      {/* Logout button */}
      <div className="flex justify-end mb-4">
        <button
          onClick={handleLogout}
          className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
        >
          Logout
        </button>
      </div>

      {/* Upload/Edit Form */}
      <div className="bg-white shadow-lg rounded-lg p-8 max-w-2xl mx-auto mb-10">
        <h1 className="text-2xl font-bold mb-6 text-center text-black">
          {id ? "Edit Class" : "Admin – Upload Class"}
        </h1>
        <form onSubmit={handleSubmit} className="space-y-4 text-black grid grid-cols-2 gap-4">
          {/* Form fields (same as before) */}
          <div>
            <label className="block font-medium">Class Code</label>
            <input
              type="text"
              value={classCode}
              onChange={(e) => setClassCode(e.target.value)}
              className="w-full p-2 border rounded text-black"
              required
            />
          </div>
          <div>
            <label className="block font-medium">Course Code</label>
            <input
              type="text"
              value={courseCode}
              onChange={(e) => setCourseCode(e.target.value)}
              className="w-full p-2 border rounded text-black"
              required
            />
          </div>
          <div className="col-span-2">
            <label className="block font-medium">Course Description</label>
            <input
              type="text"
              value={courseDescription}
              onChange={(e) => setCourseDescription(e.target.value)}
              className="w-full p-2 border rounded text-black"
              required
            />
          </div>
          <div>
            <label className="block font-medium">Lec Units</label>
            <input
              type="number"
              value={lecUnits}
              onChange={(e) => setLecUnits(e.target.value)}
              className="w-full p-2 border rounded text-black"
            />
          </div>
          <div>
            <label className="block font-medium">Lab Units</label>
            <input
              type="number"
              value={labUnits}
              onChange={(e) => setLabUnits(e.target.value)}
              className="w-full p-2 border rounded text-black"
            />
          </div>
          <div>
            <label className="block font-medium">RLE Units</label>
            <input
              type="number"
              value={rleUnits}
              onChange={(e) => setRleUnits(e.target.value)}
              className="w-full p-2 border rounded text-black"
            />
          </div>
          <div>
            <label className="block font-medium">Day</label>
            <input
              type="text"
              value={day}
              onChange={(e) => setDay(e.target.value)}
              className="w-full p-2 border rounded text-black"
              placeholder="MWF"
            />
          </div>
          <div>
            <label className="block font-medium">Time</label>
            <input
              type="text"
              value={time}
              onChange={(e) => setTime(e.target.value)}
              className="w-full p-2 border rounded text-black"
              placeholder="9:00-10:30 AM"
            />
          </div>
          <div>
            <label className="block font-medium">Block</label>
            <input
              type="text"
              value={block}
              onChange={(e) => setBlock(e.target.value)}
              className="w-full p-2 border rounded text-black"
            />
          </div>
          <div>
            <label className="block font-medium">Room</label>
            <input
              type="text"
              value={room}
              onChange={(e) => setRoom(e.target.value)}
              className="w-full p-2 border rounded text-black"
            />
          </div>
          <div>
            <label className="block font-medium">Faculty</label>
            <input
              type="text"
              value={faculty}
              onChange={(e) => setFaculty(e.target.value)}
              className="w-full p-2 border rounded text-black"
            />
          </div>
          <div>
            <label className="block font-medium">Faculty Email</label>
            <input
              type="email"
              value={facultyEmail}
              onChange={(e) => setFacultyEmail(e.target.value)}
              className="w-full p-2 border rounded text-black"
            />
          </div>
          <div className="col-span-2">
            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
            >
              {id ? "Update Class" : "Upload Class"}
            </button>
          </div>
        </form>

        {message && (
          <p className="mt-4 text-center text-sm font-medium text-black">{message}</p>
        )}
      </div>

      {/* Table of uploaded classes */}
      <div className="bg-white shadow-lg rounded-lg p-6 max-w-6xl mx-auto text-black overflow-x-auto">
        <h2 className="text-xl font-bold mb-4">Uploaded Classes</h2>
        <table className="w-full border-collapse border border-gray-400 text-black text-sm">
          <thead>
            <tr className="bg-gray-200">
              <th className="border p-2">Class Code</th>
              <th className="border p-2">Course Code</th>
              <th className="border p-2">Description</th>
              <th className="border p-2">Lec</th>
              <th className="border p-2">Lab</th>
              <th className="border p-2">RLE</th>
              <th className="border p-2">Day</th>
              <th className="border p-2">Time</th>
              <th className="border p-2">Block</th>
              <th className="border p-2">Room</th>
              <th className="border p-2">Faculty</th>
              <th className="border p-2">Faculty Email</th>
              <th className="border p-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {classes.length > 0 ? (
              classes.map((cls) => (
                <tr key={cls.id} className="text-center">
                  <td className="border p-2">{cls.classCode}</td>
                  <td className="border p-2">{cls.courseCode}</td>
                  <td className="border p-2">{cls.courseDescription}</td>
                  <td className="border p-2">{cls.lecUnits}</td>
                  <td className="border p-2">{cls.labUnits}</td>
                  <td className="border p-2">{cls.rleUnits}</td>
                  <td className="border p-2">{cls.day}</td>
                  <td className="border p-2">{cls.time}</td>
                  <td className="border p-2">{cls.block}</td>
                  <td className="border p-2">{cls.room}</td>
                  <td className="border p-2">{cls.faculty}</td>
                  <td className="border p-2">{cls.facultyEmail}</td>
                  <td className="border p-2 space-x-2">
                    <button
                      onClick={() => handleEdit(cls)}
                      className="bg-yellow-500 text-white px-2 py-1 rounded hover:bg-yellow-600"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(cls.id)}
                      className="bg-red-600 text-white px-2 py-1 rounded hover:bg-red-700"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="13" className="p-4 text-center text-black">
                  No classes uploaded yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
