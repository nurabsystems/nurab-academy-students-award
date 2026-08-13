import ProfileCard from "../components/ProfileCard";
import students from "../data/students";

function Students() {
  return (
    <main className="students-page">

      {/* Page Header */}
      <section className="students-header text-white text-center">
        <div className="container py-5">

          <p className="text-uppercase fw-semibold mb-1">
            NURAB ACADEMY
          </p>

          <h1 className="display-6 fw-bold">
            Our Students
          </h1>

          <p className="lead mb-0">
            Explore our outstanding students and their achievements.
          </p>

        </div>
      </section>

      {/* Student Directory */}
      <section className="py-5">

        <div className="container py-5">

          <div className="row g-4">

            {students.map((student) => (
              <div
                className="col-12 col-md-6 col-lg-4"
                key={student.id}
              >
                <ProfileCard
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

    </main>
  );
}

export default Students;