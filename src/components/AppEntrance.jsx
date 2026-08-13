import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "../components/Navbar.jsx";
import Footer from "../components/Footer.jsx";

import Dashboard from "../pages/Dashboard.jsx";
import StudentProfile from "../pages/StudentProfile.jsx";
import Students from "../pages/Students.jsx";

function AppEntrance({ onExit }) {
  return (
    <BrowserRouter basename="/nurab-academy-students-award">

      <Navbar onExit={onExit} />

      <Routes>

        <Route path="/" element={<Dashboard />} />

        <Route path="/students" element={<Students />} />

        <Route
          path="/students/:id"
          element={<StudentProfile />}
        />

      </Routes>

      <Footer />

    </BrowserRouter>
  );
}

export default AppEntrance;