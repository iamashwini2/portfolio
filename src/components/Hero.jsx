import { motion } from "framer-motion";
import {
  FaDownload,
  FaEnvelope,
  FaGithub,
  FaLinkedin,
  FaWordpress,
} from "react-icons/fa";
import profile from "../assets/ashwini.jpeg";

function Hero() {
  return (
    <section id="home" className="hero-section">
      <div className="hero-inner">
        <motion.div
          className="hero-copy"
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65 }}
        >
          <p className="hero-kicker">HEY THERE, I&apos;M</p>
          <h1>Ashwini</h1>
          <h2>MCA Student &amp; Aspiring Full-Stack Developer</h2>
          <p className="hero-description">
            I am an MCA student passionate about software development,
            artificial intelligence, cybersecurity, and modern web technologies.
            I enjoy building practical digital solutions and continuously
            exploring emerging technologies.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#projects">
              View Projects
            </a>
            <a
              className="button button-secondary"
              href="/Ashwini_profile.pdf"
              download="Ashwini_profile.pdf"
            >
              <FaDownload aria-hidden="true" />
              Download Resume
            </a>
          </div>
          <div className="hero-socials" aria-label="Social profiles">
            <a href="https://github.com/iamashwini2" target="_blank" rel="noreferrer" aria-label="GitHub">
              <FaGithub aria-hidden="true" />
            </a>
            <a href="https://www.linkedin.com/in/ashwini22/" target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <FaLinkedin aria-hidden="true" />
            </a>
            <a href="https://profiles.wordpress.org/ashwini02/" target="_blank" rel="noreferrer" aria-label="WordPress">
              <FaWordpress aria-hidden="true" />
            </a>
            <a href="mailto:ashwini6830@gmail.com" aria-label="Email">
              <FaEnvelope aria-hidden="true" />
            </a>
          </div>
        </motion.div>
        <motion.div
          className="hero-photo"
          initial={{ opacity: 0, x: 22 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.12 }}
        >
          <img
            src={profile}
            alt="Portrait of Ashwini"
            fetchPriority="high"
          />
        </motion.div>
      </div>
    </section>
  );
}

export default Hero;
