import { useState } from "react";

//import Header from "./components/Header.jsx";
//import FooterEntrance from "./components/FooterEntrance.jsx";
import Welcome from "./components/Welcome.jsx";
import Greeting from "./components/Greeting.jsx";
import AppEntrance from "./components/AppEntrance.jsx";

function App() {

  const [screen, setScreen] = useState("welcome");

  const [name, setName] = useState("");

  const [error, setError] = useState("");


  const handleNameChange = (event) => {
    setName(event.target.value);
  };


  const handleContinue = () => {

    if (name.trim() === "") {

      setError("Please enter your name before continuing.");

      return;
    }

    setError("");

    setScreen("greeting");
  };


  const proceedToAppEntrance = () => {
    setScreen("appEntrance");
  };


  const handleRestart = () => {

    setName("");

    setError("");

    setScreen("welcome");
  };


  const handleExitAppEntrance = () => {
    setScreen("farewell");
  };


  return (
  <>
    {screen === "welcome" && (
      <Welcome
        name={name}
        handleContinue={handleContinue}
        handleNameChange={handleNameChange}
        error={error}
      />
    )}

    {screen === "greeting" && (
      <Greeting
        name={name}
        proceedToAppEntrance={proceedToAppEntrance}
      />
    )}

    {screen === "appEntrance" && (
      <AppEntrance
        name={name}
        onExit={handleExitAppEntrance}
      />
    )}

    {screen === "farewell" && (
      <div className="container py-5 text-center">

        <div className="glass-card p-5">

          <h2 className="display-5 fw-bold mb-3">
            Thank you, {name}!
          </h2>

          <p className="lead fs-4 mb-4">
            Thank you for exploring NURAB Academy.
          </p>

          <button
            className="btn btn-primary btn-lg"
            onClick={handleRestart}
          >
            Start New Session
          </button>

        </div>

      </div>
    )}
  </>
);
}

export default App;