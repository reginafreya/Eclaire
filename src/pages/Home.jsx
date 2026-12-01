import { FiCamera } from "react-icons/fi";
import logo from "../assets/logo/logo.svg";
import "./Home.css";
import { useNavigate } from "react-router-dom";

function Home(){
const navigate = useNavigate();

const handleStart = () => {
  navigate("/layout");
};

  return (
    <main className="home">

      <div className="home-overlay"></div>

      <section className="home-content">
        {/* Logo */}
        <img
          src={logo}
          alt="Eclaire Logo"
          className="home-logo"
          draggable="false"
        />

        {/* Tagline */}
        <p className="home-tagline">
          every smile deserves
          <br />
          to be remembered
        </p>

        {/* Button */}
        <button
          className="start-button"
          onClick={handleStart}
        >
          <span className="camera-icon">
            <FiCamera />
          </span>

          <span className="button-text">
            Take a pic .ᐟ
          </span>
        </button>

      </section>

      {/* Username */}
        <footer className="home-username">
          @Weforu 2026
        </footer>
    </main>
  );
}

export default Home;