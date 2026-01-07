import "./App.css";
import swastik from "./assets/swastik.png";
import profile from "./assets/profile.png";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faInstagram,
  faFacebook,
  faLinkedin,
} from "@fortawesome/free-brands-svg-icons";
import {
  faLocationDot,
  faPhone,
  faEnvelope,
} from "@fortawesome/free-solid-svg-icons";

function App() {
  return (
    <div className="screen">
      <div className="card">

        <img src={swastik} alt="Swastik Realty Group" className="logo" />

        <img src={profile} alt="Asha Thakur" className="profile" />

        <h1 className="name">Asha Thakur</h1>
        <p className="role">Hr and Operations Head</p>

        {/* PHONE */}
        <a href="tel:8237358995" className="action-btn phone">
          <FontAwesomeIcon icon={faPhone} />
          8237358995
        </a>

        {/* EMAIL */}
        <a href="mailto:hr@srgpune.in" className="action-btn email">
          <FontAwesomeIcon icon={faEnvelope} />
          hr@srgpune.in
        </a>

        {/* SOCIAL ICONS */}
        <div className="social-row">
          <a
            href="https://www.instagram.com/swastikrealtygroup/"
            target="_blank"
            rel="noopener noreferrer"
            className="social-icon"
          >
            <FontAwesomeIcon icon={faInstagram} />
          </a>

          <a
            href="https://www.facebook.com/swastikbuilder"
            target="_blank"
            rel="noopener noreferrer"
            className="social-icon"
          >
            <FontAwesomeIcon icon={faFacebook} />
          </a>

          <a
            href="https://www.linkedin.com/company/swastikk-realty-group/"
            target="_blank"
            rel="noopener noreferrer"
            className="social-icon"
          >
            <FontAwesomeIcon icon={faLinkedin} />
          </a>

          <a
            href=" https://share.google/3brpEYu7twAhBYnou"
            target="_blank"
            rel="noopener noreferrer"
            className="social-icon"
          >
            <FontAwesomeIcon icon={faLocationDot} />
          </a>
        </div>

        {/* FOOTER PATTERN */}
        <div className="pattern"></div>

      </div>
    </div>
  );
}

export default App;