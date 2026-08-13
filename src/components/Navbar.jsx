import { Link } from "react-router-dom";

function Navbar({ onExit }) {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow">
      <div className="container">
        <Link className="navbar-brand fw-bold" to="/">
          🎓 NURAB ACADEMY
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#academyNavbar"
          aria-controls="academyNavbar"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="academyNavbar">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item">
              <Link className="nav-link active" to="/">
                Home
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/students">
                Students
              </Link>
            </li>

            <li className="nav-item">
              <a
                className="nav-link"
                href="https://nurab-academy-website-with-html-css.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
              >
                About
              </a>
            </li>

            <li className="nav-item">
              <button
                className="btn btn-outline-light btn-sm ms-3"
                onClick={onExit}
              >
                Exit
              </button>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
