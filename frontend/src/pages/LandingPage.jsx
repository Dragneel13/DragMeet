import React from "react";
import "../assets/LandingPage.css";

const LandingPage = () => {
  return (
    <div className="landing-container">
      <nav className="navbar">
        <div className="navbar-content">
          <a className="brand" href="#">
            <i className="fa-brands fa-nfc-symbol"></i>
          </a>
          <div className="nav-links">
            <a className="btn btn-guest" href="/fsds">
              Join as Guest
            </a>
            <a className="btn btn-register" href="/auth">
              Register
            </a>
            <a className="btn btn-login" href="/auth">
              Login
            </a>
          </div>
        </div>
      </nav>

      <div className="hero-father">
        <div className="hero-section">
          <div className="hero-text">
            <h1>
              Experience <span className="highlight">seamless</span> video
              conferencing built on peer-to-peer technology.
            </h1>
            <p>
              Fast, secure, and private — no middlemen,{" "}
              <span className="highlight">no limits.</span>
            </p>
            <button className="btn btn-start">
              <a href="/auth">Get Started</a>
            </button>
          </div>
          <div className="hero-image">
            <img src="/landingpageimg.svg" alt="Video call illustration" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;
