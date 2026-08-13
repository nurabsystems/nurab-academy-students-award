import { Link } from "react-router-dom";

function ProfileCard({
  id,
  name,
  age,
  picture,
  track,
  award
}) {
  return (
    <div className="card profile-card h-100 border-0 shadow">

      <div className="profile-image-wrapper">
        <img
          src={picture}
          alt={name}
          className="profile-image"
        />
      </div>

      <div className="card-body text-center">

        <h3 className="h5 fw-bold mb-1">
          {name}
        </h3>

        <p className="text-muted mb-3">
          Age: {age}
        </p>

        <span className="badge rounded-pill bg-primary mb-3">
          {track}
        </span>

        <p className="small fw-semibold">
          🏆 {award}
        </p>

        <Link
          to={`/students/${id}`}
          className="btn btn-outline-primary rounded-pill px-4"
        >
          View Profile
        </Link>

      </div>

    </div>
  );
}

export default ProfileCard;