"use client";
import { useState, useEffect } from "react";

export default function FacultyDashboard({ faculty, onLogout }) {
  const [classes, setClasses] = useState([]);
  const [filteredClasses, setFilteredClasses] = useState([]);
  const [search, setSearch] = useState("");
  const [showPasswordForm, setShowPasswordForm] = useState(false);
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);

  // Fetch classes assigned to this faculty
  const fetchClasses = async () => {
    try {
      const res = await fetch(`/faculty/api/classes?email=${encodeURIComponent(faculty.email)}`);
      const data = await res.json();
      if (res.ok) {
        setClasses(data);
        setFilteredClasses(data);
      } else {
        console.error("Failed to fetch classes:", data.error);
      }
    } catch (error) {
      console.error("Error fetching classes:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchClasses();
  }, []);

  // Real-time search/filter
  useEffect(() => {
    if (!search) {
      setFilteredClasses(classes);
      return;
    }
    const lower = search.toLowerCase();
    const filtered = classes.filter(
      (cls) =>
        cls.classCode.toLowerCase().includes(lower) ||
        cls.courseCode.toLowerCase().includes(lower) ||
        cls.courseDescription.toLowerCase().includes(lower) ||
        cls.day.toLowerCase().includes(lower) ||
        cls.time.toLowerCase().includes(lower) ||
        cls.block.toLowerCase().includes(lower) ||
        cls.room.toLowerCase().includes(lower)
    );
    setFilteredClasses(filtered);
  }, [search, classes]);

  const handlePasswordUpdate = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("/faculty/api/update-password", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: faculty.id, oldPassword, newPassword }),
      });
      const data = await res.json();
      if (res.ok) {
        setMessage(data.message);
        setOldPassword("");
        setNewPassword("");
        setShowPasswordForm(false);
      } else {
        setMessage("❌ " + data.error);
      }
    } catch (error) {
      console.error("Password update error:", error);
      setMessage("❌ Failed to update password");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Welcome, {faculty.name}</h1>
        <div className="space-x-2">
          <button
            className="bg-yellow-500 text-white px-3 py-1 rounded hover:bg-yellow-600"
            onClick={() => setShowPasswordForm(!showPasswordForm)}
          >
            {showPasswordForm ? "Cancel" : "Change Password"}
          </button>
          <button
            className="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700"
            onClick={onLogout}
          >
            Logout
          </button>
        </div>
      </div>

      {showPasswordForm && (
        <form
          onSubmit={handlePasswordUpdate}
          className="bg-white shadow-lg rounded-lg p-6 max-w-md mb-6"
        >
          <h2 className="text-xl font-bold mb-4">Update Password</h2>
          <div className="mb-3">
            <label>Current Password</label>
            <input
              type="password"
              value={oldPassword}
              onChange={(e) => setOldPassword(e.target.value)}
              className="w-full p-2 border rounded"
              required
            />
          </div>
          <div className="mb-3">
            <label>New Password</label>
            <input
              type="password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              className="w-full p-2 border rounded"
              required
            />
          </div>
          <button
            type="submit"
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
          >
            Update Password
          </button>
        </form>
      )}

      {message && <p className="mb-4 text-center">{message}</p>}

      {/* Search bar */}
      <div className="mb-4 max-w-md mx-auto">
        <input
          type="text"
          placeholder="Search classes..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full p-2 border rounded"
        />
      </div>

      {/* Classes Table */}
      <div className="bg-white shadow-lg rounded-lg p-6 overflow-x-auto">
        <h2 className="text-xl font-bold mb-4">My Classes</h2>
        {loading ? (
          <p className="text-center">Loading classes...</p>
        ) : (
          <table className="w-full border-collapse border border-gray-400 text-black text-sm">
            <thead>
              <tr className="bg-gray-200">
                <th className="border p-2">Class Code</th>
                <th className="border p-2">Course Code</th>
                <th className="border p-2">Description</th>
                <th className="border p-2">Day</th>
                <th className="border p-2">Time</th>
                <th className="border p-2">Block</th>
                <th className="border p-2">Room</th>
              </tr>
            </thead>
            <tbody>
              {filteredClasses.length > 0 ? (
                filteredClasses.map((cls) => (
                  <tr key={cls.id} className="text-center">
                    <td className="border p-2">{cls.classCode}</td>
                    <td className="border p-2">{cls.courseCode}</td>
                    <td className="border p-2">{cls.courseDescription}</td>
                    <td className="border p-2">{cls.day}</td>
                    <td className="border p-2">{cls.time}</td>
                    <td className="border p-2">{cls.block}</td>
                    <td className="border p-2">{cls.room}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="7" className="p-4 text-center">
                    No classes found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
