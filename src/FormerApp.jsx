import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Dashboard from "./pages/Dashboard";
import StudentProfile from "./pages/StudentProfile";
import Students from "./pages/Students";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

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

export default App;
