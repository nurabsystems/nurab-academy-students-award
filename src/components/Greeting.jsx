function Greeting({ name, proceedToAppEntrance }) {

  return (
    <div className="container py-5 min-vh-90 mt-5">

      <div className="glass-card animate_animated animate_fadeIn">

        <h1 className="display-5 fw-bold mb-4 bg-danger-subtle text-danger-emphasis text-center">
          Nice to have you,{" "}
          <span className="bg-secondary-subtle px-2">
            {name}
          </span>
          !
        </h1>

        <p className="lead">
          Feel free to explore the NURAB Academy Student Awards.
        </p>

        {/* ...your info cards... */}

        <div className="text-center mt-5">

          <button
            className="btn btn-success btn-lg btn-custom"
            onClick={proceedToAppEntrance}
          >
            Explore NURAB Academy
          </button>

        </div>

      </div>

    </div>
  );
}

export default Greeting;