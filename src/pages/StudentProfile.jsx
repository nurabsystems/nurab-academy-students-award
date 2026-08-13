import { Link, useParams } from "react-router-dom";
import students from "../data/students";

function StudentProfile() {
  const { id } = useParams();

  const student = students.find(
    (student) => student.id === Number(id)
  );

  if (!student) {
    return (
      <main className="student-profile-page py-5">
        <div className="container text-center">
          <h2 className="fw-bold">Student Not Found</h2>

          <p className="text-muted">
            We couldn't find a student with that profile ID.
          </p>

          <Link
            to="/students"
            className="btn btn-primary rounded-pill px-4"
          >
            ← Back to Students
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="student-profile-page py-5">

      <div className="container">

        <div className="profile-detail-card">

          <div className="text-center">

            <p className="text-uppercase text-primary fw-semibold mb-2">
              NURAB ACADEMY
            </p>

            <img
              src={student.picture}
              alt={student.name}
              className="profile-detail-image"
            />

            <h1 className="fw-bold mt-4 mb-1">
              {student.name}
            </h1>

            <p className="text-muted mb-3">
              Age: {student.age}
            </p>

            <span className="badge rounded-pill bg-primary px-3 py-2">
              {student.track}
            </span>

            <div className="award-box mt-4">

              <div className="fs-1">
                🏆
              </div>

              <h4 className="fw-bold">
                {student.award}
              </h4>

              <p className="text-muted mb-0">
                Recognized for outstanding performance,
                dedication and excellence.
              </p>

            </div>

            <Link
              to="/students"
              className="btn btn-outline-primary rounded-pill px-4 mt-4"
            >
              ← Back to Students
            </Link>

          </div>

        </div>

      </div>

    </main>
  );
}

export default StudentProfile;