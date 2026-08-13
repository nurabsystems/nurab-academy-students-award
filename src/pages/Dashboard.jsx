import ProfileCard1 from "../components/ProfileCard1";
import students from "../data/students";
import { Link } from "react-router-dom";

function Dashboard() {
  return (
    <main className="dashboard">
      {/* Hero Section */}
      <section className="hero-section text-white text-center">
        <div className="container hero-content">
          <p className="text-uppercase fw-semibold mb-2">NURAB ACADEMY</p>

          <h1 className="display-5 fw-bold">Student Excellence</h1>

          <h2 className="h4 fw-normal mb-3">& Awards Dashboard</h2>

          <p className="lead mx-auto hero-text">
            Celebrating outstanding achievement, innovation and excellence
            across our technology programmes.
          </p>
        </div>
      </section>

      {/* Students Section */}
      <section className="students-section py-3">
        <div className="container">
          <div className="text-center mb-3">
            <h2 className="fw-bold mb-1">Our Outstanding Students</h2>

            <p className="text-muted mb-0">
              Meet the students leading the way in technology.
            </p>
          </div>

          <div className="row g-4">
            {students.map((student) => (
              <div className="col-12 col-md-6 col-lg-4" key={student.id}>
                <ProfileCard1
                  id={student.id}
                  name={student.name}
                  age={student.age}
                  picture={student.picture}
                  track={student.track}
                  award={student.award}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="text-center mb-3 py-3">
        <Link
          className="btn btn-outline-primary fw-bold bg-dark rounded-pill px-4"
          to="/students"
        >
          Students Brief Profile
        </Link>
      </div>
    </main>
  );
}

export default Dashboard;
