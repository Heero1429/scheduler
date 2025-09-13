"use client";
import { useState } from "react";
import FacultyLogin from "./login/page";
import FacultyDashboard from "./dashboard/page";

export default function Page() {
  const [faculty, setFaculty] = useState(null);

  const handleLogout = () => {
    setFaculty(null);
  };

  return faculty ? (
    <FacultyDashboard faculty={faculty} onLogout={handleLogout} />
  ) : (
    <FacultyLogin onLogin={setFaculty} />
  );
}
